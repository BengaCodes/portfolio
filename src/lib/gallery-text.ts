// Hand-editable alt text and captions, keyed by output filename.
// `npm run photos` appends an empty stub for every new photo: fill them in.
// Missing alt falls back to "Photo from <album label>"; missing caption shows nothing.
// objectPosition (optional) controls the crop, e.g. 'center top' to keep heads in frame.
export interface PhotoText {
  alt?: string
  caption?: string
  objectPosition?: string
}

export const galleryText: Record<string, PhotoText> = {
  // photos:begin
  // photos:end
}
