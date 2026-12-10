#!/usr/bin/env node
/**
 * Photo pipeline: photos-raw/<album>/* -> src/assets/gallery/<album>/*.webp
 *
 *   npm run photos            process new or changed photos
 *   npm run photos -- --prune remove outputs whose original is no longer in photos-raw/
 *
 * Every output is auto-rotated from EXIF orientation first, then written WITHOUT
 * any EXIF / XMP / ICC metadata (so no GPS, camera or owner info). Each output is
 * re-read and verified; any failure makes the script exit non-zero.
 */
import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const RAW = path.join(ROOT, 'photos-raw')
const OUT = path.join(ROOT, 'src/assets/gallery')
const MANIFEST = path.join(OUT, 'manifest.json')
const TEXT_FILE = path.join(ROOT, 'src/lib/gallery-text.ts')
const TEXT_END = '// photos:end'

const ALBUMS = ['nairobi', 'etosha', 'sun-city']
const IMAGE_EXT = /\.(jpe?g|png|webp|tiff?|avif|heic|heif)$/i
const THUMB_EDGE = 480
const ALBUM_BUDGET = 0.7 * 1024 * 1024
const TOTAL_BUDGET = 2.1 * 1024 * 1024
// Bump when PROFILES change: older outputs are then re-encoded on the next run.
const PROFILE_VERSION = 2
// Starting point first; the script steps down this list only when over budget.
const PROFILES = [
  { edge: 1400, quality: 72 },
  { edge: 1400, quality: 65 },
  { edge: 1280, quality: 60 },
  { edge: 1200, quality: 55 },
  { edge: 1100, quality: 50 },
  { edge: 1000, quality: 45 }
]
const FORBIDDEN_CHUNKS = ['EXIF', 'XMP ', 'ICCP']

const prune = process.argv.includes('--prune')
const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`
const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`
const natural = (a, b) => a.localeCompare(b, 'en', { numeric: true })
const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'photo'
const exists = (p) => fs.access(p).then(() => true, () => false)

let failures = 0
const fail = (msg) => {
  failures++
  console.error(`  FAIL  ${msg}`)
}

/** Confirms a WebP carries no EXIF/XMP/ICC data (and therefore no GPS tags). */
async function verifyStripped(buffer) {
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP')
    return 'not a WebP file'
  const found = []
  for (let off = 12; off + 8 <= buffer.length; ) {
    const id = buffer.toString('ascii', off, off + 4)
    const size = buffer.readUInt32LE(off + 4)
    if (FORBIDDEN_CHUNKS.includes(id)) found.push(id.trim())
    off += 8 + size + (size & 1)
  }
  const meta = await sharp(buffer).metadata()
  if (meta.exif) found.push('EXIF(sharp)')
  if (meta.xmp) found.push('XMP(sharp)')
  if (meta.icc) found.push('ICC(sharp)')
  return found.length ? `metadata still present: ${found.join(', ')}` : null
}

/** Validates an optional crop: fractions (0-1) removed from each edge of the upright image. */
function normaliseCrop(crop, label) {
  if (!crop) return null
  const c = { left: 0, top: 0, right: 0, bottom: 0, ...crop }
  for (const [k, v] of Object.entries(c))
    if (!(typeof v === 'number' && v >= 0 && v < 1)) throw new Error(`${label}: crop.${k} must be a fraction from 0 to under 1`)
  if (c.left + c.right >= 1 || c.top + c.bottom >= 1) throw new Error(`${label}: crop leaves no image`)
  return c
}

async function encode(input, edge, quality, crop) {
  let base = sharp(input).rotate() // auto-orient from EXIF BEFORE anything is stripped
  if (crop) {
    const meta = await sharp(input).metadata()
    const sideways = (meta.orientation ?? 1) >= 5
    const W = sideways ? meta.height : meta.width
    const H = sideways ? meta.width : meta.height
    const left = Math.round(W * crop.left)
    const top = Math.round(H * crop.top)
    base = base.extract({
      left,
      top,
      width: W - left - Math.round(W * crop.right),
      height: H - top - Math.round(H * crop.bottom)
    }) // applied to the upright image, before resizing
  }
  const full = await base
    .clone()
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer({ resolveWithObject: true })
  const thumb = await base
    .clone()
    .resize({ width: THUMB_EDGE, height: THUMB_EDGE, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: Math.min(quality, 70), effort: 6 })
    .toBuffer({ resolveWithObject: true })
  const tiny = await base
    .clone()
    .resize({ width: 20, height: 20, fit: 'inside' })
    .webp({ quality: 40 })
    .toBuffer()
  const { dominant } = await base.clone().resize(64, 64, { fit: 'inside' }).stats()
  const color = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('')
  return { full, thumb, blur: `data:image/webp;base64,${tiny.toString('base64')}`, color }
}

