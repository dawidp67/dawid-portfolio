<!-- Instructions for every Claude Code session that builds or maintains this site.
     Top: notes about this client, filled in from BRIEF.md (the inquiry, emails, project brief and site visit).
     Below: the client site standard, copied from dawid-portfolio/docs/client-site-standard.md
     (version with 5.4c, commit 6c841bc on main).
     When the standard changes there, copy it here too.
     Last changed: 2026-12-07 -->

# Client notes

**DEMO.** Kowalczyk's Corner Bakery is a made-up business for practice (standard section 15). Every
contact detail is invented. Full source of truth: `BRIEF.md` in this folder.

- **Business:** Kowalczyk's Corner Bakery, a Polish bakery in Des Plaines, IL, since 2012. Teresa's
  parents opened a bakery in Kraków; she learned there and opened this one in 2012 with the same recipes.
  Everything is made fresh every morning; she starts baking at 4 AM.
- **Owner and contact:** Teresa. Email first (reads it on her phone); phone second. Visits Tue/Wed after
  11 AM, never Saturday morning. Her daughter Ania takes the photos, filled in the brief and checks the
  Polish text before launch.
- **Plan:** care plan, $35/month (hosted in Dawid's Cloudflare).
- **Price agreed:** $550 = base $450 + "Order online" section and Square Online setup $50 + Polish
  version $50. $250 paid, $300 due at launch.
- **Pages:** Home, About, Menu (with prices), Gallery, Visit & contact (hours, location, form), Privacy,
  404. Polish copies of each under `/pl`.
  - Note for Dawid: the brief lists a Gallery, but the $550 quote doesn't include the $50 gallery extra.
    The demo builds it because the build request asked for it; for a real client, settle it first.
- **Extras bought:** Order online section (Square link), Polish version.
- **Domain:** kowalczykbakery.com (sandbox), on Cloudflare in Teresa's name; Dawid is a member.
- **Online ordering:** Square Online, pickup only: https://kowalczyk-bakery.square.site (sandbox). The
  site only links to it, same tab. Pickup Tue–Sat 6:30 AM – 1:30 PM.
- **Google Business Profile:** exists; no real link in the demo (`reviewUrl` stays empty).
- **Brand:** no logo file. Colors from the brief: red **#b3202a** (the awning), cream **#f4e9d8** (the
  bakery boxes). **Not pink.** Mostly light. Liked: a Chicago bakery site with big food photos, not cluttered.
- **Design idea (standard 5.2, 5.4c), round 4 (2026-12-07).** Rounds 1 to 3 read as AI-made (soft
  serif + accent words, then a "costume" of retro-bakery effects); see REVIEW.md. Now stripped down:
  - Photos carry the design. Each home section is mostly photo + one sentence + one link; lots of space.
  - One signature move: the paper-cut **tulip** (favicon, logo, once in the footer). The awning red
    #b3202a is the only accent, on cream #f4e9d8; ink #2a1c16 text, muted #6a5244. Contrast passes.
  - One family: **Schibsted Grotesk**, with **IBM Plex Mono** for prices, hours and rare small labels.
    Both OFL, self-hosted, every Polish letter checked. No condensed caps, no italic accent words.
  - Corners: modest, by Dawid's choice (10px buttons and fields, 14px photos). No shadows, no pills.
  - Buttons: solid red or a 1px outline, short labels. Links: plain underline.
  - No decorations (no borders, scallops, seal, marquee, leaders, highlighter, tilts) and no motion;
    zero JavaScript. If a second decorative effect creeps in, take one out.
- **Photos:** none yet in the demo. Real ones will be Dawid's 14 visit shots (counter, paczki trays, the
  red awning, bread shelf) and ~30 of Ania's, mostly food; their Google listing photos are OK'd. Every
  placeholder names the exact shot it needs.
- **Things to avoid:** music, pop-ups, **photos of Teresa** (also no hands or kitchen shots that show
  her), pink, invented facts. Write "since 2012", never "14 years".
