<!-- Design review, Lighthouse results, open items, pre-launch checklist and the Polish strings to check,
     for the Kowalczyk's Corner Bakery demo. Last changed: 2026-12-07 -->

# Review: Kowalczyk's Corner Bakery (demo)

Branch `demo-kowalczyk-bakery`. Not deployed: run `npm install && npm run build && npm run preview` in
this folder. Screenshots of every page in both languages at 375, 768 and 1440 px are in
[`review/`](review/). The newest round is first; earlier rounds are kept below for the record.

## Round 4 (2026-12-07): stripped down

**Why.** Relayed from Dawid's main session: round 3 still looked AI-made, "a costume" of ten
retro-bakery tricks at once. The standard gained section 5.4c (what real store sites do: Lune, Hart
Bageri, Tartine, Levain, Blue Bottle, Graza, Fishwife; checked on `main`, commit 6c841bc). The round-4
brief asked for square buttons and cards; **Dawid chose here to strip down but keep rounded corners**,
and to switch to one plain font family. So corners are modest (10 px buttons and fields, 14 px photos),
not pills, and nothing else is rounded.

**Direction in five lines** (the `client-site-design` skill, step 2):

1. Feel: warm, plain, trusted.
2. Palette: cream #f4e9d8 background, ink #2a1c16 text, awning red #b3202a as the one accent.
3. Type: Schibsted Grotesk, plus IBM Plex Mono for prices and hours.
4. First screen: the paczki trays photo, "Paczki, babka and rye, baked fresh every morning.", the
   hours, one button: Order online (Call as a quiet outline next to it).
5. Signature move: the paper-cut tulip, small, in the logo and once in the footer.

**Removed**

- The wycinanki border (top of every page) and its cream copy in the footer
- Scalloped section edges, the thick section rules, alternating section colors
- The spinning seal, the receipt-tape marquee
- The dotted price leaders, the receipt card, the door-sign hours card, the red menu board
- Hard-shadow "pop" buttons and pill shapes
- The text highlighter ("4 AM"), the scribble link underline
- The image reveal menu (floating photo), the staggered and tilted gallery prints, paper mats
- Every rise or scroll animation, and the script that drove them (`public/site.js`): **zero JavaScript
  again**
- Big Shoulders and Alegreya, condensed all-caps headings, letter-spaced labels over headings
- Fat Tuesday reminders beyond the thin line on the home page and the two FAQ answers (from round 3)

**What's left**

- **One signature:** the paper-cut tulip (from the favicon), small, in the logo and once in the footer.
  The awning red is the only accent color, on cream.
- **One family:** Schibsted Grotesk for everything, IBM Plex Mono for prices, hours and the rare small
  label. Both OFL, self-hosted, and checked for every Polish letter (ą ć ę ł ń ó ś ź ż and capitals).
  Headlines big, in the same voice as the body. No italic accents.
- **Home, 5 sections:** (1) one big photo, then "Paczki, babka and rye, baked fresh every morning.",
  the opening days and hours, the address, **Order online** and **Call**; (2) three things from the
  counter, photo + name + price, "Full menu"; (3) the Kraków story: photo + one sentence + "Our story";
  (4) a wide photo of the counter + "More photos"; (5) address, hours, Directions. Lots of space.
- **Nav:** tulip + name, four plain words (Menu, About, Gallery, Visit), EN / PL.
- **Menu:** every item as photo + name + price, flavors under the paczki, Call for custom cakes.
- **Gallery:** a plain grid, all one shape. **Contact:** address, hours, phone, email, the flat FAQ
  (native `<details>`), the form.
- **Buttons:** a solid red block or a 1px outline, short labels ("Order online", "Call",
  "Directions"). Links: plain underline, red on hover.

**Photos.** No licensed photo source is reachable from this environment (Unsplash and Wikimedia are
blocked), so every photo slot is an **honest grey stand-in at the real shape**, naming the shot and the
crop. The layout is built around photos, not decorations.

**Side by side with a real store site.** The 1440 and 390 px first screens were compared with
hartbageri.com (Hart Bageri). Those comparison images were sent to Dawid in the chat, not committed,
because they show another business's site. Hart is one full-bleed photo with a tiny logo and five nav
words; ours is one big photo (grey for now), one sentence, the hours and two buttons. Ours is not
busier in decoration; it carries a little more text, which a bakery that people call and visit needs.
With a real photo in the hero it should read the same way. (tartinebakery.com refuses automated
browsers, so Hart was the reference.)

**Effect count** (home page, the skill's review step 3): **one** signature move (the tulip mark in the
logo; it appears again once in the footer). Plus plain hovers (underline or color) and the thin Fat
Tuesday line, which is content, not decoration. No borders, patterns, seals, tickers, leaders,
shadows, tilts or motion. Corners are modestly rounded by Dawid's choice; the skill lists "rounded
everything" as a softness tell, so radius is kept to buttons, fields and photos only (no pills, no
cards, no rounded sections).

**Polish letters, rendered:** a test line with ą ć ę ł ń ó ś ź ż and capitals was rendered in the
browser in Schibsted Grotesk and IBM Plex Mono (not only checked in the font files): all correct.

**Design review scores (5.5), round 4, strict**

