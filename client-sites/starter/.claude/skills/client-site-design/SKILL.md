---
name: client-site-design
description: How to design a website for one of Dawid's clients (local businesses) so it looks made by a person, not by AI. Use before choosing fonts, colors or layout for a client or demo site, before adding any visual effect, and before showing a preview to Dawid or a client. Covers the client's brief, the one-signature-move rule, what real store sites do, the AI tells to avoid, and the screenshot review.
---

<!-- Last changed: 2026-12-07 -->

# Client site design

Dawid's clients pay $450+ and a $35/month care plan. If the site looks AI-made, they read it as
"cheap, didn't care" and cancel. People spot the AI look in seconds. This skill is the short version;
the full rules are in the client site standard (`CLAUDE.md` in a client repo, or
`docs/client-site-standard.md` in dawidp67/dawid-portfolio, sections 5.1 to 5.5).

## The rule

**One signature move. Spend everything else on photos, type and space.**

Before adding any decorative effect, name the one it replaces. If a second decoration slips in, take
one out. A bakery with a scalloped edge AND a folk border AND a spinning seal AND a ticker AND dotted
menu leaders is a costume. That exact site was rejected as "clearly AI" in December 2026.

## Order of work

1. **Read the client's brief first.** Their colors win: adjust the shade, never the hue. Light or dark
   as they chose. Their "avoid" answers are rules. Their words go in the copy.
2. **Write the direction in five lines** before any code:
   - three feel words
   - palette: background, text, one accent
   - type: one family, or one plus a mono
   - first screen: which photo, which words, which one button
   - the one signature move
3. **Look at a reference first.** Screenshot the first screen of one of the sites below, and keep it
   open while you build.
4. Build. Photos and real content go in first, decoration last (if any).
5. Run the review (bottom of this file) before Dawid sees anything.

## What real store sites do

Studied: Lune Croissanterie, Hart Bageri, Tartine, Levain, Blue Bottle, Graza, Fishwife.

| Pattern | What it looks like |
| --- | --- |
| The photo is the design | First screen = one big photo or video of the product or the shop, edge to edge. Text small, on or beside it. |
| One type family | Tartine: one mono for everything. Hart: one mono + one sans. Lune: one grotesk. Headlines are the same voice as the body, just bigger. |
| Square and plain | Buttons are solid blocks or 1px outlines, 0–2px radius, 1–2 word labels. Products = photo + name + price, no box, no shadow. |
| Few quiet sections | 5–7 on the home page. Most are photo + one sentence + one link. Lots of empty space. |
| Small flat nav | Logo + 3–5 plain words. A thin announcement bar at most. |
| Labels are rare | Small caps labels once or twice a page, not above every heading. |
| One brand idea | Graza: olive drawings. Levain: its blue. Lune: giant outlined letters. Only one each. |
| Short, specific copy | "Lune is an institution solely dedicated to the creation of croissants." Facts, not slogans. |
| Almost no motion | Hover underline, maybe a slow photo crossfade. Nothing rises, spins or bounces on scroll. |

Good signature moves (pick ONE): the shop's real color used boldly as solid blocks; the logo or name
set huge once; one hand-drawn mark taken from the shop (sign, box, price card); one consistent photo
treatment; one typeface with real character.

## AI tells: never, unless the client's brand truly calls for it

- **Layout:**
  - a centered hero with a pill badge, a gradient word and two buttons
  - rows of 3–4 identical icon cards
  - every section built as eyebrow + centered heading + paragraph + card grid
  - stats strips, newsletter boxes
- **Visual:**
  - purple, indigo or blue gradients, gradient text
  - glowing blobs, dot grids, glass panels
  - the same soft shadow and big radius on everything, hover lift on every card
  - icons standing in for photos, emoji in headings
- **Type:**
  - Fonts: Inter, DM Sans, Poppins, Montserrat, Manrope, Plus Jakarta Sans, Outfit, Space Grotesk, Figtree, Fraunces, Playfair Display, Lora, Cormorant.
  - An italic accent word in a second color in every heading.
  - Cream background + soft serif + italic accent word is the #1 AI look.
- **Costume:** stacking every cliché of the business type. Retro bakery: condensed caps, scallops,
  folk borders, stamps and seals, tickers, dotted leaders, hard-shadow buttons.
- **Softness:** pills, soft shadows and rounded everything.
- **Motion:** every block fading up the same way.
- **Copy:**
  - "Elevate", "Unlock", "Seamless", "Discover", "Crafted with passion", "Where tradition meets…"
  - three-word slogans, lots of em dashes
- **Images:** AI-generated or glossy stock photos. Use real photos of the business. Demos use
  licensed photos, or honest grey placeholders at the real sizes.
- **Fake proof:** invented reviews, ratings, counts or logos.

## Fonts

Self-host with `@fontsource`. Check every glyph the site needs (Polish: ą ć ę ł ń ó ś ź ż) by
rendering a test line in the browser, not by trusting the package. Choose for the business, not from
habit. Free faces that are not yet AI defaults, worth trying:
- grotesks: Schibsted Grotesk, Hanken Grotesk, Public Sans, Archivo, Familjen Grotesk
- monos for prices, hours and labels: IBM Plex Mono, JetBrains Mono
- serifs with a point of view: Newsreader, Young Serif, Gloock

If the client has a logo or sign with a typeface, match its spirit before anything else.

## Review: before Dawid sees anything

1. Screenshot every page at 375, 768 and 1440 wide with Playwright, and check 320 for horizontal
   scroll. Look at the images.
2. Put your 1440 and 390 first screens next to the same widths of one reference site (Tartine or
   Hart Bageri work well). **If yours is busier, cut until it isn't.**
3. Count decorative effects on the home page. More than one signature move plus plain hovers = cut.
4. Score 1–5. Anything under 4 gets fixed:
   - first five seconds on a phone
   - photos
   - type
   - space
   - color
   - personality
   - not AI-looking
   - details: focus states, favicon, 404, preview image
   - would the owner proudly send it to a customer
5. Send Dawid the scores, the screenshots, the preview link, and an honest line on what's still weak.
