<!-- Design review, Lighthouse results, open items, pre-launch checklist and the Polish strings to check,
     for the Kowalczyk's Corner Bakery demo. Last changed: 2026-12-04 -->

# Review: Kowalczyk's Corner Bakery (demo)

Built 2026-12-04 on branch `demo-kowalczyk-bakery`. Not deployed, so there is no preview link yet:
run `npm run build && npm run preview` in this folder to see it. Screenshots of every page in both
languages at 375, 768 and 1440 px are in [`review/`](review/) (`home-375.webp`, `pl-menu-1440.webp`, …).

## Round 2: two first-screen directions (2026-12-05)

Dawid's feedback on round 1: it still looked AI-made (Fraunces with one red italic word per heading on
cream, Figtree, an eyebrow label over every heading, rounded sliding sections with soft shadows, pills).
Two clearly different first screens, mocked up with the real copy in both languages. Screenshots at 375
and 1440 px, English and Polish, in [`review/directions/`](review/directions/).

- **A · Shop sign** (`a-shop-sign-*`): Alfa Slab One, a wood-type poster slab, with Vollkorn for text.
  One huge red "Paczki," over the rest of the line, a solid red Fat Tuesday bar, a flat awning, an info
  board split by thick rules, rectangle buttons. Sturdy and classic, but slab-plus-awning drifts toward
  a generic diner sign.
- **B · Menu board + wycinanki** (`b-menu-board-wycinanki-*`): Big Shoulders (a condensed face made for
  Chicago) with Alegreya for text. A red paper-cut **wycinanki** border drawn in SVG (Polish folk
  paper-cutting, the Kraków link) as the one signature; the hero is a solid red menu board with PACZKI /
  BABKA / RYE stacked huge against small prices, beside a receipt-style address and hours list.
  **Chosen:** more specific to this bakery, more contrast, red as a solid block.

Both fonts checked for every Polish letter (ą ć ę ł ń ó ś ź ż and capitals) before use; Rye was
dropped because it lacks ą ć ę ś ź ż.

## Round 1 (superseded)

## The design idea (standard 5.2)

- **Three words:** warm, trusted, handmade (from the brief: warm and friendly, classic and trusted, rustic
  and handmade).
- **Palette:** Teresa's own colors, unchanged: red **#b3202a** (the awning) and cream **#f4e9d8** (the
  bakery boxes), plus paper #fbf6ee, ink #2a1c16 and muted #6a5244. Mostly light: cream and paper
  sections alternate; red is kept for the Fat Tuesday section, buttons, accents and the footer. No pink.
  Contrast: red on cream 5.5:1, cream on red 5.5:1, ink on cream 13.7:1, muted on cream 6.0:1.
- **Type:** Fraunces (soft, old-style serif: classic but hand-made) for headings, with its red italic
  for one word per heading ("baked *fresh* every morning"); Figtree for reading. Both OFL, self-hosted,
  full Polish diacritics.
- **Hero:** under the awning, "Paczki, babka and rye, baked fresh every morning." with **Order online**
  (Square) first and **Call** second, then address and hours; next to it (below on a phone) a collage of
  the paczki trays, the awning and the bread shelf.
- **Signature detail:** the **red-and-cream striped awning with its scalloped edge** across the top of
  every page, drawn in CSS like the one over the shop door. It drops in slightly on load. The favicon
  and home-screen icon are the same awning over a red door.

How it differs from dawidapps.dev: light instead of dark-first; a serif with soft, rounded letters
instead of a grotesque; square-ish buttons instead of pills; red used as a brand color, not an
accent; a printed-menu price list with dotted leaders; and the awning.

## Design review scores (standard 5.5)

Scored honestly on the screenshots in `review/`, all pages, both languages. Everything below 4 is
blocked on content only the client can give (photos); the layout is built around those photos and
is ready for them.