async function loadManifest() {
  try {
    return JSON.parse(await fs.readFile(MANIFEST, 'utf8'))
  } catch {
    return { albums: {} }
  }
}

const albumBytes = (entries) => entries.reduce((n, e) => n + e.bytes + e.thumbBytes, 0)
const albumProfile = (entries) =>
  entries.reduce((n, e) => (e.version === PROFILE_VERSION ? Math.max(n, e.profile ?? 0) : n), 0)

/** Process one album. Returns its entries. Steps quality/size down while over budget. */
async function processAlbum(album, manifest, sources, galleryText, minProfile = 0) {
  const dir = path.join(OUT, album)
  await fs.mkdir(dir, { recursive: true })
  const bySource = new Map((manifest.albums[album] ?? []).map((e) => [e.source, e]))
  const used = new Set()
  const names = new Map() // source -> output base name (stable + unique)
  for (const source of sources) {
    let base = `${album}-${slug(path.parse(source).name)}`
    for (let i = 2; used.has(base); i++) base = `${album}-${slug(path.parse(source).name)}-${i}`
    used.add(base)
    names.set(source, base)
  }
  const hashes = new Map()
  const crops = new Map()
  for (const source of sources) {
    const crop = normaliseCrop(galleryText[`${names.get(source)}.webp`]?.crop, `${album}/${source}`)
    crops.set(source, crop)
    // The crop is part of the hash, so changing it re-processes the photo.
    hashes.set(
      source,
      createHash('sha1').update(await fs.readFile(path.join(RAW, album, source))).update(JSON.stringify(crop)).digest('hex')
    )
  }

  let profile = Math.max(minProfile, albumProfile([...bySource.values()]))
  for (;;) {
    const { edge, quality } = PROFILES[profile]
    for (const source of sources) {
      const base = names.get(source)
      const old = bySource.get(source)
      const file = `${base}.webp`
      const thumbFile = `${base}-thumb.webp`
      const fresh =
        old &&
        old.hash === hashes.get(source) &&
        old.version === PROFILE_VERSION &&
        old.profile === profile &&
        old.file === file &&
        (await exists(path.join(dir, file))) &&
        (await exists(path.join(dir, thumbFile)))
      if (fresh) {
        console.log(`  skip  ${album}/${source} (unchanged)`)
        continue
      }
      try {
        const input = await fs.readFile(path.join(RAW, album, source))
        const srcMeta = await sharp(input).metadata()
        const { full, thumb, blur, color } = await encode(input, edge, quality, crops.get(source))
        const problem = (await verifyStripped(full.data)) || (await verifyStripped(thumb.data))
        if (problem) {
          fail(`${album}/${source}: ${problem}`)
          continue
        }
        await fs.writeFile(path.join(dir, file), full.data)
        await fs.writeFile(path.join(dir, thumbFile), thumb.data)
        bySource.set(source, {
          source,
          file,
          thumb: thumbFile,
          width: full.info.width,
          height: full.info.height,
          thumbWidth: thumb.info.width,
          thumbHeight: thumb.info.height,
          blur,
          color,
          bytes: full.data.length,
          thumbBytes: thumb.data.length,
          hash: hashes.get(source),
          profile,
          version: PROFILE_VERSION
        })
        console.log(
          `  PASS  ${album}/${source} -> ${file} ${full.info.width}x${full.info.height} ${kb(full.data.length)} ` +
            `(no EXIF/XMP/ICC${srcMeta.exif ? '; original had EXIF, stripped' : ''}${crops.get(source) ? '; cropped' : ''})`
        )
      } catch (err) {
        const hint = /heif|heic|unsupported|unable/i.test(String(err.message))
          ? ' (export the photo as JPEG and try again)'
          : ''
        fail(`${album}/${source}: ${err.message}${hint}`)
      }
    }
    const entries = sources.map((s) => bySource.get(s)).filter(Boolean)
    const total = albumBytes(entries)
    if (total <= ALBUM_BUDGET || profile >= PROFILES.length - 1 || failures) {
      if (total > ALBUM_BUDGET)
        console.warn(`  WARN  ${album} is ${mb(total)}, over the ${mb(ALBUM_BUDGET)} budget (lowest quality reached)`)
      break
    }
    profile++
    console.warn(`  WARN  ${album} is ${mb(total)}, over budget. Retrying at ${PROFILES[profile].edge}px / q${PROFILES[profile].quality}`)
  }
  return sources.map((s) => bySource.get(s)).filter(Boolean)
}

