import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryPhoto } from '@/lib/gallery'

interface LightboxProps {
  photos: GalleryPhoto[]
  index: number
  albumLabel: string
  onClose: () => void
  onChange: (index: number) => void
}

const controlClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-background/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background'

const Lightbox = ({ photos, index, albumLabel, onClose, onChange }: LightboxProps) => {
  const reduce = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const count = photos.length
  const photo = photos[index]

  const go = useCallback(
    (step: number) => {
      if (count < 2) return
      setDirection(step)
      onChange((index + step + count) % count)
    },
    [count, index, onChange]
  )

  // Lock page scroll while open (compensating for the scrollbar so nothing shifts).
  useEffect(() => {
    const { body, documentElement } = document
    const { overflow, paddingRight } = body.style
    const scrollbar = window.innerWidth - documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = overflow
      body.style.paddingRight = paddingRight
    }
  }, [])

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  // Esc closes, arrows navigate, Tab is trapped inside the dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (!dialogRef.current?.contains(active)) {
          e.preventDefault()
          first.focus()
        } else if (e.shiftKey && active === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && active === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [go, onClose])

  // Preload the neighbouring photos so next/prev feels instant.
  useEffect(() => {
    if (count < 2) return
    for (const step of [-1, 1]) {
      const img = new Image()
      img.src = photos[(index + step + count) % count].src
    }
  }, [index, photos, count])

  const duration = reduce ? 0 : 0.25

  return createPortal(
    <motion.div
      ref={dialogRef}
      role='dialog'
      aria-modal='true'
      aria-label={`${albumLabel} photos`}
      aria-describedby={photo.caption ? 'gallery-lightbox-caption' : undefined}
      className='fixed inset-0 z-[60] flex flex-col bg-foreground/95 text-background'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className='flex items-center justify-between px-4 py-3 sm:px-6'>
        <p className='text-sm font-body' aria-live='polite'>
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type='button' onClick={onClose} aria-label='Close photo viewer' className={controlClass}>
          <X className='h-5 w-5' />
        </button>
      </div>

      <div
        className='relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20'
        style={{ touchAction: 'pan-y' }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        onTouchStart={(e) => {
          touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current
          touchStart.current = null
          if (!start) return
          const dx = e.changedTouches[0].clientX - start.x
          const dy = e.changedTouches[0].clientY - start.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
        }}
      >
        {count > 1 && (
          <button
            type='button'
            onClick={() => go(-1)}
            aria-label='Previous photo'
            className={`${controlClass} absolute left-2 top-1/2 -translate-y-1/2 sm:left-6`}
          >
            <ChevronLeft className='h-6 w-6' />
          </button>
        )}

        <figure className='flex max-h-full max-w-full flex-col items-center'>
          <motion.img
            key={photo.file}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className='max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-xl object-contain'
            initial={{ opacity: 0, x: reduce ? 0 : direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration }}
            draggable={false}
          />
          {photo.caption && (
            <figcaption id='gallery-lightbox-caption' className='mt-3 max-w-xl text-center text-sm font-body'>
              {photo.caption}
            </figcaption>
          )}
        </figure>

        {count > 1 && (
          <button
            type='button'
            onClick={() => go(1)}
            aria-label='Next photo'
            className={`${controlClass} absolute right-2 top-1/2 -translate-y-1/2 sm:right-6`}
          >
            <ChevronRight className='h-6 w-6' />
          </button>
        )}
      </div>
      <div className='h-6 sm:h-8' />
    </motion.div>,
    document.body
  )
}

export default Lightbox
