import { useCallback, useId, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gallerySection } from '@/lib/data'
import { galleryAlbumsWithPhotos } from '@/lib/gallery'
import type { GalleryAlbum, GalleryPhoto } from '@/lib/gallery'
import { computeBento } from '@/lib/galleryLayout'
import Lightbox from './Lightbox'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

interface AlbumGridProps {
  album: GalleryAlbum
  onOpen: (index: number) => void
  registerTile: (index: number, el: HTMLButtonElement | null) => void
}

// Mobile: scroll-snap carousel. Tablet: 2 columns. Desktop: bento grid.
// One DOM tree for all three, so each image is only ever requested once.
const AlbumGrid = ({ album, onOpen, registerTile }: AlbumGridProps) => {
  const { photos } = album
  const layout = useMemo(() => computeBento(photos), [photos])
  const scroller = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)

  const onScroll = () => {
    const el = scroller.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return
    const second = first.nextElementSibling as HTMLElement | null
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth
    setCurrent(Math.min(photos.length - 1, Math.max(0, Math.round(el.scrollLeft / step))))
  }

  const gridVars = {
    '--cols': layout.cols,
    '--rows': layout.rows,
    '--ar': `${layout.cols * 4} / ${layout.rows * 3}`
  } as CSSProperties
  const spanFirst = photos.length % 2 === 1
  // When any photo has a caption, every cell reserves the same two-line caption zone at every breakpoint so image edges stay aligned.
  const hasCaptions = photos.some((p) => p.caption)

  return (
    <div>
      <ul
        ref={scroller}
        onScroll={onScroll}
        style={gridVars}
        className='-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 [scroll-padding-inline:1.5rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:[aspect-ratio:var(--ar)] lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))] lg:[grid-template-rows:repeat(var(--rows),minmax(0,1fr))]'
      >
        {photos.map((photo: GalleryPhoto, i) => {
          const cell = layout.cells[i]
          const fullRow = i === 0 && spanFirst
          const lgWidth = Math.round((976 * cell.w) / layout.cols)
          const itemVars = {
            '--c': `${cell.col + 1} / span ${cell.w}`,
            '--r': `${cell.row + 1} / span ${cell.h}`
          } as CSSProperties
          return (
            <li
              key={photo.file}
              style={itemVars}
              className={`min-w-0 shrink-0 basis-[85%] snap-start sm:basis-auto sm:shrink ${
                fullRow ? 'sm:col-span-2' : ''
              } lg:[grid-column:var(--c)] lg:[grid-row:var(--r)]`}
            >
              <figure className='flex h-full flex-col'>
                <button
                  type='button'
                  ref={(el) => registerTile(i, el)}
                  onClick={() => onOpen(i)}
                  aria-label={`View larger: ${photo.alt}`}
                  style={{
                    backgroundColor: photo.color,
                    backgroundImage: `url(${photo.blur})`,
                    backgroundSize: 'cover'
                  }}
                  className={`group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border ${
                    fullRow ? 'sm:aspect-[8/3]' : ''
                  } lg:aspect-auto lg:min-h-0 lg:flex-1 ${focusRing}`}
                >
                  <img
                    src={photo.src}
                    srcSet={`${photo.thumbSrc} ${photo.thumbWidth}w, ${photo.src} ${photo.width}w`}
                    sizes={`(min-width: 1024px) ${lgWidth}px, (min-width: 640px) ${fullRow ? 92 : 46}vw, 85vw`}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading='lazy'
                    decoding='async'
                    draggable={false}
                    style={{ objectPosition: photo.objectPosition }}
                    className='absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]'
                  />
                </button>
                {(photo.caption || hasCaptions) && (
                  <figcaption
                    aria-hidden={photo.caption ? undefined : true}
                    className='mt-2 min-h-[2.6rem] text-xs font-body leading-snug text-muted-foreground line-clamp-2 lg:h-[2.6rem]'
                  >
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          )
        })}
      </ul>
      {photos.length > 1 && (
        <p className='mt-3 text-center text-xs font-body text-muted-foreground sm:hidden' aria-live='polite'>
          {current + 1} / {photos.length}
        </p>
      )}
    </div>
  )
}

const GalleryContent = () => {
  const albums = galleryAlbumsWithPhotos
  const [activeId, setActiveId] = useState(albums[0].id)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const openRef = useRef<number | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  // With a single populated album there is nothing to switch between, so no tab bar is shown.
  const multiple = albums.length > 1
  const album = albums.find((a) => a.id === activeId) ?? albums[0]
  const tabId = (id: string) => `${baseId}-tab-${id}`
  const panelId = (id: string) => `${baseId}-panel-${id}`

  const open = (index: number) => {
    openRef.current = index
    setOpenIndex(index)
  }
  const change = useCallback((index: number) => {
    openRef.current = index
    setOpenIndex(index)
  }, [])
  const close = useCallback(() => {
    const index = openRef.current
    openRef.current = null
    setOpenIndex(null)
    if (index !== null) tileRefs.current[index]?.focus()
  }, [])
  const registerTile = useCallback((index: number, el: HTMLButtonElement | null) => {
    tileRefs.current[index] = el
  }, [])

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = albums.length - 1
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActiveId(albums[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id='beyond-the-screen' className='py-12 lg:py-16 px-6'>
      <div className='max-w-5xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px 15% 0px' }}
          transition={{ duration: 0.6 }}
          className='mb-10'
        >
          <h2 className='text-sm font-display font-semibold uppercase tracking-widest text-accent-text mb-2'>
            {gallerySection.eyebrow}
          </h2>
          <h3 className='text-3xl sm:text-4xl font-display font-bold'>{gallerySection.heading}</h3>
          <p className='mt-4 max-w-xl text-lg font-body leading-relaxed text-muted-foreground'>
            {gallerySection.intro}
          </p>
        </motion.div>

        {multiple && (
        <div
          role='tablist'
          aria-label='Photo albums'
          className='-mx-6 mb-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0'
        >
          {albums.map((a, i) => {
            const selected = a.id === album.id
            return (
              <button
                key={a.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={tabId(a.id)}
                type='button'
                role='tab'
                aria-selected={selected}
                aria-controls={panelId(a.id)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(a.id)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-body tracking-wide transition-colors duration-200 ${focusRing} ${
                  selected
                    ? 'border-accent-text bg-accent-text text-accent-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-accent-text hover:text-accent-text'
                }`}
              >
                {a.label}
              </button>
            )
          })}
        </div>
        )}

        {albums.map((a) => (
          <div
            key={a.id}
            {...(multiple
              ? { role: 'tabpanel', id: panelId(a.id), 'aria-labelledby': tabId(a.id) }
              : {})}
            hidden={a.id !== album.id}
          >
            {/* Only the active album is rendered, so inactive albums never fetch their images. */}
            {a.id === album.id && (
              <>
                <p className='mb-6 text-sm font-body text-muted-foreground'>
                  {!multiple && <span>{a.label} · </span>}
                  {a.country}
                  {a.tagline && <span> · {a.tagline}</span>}
                </p>
                <AlbumGrid album={a} onOpen={open} registerTile={registerTile} />
              </>
            )}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            photos={album.photos}
            index={openIndex}
            albumLabel={album.label}
            onClose={close}
            onChange={change}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

// Renders nothing at all until at least one album has photos.
const GallerySection = () => (galleryAlbumsWithPhotos.length > 0 ? <GalleryContent /> : null)

export default GallerySection