async function main() {
  await fs.mkdir(OUT, { recursive: true })
  for (const a of ALBUMS) await fs.mkdir(path.join(RAW, a), { recursive: true })

  // Crops live in gallery-text.ts. Fail loudly rather than silently skip a privacy crop.
  let galleryText
  try {
    ;({ galleryText } = await import(pathToFileURL(TEXT_FILE).href))
  } catch (err) {
    console.error(`Could not read src/lib/gallery-text.ts (needs Node 22.6+): ${err.message}`)
    process.exit(1)
  }
  const manifest = await loadManifest()
  manifest.albums ??= {}
  const rawDirs = (await fs.readdir(RAW, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name)
  const albums = [...new Set([...ALBUMS, ...rawDirs])]
  const sourcesByAlbum = {}

  for (const album of albums) {
    const files = (await fs.readdir(path.join(RAW, album))).filter((f) => IMAGE_EXT.test(f)).sort(natural)
    sourcesByAlbum[album] = files
    if (!files.length) continue
    console.log(`\n${album} (${files.length} photo${files.length === 1 ? '' : 's'})`)
    if (files.length > 6) console.warn(`  WARN  only the first 6 photos (by filename) are shown on the site`)
    const processed = await processAlbum(album, manifest, files, galleryText)
    // Keep entries whose originals aren't in photos-raw on this machine (the manifest doubles as the cache).
    const kept = (manifest.albums[album] ?? []).filter((e) => !files.includes(e.source))
    manifest.albums[album] = [...processed, ...kept].sort((a, b) => natural(a.file, b.file))
  }

  if (prune) {
    for (const [album, entries] of Object.entries(manifest.albums)) {
      const present = new Set(sourcesByAlbum[album] ?? [])
      for (const e of entries.filter((x) => !present.has(x.source))) {
        await fs.rm(path.join(OUT, album, e.file), { force: true })
        await fs.rm(path.join(OUT, album, e.thumb), { force: true })
        console.log(`  pruned ${album}/${e.file} (original no longer in photos-raw/)`)
      }
      manifest.albums[album] = entries.filter((x) => present.has(x.source))
    }
  }

  // Global budget: step the heaviest album down while the total is too large.
  const total = () => Object.values(manifest.albums).reduce((n, es) => n + albumBytes(es), 0)
  while (!failures && total() > TOTAL_BUDGET) {
    const heaviest = Object.entries(manifest.albums)
      .filter(([a, es]) => albumProfile(es) < PROFILES.length - 1 && sourcesByAlbum[a]?.length)
      .sort((x, y) => albumBytes(y[1]) - albumBytes(x[1]))[0]
    if (!heaviest) break
    const [album, entries] = heaviest
    console.warn(`\n  WARN  total ${mb(total())} is over the ${mb(TOTAL_BUDGET)} budget; lowering ${album}`)
    manifest.albums[album] = await processAlbum(album, manifest, sourcesByAlbum[album], galleryText, albumProfile(entries) + 1)
  }

  for (const album of Object.keys(manifest.albums)) if (!manifest.albums[album].length) delete manifest.albums[album]
  const ordered = {}
  for (const a of [...ALBUMS, ...Object.keys(manifest.albums).filter((a) => !ALBUMS.includes(a))])
    if (manifest.albums[a]) ordered[a] = manifest.albums[a]
  const next = JSON.stringify({ albums: ordered }, null, 2) + '\n'
  const current = await fs.readFile(MANIFEST, 'utf8').catch(() => '')
  if (next !== current) await fs.writeFile(MANIFEST, next)

  // Append an empty caption/alt stub for every photo that has none yet.
  let text = await fs.readFile(TEXT_FILE, 'utf8')
  const stubs = Object.values(ordered)
    .flat()
    .filter((e) => !text.includes(`'${e.file}'`) && !text.includes(`"${e.file}"`))
    .map((e) => `  '${e.file}': { alt: '', caption: '' },\n`)
  if (stubs.length && text.includes(TEXT_END)) {
    text = text.replace(`  ${TEXT_END}`, `${stubs.join('')}  ${TEXT_END}`)
    await fs.writeFile(TEXT_FILE, text)
    console.log(`\nAdded ${stubs.length} empty stub(s) to src/lib/gallery-text.ts: fill in alt text and captions.`)
  } else if (stubs.length) console.warn(`\n  WARN  "${TEXT_END}" marker missing in gallery-text.ts; add stubs by hand.`)

  console.log('\nWeight per album (full size + thumbnails):')
  for (const [album, entries] of Object.entries(ordered))
    console.log(`  ${album.padEnd(10)} ${String(entries.length).padStart(2)} photos  ${mb(albumBytes(entries))}${albumBytes(entries) > ALBUM_BUDGET ? '  OVER BUDGET' : ''}`)
  console.log(`  ${'total'.padEnd(10)} ${String(Object.values(ordered).flat().length).padStart(2)} photos  ${mb(total())}${total() > TOTAL_BUDGET ? '  OVER BUDGET' : ''}`)

  if (failures) {
    console.error(`\n${failures} file(s) FAILED. Nothing unverified was published; fix the above and re-run.`)
    process.exit(1)
  }
  console.log('\nAll processed files PASSED the metadata check.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
