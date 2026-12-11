// Hand-editable alt text and captions, keyed by output filename.
// `npm run photos` appends an empty stub for every new photo: fill them in.
// Missing alt falls back to "Photo from <album label>"; missing caption shows nothing.
// objectPosition (optional) controls the crop, e.g. 'center top' to keep heads in frame.
// crop (optional) removes a fraction (0 to 1) from each edge of the upright photo, e.g. { right: 0.14 }
// removes the right 14%. It is applied by `npm run photos`, so re-run it after changing a crop.
export interface PhotoCrop {
  left?: number
  top?: number
  right?: number
  bottom?: number
}

export interface PhotoText {
  alt?: string
  caption?: string
  objectPosition?: string
  crop?: PhotoCrop
}

export const galleryText: Record<string, PhotoText> = {
  // photos:begin
  'etosha-01.webp': { alt: 'White safari vehicle with black zebra-style stripes parked on sandy ground beside a vast, pale salt pan under a blue sky', caption: 'Salt pan in Etosha' },
  'etosha-02.webp': { alt: 'A herd of giraffes walking through dry thorn scrub under a deep blue sky', caption: 'Herd of giraffes in Etosha' },
  'etosha-03.webp': { alt: 'A large colony of seals on a sandy shore with more seals swimming in the green water in front', caption: 'Seal colony in Swakopmund' },
  'etosha-04.webp': { alt: 'A group of zebras standing on a pale gravel road lined with green trees', caption: 'Zebras in Etosha' },
  'etosha-05.webp': { alt: 'A safari lodge cabin numbered 2 with a dark roof, and a white car parked on grey gravel at dusk', caption: 'Camping in Etosha' },
  'etosha-06.webp': { alt: 'A person in a red helmet sitting on a red quad bike among sand dunes, with other quad bikes beside them', caption: 'Quad biking in the Swakopmund desert' },
  'nairobi-01.webp': { alt: 'A person in a pale bucket hat feeding a giraffe from a raised platform among tall trees', caption: 'Feeding a giraffe in Nairobi', crop: { right: 0.14 } },
  'nairobi-02.webp': { alt: 'A young elephant on red earth, with people in green coats carrying milk bottles behind it', caption: 'A young elephant in Nairobi' },
  'nairobi-03.webp': { alt: 'Zebras grazing in dry grassland under a cloudy sky', caption: 'Zebras in Nairobi National Park' },
  'nairobi-04.webp': { alt: 'Four ostriches grazing among grass and yellow-flowered bushes under a grey sky', caption: 'Ostriches in Nairobi National Park' },
  'nairobi-05.webp': { alt: 'A male ostrich with a pink neck standing behind a green bush, with another ostrich in the background', caption: 'A male ostrich in Nairobi National Park', objectPosition: 'center 28%' },
  'nairobi-06.webp': { alt: 'The head and long neck of a giraffe rising above green bushes under a hazy white sky', caption: 'A giraffe above the bushes, Nairobi National Park' },
  'sun-city-01.webp': { alt: 'An elephant walking through dry grass and bushes with hills behind', caption: 'An elephant on the move, Pilanesberg' },
  'sun-city-02.webp': { alt: 'An elephant drinking from a small pool among rocks', caption: 'An elephant drinking, Pilanesberg', objectPosition: 'center 22%' },
  'sun-city-03.webp': { alt: 'A zebra and antelope grazing on a grassy slope', caption: 'A zebra and antelope grazing, Pilanesberg', objectPosition: 'center 35%' },
  'sun-city-04.webp': { alt: 'A giraffe feeding from a thorn tree in open bushveld with hills behind', caption: 'A giraffe feeding from a thorn tree, Pilanesberg' },
  'sun-city-05.webp': { alt: 'Hippos with only their heads and backs showing above brown water', caption: 'Hippos in the water, Pilanesberg', objectPosition: 'center 22%' },
  'sun-city-06.webp': { alt: 'A horned animal resting in the shade under bushes', caption: 'Resting in the shade, Pilanesberg' },
  // photos:end
}
