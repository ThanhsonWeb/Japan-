# JAPAN VIEW — My Dream Destination

This document is the source of truth for all future UI changes. Japan View is a personal window into a future journey: a place to pause, dream, and find a little energy to keep going.

## Design principles

- Let real Japan photography carry the emotion. Give it generous space and quiet typography.
- Express a personal travel journal through small handwritten-feeling notes, Japanese labels, thoughtful captions, and collected photographs.
- Use a modern Japanese sense of simplicity: natural materials, balanced asymmetry, soft color, and breathing room.
- Keep the experience peaceful and personal. No news, booking sales, newsletter, login, or database.

## Color system

| Token | Value | Purpose |
| --- | --- | --- |
| Paper | #f8f7f2 | Warm cream page background |
| White | #fffefa | Photograph borders and light surfaces |
| Ink | #273d35 | Main text and headings |
| Forest | #354f41 | Primary buttons and active navigation |
| Moss | #788269 | Secondary accent and decorative lines |
| Sage | #e9ece3 | Dream board background |
| Blush | #f1e5e1 | Daily motivation and gentle highlights |
| Rose | #ae6868 | Hearts, the rising sun, and small details |
| Muted | #68716a | Secondary text; keep readable contrast |
| Line | #dedfd5 | Fine borders and dividers |

Use dark forest text on light surfaces. White hero text needs a graduated dark photograph overlay. Pink is a small emotional accent, never an alarm. Never wash out body text to create visual hierarchy.

### Night colors

A real, persistent light/dark theme switch sits in the masthead. Respect the visitor's operating-system color preference before they choose a theme, then remember their choice in localStorage. Set `color-scheme` so native controls match. Night mode uses deep moss and charcoal surfaces (`#151b18`, `#1e2722`, `#222c25`), warm ivory text (`#e8ebe3`), soft sage details, muted rose, and quiet borders (`#36423a`). Apply the night palette to every page section, saved-photo paper, the empty board, notices, dialogs, and controls. Keep photographs true to life, with the same overlay and legible light hero copy. Never flash the light theme before a saved preference is applied. Add visible focus in both themes.

## Typography

- Display: locally hosted Cormorant Garamond, regular and italic, with Georgia/serif fallback. Elegant, expressive, and light rather than heavy.
- Interface/body: locally hosted DM Sans, regular and medium, with Arial/sans-serif fallback.
- Japanese annotations: native Japanese serif/sans fallbacks; short and decorative with English equivalents nearby.
- Hero: fluid 62–100px, line-height 1.02, letter-spacing -0.035em. A two-line headline with an italic final phrase.
- Section headings: fluid 36–52px, line-height 1.1. Card names: 25–32px.
- Body: 13–16px, line-height 1.7–1.9; compact two-column mobile card descriptions may use 12px. Eyebrows: 8–11px, uppercase, letter-spacing 0.18em. Use smaller text only for short secondary annotations and photo metadata.
- Keep paragraphs narrow and personal. Use original encouragement rather than invented famous quotations.

## Space and composition

Use a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96. Center content in a maximum 1280px container with 5% desktop gutters and 20px phone gutters. Section padding is 72–88px on desktop and 48–56px on phones.

The page moves from a minimal cream masthead to an immersive panoramic hero, a quiet intention strip, an Explore Japan photograph gallery, a sage dream board, a blush motivation panel, and a restrained footer. Vary section composition without adding clutter.

## Photography

Use only real Japan photographs downloaded from Unsplash or Pexels into public/images/. Verify each photograph visually and record the photographer, original photo page, and license in public/images/CREDITS.md. Do not reuse unrelated news assets.

- Hero: Mount Fuji and a peaceful lake or countryside, with a clear silhouette and room for text.
- Explore: Kyoto streets, Tokyo city life, Osaka, Hokkaido nature, and traditional countryside.
- Dream board: photographs of places the visitor has saved, presented like future memories.
- Favor soft daylight, natural greens, warm wood, mist, blossoms, water, and beautiful ordinary streets.
- Download sensible source dimensions; convert to WebP. Use next/image with accurate sizes, reserved aspect ratios, lazy loading below the fold, and a prioritized hero. Avoid runtime external image dependencies.
- Crop with intention: keep Fuji, pagodas, and other subjects visible at every breakpoint.

## Components and behavior

- Masthead: rising-sun/mountain line mark, JAPAN VIEW wordmark, small personal subtitle, simple anchor navigation, forest-green dream board link with a heart, and a clearly labeled moon/sun theme toggle with a 44px touch target.
- Hero: large edge-to-edge image, small journey label, personal headline, concise subtitle, primary Explore link and secondary dream board link. A small location caption and scroll cue ground the photograph.
- Destination cards: portrait/landscape photography with a tiny Japanese annotation, restrained English name and poetic description. A round heart control has a 44px touch target, accessible name, aria-pressed state, and clear saved appearance.
- Explore filters: All places, Nature & quiet, City wanderings, and Traditions. Filter the real destination collection without navigation or a backend.
- Dream board: a lightly tinted sage surface with a personal note, live saved count, and a responsive collection of photo keepsakes. Begin honestly empty with an invitation to save. Saving/removing updates immediately and persists under a versioned localStorage key. Validate stored values; gracefully explain when browser storage is unavailable.
- Listening nook: a small personal soundtrack moment with an explicit play button, the song and artist named clearly, and the official music provider's embedded playback controls. No soundtrack file is downloaded or redistributed. Only load the official provider's player after the visitor asks to listen; autoplay may begin only from that deliberate action. Include a clear way to stop playback and a labeled iframe. Keep this section visually quieter than Japan photography.
- Motivation: spacious blush panel, a small floral/sun detail, one original quote about dreams, patience, or travel, and a functional Another little reminder button. Rotate quotes without immediate repetition, and announce changes accessibly.
- Footer: a small brand signature, a gentle encouragement, a back-to-top link, and photo credits in an accessible dialog.
- Buttons: forest green, rounded 6–8px, comfortable padding; secondary text links with a fine arrow. Prefer restrained corners to oversized pill-shaped containers.
- Accessible interactions: semantic landmarks and heading order, visible focus outlines, keyboard access, honest labels, live save feedback, a skip link, and native dialog keyboard behavior.
- Theme interaction: start with the visitor's system color preference, preserve any manual light/dark choice, update the document color scheme immediately, and announce the switch in the toggle's accessible name.

## Motion

Use small 180–300ms transitions for controls and 650–900ms entry animation for hero text. Photograph hover zoom is at most 1.035. Scroll smoothly between sections. No autoplay carousels, heavy parallax, continuous floating elements, or mandatory animation. Respect prefers-reduced-motion by disabling animation, transforms, and smooth scrolling.

## Responsive layouts

- Desktop, 1100px and up: full navigation, panoramic hero, five destination cards across, horizontal heading/filter row, three-column dream board.
- Tablet, 700–1099px: slightly smaller typography, three-column gallery, two-column dream board, compact navigation.
- Phone, below 700px: compact masthead and accessible menu, hero text aligned to the left with a carefully positioned photograph, stacked section introduction and wrapping filters, two-column gallery with the countryside card spanning the row, one-column dream board. At very narrow widths use a one-column gallery.
- Never depend on hover. Keep touch controls at least 44px, prevent horizontal overflow, and preserve useful photograph heights.

## Validation

Run TypeScript and a production build. Check desktop and mobile appearance, actual image loading, filters, saving/removing, reload persistence, corrupt/unavailable localStorage, quote changes, keyboard menu/dialog controls, and reduced-motion behavior. Keep the local preview available and report its URL. Distinguish completed checks from anything the environment could not verify.