| Check | Score | Notes |
| --- | --- | --- |
| First five seconds | 4 | On a phone: the name, "Polish bakery · Des Plaines · since 2012", the heading, Order online (also in the header), Call, address and hours are all on the first screen at 375 × 740. Not a 5 until a real paczki photo is in the hero. |
| Photos | **2** | **No real photos exist in the demo.** Each of the 14 slots is a placeholder naming the exact shot and crop (e.g. "4:5 portrait · Trays of fresh paczki on the bakery counter, close up"). Can't be fixed by code: needs Dawid's visit shots and Ania's photos. Expect 4 to 5 once they're in, because the layout is photo-led (big hero collage, 4:5 food cards, full-width shop photo). |
| Type | 4 | Big, tight Fraunces headings with clear hierarchy; body 17 to 19 px; balanced headings, no one-word orphans seen. Polish headings run a line longer on a phone ("Pączki, babka i chleb żytni…" is 4 lines at 375). |
| Space and alignment | 4 | Consistent section padding and 76rem column; photo pairs fixed to line up after the first review pass. The mobile footer is long (it repeats the full hours). |
| Colour | 5 | The client's exact red and cream, contrast passes everywhere (Lighthouse accessibility 100), red sections used with purpose (Fat Tuesday, footer). |
| Not AI-looking | 4 | Checked against standard 5.4b after it was added (see below). Left-aligned hero, no pill badge, no gradient text, no icons or emoji, no stats strip, no card grid of identical icons. Sections are built differently: split hero with collage, red Fat Tuesday split, a printed price card, a story split, a full-bleed photo, a door-sign hours block. Rise/fade only on page headings, the Fat Tuesday heading and its photos. Not 5 until real photos replace the placeholders, which are the most "template" thing on the page now. |
| Personality | 4 | The awning, the price card with its red inner frame, the door-sign hours and the red italic accents make it a bakery's site, not a template. With placeholders it still reads a bit "waiting for content". |
| Details | 4 | Custom focus ring, hover on every link (rolling button labels, moving arrows, photo zoom), rising page headings, awning favicon, 1200×630 preview image, bilingual 404. Not 5: the preview image is type-only; the standard wants the name on one of their photos. |
| The owner | 3 | With her own food photos, Teresa would send this link proudly. With striped placeholders she wouldn't yet. |

Fixed during the review: hero heading too big on desktop (buttons were below the fold at 1440 × 900);
header wrapping on phones; address and hours moved onto the phone's first screen; horizontal overflow at
768 px (footer) and 320 px (Polish menu price); price parts wrapping onto a line starting with "·";
"Fat Tuesday · Tuesday, …" repeating itself; photo pairs not lining up; phone numbers splitting across
lines; layout shift from fonts on the English home page (0.116 → 0, fixed by preloading the two fonts the
first screen needs).

### Second pass: standard 5.4b "It must not look AI-made"

Added to the standard during this build (commit a42ec37). What I reworked against it:

- **Stats strip removed.** The About page had "Kraków / 2012 / 4 AM" set large in a row. Now the
  4 AM line sits beside a tall photo of the bread shelf, then one photo runs edge to edge.
- **Sections no longer all built the same way** (eyebrow, rising heading, "see more", grid). The home
  page now goes: split hero with collage → red Fat Tuesday split → **a price card set like the printed
  one by the till** (thin red inner frame, dotted leaders, every item and price) beside two staggered
  photos → story split → **one photo edge to edge** → **hours set like the sign on the shop door**
  (ink border, red offset shadow) beside the address.
- **Menu page:** the four identical photo cards are now a staggered layout with mixed crops.
- **Less motion:** words rise only in each page's h1 and the Fat Tuesday heading; only the Fat
  Tuesday photos fade up. Everything else is still.
