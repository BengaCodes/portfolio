# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Photo gallery ("Beyond the screen")

The gallery section is built from three albums (`nairobi`, `etosha`, `sun-city`). It only appears on the site once at least one album has photos, and an album with no photos is hidden.

**Adding photos**

1. Drop your original photos into `photos-raw/<album>/`, for example `photos-raw/etosha/01.jpg`. Name them `01`, `02`, … because the filename order is the display order (max 6 per album; the first photo is the large "feature" tile). JPEG, PNG, WebP, TIFF and AVIF work; export iPhone HEIC photos as JPEG first.
2. Run:

   ```bash
   npm run photos
   ```

3. Open `src/lib/gallery-text.ts`, which now has an empty stub per new photo, and fill in `alt` (describe the photo) and `caption`. Optionally set `objectPosition` (e.g. `'center top'`) so the crop keeps animal or subject heads in frame.
   To permanently remove part of a photo (for example other people at the edge), set `crop` with fractions to trim, e.g. `crop: { right: 0.14 }` (keys: `left`, `top`, `right`, `bottom`). It is applied by `npm run photos` before resizing, so the cropped-away pixels never reach the published file. Re-run `npm run photos` after changing it.
4. Commit `src/assets/gallery/` and `src/lib/gallery-text.ts`, then push.

**What `npm run photos` does**

- Auto-rotates each photo from its EXIF orientation, then **strips all EXIF/GPS/camera/owner metadata**. It re-reads every output and prints `PASS` or `FAIL` per file, and exits non-zero if any file still carries metadata.
- Writes WebP files (max 1400px long edge, quality ~72) plus a 480px thumbnail to `src/assets/gallery/<album>/`, with lowercase names such as `etosha-01.webp`.
- Writes `src/assets/gallery/manifest.json` (width, height, a tiny blur placeholder and a dominant colour per image) so the page reserves space and doesn't shift.
- Is idempotent: re-running only processes new or changed files.
- Prints the weight per album. Budget is about 0.7 MB per album and 2.1 MB in total; if over, it lowers quality and then size automatically and warns.

`photos-raw/` is git-ignored (only its empty `.gitkeep` files are tracked), so unprocessed originals are never committed or deployed. To remove a photo from the site, delete it from `photos-raw/` and run `npm run photos -- --prune`, which deletes the matching processed files and manifest entries. Album labels, countries and taglines live in `galleryAlbums` in `src/lib/data.ts`.
