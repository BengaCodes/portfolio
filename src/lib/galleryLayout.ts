import type { GalleryPhoto } from '@/lib/gallery'

export interface Cell {
  col: number
  row: number
  w: number
  h: number
}

export interface BentoLayout {
  cols: number
  rows: number
  cells: Cell[]
}

interface Shape {
  w: number
  h: number
}

const SINGLE: Shape = { w: 1, h: 1 }
const WIDE: Shape = { w: 2, h: 1 }
const TALL: Shape = { w: 1, h: 2 }

// Grids to try per photo count, in order of preference. The first photo is always
// the "feature" (2x2, or 1x1 when it is the only photo). Each grid is tried with
// a search that must tile it exactly, so there are never holes.
const GRIDS: Record<number, { cols: number; rows: number }[]> = {
  1: [{ cols: 1, rows: 1 }],
  2: [{ cols: 3, rows: 2 }],
  3: [{ cols: 4, rows: 2 }, { cols: 3, rows: 2 }],
  4: [{ cols: 4, rows: 2 }, { cols: 3, rows: 3 }],
  5: [{ cols: 3, rows: 3 }, { cols: 4, rows: 2 }],
  6: [{ cols: 4, rows: 3 }, { cols: 3, rows: 3 }]
}

/** Shapes to try for a photo, most natural for its orientation first. */
function preferred(photo: GalleryPhoto): Shape[] {
  const ratio = photo.width / photo.height
  if (ratio > 1.15) return [WIDE, SINGLE, TALL]
  if (ratio < 0.87) return [TALL, SINGLE, WIDE]
  return [SINGLE, WIDE, TALL]
}

function tile(photos: GalleryPhoto[], cols: number, rows: number): Cell[] | null {
  const taken = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false))
  const cells: Cell[] = []
  const fits = (c: number, r: number, s: Shape) => {
    if (c + s.w > cols || r + s.h > rows) return false
    for (let y = r; y < r + s.h; y++) for (let x = c; x < c + s.w; x++) if (taken[y][x]) return false
    return true
  }
  const mark = (c: number, r: number, s: Shape, v: boolean) => {
    for (let y = r; y < r + s.h; y++) for (let x = c; x < c + s.w; x++) taken[y][x] = v
  }
  const place = (i: number): boolean => {
    let r = 0
    let c = 0
    outer: for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) if (!taken[r][c]) break outer
    if (r === rows) return i === photos.length // grid full: valid only if every photo was placed
    if (i === photos.length) return false // photos used up but cells remain empty
    for (const s of preferred(photos[i])) {
      if (!fits(c, r, s)) continue
      mark(c, r, s, true)
      cells.push({ col: c, row: r, w: s.w, h: s.h })
      if (place(i + 1)) return true
      cells.pop()
      mark(c, r, s, false)
    }
    return false
  }

  // Photo 0 is the feature, pinned to the top-left.
  const feature: Shape = photos.length === 1 ? SINGLE : { w: 2, h: 2 }
  mark(0, 0, feature, true)
  cells.push({ col: 0, row: 0, ...feature })
  return place(1) ? cells : null
}

/** Hole-free bento layout for 1-6 photos; photo order is preserved in `cells`. */
export function computeBento(photos: GalleryPhoto[]): BentoLayout {
  const n = Math.min(Math.max(photos.length, 1), 6)
  for (const { cols, rows } of GRIDS[n]) {
    const cells = tile(photos, cols, rows)
    if (cells) return { cols, rows, cells }
  }
  // Unreachable for 1-6 photos (every grid above has an all-singles fallback), kept as a safe default.
  return {
    cols: 1,
    rows: photos.length,
    cells: photos.map((_, i) => ({ col: 0, row: i, w: 1, h: 1 }))
  }
}