| Check | Score | Notes |
| --- | --- | --- |
| First five seconds | 4 | On a 390 px phone: the name, what it sells, the opening days and hours, the address, Order online and Call, all on the first screen. Not 5 until the hero is a real photo. |
| Photos | **2** | Grey stand-ins only. The layout now depends on them entirely, as it should. |
| Type | 4 | One family, big tight headlines, calm body, mono for numbers; Polish sets cleanly. |
| Space and alignment | 5 | One column width, generous space, edges line up, nothing cramped. |
| Colour | 4 | Cream with the awning red as the only accent; contrast passes. Quieter than before; the brand red is mostly on buttons and the tulip. |
| Personality | 3 | Honest: with grey boxes and no decoration, very little says "Polish corner bakery" yet except the words, the tulip and the red. Real photos are what will carry it. |
| Not AI-looking | 4 | None of the 5.4b tells; one signature move; plain buttons; no motion. Not 5: a pale page with grey boxes can still read as a wireframe until photos go in. |
| Details | 4 | Focus ring, hover on every link and button, tulip favicon, a new plain preview image, bilingual 404. |
| The owner | 3 | Calm and clear, but Teresa won't be proud of grey boxes. With her photos, this is the version most likely to look like a real bakery's site. |

**Lighthouse (mobile, every page, round 4):** Performance 100, Accessibility 100, Best practices 100,
SEO 66 on all 13 pages (only the demo `noindex`; 100 without it), LCP 0.8 s, CLS 0. No overflow at
320 px on any page. No CSP or console errors with JavaScript on or off (there is none now). All 17
internal links and files return 200.

**Fixed during this round:** the desktop hero didn't fit the first screen (photo now 12:5, headline
two-thirds width); "6 AM – 2 PM" no longer splits; EN / PL now shares the nav row on phones; the menu
grid overflowed at 320 px because "Cena do ustalenia telefonicznie" couldn't wrap.

**What would help most:** real photos, starting with the hero (the paczki trays) and the three counter
items. Nothing else will move Photos, Personality and The owner above 3.

---

## Round 3 (2026-12-05): rounder, softer, less Fat Tuesday

Dawid's feedback, given directly: too much Fat Tuesday everywhere; doesn't like the square boxes;
round everything out and make it nicer; look at other bakery sites.