- **Language:** English at `/`, Polish at `/pl`. Polish copy lives in `src/content/pl.json`; Dawid
  writes and edits it, Ania checks it before launch. English pages say "Paczki", "Chrusciki",
  "Kolaczki" (the spelling customers know); Polish pages use pączki, chruściki, kołaczki.
- **Busy dates:** Fat Tuesday, Feb 9, 2027: opens 5 AM, pre-orders online. Site must be live before
  Feb 1, 2027. Keep it low-key (Dawid's call): only the slim banner on the home page, plus two FAQ
  answers on the contact page. After Fat Tuesday, set `fatTuesday.show` to false in `site.json`.

---

# Client site standard

The rules every session follows when building or changing a website for one of Dawid's clients.
It is copied into each client repo as `CLAUDE.md` (the `client-site-starter` template already has it). When this file and a
client's own notes disagree, the client's notes win for that client; everything else here still applies.

Last changed: 2026-12-07

---

## 1. Who does what

- **Dawid** talks to the client, sets prices, approves designs, and says when something goes live.
- **A session** (you) builds, tests and documents. You never contact a client, buy anything, create
  accounts, change DNS, or point a live domain at a new build without Dawid saying so in the chat.
- Dawid is a high school student. Keep explanations plain, say what you did and what is left, and
  flag anything that needs a parent (accounts, payments, agreements).

## 2. The offer you are building to

| | |
| --- | --- |
| Base site | $450: home, about, services (or menu), contact. Phones first. |
| Extras | $50 each: another page, a gallery, a full menu, a booking link section, a second language |
| Simpler site | A single page can cost less. Build what was quoted, nothing more. |
| Always included | Contact form to the owner's email · on their domain · set up so Google can find it · linked to their Google Business Profile |
| Care plan | $35/month: Dawid hosts it, keeps it working, makes text and photo changes |
| Handoff | The site moves to accounts in the client's name; later changes start at $20 |
| Admin panel | Optional extra, priced by Dawid. See section 9. |

If a request goes beyond what was quoted, stop and tell Dawid. Do not build it for free.

## 3. Truth and content

- **Every word, number, price, hour, award and review comes from the client or Dawid.** Never invent
  testimonials, star ratings, "trusted by" counts, years in business, certifications or prices.
- Missing content goes in as `TODO: <what is needed>` and must not ship. Before launch,
  `grep -rn "TODO" src/` returns nothing.
- No lorem ipsum, ever, not even in a preview the client sees.
- Reviews: only real ones, quoted word for word, with the reviewer's first name and the source
  (e.g. "Google review"). Ask Dawid to confirm the owner wants them shown.
- Photos: only photos the client owns or gave permission for. Photos from their Google listing or
  Instagram need the owner's OK (Dawid gets it). No stock photos unless the client asks. No AI-generated
  people, food, places or products.
- The business name, address and phone are written **exactly** as on their Google Business Profile,
  everywhere (page text, footer, structured data). Google compares them.

## 4. Stack and hosting

- **Default: Astro, static output, Tailwind CSS.** It ships almost no JavaScript and suits a small
  business site. Next.js with static export is fine if Dawid asks for it.
- **Hosting: Cloudflare** (Pages, or Workers with static assets), connected to the GitHub repo so every
  push to `main` deploys and every other branch gets a preview link. Never host a client site on
  Dawid's free Vercel account: that plan doesn't allow business use.
- Care plan clients: the Cloudflare project lives in Dawid's account. Handoff clients: in an account in
  the client's name.
- **Repo:** one private GitHub repo per client, named after the business (`rang-productions-site`),
  created from Dawid's `client-site-starter` template repo (it already has this layout, the headers,
  sitemap, privacy page and this standard as `CLAUDE.md`).
- **Contact form:** Formspree, one form per client, sending to the owner's email. Keep the honeypot
  field (`_gotcha`) and a `_subject` line naming the site. The form must also work without JavaScript.
- **No database and no server code** unless the admin panel (section 9) is part of the job.
- Keep dependencies few. Add a package only when it saves real work, and say why in the commit.

### Repo layout

```
src/
  content/site.json     every editable fact: name, phone, hours, services, prices, links
  pages/                one file per page
  components/
public/
  images/               optimized photos (see 6. Performance)
  _headers              security headers (see 7. Security)
  robots.txt
README.md               what this site is, how to run it, how to change common things
CLAUDE.md               this standard (or a link to it) + client notes
```

