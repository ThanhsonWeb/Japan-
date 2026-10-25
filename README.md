# JAPAN VIEW — My Dream Destination

A personal, peaceful window into a future journey to Japan. Built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4. `DESIGN.md` is the design source of truth.

## Local preview

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:3000. To preview the production build, run `npm run build` followed by `npm run start`.

## Checks

```powershell
npm run typecheck
npm run build
```

## A personal collection

Explore five destinations, filter by mood, and save places with their heart buttons. Mount Fuji can also be saved from the personal note section. The dream board starts empty and stores only destination IDs in this browser’s localStorage under `japan-view:dream-board:v1`. Saved places survive reloads; removing a heart removes the place. Invalid stored data is ignored. If storage is blocked, the collection still works for the current visit and a note explains the limitation. No account, server, database, or credentials are required.

The motivation button cycles through six original reminders. The mobile menu and photo-credit dialog support keyboard controls. Motion follows the browser’s reduced-motion preference.

Use the moon/sun control in the header to switch between warm cream daylight and deep forest night. The site follows your device theme until you choose one, then remembers that choice in this browser.

The optional “Sparkle (Original Version)” music player starts only after the visitor presses Play. Playback streams directly from the official RADWIMPS YouTube upload; the site does not download or store music. The YouTube player provides its normal playback controls, and Close the music removes the player and stops playback.

Photographs are local, optimized WebP files rendered with `next/image`. Full sources and license links are in `public/images/CREDITS.md` and the footer’s photo credits. Fonts (DM Sans and Cormorant Garamond) are served locally through Fontsource. The asset preparation script `node scripts/prepare-images.mjs` requires internet access and regenerates the photographs from their credited sources.