**Bakery sites looked at.** This environment's network blocks loading other sites, so the research came
from web search summaries, not screenshots. What they agree on: rounded corners and pill shapes are the
norm (one roundup counted pill shapes on about half of the bakery sites it reviewed); soft edges such as
wavy section dividers and slightly tilted photos (a site in Colorlib's list); rounded photos and panels
with hand-drawn touches (Revolution Bakery, Caldense Bakery); sparse layouts with big product photos
(Cadeaux, Lennox's); illustrations and pattern (Sweet Mae's, MARI). Sources:
[Colorlib](https://colorlib.com/wp/bakery-websites-design/),
[ColorWhistle](https://colorwhistle.com/bakery-website-design/),
[Repaint](https://repaint.com/website-examples/bakeries),
[HubSpot](https://blog.hubspot.com/website/bakery-websites),
[Webflow](https://webflow.com/blog/bakery-websites).

**What changed**

- **Fat Tuesday, cut right back.** It was in the banner on every page, a huge "FEB 9" section, both hours
  boxes and the menu page. Now: the slim banner on the **home page only**, and two answers in the
  contact page FAQ (people only see those if they look). After Feb 9, `fatTuesday.show: false` hides
  the banner. The "Pre-order" highlighter went with the section; only "4 AM" is highlighted now.
- **Rounded everything.** Pill buttons (still with the pressed-key edge, now straight down), rounded
  photos (1.25rem), rounded cards (1.75rem): the hero menu board, the receipt, the hours sign, the order
  box, the pickup box, the form fields, the floating menu photo, the gallery prints.
- **Softer edges between sections.** The thick ink rules between sections are gone. Sections now meet
  with a **scalloped edge**, like a doily or the edge of a cake box, cut from each section's own color,
  and cream and paper alternate so the scallops show. Inner rules are a soft tan instead of ink.
- **Small fixes.** The Polish hero label is set as three short lines (it was breaking "OD / 2012 ROKU"
  next to the seal); the wide "look inside" photo now sits rounded inside the page width.

Kept from before: the colors, Big Shoulders and Alegreya, the wycinanki border top and bottom, the
menu board, the receipt, the image reveal menu, the seal, the marquee, the staggered gallery, the FAQ.

**Checks after round 3:** all 13 pages: Performance 100, Accessibility 100, Best practices 100, SEO 66
only because of the demo `noindex`; LCP 0.8 s; CLS 0. No overflow at 320 px. No CSP or console errors
with JavaScript on or off. All 20 internal links and files return 200. Screenshots in `review/` updated.

## Round 2 (2026-12-05): a new look

Dawid's feedback on round 1: **it still looked AI-made.** Fraunces with one red italic word per heading
on cream, Figtree for text, a small red label over nearly every heading, rounded sections sliding over
each other with soft shadows, pill buttons and pill tags, and the same soft friendly treatment
everywhere. Content, pages, Polish, Square ordering and Teresa's colors stay; the look changes.

### Two first-screen directions

Mocked up with the real copy in both languages; screenshots at 375 and 1440 px in
[`review/directions/`](review/directions/).

- **A · Shop sign** (`a-shop-sign-*`): Alfa Slab One, a wood-type poster slab, with Vollkorn for text.
  One huge red "Paczki," over the rest of the line, a solid red Fat Tuesday bar, a flat awning, an info
  board split by thick rules. Sturdy and classic, but slab plus awning drifts toward a generic diner sign.
- **B · Menu board + wycinanki** (`b-menu-board-wycinanki-*`): Big Shoulders (a condensed face made for
  Chicago) with Alegreya for text. A red paper-cut **wycinanki** border drawn in SVG (Polish folk
  paper-cutting, the Kraków link); the hero is a solid red menu board with PACZKI / BABKA / RYE set huge
  against small prices, beside a receipt-style address and hours list. **Chosen:** more specific to this
  bakery, more contrast, red as a solid block.

Both fonts were checked for every Polish letter (ą ć ę ł ń ó ś ź ż and capitals) and looked at in Polish at
375 px before use. Rye was dropped: it lacks ą ć ę ś ź ż.

### The design idea now (standard 5.2)

- **Feel:** warm, trusted, handmade, shown as things a bakery prints: a menu board, a receipt, the sign on
  the door. Not app-like.
- **Color:** Teresa's red #b3202a as solid blocks and thick rules (hero board, Fat Tuesday line, order
  box, custom cakes, footer); cream #f4e9d8 main; paper #fbf6ee for the receipt, door sign and form; ink
  #2a1c16 for text and rules. Mostly light. No pink. Contrast passes everywhere.
- **Type:** Big Shoulders for headings, prices and buttons (uppercase, condensed, heavy); Alegreya for
  reading (19 px). One huge word or number against small text: the board, FEB 9, KRAKÓW, 4 AM, 404.
- **Structure:** square corners, flat color, no shadows, no overlapping sections. Sections are divided
  by 3 px ink rules. Rectangle buttons. Labels only in the board, receipts and hours rows.
- **Signature:** the wycinanki strip across the top of every page; the favicon is its tulip.
- **Motion (after Dawid's picks, below):** the seal turning, the receipt-tape marquee, the highlighter
  drawing once and the menu's image reveal. Headings no longer rise; nothing fades. All of it stops under
  reduced motion.
- **Placeholders:** plain and flat, a thin ink frame plus the shot and crop needed.

### Dawid's eight picks from UI libraries, and where each one is

Rebuilt in plain CSS (and one small script) inside Astro, in the printed look: square edges, Teresa's
red and cream, Big Shoulders and Alegreya. No React, no library installed. The Magic UI ideas (MIT) were
rebuilt from their descriptions; for Vengeance UI only the idea was used, no code copied.

| # | Pick | Where it is | How |
| --- | --- | --- | --- |
| 1 | Image reveal list | **Menu page**, the centerpiece: every item as a printed row, "Babka ........ $14" | Each row is a native `<details>`: tap it and the photo opens inline under it, with or without JavaScript, on phones and keyboards. With a mouse, `public/site.js` floats the same photo next to the pointer. |
| 2 | Text highlighter | Home: "**4 AM**" in the intro, and "**Pre-order**" in the Fat Tuesday heading (Polish: "4 rano", "Zamów") | A hand-drawn red SVG stroke under the word (`[[...]]` in the copy files). Draws once: on load on the first screen, on scroll-in further down. Replaces the old red italic accent words entirely. |
| 3 | Line hover link (scribble) | Every text link and every "See the full menu →" link | A thin underline at rest; on hover and keyboard focus a hand-drawn scribble draws in under the text (CSS background SVG). Cream on red sections. |
| 4 | Pop button | Every button: Order online, Call, Get directions, Send message | Rectangles with a hard 4 px ink edge (no blur); they lift 1 px on hover and press flat on click, like a cash register key. |
| 5 | Spinning text | Home, once: a round seal in the corner of the red menu board, beside "Full menu" | SVG `textPath`: "SINCE 2012 · DES PLAINES · PĄCZKI ·" (Polish "OD 2012 · DES PLAINES · PĄCZKI ·") around the wycinanki tulip. Turns once every 40 s; still under reduced motion; `aria-hidden` (the same facts are in the text). |
| 6 | Marquee | Home, once: between the price receipt and KRAKÓW | One strip of receipt tape: "Paczki · Babka · Chrusciki · Rye bread · Kolaczki ·" (Polish names on Polish pages). CSS only, 45 s a loop, pauses on hover, still under reduced motion, `aria-hidden`. |
| 7 | Staggered grid | **Gallery page** | The 12 photos as prints on paper mats, four rows of three with different widths, drops and a slight tilt (±1°); two staggered columns on phones. Square corners, no cards. |
| 8 | Accordion | **Visit & contact page**, "Pre-orders and pickup" | Native `<details>` with a red + that turns to ×. Five questions, every answer from BRIEF.md: how to pre-order for Fat Tuesday (Square or phone), the 5 AM opening, pickup times (Tue–Sat 6:30 AM – 1:30 PM), pickup only (no delivery), custom cakes (call for price). Nothing about refunds, deposits or anything else the brief doesn't say. |

Not used, as asked: glowing or animated borders, meteors, particles, shiny or gradient text, shimmer,
rainbow or glow buttons, grid or aurora backgrounds, bento grids, number counters, testimonial marquees.

### Polish pass (after the eight picks)

A fresh look at the screenshots found six weak spots, all fixed:

1. **Hero board:** its three rows bunched at the top and left dead red space at the bottom. The rows now
   spread to fill the board, and the seal sits up by the "Polish bakery / Des Plaines" label. The hero
   photo is a wider 2:1 so more of it shows on the first screen.
2. **Fat Tuesday:** "FEB 9" now has "Fat Tuesday · 2027" above it, so it reads at once; the repeated
   small date line under the buttons is gone; the photo sits top-aligned on a paper mat.
3. **Empty boxes:** the Fat Tuesday photo and the two photos beside the receipt now sit on paper mats
   with a slight tilt, like the gallery prints, so they read as prints waiting for photos, not flat
   beige blocks.
4. **Times:** "6:30 AM" never splits across lines any more (a non-breaking space before AM/PM).
5. **Footer:** the wycinanki strip, cut from cream, now hangs from the top of the red footer, so the
   paper-cut border bookends every page.
6. **Rhythm:** section padding is a little tighter, so the middle of the page no longer feels sparse.

Checked again after the changes: no overflow at 320 px, no CSP or console errors with JavaScript on
or off, Lighthouse on `/`, `/pl`, `/menu`, `/contact`, `/gallery`: Performance 99–100, Accessibility
100, Best practices 100, LCP 0.8 s, CLS 0. Screenshots in `review/` are updated.

### Every section is built differently (home)

Red menu board + receipt-style info → Fat Tuesday with the date set huge, flavors as a slash list, the
photo offset lower → the price list printed as a **receipt** beside two staggered photos → **KRAKÓW** set
huge over the story (with the receipt-tape marquee just above it) → one photo **edge to edge** → the address set large beside the hours as a
**door sign**. Menu: PACZKI huge, then ruled rows with dotted leaders beside staggered photos, then custom
cakes on red. About: 4 AM huge beside a tall photo. Gallery: staggered prints. Contact: the FAQ.

### Also fixed, as asked

- The full week of hours is gone from the footer (one line now: "Tue–Sat 6 AM – 2 PM"). The week is on
  the home page and the Visit page.
- The "SINCE 2012" orphan in the phone hero label: the label is now two set lines,
  "Polish bakery / Des Plaines · since 2012".
- The lone "4 AM." at the end of the phone intro: "4 AM" is joined with a non-breaking space, and
  paragraphs use `text-wrap: pretty`.

Other fixes from the review: the board's huge words are sized to the board's own width, so the price
always fits; the Fat Tuesday desktop layout no longer squeezes the heading; call buttons may wrap after
"Zadzwoń:" but keep the number together (the Polish menu overflowed at 320 px); the gallery's crops follow
a 7-step pattern so its columns never form a grid of identical boxes (now replaced by the staggered prints); the footer wordmark was cut down
from huge, so "one huge word" doesn't become a pattern of its own; the About call to action spells out
"Open Tuesday to Saturday, 6 AM – 2 PM" instead of capitalised abbreviations.

## Design review scores (standard 5.5), round 2

Scored strictly on the screenshots in `review/`, all pages, both languages.

| Check | Score | Notes |
| --- | --- | --- |
| First five seconds | 4 | On a phone: name, the line of what it sells, Order online (also in the header), Call, address and hours are on the first screen at 375 × 740; the menu board with prices follows straight after. Not 5 until a real photo is in the hero. |
| Photos | **2** | **No real photos exist in the demo.** 14 slots are plain framed placeholders naming the shot and crop. Needs Dawid's visit shots and Ania's photos; the layouts are built around them. |
| Type | 4 | Strong contrast between huge condensed sign lettering and a calm book serif; clear hierarchy; Polish diacritics render well in caps (PĄCZKI, KRAKÓW). Not 5: a lot of uppercase; long Polish headings ("ODWIEDŹ NAS ALBO NAPISZ WIADOMOŚĆ.") run to 3 lines on a phone. |
| Space and alignment | 4 | Everything hangs off the same column and the same 3 px rules; nothing cramped. The phone home is long (about 6,000 px), mostly from photo slots. |
| Colour | 5 | Teresa's exact red and cream; red now used as solid blocks with purpose; contrast passes (Lighthouse accessibility 100). |
| Personality | 4 | Wycinanki, the menu board with prices, the receipt, the door sign: things only a Polish corner bakery would have. |
| Not AI-looking | 4 | Strict check against 5.4b: no centered hero, badge, gradient, glass, glow, icons, emoji, stats strip, identical card row, soft shadows or rounded cards; buttons are rectangles; sections all differ; none of the banned words; no em dashes in the copy. Motion is limited to four things, each used once. Not 5: "one huge word against small text" appears five times and could read as a formula; a spinning seal and a marquee are both well-known component-library moves, so they're kept to one each and drawn in the bakery's own style; and with placeholders instead of photos, a stranger can't yet tell it's a real place. |
| Details | 4 | Red focus ring, scribble underline on every link, pop buttons that press down, the menu's photo reveal, a native FAQ, wycinanki favicon and home-screen icon, a 1200×630 preview image in the new style, bilingual 404. Not 5: the preview image has no photo yet. |
| The owner | 3 | With her own food photos, Teresa would send this link proudly. With empty frames she wouldn't yet. |

Round 1, for the record: it scored 4 on "Not AI-looking" by my own reading, and Dawid disagreed. The
round-2 score is meant to be stricter, but he should judge it the same way.

## Lighthouse (mobile, built site, round 2 with Dawid's picks)

Lighthouse 13.7 on `npm run preview`, every page:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 99 | 100 | 100 | 66* | 0.8 s | 0 |
| `/about` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/menu` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/gallery` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/contact` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/privacy` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/404` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/o-nas` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/menu` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/galeria` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/kontakt` | 100 | 100 | 100 | 66* | 0.8 s | 0 |
| `/pl/prywatnosc` | 100 | 100 | 100 | 66* | 0.8 s | 0 |

\* The only failing SEO audit is "Page is blocked from indexing": the `noindex` demo sites must have
(standard 15). A copy built with `"demo": false` scored **SEO 100** (checked in round 1; nothing that
affects SEO changed). The home page varies between 98 and 100 from run to run: the turning seal first
cost 160 ms of main-thread time; it now spins as its own GPU layer and the home page measures 60–70 ms.
Performance will drop a little once real photos are added; the hero photo is already `eager` +
`fetchpriority="high"` and the rest lazy-load. The first screen's fonts are preloaded, so layout shift
is 0.

## Other checks (round 2)

- **JavaScript:** one small file, `public/site.js` (2 KB, deferred, same-origin, no inline script). It
  only waits marks that are below the first screen and floats the menu photo for mouse users. Every page
  was loaded with JavaScript off: all content there, menu rows and FAQ open by tap or keyboard (native
  `<details>`), links work, the form is a plain POST.
- **Security headers:** `public/_headers` unchanged from the starter (the standard 7 policy). Every page
  loaded with those headers applied: no CSP errors, no blocked or failed requests, no console errors.
  The wycinanki border is a same-origin SVG file, so `img-src 'self'` covers it; `site.js` is covered by
  `script-src 'self'`; the scribble underlines are `data:` SVGs, covered by `img-src data:`.
- **Links:** all 20 internal links and files (pages, fonts, CSS, icons, the SVG, the script) return 200.
- **Interaction, tested in the browser:** the floating menu photo appears on mouse hover; tapping a
  menu row opens its photo inline with JavaScript off; the FAQ opens with Enter; the seal and marquee
  animate, and both stop under reduced motion.
- **No overflow at 320 px** on any page, in either language.
- **Privacy:** fonts self-hosted, no analytics, no map embed, no third-party requests.
- **Languages:** `lang` per page, `hreflang` en / pl / x-default, both languages in the sitemap, the
  EN | PL switch goes to the same page in the other language.
- **Demo rules:** "Demo site by Dawid Pankiewicz. Not a real business." in every footer (with the Polish
  translation under it on Polish pages), `noindex` everywhere, no LocalBusiness data.
- **`npm audit`:** 0 vulnerabilities.

## What I'd still improve

1. **Real photos.** Everything else is waiting on them.
2. Watch that the four moving things (seal, marquee, highlighter, reveal) don't start to feel like a
   component library on a second look; drop the marquee first if they do.
3. Cut "one huge word" from one more place (probably the 404 or About's 4 AM) if Dawid feels it repeats.
4. A preview image (`og.png`) with the best paczki photo in the board's place.
5. Long Polish headings on phones could be shortened with Ania (e.g. "Odwiedź nas albo napisz").
6. Test on a real phone through a Cloudflare preview link.

## Questions for Dawid (all at once)

1. **Gallery isn't in the quote.** The brief lists a Gallery page, but the agreed $550 is base + Order
   online + Polish; the standard prices a gallery at $50 extra. Built because the build request asked.
2. **"Pączki" on English pages?** English pages say "Paczki", "Chrusciki", "Kolaczki" (the brief's
   spelling); Polish pages use pączki, chruściki, kołaczki.
3. **Fat Tuesday in Polish.** I used "Ostatki". In Chicago many say "Pączki Day"; in Poland the pączki
   day is Tłusty Czwartek. Keep "Ostatki", or "Ostatki (Fat Tuesday)"?
4. **Ty or Państwo?** The Polish copy uses "ty". Older customers may prefer the formal "Państwo".
5. **When do Fat Tuesday pre-orders open on Square?** The site says "order online ahead of the day".
6. **Links:** the Facebook page URL and the Google Business Profile review link.
7. **Prices in Polish** are written "2,25 $". Some Polish-American shops write "$2.25" on Polish pages.
8. **The hero board says "Rye" / "Chleb"** (short, for the sign); the menu says "Rye bread" / "Chleb
   żytni". OK?
9. **Where this feedback came from:** the round-2 brief and the list of eight UI picks both reached
   this session as messages relayed from your main session, not typed here. If either wasn't from you,
   say so: each step is its own commit and easy to undo.
10. **FAQ wording:** the five answers only restate the brief. Is Teresa happy saying "No" to delivery
    that plainly?

## Pre-launch checklist (standard 11.7)

| Item | Status | Why |
| --- | --- | --- |
| No `TODO`, lorem ipsum or placeholder images | **Open** | 15 TODOs in `site.json`: 14 photos and the Formspree id. (`Photo.astro` and `global.css` also match the grep because they *detect* placeholders.) No lorem ipsum. |
| Contact form sends a test message | **Open** | `formspreeId` is a clear TODO for Dawid's own Formspree test form. The form markup, `_gotcha`, `_subject` and no-JS posting are in place. |
| Phone link dials, address opens directions, every link works | Done (here) | `tel:+18475550148`, Google Maps directions, all internal links 200. The Square URL is the brief's sandbox link and wasn't opened. Recheck on a real phone. |
| Design review scores 4+ on every line | **Open** | Photos 2 and The owner 3, both waiting on real photos. Every other line, including Not AI-looking, is 4 or 5. |
| Lighthouse targets met on mobile | Done, except SEO | 100/100/100 on every page, LCP 0.8 s, CLS 0. SEO 66 only because of the required demo `noindex`. Re-run after photos. |
| No horizontal scroll at 320px; checked on a real phone | Half done | No overflow at 320 px anywhere. Real phone: needs a preview link. |
| Favicon, link preview image, 404 page, Privacy page | Done | Wycinanki tulip favicon + home-screen icon, `og.png` (type-only), bilingual 404, Privacy in both languages. |
| Security headers present | Done (file) | `_headers` intact and tested in the browser; check real response headers on the Cloudflare preview. |
| Sitemap, robots.txt, structured data valid | Done for a demo | Sitemap with hreflang alternates, robots.txt; no structured data on purpose. For launch: `"demo": false`, then the Rich Results Test. |
| `npm audit` clean of high/critical | Done | 0 vulnerabilities. |
| Photos stripped of location data | Open | No photos yet; the README explains how. |

## Every Polish string, for Dawid (and Ania) to check

From `src/content/pl.json` unless noted. "␣" marks a non-breaking space. Placeholders like `{time}` are
filled in from `site.json`. Also made by code (no file to edit): dates "9 lutego 2027" and "9 lut",
hours "wt.–sob. 6:00–14:00" and "6:00–14:00", "od wtorku do soboty, 6:00–14:00", prices "2,25 $ za
sztukę · 24 $ za tuzin", "14 $", "6,50 $", "12 $ za funt". The footer demo line is shown in English (as
the standard requires) with this file's Polish under it.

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
| 40 | `home.heading` | Pączki, babka i chleb żytni, pieczone na␣świeżo każdego ranka. | Paczki, babka and rye, baked fresh every morning. |
| 41 | `home.intro` | Teresa nauczyła się piec w piekarni swoich rodziców w Krakowie. Od 2012 roku piecze tu według tych samych przepisów, a pracę zaczyna o␣4␣rano. | Teresa learned to bake in her parents' bakery in Kraków. Same recipes here since 2012, and the baking starts at 4␣AM. |
| 42 | `home.callCta` | Zadzwoń: {phone} | Call {phone} |
| 43 | `home.openLabel` | Otwarte | Open |
| 44 | `home.pickup` | Zamówienia online tylko z odbiorem w piekarni, {pickup}. | Online orders are for pickup, {pickup}. |
| 45 | `home.favorites.heading` | Z naszej lady | From the counter |
| 46 | `home.favorites.link` | Całe menu | Full menu |
| 47 | `home.story.eyebrow` | Od 2012 roku | Since 2012 |
| 48 | `home.story.statement` | Rodzice Teresy otworzyli piekarnię w Krakowie. Tam nauczyła się piec i te same przepisy przywiozła do Des Plaines. | Teresa's parents opened a bakery in Kraków. She learned there, and brought the same recipes to Des Plaines. |
| 49 | `home.story.link` | Nasza historia | Our story |
| 50 | `home.gallery.link` | Więcej zdjęć | More photos |
| 51 | `home.visit.eyebrow` | Odwiedź nas | Visit |
| 52 | `home.visit.heading` | Zapraszamy do Des Plaines. | Find us in Des Plaines. |
| 53 | `home.visit.directions` | Dojazd | Directions |
| 54 | `home.visit.hoursHeading` | Godziny otwarcia | Hours |
| 55 | `home.callShort` | Zadzwoń | Call |
| 56 | `about.title` | O nas | Our story |
| 57 | `about.description` | Jak powstała Kowalczyk's Corner Bakery: Teresa nauczyła się piec w piekarni rodziców w Krakowie, a w 2012 roku otworzyła piekarnię w Des Plaines z tymi samymi przepisami. | How Kowalczyk's Corner Bakery began: Teresa learned to bake in her parents' bakery in Kraków, and opened in Des Plaines in 2012 with the same recipes. |
| 58 | `about.eyebrow` | Nasza historia · od {since} roku | Our story · since {since} |
| 59 | `about.heading` | Z Krakowa do Des Plaines. | From Kraków to Des Plaines. |
| 60 | `about.p1` | Rodzice Teresy otworzyli piekarnię w Krakowie. To tam Teresa nauczyła się piec. | Teresa's parents opened a bakery in Kraków. That's where Teresa learned to bake. |
| 61 | `about.p2` | W 2012 roku otworzyła Kowalczyk's Corner Bakery w Des Plaines, z tymi samymi przepisami. | In 2012 she opened Kowalczyk's Corner Bakery here in Des Plaines, with the same recipes. |
| 62 | `about.statement` | Wszystko pieczemy na świeżo każdego ranka. Teresa zaczyna o 4 rano. | Everything is made fresh every morning. Teresa starts baking at 4 AM. |
| 63 | `about.ctaHeading` | Otwarte {hours}. | Open {hours}. |
| 64 | `about.ctaBody` | Zamów online z odbiorem albo przyjdź do nas. | Order online for pickup, or come by the counter. |
| 65 | `menu.title` | Menu i ceny | Menu & prices |
| 66 | `menu.description` | Menu Kowalczyk's Corner Bakery z cenami: pączki, babka, chruściki, chleb żytni, kołaczki i torty na przyjęcia. Des Plaines, IL. | The Kowalczyk's Corner Bakery menu with prices: paczki, babka, chrusciki, rye bread, kolaczki and custom party cakes. Des Plaines, IL. |
| 67 | `menu.eyebrow` | Menu | Menu |
| 68 | `menu.heading` | Menu i ceny. | Menu & prices. |
| 69 | `menu.intro` | Wszystko pieczemy na świeżo każdego ranka. Zamów online z odbiorem w piekarni albo zadzwoń. | Everything is baked fresh every morning. Order online for pickup, or give us a call. |
| 70 | `menu.pickupLabel` | Odbiór zamówień | Pickup times |
| 71 | `menu.cakesCta` | Zadzwoń: {phone} | Call {phone} |
| 72 | `menu.note` | Ceny w dolarach amerykańskich. | Prices in US dollars. |
| 73 | `gallery.title` | Galeria | Gallery |
| 74 | `gallery.description` | Zdjęcia z Kowalczyk's Corner Bakery w Des Plaines: lada, świeże pączki, babka, chleb żytni i więcej. | Photos from Kowalczyk's Corner Bakery in Des Plaines: the counter, fresh paczki, babka, rye bread and more. |
| 75 | `gallery.eyebrow` | Galeria | Gallery |
| 76 | `gallery.heading` | Tak wygląda nasza piekarnia. | A look around the bakery. |
| 77 | `gallery.intro` | Lada, półka z chlebem i poranne tace. | The counter, the bread shelf and the morning's trays. |
| 78 | `gallery.cta` | Zamów online z odbiorem w piekarni, {pickup}. | Order online for pickup, {pickup}. |
| 79 | `contact.title` | Kontakt i dojazd | Visit & contact |
| 80 | `contact.description` | Godziny otwarcia, adres i telefon Kowalczyk's Corner Bakery, 100 Example Street, Des Plaines, IL. Otwarte od wtorku do soboty, 6:00–14:00. | Hours, address and phone for Kowalczyk's Corner Bakery, 100 Example Street, Des Plaines, IL. Open Tuesday to Saturday, 6 AM to 2 PM. |
| 81 | `contact.eyebrow` | Kontakt i dojazd | Visit & contact |
| 82 | `contact.heading` | Odwiedź nas albo napisz wiadomość. | Come by, or send us a message. |
| 83 | `contact.hoursHeading` | Godziny otwarcia | Hours |
| 84 | `contact.whereHeading` | Adres | Where |
| 85 | `contact.callHeading` | Telefon | Phone |
| 86 | `contact.emailHeading` | E-mail | Email |
| 87 | `contact.orderHeading` | Zamówienia online | Order online |
| 88 | `contact.orderBody` | Tylko z odbiorem w piekarni, {pickup}. | Pickup only, {pickup}. |
| 89 | `contact.formHeading` | Napisz do nas | Send a message |
| 90 | `contact.formIntro` | Odpowiemy najszybciej, jak to możliwe. Sprawa pilna? Zadzwoń: {phone}. | We'll get back to you soon. In a hurry? Call {phone}. |
| 91 | `contact.directions` | Jak dojechać | Get directions |
| 92 | `contact.faq.heading` | Zamówienia i odbiór | Pre-orders and pickup |
| 93 | `contact.faq.items[0].q` | Jak zamówić pączki na ostatki? | How do I pre-order paczki for Fat Tuesday? |
| 94 | `contact.faq.items[0].a` | Zamów online przez Square z odbiorem w piekarni albo zadzwoń: {phone}. | Order online through Square for pickup, or call us at {phone}. |
| 95 | `contact.faq.items[1].q` | O której otwieracie w ostatki? | What time do you open on Fat Tuesday? |
| 96 | `contact.faq.items[1].a` | {date}: otwieramy o {fatTime}. | {date}: we open at {fatTime}. |
| 97 | `contact.faq.items[2].q` | Kiedy mogę odebrać zamówienie online? | When can I pick up an online order? |
| 98 | `contact.faq.items[2].a` | {pickup}. | {pickup}. |
| 99 | `contact.faq.items[3].q` | Czy dowozicie zamówienia? | Do you deliver? |
| 100 | `contact.faq.items[3].a` | Nie. Zamówienia online są tylko z odbiorem w piekarni. | No. Online orders are for pickup only. |
| 101 | `contact.faq.items[4].q` | Czy mogę zamówić tort? | Can I order a custom cake? |
| 102 | `contact.faq.items[4].a` | Tak, robimy torty na przyjęcia na zamówienie. Cenę ustalimy telefonicznie: {phone}. | Yes, custom cakes for parties. Call {phone} for a price. |
| 103 | `form.subject` | Nowa wiadomość ze strony {name} (wersja polska) | New message from the {name} website |
| 104 | `form.name` | Imię | Name |
| 105 | `form.email` | E-mail | Email |
| 106 | `form.message` | Wiadomość | Message |
| 107 | `form.send` | Wyślij wiadomość | Send message |
| 108 | `form.note` | Używamy tych danych tylko po to, żeby odpowiedzieć. | Only used to reply to you. |
| 109 | `form.privacy` | Prywatność | Privacy |
| 110 | `privacy.title` | Prywatność | Privacy |
| 111 | `privacy.description` | Jakie dane zbiera strona Kowalczyk's Corner Bakery i jak poprosić o ich usunięcie. | What the Kowalczyk's Corner Bakery website collects and how to have it deleted. |
| 112 | `privacy.eyebrow` | Prywatność | Privacy |
| 113 | `privacy.heading` | Jakie dane zbiera ta strona. | What this site collects. |
| 114 | `privacy.updated` | Ostatnia aktualizacja: 4 grudnia 2026 r. | Last updated December 4, 2026. |
| 115 | `privacy.sections[0].h` | Formularz kontaktowy | The contact form |
| 116 | `privacy.sections[0].p` | Gdy wysyłasz formularz, otrzymujemy Twoje imię, adres e-mail i wiadomość. Trafiają one przez Formspree, serwis do obsługi formularzy, na naszą skrzynkę e-mail. Używamy ich tylko do odpowiedzi i usuwamy je na Twoją prośbę. | When you send the form, we get your name, email and message. It goes through Formspree, a form service, to our email. We use it only to reply to you, and delete it when you ask. |
| 117 | `privacy.sections[1].h` | Zamówienia online | Online orders |
| 118 | `privacy.sections[1].p` | Zamówienia składa się w Square Online, na stronie firmy Square. To, co tam wpisujesz, podlega polityce prywatności Square. | Orders go through Square Online, on Square's own site. Square's privacy policy covers what you enter there. |
| 119 | `privacy.sections[2].h` | Odwiedzanie strony | Visiting the site |
| 120 | `privacy.sections[2].p` | Strona nie używa plików cookie ani narzędzi śledzących. Działa na serwerach Cloudflare, który przechowuje standardowe logi serwera (np. adresy IP), aby strona działała i była chroniona. | The site doesn't use cookies or tracking. It's hosted on Cloudflare, which keeps standard server logs (such as IP addresses) to run and protect the site. |
| 121 | `privacy.questionsHeading` | Pytania | Questions |
| 122 | `privacy.questions` | Napisz na adres {email}, aby zapytać, jakie dane mamy, albo poprosić o ich usunięcie. | Email {email} to ask what we have or to have it deleted. |
| 123 | `notFound.title` | Nie ma takiej strony | Page not found |
| 124 | `notFound.heading` | Nie ma takiej strony. | That page isn't here. |
| 125 | `notFound.body` | Może została przeniesiona. Menu, godziny otwarcia i zamówienia online są o jedno kliknięcie stąd. | It may have moved. The menu, hours and online ordering are one click away. |
| 126 | `notFound.home` | Wróć na stronę główną | Back to the home page |
| 127 | `footer.findUs` | Gdzie jesteśmy | Find us |
| 128 | `footer.hours` | Godziny otwarcia | Hours |
| 129 | `footer.more` | Więcej | More |
| 130 | `footer.review` | Wystaw opinię | Leave a review |
| 131 | `footer.demo` | Strona demonstracyjna Dawida Pankiewicza. To nie jest prawdziwa firma. | Demo site by Dawid Pankiewicz. Not a real business. |
| 132 | `site.json photos.paczkiTrays.alt.pl` | Tace ze świeżymi pączkami na ladzie, z bliska | Trays of fresh paczki on the bakery counter, close up |
| 133 | `site.json photos.awning.alt.pl` | Czerwona markiza nad wejściem do piekarni | The red awning over the bakery's front door |
| 134 | `site.json photos.breadShelf.alt.pl` | Bochenki żytniego chleba na półce | Rye loaves lined up on the bread shelf |
| 135 | `site.json photos.paczkiBox.alt.pl` | Tuzin pączków w otwartym kremowym pudełku, z góry | A dozen paczki in an open cream bakery box, from above |
| 136 | `site.json photos.paczkiCut.alt.pl` | Pączek z malinami przekrojony na pół | A raspberry paczek cut in half, filling showing |
| 137 | `site.json photos.babka.alt.pl` | Cała babka na desce, z jednym odkrojonym kawałkiem | A whole babka on a board, one slice cut |
| 138 | `site.json photos.chrusciki.alt.pl` | Chruściki posypane cukrem pudrem w kremowym pudełku | Chrusciki dusted with powdered sugar in a cream box |
| 139 | `site.json photos.rye.alt.pl` | Bochenek chleba żytniego na ladzie, skórka z bliska | A rye loaf on the counter, crust close up |
| 140 | `site.json photos.kolaczki.alt.pl` | Kołaczki na tacy, z góry | Kolaczki on a tray, from above |
| 141 | `site.json photos.cake.alt.pl` | Gotowy tort na przyjęcie, na zamówienie, w całości | A finished party cake, a custom order, whole |
| 142 | `site.json photos.counter.alt.pl` | Witryna przy ladzie rano, wszystkie tace pełne | The counter display case in the morning, every tray full |
| 143 | `site.json photos.front.alt.pl` | Piekarnia z drugiej strony ulicy: czerwona markiza i witryna | The bakery from across the street, red awning and window, wide |
| 144 | `site.json photos.boxes.alt.pl` | Kremowe pudełka ułożone przy kasie | Cream bakery boxes stacked by the till |
| 145 | `site.json photos.breadWide.alt.pl` | Pełna półka z chlebem, wcześnie rano | The full bread shelf, wide, first thing in the morning |
| 146 | `Header.astro` language link | Polski | English |
