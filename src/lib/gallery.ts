import manifestJson from '@/assets/gallery/manifest.json'
import { galleryAlbums } from '@/lib/data'
import { galleryText } from '@/lib/gallery-text'

export const MAX_PHOTOS_PER_ALBUM = 6

interface ManifestEntry {
  file: string
  thumb: string
  width: number
  height: number
  thumbWidth: number
  thumbHeight: number
  blur: string
  color: string
}

export interface GalleryPhoto {
  file: string
  src: string
  thumbSrc: string
  width: number
  height: number
  thumbWidth: number
  thumbHeight: number
  blur: string
  color: string
  alt: string
  caption: string
  objectPosition?: string
}

export interface GalleryAlbum {
  id: string
  label: string
  country: string
  tagline: string
  photos: GalleryPhoto[]
}

// Eager only means the URL strings are known up front; an image is requested
// only when an <img> using it is rendered (i.e. the active tab).
const urls = import.meta.glob<string>('/src/assets/gallery/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

const manifest = manifestJson as unknown as { albums: Record<string, ManifestEntry[]> }

/** Albums that have at least one photo, in config order. Empty when no photos exist yet. */
export const galleryAlbumsWithPhotos: GalleryAlbum[] = galleryAlbums
  .map((album) => {
    const photos = (manifest.albums[album.id] ?? [])
      .map((e): GalleryPhoto | null => {
        const src = urls[`/src/assets/gallery/${album.id}/${e.file}`]
        const thumbSrc = urls[`/src/assets/gallery/${album.id}/${e.thumb}`]
        if (!src || !thumbSrc) return null
        const text = galleryText[e.file] ?? {}
        return {
          file: e.file,
          src,
          thumbSrc,
          width: e.width,
          height: e.height,
          thumbWidth: e.thumbWidth,
          thumbHeight: e.thumbHeight,
          blur: e.blur,
          color: e.color,
          alt: text.alt || `Photo from ${album.label}`,
          caption: text.caption || '',
          objectPosition: text.objectPosition
        }
      })
      .filter((p): p is GalleryPhoto => p !== null)
      .slice(0, MAX_PHOTOS_PER_ALBUM)
    return { ...album, photos }
  })
  .filter((album) => album.photos.length > 0)

export const hasGalleryPhotos = galleryAlbumsWithPhotos.length > 0
