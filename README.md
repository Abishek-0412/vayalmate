# VayalMate

The logo is `src/components/layout/Logo.tsx`. Standalone files are in `public/brand`.

A demo storefront for a farm supplier. Scrolling takes four crops apart in 3D (maize, coconut, sunflower, tomato), and each one leads to the seed, water and machines behind it.

For farmers there are five more pages: a library of 34 South Indian crops (`/crops`), companion planting (`/grow-together`), an India map (`/india`), a soil lab (`/soil`) and field guides (`/guides`).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm test
npm run lint
```

## Stack

React 19, Vite, Tailwind CSS v4, Astryx controls, Three.js (React Three Fiber), Motion, Lenis.

## Where things are

| Path | Holds |
| --- | --- |
| `src/data` | Brand, crops, products, dealers, farm figures. Edit these to change the content. |
| `src/domain/types.ts` | The shapes of that data. |
| `src/features/crop-stage` | The scroll stage. `timeline.ts` decides what shows when; `models/` holds one file per crop. |
| `src/features/enquiry` | The enquiry list. `storage.ts` is the interface to replace with a real API. |
| `src/features/planner`, `calendar`, `catalogue`, `home` | One folder per part of the site. |
| `src/features/library`, `grow-together`, `india`, `soil-lab`, `guides` | The farmer pages. |
| `src/features/plant-studio` | 3D models used only to render the crop pictures. |
| `src/components` | Shared layout and UI. |
| `src/styles/tokens.css` | Colours, type and radii as Tailwind tokens. |

**Rename the brand:** change `name` in `src/data/site.ts`, then the title in `index.html`.

**Add a crop:** write its model in `crop-stage/models`, list it in `registry.ts`, add its id to `CropId`, and describe it in `data/crops.ts`. It also needs two stills (`scripts/render-crops.mjs`).

**Add a plant to the library:** export a model from `plant-studio`, run `node scripts/render-crops.mjs <dev server url> <name>`, then add an entry with the same id to `data/plants.ts`. `npm test` reports any crop without a picture.

**Change the Astryx theme:** edit `src/theme/agro.theme.ts`, then run `npm run theme`.

## Sources

Row ratios, spacing and seasons follow the TNAU crop guides of 2020. State shares are from the Economic Survey 2023-24. Links are in `src/data/sources.ts`. The lists of crops per state and the soil descriptions are general knowledge, so have an agronomist check them before real use.

The home page plots use pictures from `scripts/render-home.mjs`. The map is `@svg-maps/india` by Victor Cazanave, CC BY 4.0. It draws Jammu and Kashmir and Ladakh as one region.

## Demo limits

Prices, dealers and contact details are samples. There is no server: an enquiry opens as an email draft or is copied as text.