Put every fact the owner might change (hours, prices, phone, menu items, announcement banner) in
`src/content/site.json`, not scattered through pages. That makes text changes a one-line edit and is
what the admin panel edits.

## 5. Design

**The bar:** every client site must look as considered as Dawid's own sites: dawidapps.dev, the Studio
app's website (getstudio.app) and Rang Productions. A visitor should think "this business is good at
what it does" within five seconds. "Clean and fine" is not enough: a site that looks like a free
template is the fastest way to lose a client, and a care plan client who isn't proud of their site
cancels. If you are unsure whether something is good enough, it isn't yet.

### 5.1 What makes Dawid's sites look good

Study these before designing, and hold every client site to them.

- **Real photos do the work.** Rang opens with a collage of the studio's own photos, edge to edge,
  next to a short intro: no stock, no icons, no empty space waiting for content. The best 5 to 10 of
  the client's photos decide the layout, not the other way round.
- **Big, confident type.** A display face for headings, a calm text face for reading.
  - Hero heading: about 44px on a phone up to about 100px on desktop,
    e.g. `clamp(2.9rem, 1.25rem + 7vw, 7rem)`, line height about 1, letter spacing about -0.03em.
  - Section headings around `clamp(2.2rem, 1.2rem + 3.6vw, 4rem)`.
  - Small uppercase labels ("eyebrows") with wide letter spacing (0.2em) above headings.
  - An italic or serif accent for a word or two can add personality (dawidapps.dev's margin notes).
- **A tight palette with contrast.** One dark, one light (warm off-white, not pure #fff), one accent
  taken from the brand. Sections alternate between the dark and light tone, which gives the page rhythm
  without lines and boxes everywhere.
- **Lots of space.** Section padding around `clamp(5rem, 11vw, 9rem)` top and bottom; a content width
  of about 72rem with `clamp(1rem, 4vw, 2rem)` side padding. When it feels crowded, add space before
  adding anything else.
- **Motion that feels expensive and stays out of the way:**
  - heading words rise into place the first time they scroll into view
  - photos and blocks fade up slightly (about 20px) as they appear
  - buttons have a hover state with a little life (the label rolls, the arrow moves)
  - sections can slide over each other with rounded top corners (dawidapps.dev)
  - all of it CSS or a few lines of script, under 3 KB, never hiding content if the script doesn't run,
    and off under `prefers-reduced-motion`
- **The details are finished:** a visible custom focus ring, hover states on every link, consistent
  corner radii, a designed link-preview image, a favicon from the logo, a 404 page in the same style.
- **Copy is short and specific.** "Event photography, film and livestream from one team, across the
  Chicago suburbs" beats "We are passionate about quality". Headings say something.

### 5.2 Give each site its own idea

Never ship the starter's look. The starter follows dawidapps.dev only to set the quality bar; the
client's site should look like **their** business, not like Dawid's.

**Start from the client's project brief** (dawidapps.dev/brief, sent to Dawid's email). Their answers
come first:
- **Colors they picked win.** Build the palette around them. If a color fails contrast, adjust its
  shade (darker or lighter), not its hue, and use it where it works (buttons, backgrounds, accents).
  "Match my logo" means sample the logo. Only "Pick for me" leaves the palette to you.
- **Light or dark** as they chose. A mostly light site can drop the starter's dark sections entirely;
  the "dark" token can be their brand color.
- **The feel** they ticked becomes the three words below. Look at the sites they said they like.
- **Things they don't want** are rules.

Before writing code, write down in the client notes:

1. **Three words** for how the site should feel, from the business itself (a bakery: warm, fresh,
   neighbourly; a contractor: solid, precise, local).
2. **Palette:** dark, light and accent hex values, picked from the logo, storefront or best photos.
   Check contrast (4.5:1 for text).
3. **Type pair:** a display and a text face that fit the three words, free for web use (Google Fonts
   families under the SIL Open Font License are fine), self-hosted with `@fontsource` or `.woff2` files.
4. **Hero idea:** what the first screen shows: a photo collage, one big photo with the name over a dark
   overlay, the menu's signature dish, the team at work. It must use the client's real photos.
5. **One signature detail** that makes it theirs: a hand-drawn underline, a ticket-stub menu, a
   blueprint grid for a builder, the shop's sign colours. One, done well.

Then design the home page's first screen, take screenshots (see 5.4), and only then build the rest.

### 5.3 Do

- **Design for a phone first.** Most visitors are on a phone, often in a hurry or in a car.
- Put the three things people come for at the top on a phone: **what the business is, how to contact or
  book, and where and when** (address and hours).
- **One main action per page** (Call, Book, Get directions, or Send a message), styled as the main
  button. A phone number is a `tel:` link. An address links to Google Maps directions.
- At most two typefaces (plus an optional accent face for a word or two).
- Body text at least 16px (18px is often better), line length around 60 to 75 characters.
- Real photos, cropped with intent (faces and food close, rooms wide), with useful `alt` text
  ("Fresh tamales on the counter at Rosa's", not "image1"). Give photos the same treatment across the
  site: same corner radius, same aspect ratios in a grid.
- A clear footer on every page: name, address, phone, hours, social links, and a line of copyright.
- A favicon from the logo, a designed link-preview image (1200×630, the business name on one of their
  photos), and a friendly 404 page.

### 5.4 Don't

- No template look: no centered-everything pages, no row of three icon cards saying "Quality ·
  Service · Trust", no gradient blobs, no emoji as icons, no generic icon sets standing in for photos.
- No auto-playing carousels or sliders. Nobody waits for slide 3.
- No pop-ups, chat bubbles, cookie walls or "subscribe" modals.
- No auto-playing video or sound.
- No stock photos of handshakes and laptops. No AI-generated images.
- No text inside images (it can't be read by Google, screen readers or translation).
- No light grey text on white, and no text over busy photos without a solid or dimmed backing.
- No horizontal scrolling at any width down to 320px.
- No "Welcome to our website!" headlines. Say what the business does in the first line.
- Don't hide the phone number or hours inside a menu.
- No animation that delays reading: content is visible immediately; motion only decorates it.

### 5.4b It must not look AI-made

People now recognise AI-generated sites at a glance, and to a customer "looks AI-made" reads as "cheap,
didn't care". None of these, unless the client's brand really calls for one:

- **Layout tells:** a centered hero with a pill badge above the headline ("✨ Fresh since 2012"), one
  gradient word in the headline, and two buttons under it; a row of three or four identical cards,
  each with an icon in a rounded square; every section built the same way (eyebrow, centered heading,
  paragraph, grid of cards); a stats strip ("500+ happy customers"); a newsletter box in the footer.
- **Visual tells:** purple, indigo or blue gradients; gradient text; glowing blurred blobs, dot grids
  or "glass" panels; everything in a card with the same soft shadow and the same big radius; hover lift
  on every card; generic icon sets standing in for photos; emoji in headings; one font at one weight.
- **Type tells:** the fonts AI tools reach for by default: Inter, DM Sans, Poppins, Montserrat,
  Manrope, Plus Jakarta, Outfit, Space Grotesk, Figtree, and for "warm" sites Fraunces, Playfair
  Display, Lora or Cormorant, often with one italic accent word in a second color in every heading.
  A cream background + soft serif + italic accent word is the most common AI look of all. Pick fonts
  with real character for the business (old sign, wood type, print shop, hand lettering) and check
  they cover every character the site needs (e.g. Polish ą ć ę ł ń ó ś ź ż).
- **Softness everywhere:** every block rounded, pill buttons, pill tags, soft shadows, small letter-
  spaced labels over every heading. Real design has contrast: square edges next to round ones, a huge
  word next to small text, solid color blocks, thick rules.
- **Motion tells:** every block fading up in exactly the same way. Use the rise and fade effects on a
  few things that deserve them (the hero, a section heading or two), not on everything.
- **Copy tells:** "Elevate", "Unlock", "Seamless", "Discover", "Experience the difference",
  "Where tradition meets innovation", "Crafted with passion"; three-word slogans ("Fresh. Local.
  Delicious."); lots of em dashes; headings that could belong to any business. Use the owner's own
  words and specific facts instead ("Teresa starts baking at 4 AM").
- **Image tells:** AI-generated or glossy stock photos (too perfect, odd hands, plastic-looking food).
  Real photos only (section 3).
- **Fake proof:** invented reviews, star ratings, counts or "as seen in" logos (section 3 already
  bans these).

What makes a site look designed by a person: real photos of the actual place; layouts that change
from section to section (a full-bleed photo, then a menu set like a printed menu, then a split hours
block); some asymmetry; type with a point of view; details only this business has (the awning's red,
the box, the handwriting on the price cards); and copy that sounds like the owner talking.

### 5.4c What real store sites do (copy this, not the AI look)

Studied in December 2026: Lune Croissanterie, Hart Bageri, Tartine, Levain, Blue Bottle, Graza
and Fishwife. None of them look AI-made. What they have in common:

- **The photo is the design.** The first screen is one big photo or video of the actual product or
  the actual shop front, edge to edge or nearly. Hart Bageri's home page is basically one video of its
  sign. Lune is black space and a few lit pastries. Text sits on the photo or next to it, small.
- **One type family, maybe two, used plainly.** Tartine uses one monospaced font for everything.
  Hart: a mono + one sans. Lune: one grotesk. Headlines are set big in the same family as the body, or
  in one display face, not a new font per section. Licensed or distinctive faces, never the defaults.
  No italic accent words, no gradient words.
- **Square and plain.** Buttons are a solid block or a 1px outline, 0 to 2px radius, short label
  ("Order", "Shop now", "Gift cards"). Cards are usually just a photo with a name and price under it,
  no box, no shadow.
- **Few, quiet sections.** Five to seven sections on the home page. Most are: photo + one sentence +
  one link. Lots of empty space; long paragraphs are rare.
- **Small, flat navigation.** Logo plus three to five plain words (Locations, About, Pre-order, Gift
  cards). A thin announcement bar at most.
- **Labels are rare.** Small caps labels appear once or twice on a page, not over every heading.
- **One brand move, repeated, not ten.** Graza: drawn olive characters. Levain: a blue they put
  everywhere. Fishwife: their tin illustrations. Lune: the giant outlined letters of its name. Each site
  has one idea and lets photos and space do the rest. A bakery site with a scalloped edge AND a folk
  border AND a spinning seal AND a ticker AND dotted menu leaders is a costume, and reads as AI.
- **Copy is short and specific.** "Lune is an institution solely dedicated to the creation of
  croissants." "Big cookies baked in the Big Apple." Real facts, owner voice, no slogans.
- **Motion is almost absent.** Hover underlines, a slow photo crossfade, maybe one marquee. Nothing
  rises, spins or bounces on scroll.

The rule that follows: **pick one signature move and spend the rest on photos, type and space.**
If you are adding a second decorative effect, take one out. Before the design review, put a
screenshot of the first screen next to one of these sites. If yours looks busier, it is wrong.

### 5.5 Design review (before Dawid sees anything)

Do this for the first screen, again for the whole site before the preview link goes to Dawid, and
after any big change.

1. Take full-page screenshots of every page at **375px, 768px and 1440px** wide (Playwright), and look
   at them, don't just generate them. Also check 320px for overflow.
2. Look at them next to dawidapps.dev, the Rang Productions site and one of the 5.4c store sites. Would this sit comfortably in
   Dawid's portfolio next to those? If not, say what's weaker and fix it.
3. Score each line 1 to 5. **Anything under 4 gets fixed before Dawid sees it.**

   | Check | What a 5 looks like |
   | --- | --- |
   | First five seconds | On a phone, you know what the business is, where it is and how to reach it, and it looks premium |
   | Photos | Real, sharp, well cropped, consistent, doing most of the work |
   | Type | Clear hierarchy; headings big and tight; body easy to read; no orphans in headings |
   | Space and alignment | Consistent rhythm; nothing cramped; edges line up |
   | Colour | Matches the brand; contrast passes; sections alternate with purpose |
   | Personality | Couldn't be mistaken for another business's site; the signature detail lands |
   | Not AI-looking | None of the 5.4b tells; a stranger would guess a person designed it for this business |
   | Details | Hover and focus states, motion, favicon, preview image, 404 all finished |
   | The owner | They'd proudly send the link to a customer |

4. Give Dawid the scores with the screenshots and the preview link, and say honestly what you'd
   still improve.

## 6. Performance and accessibility

Targets, checked with Lighthouse in mobile mode on the preview build before launch:

| Check | Target |
| --- | --- |
| Performance | 90 or more |
| Accessibility | 100 |
| Best practices | 95 or more |
| SEO | 100 |
| Largest contentful paint | under 2.5 s |
| Layout shift | under 0.1 |

- Photos: resize to the largest size they are shown at (2× for retina), serve WebP or AVIF, set `width`
  and `height`, lazy-load everything below the first screen.
- **Strip location (EXIF/GPS) data from every photo** before it goes in the repo. Phone photos often
  record where they were taken.
- Accessibility to WCAG 2.2 AA:
  - text contrast at least 4.5:1, or 3:1 for large text
  - every control works with a keyboard, with a visible focus ring
  - form fields have labels
  - headings in order (one `h1` per page)
  - `lang` set on `<html>`
  - tap targets at least 44px
- Test on a real phone through the preview link, not only in a desktop browser.

## 7. Security

- **No secrets in the repo, ever.** No API keys, tokens or passwords in code, `.env` files that are
  committed, or the client's browser. Secrets go in Cloudflare's encrypted environment variables or
  Worker secrets. Before every commit, check the diff for anything that looks like a key.
- Never put a client's passwords or account logins in the repo, the README, a chat, or a document.
  Logins belong in a password manager owned by the account holder.
- Every account involved (GitHub, Cloudflare, domain registrar, Formspree) uses two-factor
  authentication. Remind Dawid if one doesn't.
- HTTPS everywhere: Cloudflare provides it. Redirect `www` to the main domain (or the reverse),
  pick one, and use it in every link and the sitemap.
- Add security headers in `public/_headers`:

  ```
  /*
    Strict-Transport-Security: max-age=31536000; includeSubDomains
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    Permissions-Policy: camera=(), microphone=(), geolocation=()
    X-Frame-Options: DENY
    Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self' https://formspree.io; form-action https://formspree.io; frame-ancestors 'none'; base-uri 'self'
  ```

  - `connect-src` and `form-action` allow the contact form to reach Formspree, with or without
    JavaScript.
  - With Cloudflare Web Analytics on, add `https://static.cloudflareinsights.com` to `script-src` and
    `https://cloudflareinsights.com` to `connect-src`.
  - Open the preview with the browser console open: any "Content Security Policy" error means
    something is blocked. If the framework inlines a small script, allow it by its hash, not with
    `'unsafe-inline'`.
  - Loosen the policy only for something the site really uses (e.g. a booking widget's domain), and
    note why in a comment.
- Third-party scripts are a risk and slow the site. Only add one the client needs (booking, ordering),
  loaded from the provider's official URL, never copied into the repo.
- Keep dependencies updated: run `npm audit` before launch and monthly on care plan sites; fix
  anything high or critical.
- DNS: when connecting the domain, add only the records Cloudflare asks for. **Never delete or change
  MX, SPF or other TXT records** unless Dawid says so; that breaks the owner's email.
- Forms: never build a form that collects passwords, card numbers, Social Security numbers, health
  information or anything about children. Payments go through the provider's own checkout page
  (Square, Stripe), never a form on our site.

## 8. Privacy

- **Collect the least possible.** The contact form asks for name, email (or phone), and a message.
  Nothing else unless the client needs it.
- **No tracking by default.** If the client wants visitor numbers, use Cloudflare Web Analytics (no
  cookies, nothing personal stored). No Google Analytics, Meta pixel, session recording or ad trackers
  unless the client asks, understands it, and the site says so.
- **No third-party embeds that track on page load:**
  - Google Maps: show a static map image with an "Open in Google Maps" link, or load the map only when
    the visitor clicks
  - YouTube: use `youtube-nocookie.com`, loaded on click
  - Instagram and Facebook: link to them, don't embed feeds
- Self-host fonts; no requests to Google Fonts' servers.
- If the site has a form or any analytics, add a short **Privacy** page in plain language: what is
  collected, where it goes (Formspree and the owner's email), how long it is kept, and who to email to
  have it deleted. Link it in the footer. Dawid confirms the wording with the owner.
- Don't show photos of customers, staff or children without the owner confirming they agreed.

## 9. Admin panel (optional extra)

For owners who want to change things themselves: hours, prices, menu or services, the announcement
banner, photos. Only build it when Dawid says the client bought it.

**How it works:**
1. Everything editable lives in `src/content/site.json` (and photos in `public/images/uploads/`).
   The admin panel can change only the fields listed in a schema (e.g. `src/content/schema.ts` with
   zod), never page layout or code.
2. The panel is a page at `/admin`, protected by **Cloudflare Access** (Zero Trust). The owner logs in
   with a one-time code sent to their email. No passwords to store or leak. The Access policy allows
   only the owner's email address(es) and Dawid's.
3. Saving sends the edited JSON to a small Cloudflare Worker / Pages Function at `/api/admin/save`.
   It:
   - checks the Cloudflare Access token itself (`Cf-Access-Jwt-Assertion` header, checked against the
     team's public keys and the application's audience). Don't rely on Access alone.
   - validates the data against the schema: types, lengths, allowed fields only
   - for photos: accepts JPEG, PNG or WebP only, checks the file's real type (not just its name), and
     caps the size (5 MB). Resize and re-encode in the browser before upload, which also strips
     location data.
   - commits the change to the GitHub repo with a fine-grained token that can only write that one
     repo's contents. The token is a Worker secret.
4. Cloudflare rebuilds the site from the new commit, usually within a minute or two. The panel says
   "Saved. Live in about 2 minutes."

**Why this design:**
- every change is a git commit, so there's full history and any mistake can be undone
- there's no database to secure or pay for
- the owner can't break the layout

**Rules:**
- render every edited value as plain text, never as HTML
- show a preview before saving
- keep the panel simple: one form, grouped like the site's pages, with labels the owner would use
  ("Saturday hours", not `hours.sat`)
- document how to add or remove an admin user in the client README
- care plan only: if the client leaves for a handoff, move Access and the Worker to their account,
  or remove the panel

## 10. Search and Google

On every site:
- a unique `<title>` and meta description per page, naming the business and its town
- `sitemap.xml` and `robots.txt`
- `LocalBusiness` structured data (JSON-LD, the most specific type that fits, e.g. `Restaurant`,
  `HairSalon`), with name, address, phone, hours, URL and logo, matching the Google Business Profile
  exactly
- a link to the Google Business Profile (e.g. a "Leave us a review" button), and the new site's URL
  added to the profile (the owner or Dawid does this; the owner manages the profile)
- Dawid adds the site to Google Search Console and submits the sitemap after launch

Never promise rankings, in copy or in conversation.

## 11. How a build goes

1. **Read** the client notes in the repo and the client's project brief answers (Dawid pastes them in). List anything missing as
   questions for Dawid, all at once.
2. **Set up** the repo from the layout above, with `site.json` filled from the client notes.
3. **Direction:** fill in the design idea (5.2), build the home page's first screen, run the design
   review (5.5) on it, and show Dawid before building the rest.
4. **Build** phones first, then check tablet and desktop. Run the design review on the whole site.
5. **Preview:** push a branch; give Dawid the Cloudflare preview link and a short list of what to look at.
6. **Changes** are included until the client is happy. Keep each round of changes in its own commit.
7. **Pre-launch checklist** (all must pass):
   - [ ] No `TODO`, lorem ipsum or placeholder images (`grep -rn "TODO" src/`)
   - [ ] Contact form sends a test message that arrives at the owner's email
   - [ ] Phone link dials, address opens directions, every link works
   - [ ] Design review (5.5) scores 4 or more on every line, with screenshots given to Dawid
   - [ ] Lighthouse targets met on mobile
   - [ ] No horizontal scroll at 320px; checked on a real phone
   - [ ] Favicon, link preview image, 404 page, Privacy page if needed
   - [ ] Security headers present (check the response headers)
   - [ ] Sitemap, robots.txt, structured data valid (Google's Rich Results Test)
   - [ ] `npm audit` clean of high/critical
   - [ ] Photos stripped of location data
8. **Launch** only when Dawid says to: connect the domain, confirm https and the www redirect, send a
   real test through the form, and tell Dawid it's live.
9. **Write the client README:**
   - what the site is
   - where each account lives (names only, never logins)
   - how to change hours, prices and photos
   - how to run it locally
   - for handoff clients, how deploys work

## 12. Care plan upkeep (monthly)

- Every care plan site has an UptimeRobot monitor from launch day (setup in the starter README), so
  Dawid hears about an outage before the owner does.
- Check that the site loads and that the form delivers.
- Write the monthly note for the owner (section 14).
- `npm audit` and update dependencies, then check that the build still passes.
- Make the owner's text and photo changes. A small change is a text or photo change; bigger
  requests go to Dawid to price.
- Look for expiring things: domain renewal (the owner pays, but remind them), Formspree plan limits.

## 13. Commits and code

- Small commits with plain messages ("Add Saturday hours to the footer").
- Every source file starts with a short comment saying what it is, and a `Last changed: YYYY-MM-DD` line.
- Never commit `.env` files, secrets, client logins, or the client's private documents.
- No AI model names in commits, code or docs.
- Push to a branch; `main` is what's live. Merge to `main` only when Dawid approves.

## 14. Keeping clients happy (and on the care plan)

A care plan client keeps paying when they're proud of the site and can see that Dawid looks after it.
Help Dawid with both.

**During the build**
- Show the direction early: the home page's first screen within 2 to 3 days, before building every
  page. A wrong direction caught then costs an hour; caught at the end, it costs the client.
- Use the client's own words and photos wherever possible. Owners love seeing their business shown well.
- Changes are included until they're happy (section 2). Make each round quickly and list what changed.

**At launch**
- Give Dawid a short, friendly launch message to send: the link, how customers will find it (Google
  profile link), how to ask for changes, and what the care plan covers.
- Two weeks after launch, remind Dawid to ask for a short quote he can use as a testimonial.

**Every month (care plan)**
- Write Dawid a short report he can forward to the owner. Keep it to five lines, all true:

  ```
  Hi <first name>, here's your website for <month>:
  - Up and running all month (checked every 5 minutes)       <- only if UptimeRobot shows it
  - <n> messages came in through the contact form             <- from Formspree, if available
  - Changes made: <list, or "none requested">
  - Coming up: <e.g. "Want holiday hours on the site? Just send them.">
  ```

- Look ahead for the owner: holiday hours, seasonal menus, new photos from their Instagram. Suggest
  one small useful update a month; don't push extras.
- Changes the owner asks for: done within 2 to 3 days, and say when it's live.
- Never surprise the owner with a charge. Anything beyond a small change goes to Dawid to quote first.

**If something goes wrong**
- Tell Dawid straight away what broke, what you did, and what to tell the owner. Fix first, explain
  plainly, don't hide it.

## 15. Demo and practice sites

Practice sites test this standard and the starter before a real client depends on them, and can be
shown as samples. They must never pass as a real business.

- Invent the business: a made-up name that isn't a real business nearby (search for it first), a
  `555-01xx` phone number, a made-up street address, and `example.com` email addresses.
- Every page shows a small, visible line: **"Demo site by Dawid Pankiewicz. Not a real business."**
- Add `<meta name="robots" content="noindex">` and no `LocalBusiness` structured data, so Google never
  lists it as a real place.
- Contact form: point it at Dawid's own Formspree test form, or turn it off with a note.
- Photos: only ones Dawid has the rights to use (his own, or free-licence photos with the licence noted
  in the README). No AI-generated people or food.
- Build them to the full standard (design review, Lighthouse, checklist), since that's the point.
- On dawidapps.dev, list them as "Demo", never next to "client" wording.
