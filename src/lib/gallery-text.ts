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
  'etosha-01.webp': { alt: 'White safari vehicle with black zebra-style stripes parked on sandy ground beside a vast, pale salt pan under a blue sky', caption: '' },
  'etosha-02.webp': { alt: 'A herd of giraffes walking through dry thorn scrub under a deep blue sky', caption: '' },
  'etosha-03.webp': { alt: 'A large colony of seals on a sandy shore with more seals swimming in the green water in front', caption: '' },
  'etosha-04.webp': { alt: 'A group of zebras standing on a pale gravel road lined with green trees', caption: '' },
  'etosha-05.webp': { alt: 'A safari lodge cabin numbered 2 with a dark roof, and a white car parked on grey gravel at dusk', caption: '' },
  'etosha-06.webp': { alt: 'A person in a red helmet sitting on a red quad bike among sand dunes, with other quad bikes beside them', caption: '' },
  // photos:end
}