- **Copy:** removed headings that could belong to any business ("Taste it for yourself.", "See
  something you like?", "Made fresh every morning.", "Come see the counter.") and the invented-sounding
  cake line ("we'll talk it through"). They're replaced with facts: "Open Tue–Sat 6 AM – 2 PM.", "Order
  online for pickup, Tuesday to Saturday, 6:30 AM – 1:30 PM.", "Baked fresh every morning. Teresa
  starts at 4 AM." None of the banned words; no em dashes in the copy.
- **Already fine:** no gradients, glow, glass, emoji, icon sets, hover lift, stock or AI images, or
  invented reviews or counts.

## Lighthouse (mobile, built site)

Lighthouse 13.7 on `npm run preview`, every page:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/about` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/menu` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/gallery` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/contact` | 100 | 100 | 100 | 66* | 0.8 s | 0.03 |
| `/privacy` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/404` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/o-nas` | 100 | 100 | 100 | 66* | 0.8 s | 0.001 |
| `/pl/menu` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/galeria` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/kontakt` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/prywatnosc` | 100 | 100 | 100 | 66* | 0.8 s | 0 |

\* The only failing SEO audit is "Page is blocked from indexing": the `noindex` that demo sites must have
(standard 15). A copy built with `"demo": false` scores **SEO 100** on `/` and `/pl/menu`. Performance
will drop a little once real photos are added; the hero photos are already marked `eager` +
`fetchpriority="high"` and everything else lazy-loads.

## Other checks

- **No JavaScript:** the build ships zero `<script>` tags and zero `.js` files. Every page was loaded
  with JavaScript turned off: all content visible, links work, the form is a plain POST to Formspree.
- **Security headers:** `public/_headers` is unchanged from the starter (identical to the standard 7
  policy). Every page was loaded with those headers applied: no CSP errors, no blocked or failed
  requests, no console errors. No inline scripts, so no hashes needed.
- **Privacy:** fonts self-hosted, no analytics, no map embed (the address links to Google Maps
  directions), no third-party requests at all.
- **Languages:** `<html lang="en">` / `<html lang="pl">`, `hreflang` en, pl and x-default on every
  page, the sitemap lists both languages with alternates, EN | PL switch in the header links to the same
  page in the other language.
- **Demo rules:** "Demo site by Dawid Pankiewicz. Not a real business." in the footer of every page (in
  English, with a Polish translation under it on Polish pages), `noindex` on every page, no
  LocalBusiness structured data (it only renders when `"demo": false`), invented contact details exactly
  as in BRIEF.md.
- **`npm audit`:** 0 vulnerabilities.

## What I'd still improve

1. **Real photos** (the big one): Dawid's 14 visit shots and Ania's ~30, cropped to the placeholders.
2. A preview image (`og.png`) with the business name over the best paczki photo, once there is one.
3. The mobile footer repeats the full week of hours; with photos in, consider a one-line summary there.
4. A static map image on the Visit page (made once, self-hosted) would help people picture the corner.
5. Test on a real phone through a Cloudflare preview link (not possible from here).

## Questions for Dawid (all at once)

1. **Gallery isn't in the quote.** The brief lists a Gallery page, but the agreed $550 is base +
   Order online + Polish; the standard prices a gallery at $50 extra. I built it because the build
   request asked for it. For a real client: include it free, or quote it?
2. **"Pączki" on English pages?** English pages say "Paczki", "Chrusciki", "Kolaczki" (the brief's
   spelling); Polish pages use pączki, chruściki, kołaczki. Show "pączki" on English pages too?
3. **Fat Tuesday in Polish.** I used "Ostatki" ("Ostatki: otwieramy o 5:00"). In Chicago many people
   say "Pączki Day", and in Poland the pączki day is Tłusty Czwartek, which could confuse older
   customers. Keep "Ostatki", or say e.g. "Ostatki (Fat Tuesday)"?
4. **Ty or Państwo?** The Polish copy speaks to the reader as "ty" ("Zamów", "Odwiedź nas albo
   napisz"). For older customers, the formal "Państwo" might feel more respectful. Your call with Ania.
5. **When do Fat Tuesday pre-orders open on Square?** The brief says "open ahead"; the site says "order
   online ahead of the day" without a date. A date would be clearer.
6. **Links:** the Facebook page URL and the Google Business Profile review link (both empty; the footer
   shows them automatically once set in `site.json`).
7. **Prices in Polish** are written "2,25 $" (Polish number style). Some Polish-American shops write
   "$2.25" on Polish pages too; which does Teresa use on her signs?

## Pre-launch checklist (standard 11.7)

| Item | Status | Why |
| --- | --- | --- |
| No `TODO`, lorem ipsum or placeholder images | **Open** | 15 TODOs in `site.json`: 14 photos and the Formspree id. (`Photo.astro` and `global.css` also match the grep because they *detect* placeholders; they stay.) No lorem ipsum anywhere. |
| Contact form sends a test message | **Open** | `formspreeId` is a clear TODO for Dawid's own Formspree test form. The form posts correctly (checked the markup, `_gotcha`, `_subject`, no-JS). |
| Phone link dials, address opens directions, every link works | Done (here) | `tel:+18475550148`, Google Maps directions link, every internal link in both languages loads (checked with no failed requests). The Square URL is the brief's sandbox link and wasn't opened. Recheck on a real phone. |
| Design review scores 4+ on every line | **Open** | Photos 2 and The owner 3, both waiting on real photos. Every other line (including Not AI-looking) is 4 or 5. Screenshots in `review/`. |
| Lighthouse targets met on mobile | Done, except SEO | 100/100/100 on every page, LCP 0.8 s, CLS ≤ 0.03. SEO 66 only because of the required demo `noindex`; 100 without it. Re-run after photos go in. |
| No horizontal scroll at 320px; checked on a real phone | Half done | No overflow on any page at 320 px (checked in both languages). Real phone not checked: needs a preview link. |
| Favicon, link preview image, 404 page, Privacy page | Done | Awning favicon + apple-touch icon, `og.png` (type-only for now), bilingual 404, Privacy in both languages. |
| Security headers present | Done (file) | `public/_headers` intact and tested in the browser; check the real response headers on the Cloudflare preview. |
| Sitemap, robots.txt, structured data valid | Done for a demo | Sitemap with hreflang alternates, robots.txt. No structured data on purpose (demo). For a real launch, set `"demo": false` and run the Bakery JSON-LD through Google's Rich Results Test. |
| `npm audit` clean of high/critical | Done | 0 vulnerabilities. |
| Photos stripped of location data | Open | No photos yet; README explains how when they're added. |

## Every Polish string, for Dawid (and Ania) to check

From `src/content/pl.json` unless noted. "␣" marks a non-breaking space (keeps "na świeżo" together).
Placeholders like `{time}` are filled in from `site.json`. Also generated by code (no file to edit):
dates "9 lutego 2027" and "9 lut", hours "wt.–sob. 6:00–14:00" and "6:00–14:00", prices "2,25 $ za
sztukę · 24 $ za tuzin", "14 $", "6,50 $", "12 $ za funt".

| # | Key (pl.json) | Polish | English |
| --- | --- | --- | --- |
| 1 | `langName` | Polski | English |
| 2 | `skip` | Przejdź do treści | Skip to content |
| 3 | `nav.label` | Menu główne | Main |
| 4 | `nav.menu` | Menu | Menu |
| 5 | `nav.about` | O nas | About |
| 6 | `nav.gallery` | Galeria | Gallery |
| 7 | `nav.contact` | Kontakt | Visit |
| 8 | `nav.order` | Zamów online | Order online |
| 9 | `nav.orderShort` | Zamów | Order |
| 10 | `nav.call` | Zadzwoń | Call |
| 11 | `nav.langLabel` | Język | Language |
| 12 | `nav.home` | Kowalczyk's Corner Bakery, strona główna | Kowalczyk's Corner Bakery, home page |
| 13 | `category` | Polska piekarnia | Polish bakery |
| 14 | `announcement` | Ostatki: otwieramy o {time}. Zamów pączki online | Fat Tuesday: we open at {time}. Pre-order your paczki online |
| 15 | `days` | Niedziela, Poniedziałek, Wtorek, Środa, Czwartek, Piątek, Sobota | Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| 16 | `daysShort` | niedz., pon., wt., śr., czw., pt., sob. | Sun, Mon, Tue, Wed, Thu, Fri, Sat |
| 17 | `closed` | Nieczynne | Closed |
| 18 | `daysGen` | niedzieli, poniedziałku, wtorku, środy, czwartku, piątku, soboty | Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| 19 | `pickupDays` | od {from} do {to}, {time} | {from} to {to}, {time} |
| 20 | `units.each` | za sztukę | each |
| 21 | `units.dozen` | za tuzin | a dozen |
| 22 | `units.box` | za pudełko | a box |
| 23 | `units.lb` | za funt | /lb |
| 24 | `units.call` | Cena do ustalenia telefonicznie | Call for price |
| 25 | `flavorsLabel` | Do wyboru | Flavors |
| 26 | `flavors.rose` | z różą | rose |
| 27 | `flavors.custard` | z budyniem | custard |
| 28 | `flavors.prune` | z powidłami śliwkowymi | prune |
| 29 | `flavors.raspberry` | z malinami | raspberry |
| 30 | `flavors.apricot` | z morelą | apricot |
| 31 | `items.paczki` | Pączki | Paczki |
| 32 | `items.babka` | Babka | Babka |
| 33 | `items.chrusciki` | Chruściki | Chrusciki |
| 34 | `items.rye` | Chleb żytni | Rye bread |
| 35 | `items.kolaczki` | Kołaczki | Kolaczki |
| 36 | `items.cakes` | Torty na przyjęcia, na zamówienie | Custom cakes for parties |
| 37 | `photoNeeded` | Potrzebne zdjęcie | Photo needed |
| 38 | `home.title` | {name} · polska piekarnia w Des Plaines | {name} · Polish bakery in Des Plaines, IL |
| 39 | `home.description` | Pączki, babka, chruściki i chleb żytni, pieczone na świeżo każdego ranka w Des Plaines od 2012 roku. Zamów online z odbiorem, od wtorku do soboty. | Paczki, babka, chrusciki and rye bread, baked fresh every morning in Des Plaines since 2012. Order online for pickup, Tuesday to Saturday. |
| 40 | `home.eyebrow` | Polska piekarnia · {city} · od {since} roku | Polish bakery · {city} · since {since} |
| 41 | `home.heading` | Pączki, babka i chleb żytni, pieczone *na␣świeżo* każdego ranka. | Paczki, babka and rye, baked *fresh* every morning. |
| 42 | `home.intro` | Teresa nauczyła się piec w piekarni swoich rodziców w Krakowie. Od 2012 roku piecze tu według tych samych przepisów, a pracę zaczyna o 4 rano. | Teresa learned to bake in her parents' bakery in Kraków. Same recipes here since 2012, and the baking starts at 4 AM. |
| 43 | `home.callCta` | Zadzwoń: {phone} | Call {phone} |
| 44 | `home.openLabel` | Otwarte | Open |
| 45 | `home.pickup` | Zamówienia online tylko z odbiorem w piekarni, {pickup}. | Online orders are for pickup, {pickup}. |
| 46 | `home.fat.eyebrow` | Ostatki · {date} | Fat Tuesday · {date} |
| 47 | `home.fat.heading` | Zamów *pączki* wcześniej. | Pre-order your *paczki*. |
| 48 | `home.fat.body` | W ostatki otwieramy wcześniej, o {time}. Zamów online przed tym dniem i odbierz pączki przy ladzie. | On Fat Tuesday we open early, at {time}. Order online ahead of the day, then pick them up at the counter. |
| 49 | `home.fat.cta` | Zamów online | Pre-order online |
| 50 | `home.fat.call` | Albo zadzwoń: {phone} | Or call {phone} |
| 51 | `home.favorites.heading` | Z naszej lady | From the counter |
| 52 | `home.favorites.sub` | Wszystko pieczemy na świeżo każdego ranka. Teresa zaczyna o 4:00. | Baked fresh every morning. Teresa starts at 4 AM. |
| 53 | `home.favorites.link` | Zobacz całe menu | See the full menu |
| 54 | `home.story.eyebrow` | Od 2012 roku | Since 2012 |
| 55 | `home.story.statement` | Rodzice Teresy otworzyli piekarnię w Krakowie. Tam nauczyła się piec i te *same przepisy* przywiozła do Des Plaines. | Teresa's parents opened a bakery in Kraków. She learned there, and brought the *same recipes* to Des Plaines. |
| 56 | `home.story.link` | Poznaj naszą historię | Read our story |
| 57 | `home.gallery.label` | Zajrzyj do środka | A look inside |
| 58 | `home.gallery.link` | Więcej zdjęć | See more photos |
| 59 | `home.visit.eyebrow` | Odwiedź nas | Visit |
| 60 | `home.visit.heading` | Zapraszamy do *Des Plaines*. | Find us in *Des Plaines*. |
| 61 | `home.visit.directions` | Jak dojechać | Get directions |
| 62 | `home.visit.hoursHeading` | Godziny otwarcia | Hours |
| 63 | `home.visit.fatNote` | Ostatki, {date}: otwarte od {time}. | Fat Tuesday, {date}: open from {time}. |
| 64 | `about.title` | O nas | Our story |
| 65 | `about.description` | Jak powstała Kowalczyk's Corner Bakery: Teresa nauczyła się piec w piekarni rodziców w Krakowie, a w 2012 roku otworzyła piekarnię w Des Plaines z tymi samymi przepisami. | How Kowalczyk's Corner Bakery began: Teresa learned to bake in her parents' bakery in Kraków, and opened in Des Plaines in 2012 with the same recipes. |
| 66 | `about.eyebrow` | Nasza historia · od {since} roku | Our story · since {since} |
| 67 | `about.heading` | Z *Krakowa* do Des Plaines. | From *Kraków* to Des Plaines. |
| 68 | `about.p1` | Rodzice Teresy otworzyli piekarnię w Krakowie. To tam Teresa nauczyła się piec. | Teresa's parents opened a bakery in Kraków. That's where Teresa learned to bake. |
| 69 | `about.p2` | W 2012 roku otworzyła Kowalczyk's Corner Bakery w Des Plaines, z tymi samymi przepisami. | In 2012 she opened Kowalczyk's Corner Bakery here in Des Plaines, with the same recipes. |
| 70 | `about.statement` | Wszystko pieczemy na świeżo każdego ranka. Teresa zaczyna o *4 rano*. | Everything is made fresh every morning. Teresa starts baking at *4 AM*. |
| 71 | `about.ctaHeading` | Otwarte: {hours}. | Open {hours}. |
| 72 | `about.ctaBody` | Zamów online z odbiorem albo przyjdź do nas. | Order online for pickup, or come by the counter. |
| 73 | `menu.title` | Menu i ceny | Menu & prices |
| 74 | `menu.description` | Menu Kowalczyk's Corner Bakery z cenami: pączki, babka, chruściki, chleb żytni, kołaczki i torty na przyjęcia. Des Plaines, IL. | The Kowalczyk's Corner Bakery menu with prices: paczki, babka, chrusciki, rye bread, kolaczki and custom party cakes. Des Plaines, IL. |
| 75 | `menu.eyebrow` | Menu | Menu |
| 76 | `menu.heading` | Menu i *ceny*. | Menu & *prices*. |
| 77 | `menu.intro` | Wszystko pieczemy na świeżo każdego ranka. Zamów online z odbiorem w piekarni albo zadzwoń. | Everything is baked fresh every morning. Order online for pickup, or give us a call. |
| 78 | `menu.pickupLabel` | Odbiór zamówień | Pickup times |
| 79 | `menu.cakesCta` | Zadzwoń: {phone} | Call {phone} |
| 80 | `menu.note` | Ceny w dolarach amerykańskich. | Prices in US dollars. |
| 81 | `gallery.title` | Galeria | Gallery |
| 82 | `gallery.description` | Zdjęcia z Kowalczyk's Corner Bakery w Des Plaines: lada, świeże pączki, babka, chleb żytni i więcej. | Photos from Kowalczyk's Corner Bakery in Des Plaines: the counter, fresh paczki, babka, rye bread and more. |
| 83 | `gallery.eyebrow` | Galeria | Gallery |
| 84 | `gallery.heading` | Tak wygląda nasza *piekarnia*. | A look around the *bakery*. |
| 85 | `gallery.intro` | Lada, półka z chlebem i poranne tace. | The counter, the bread shelf and the morning's trays. |
| 86 | `gallery.cta` | Zamów online z odbiorem w piekarni, {pickup}. | Order online for pickup, {pickup}. |
| 87 | `contact.title` | Kontakt i dojazd | Visit & contact |
| 88 | `contact.description` | Godziny otwarcia, adres i telefon Kowalczyk's Corner Bakery, 100 Example Street, Des Plaines, IL. Otwarte od wtorku do soboty, 6:00–14:00. | Hours, address and phone for Kowalczyk's Corner Bakery, 100 Example Street, Des Plaines, IL. Open Tuesday to Saturday, 6 AM to 2 PM. |
| 89 | `contact.eyebrow` | Kontakt i dojazd | Visit & contact |
| 90 | `contact.heading` | Odwiedź nas albo napisz *wiadomość*. | Come by, or send us a *message*. |
| 91 | `contact.hoursHeading` | Godziny otwarcia | Hours |
| 92 | `contact.whereHeading` | Adres | Where |
| 93 | `contact.callHeading` | Telefon | Phone |
| 94 | `contact.emailHeading` | E-mail | Email |
| 95 | `contact.orderHeading` | Zamówienia online | Order online |
| 96 | `contact.orderBody` | Tylko z odbiorem w piekarni, {pickup}. | Pickup only, {pickup}. |
| 97 | `contact.formHeading` | Napisz do nas | Send a message |
| 98 | `contact.formIntro` | Odpowiemy najszybciej, jak to możliwe. Sprawa pilna? Zadzwoń: {phone}. | We'll get back to you soon. In a hurry? Call {phone}. |
| 99 | `contact.directions` | Jak dojechać | Get directions |
| 100 | `form.subject` | Nowa wiadomość ze strony {name} (wersja polska) | New message from the {name} website |
| 101 | `form.name` | Imię | Name |
| 102 | `form.email` | E-mail | Email |
| 103 | `form.message` | Wiadomość | Message |
| 104 | `form.send` | Wyślij wiadomość | Send message |
| 105 | `form.note` | Używamy tych danych tylko po to, żeby odpowiedzieć. | Only used to reply to you. |
| 106 | `form.privacy` | Prywatność | Privacy |
| 107 | `privacy.title` | Prywatność | Privacy |
| 108 | `privacy.description` | Jakie dane zbiera strona Kowalczyk's Corner Bakery i jak poprosić o ich usunięcie. | What the Kowalczyk's Corner Bakery website collects and how to have it deleted. |
| 109 | `privacy.eyebrow` | Prywatność | Privacy |
| 110 | `privacy.heading` | Jakie dane zbiera ta *strona*. | What this site *collects*. |
| 111 | `privacy.updated` | Ostatnia aktualizacja: 4 grudnia 2026 r. | Last updated December 4, 2026. |
| 112 | `privacy.sections[0].h` | Formularz kontaktowy | The contact form |
| 113 | `privacy.sections[0].p` | Gdy wysyłasz formularz, otrzymujemy Twoje imię, adres e-mail i wiadomość. Trafiają one przez Formspree, serwis do obsługi formularzy, na naszą skrzynkę e-mail. Używamy ich tylko do odpowiedzi i usuwamy je na Twoją prośbę. | When you send the form, we get your name, email and message. It goes through Formspree, a form service, to our email. We use it only to reply to you, and delete it when you ask. |
| 114 | `privacy.sections[1].h` | Zamówienia online | Online orders |
| 115 | `privacy.sections[1].p` | Zamówienia składa się w Square Online, na stronie firmy Square. To, co tam wpisujesz, podlega polityce prywatności Square. | Orders go through Square Online, on Square's own site. Square's privacy policy covers what you enter there. |
| 116 | `privacy.sections[2].h` | Odwiedzanie strony | Visiting the site |
| 117 | `privacy.sections[2].p` | Strona nie używa plików cookie ani narzędzi śledzących. Działa na serwerach Cloudflare, który przechowuje standardowe logi serwera (np. adresy IP), aby strona działała i była chroniona. | The site doesn't use cookies or tracking. It's hosted on Cloudflare, which keeps standard server logs (such as IP addresses) to run and protect the site. |
| 118 | `privacy.questionsHeading` | Pytania | Questions |
| 119 | `privacy.questions` | Napisz na adres {email}, aby zapytać, jakie dane mamy, albo poprosić o ich usunięcie. | Email {email} to ask what we have or to have it deleted. |
| 120 | `notFound.title` | Nie ma takiej strony | Page not found |
| 121 | `notFound.heading` | Nie ma takiej *strony*. | That page isn't *here*. |
| 122 | `notFound.body` | Może została przeniesiona. Menu, godziny otwarcia i zamówienia online są o jedno kliknięcie stąd. | It may have moved. The menu, hours and online ordering are one click away. |
| 123 | `notFound.home` | Wróć na stronę główną | Back to the home page |
| 124 | `footer.findUs` | Gdzie jesteśmy | Find us |
| 125 | `footer.hours` | Godziny otwarcia | Hours |
| 126 | `footer.more` | Więcej | More |
| 127 | `footer.review` | Wystaw opinię | Leave a review |
| 128 | `footer.demo` | Strona demonstracyjna Dawida Pankiewicza. To nie jest prawdziwa firma. | Demo site by Dawid Pankiewicz. Not a real business. |
| 129 | `site.json photos.paczkiTrays.alt.pl` | Tace ze świeżymi pączkami na ladzie, z bliska | Trays of fresh paczki on the bakery counter, close up |
| 130 | `site.json photos.awning.alt.pl` | Czerwona markiza nad wejściem do piekarni | The red awning over the bakery's front door |
| 131 | `site.json photos.breadShelf.alt.pl` | Bochenki żytniego chleba na półce | Rye loaves lined up on the bread shelf |
| 132 | `site.json photos.paczkiBox.alt.pl` | Tuzin pączków w otwartym kremowym pudełku, z góry | A dozen paczki in an open cream bakery box, from above |
| 133 | `site.json photos.paczkiCut.alt.pl` | Pączek z malinami przekrojony na pół | A raspberry paczek cut in half, filling showing |
| 134 | `site.json photos.babka.alt.pl` | Cała babka na desce, z jednym odkrojonym kawałkiem | A whole babka on a board, one slice cut |
| 135 | `site.json photos.chrusciki.alt.pl` | Chruściki posypane cukrem pudrem w kremowym pudełku | Chrusciki dusted with powdered sugar in a cream box |
| 136 | `site.json photos.rye.alt.pl` | Bochenek chleba żytniego na ladzie, skórka z bliska | A rye loaf on the counter, crust close up |
| 137 | `site.json photos.kolaczki.alt.pl` | Kołaczki na tacy, z góry | Kolaczki on a tray, from above |
| 138 | `site.json photos.cake.alt.pl` | Gotowy tort na przyjęcie, na zamówienie, w całości | A finished party cake, a custom order, whole |
| 139 | `site.json photos.counter.alt.pl` | Witryna przy ladzie rano, wszystkie tace pełne | The counter display case in the morning, every tray full |
| 140 | `site.json photos.front.alt.pl` | Piekarnia z drugiej strony ulicy: czerwona markiza i witryna | The bakery from across the street, red awning and window, wide |
| 141 | `site.json photos.boxes.alt.pl` | Kremowe pudełka ułożone przy kasie | Cream bakery boxes stacked by the till |
| 142 | `site.json photos.breadWide.alt.pl` | Pełna półka z chlebem, wcześnie rano | The full bread shelf, wide, first thing in the morning |
| 143 | `Photo.astro` crop label | poziome | landscape |
| 144 | `Photo.astro` crop label | pionowe | portrait |
| 145 | `Photo.astro` crop label | kwadrat | square |
| 146 | `Header.astro` language link | Polski | English |
| 147 | `Footer.astro` | od {since} | since {since} |
