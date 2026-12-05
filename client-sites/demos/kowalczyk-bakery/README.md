<!-- Kowalczyk's Corner Bakery demo site: what it is, how to run it, how to change common things.
     Last changed: 2026-12-05 -->

# Kowalczyk's Corner Bakery (demo)

**A practice site for a made-up business.** Kowalczyk's Corner Bakery does not exist; every address,
phone number and email on it is invented (`BRIEF.md`, standard section 15). Every page says so in the
footer, and every page has `noindex`.

A small Polish bakery website in English and Polish: home, about, menu with prices, gallery, visit &
contact (with a Formspree form), privacy and 404. Astro (static), Tailwind CSS, and one 2 KB script
(`public/site.js`) for the menu's floating photos and the highlighter; every page works without it. Built from `client-sites/starter`.

- English at `/`, Polish at `/pl` (`/pl/o-nas`, `/pl/menu`, `/pl/galeria`, `/pl/kontakt`, `/pl/prywatnosc`)
- Design notes and client notes: `CLAUDE.md`. Design review, Lighthouse and the open checklist: `REVIEW.md`.
- Screenshots of every page: `review/`.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, address, hours, prices, Square link, Fat Tuesday date | `src/content/site.json` |
| English words | `src/content/en.json` |
| Polish words | `src/content/pl.json` (same keys as `en.json`) |
| Turn off the Fat Tuesday banner and section after Feb 9 | `site.json` → `"fatTuesday": { "show": false }` |
| A photo | put the WebP in `public/images/`, set its `src` in `site.json` → `photos` (see below) |
| Contact form | `site.json` → `formspreeId` (the part after `/f/` in the Formspree form URL) |
| Colors and fonts | `src/styles/global.css` (`@theme`), font imports in `src/layouts/Base.astro` |
| Page layouts | `src/views/*.astro` (one per page, shared by both languages) |
| A new page | `src/views/`, a route file in `src/pages/` and `src/pages/pl/`, and the route map in `src/lib/site.ts` (the sitemap and EN \| PL switch read it) |
| Security headers | `public/_headers` |
| Highlighted words | put `[[...]]` around a word or two in `en.json` / `pl.json` |
| Pre-order FAQ | `contact.faq` in `en.json` / `pl.json` (only facts Teresa gave) |

## Photos

Every photo slot shows a plain framed placeholder naming the exact shot and crop it needs (for example
"Photo needed · 4:5 portrait · Trays of fresh paczki on the bakery counter, close up"). To fill one:

1. Pick the shot from Dawid's visit photos or Ania's (never photos of Teresa).
2. Crop it to the ratio on the placeholder, resize to the `w` × `h` in `site.json` (about 1600 px wide),
   save as WebP, and strip location data (`exiftool -all= photo.webp`, or export without metadata).
3. Save it in `public/images/` and set `"src": "/images/<name>.webp"` for that photo in `site.json`.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # builds to dist/
npm run preview   # serves dist/ to check the real build
npm run check     # lists any TODO left in src/
```

Deploying, domains and uptime alerts work as in the starter README (`client-sites/starter/README.md`).
This demo is not deployed.

## Fonts

Big Shoulders (headings, prices, buttons) and Alegreya (text), both SIL Open Font License,
self-hosted through `@fontsource-variable` (no requests to Google). Both have every Polish letter.
