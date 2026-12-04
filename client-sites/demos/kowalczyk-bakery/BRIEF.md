<!-- Everything known about the Kowalczyk's Corner Bakery practice client: the inquiry, every email,
     the project brief and the site visit. A build session copies this into the "Client notes" section of
     the site's CLAUDE.md. This is a DEMO: the business is made up (standard section 15).
     Last changed: 2026-12-04 -->

# Kowalczyk's Corner Bakery (demo client)

**This business is invented for practice.** It was checked: no real business by this name exists in
Des Plaines. All contact details are fake. Follow standard section 15 (demo sites) on top of everything
else.

## The client

- **Owner:** Teresa Kowalczyk. Not comfortable with computers; reads email on her phone. Warm, direct.
  Her husband reviews the costs.
- **Daughter:** Ania. Takes the photos for their Facebook page, filled in the brief, will check the
  Polish text before launch.
- **Best contact:** email (teresa@example.com). Phone (847) 555-0148.
- **Visits:** Tuesday or Wednesday after 11 AM. Never Saturday morning.

## The business (exact wording, use everywhere)

- **Name:** Kowalczyk's Corner Bakery
- **Address (demo, invented):** 100 Example Street, Des Plaines, IL 60018
- **Phone (demo):** (847) 555-0148
- **Email (demo):** teresa@example.com
- **Domain:** kowalczykbakery.com (sandbox: bought on Cloudflare in Teresa's name; Dawid is a member)
- **Online ordering:** Square Online, pickup only: `https://kowalczyk-bakery.square.site` (sandbox)
- **Google Business Profile:** exists (link not real in the demo)
- **Since:** 2012. Write "since 2012" (Teresa's choice), never "14 years".
- **Story (Teresa and Ania's words):** Teresa's parents opened a bakery in Kraków; she learned there and
  opened this one in Des Plaines in 2012. Same recipes. Everything made fresh every morning; she starts
  baking at 4 AM.
- **Hours:** Tuesday to Saturday 6 AM – 2 PM. Closed Sunday and Monday.
  Fat Tuesday (Feb 9, 2027): opens at 5 AM.
- **Square pickup times:** Tuesday to Saturday 6:30 AM – 1:30 PM; Fat Tuesday pre-orders open ahead.

### Menu and prices (from the brief, exactly)

| Item | Price |
| --- | --- |
| Paczki: rose, custard, prune, raspberry, apricot | $2.25 each, $24 a dozen |
| Babka | $14 |
| Chrusciki | $9 a box |
| Rye bread | $6.50 |
| Kolaczki | $12/lb |
| Custom cakes for parties | Call for price |

Write the Polish names with correct diacritics where they're Polish words (pączki, chruściki,
kołaczki) on the Polish version; on the English version use the spelling customers know, and decide
with Dawid whether to show "pączki" on English pages too.

## What they asked for (the brief)

- **Colors (client's choice, these win, standard 5.2):** main **#b3202a**, red like the awning outside;
  accent **#f4e9d8**, cream like the bakery boxes. **Not pink.** Adjust shade only if contrast needs it.
- **Light or dark:** mostly light.
- **Feel:** warm and friendly, classic and trusted, rustic and handmade.
- **Sites they like:** a Chicago bakery site (name unknown) with **big pictures of the food, not
  cluttered**.
- **Don't want:** music, pop-ups. **No photos of Teresa.**
- **Pages:** Home, About, Menu, Prices, Gallery, Contact. (Menu and prices can be one section.)
- **Main action:** Order online (Square). Second: call. Fat Tuesday pre-orders matter most: the phone
  "rings all day" that day.
- **Photos:** Dawid's 14 shots from the visit (counter, paczki trays, the red awning, bread shelf) and
  ~30 of Ania's, mostly food. OK to use photos from their Google listing. In the demo none of these
  exist: use the starter's photo placeholders, each naming the specific shot it needs.
- **Polish version:** yes. Many customers are older and speak only Polish.
- **Deadline:** live before Feb 1, 2027, ahead of Fat Tuesday.

## What was agreed (emails)

- Base site $450 + "Order online" section and Square Online setup $50 + Polish version $50 = **$550**.
- Paid $250 by check (made out to Andrzej Pankiewicz). **$300 due when the site is live.**
- **Care plan**, $35/month: Dawid hosts it and makes changes.
- **Polish text:** Dawid writes it (he is fluent; Seal of Biliteracy in Polish). Ania checks it before
  launch.
- Square Online was set up together at the bakery; the site only links to it. No payments on the site.

## Build notes for the session

- Language: English at `/`, Polish at `/pl/`, same design, a clear EN | PL switch in the header, `lang`
  set per page (`en` / `pl`), `hreflang` alternates. Draft the Polish copy in its own content file so
  Dawid can edit it; mark every Polish string for his review in the hand-off.
- The Order online button links to the Square URL and opens in the same tab. Make Fat Tuesday
  pre-ordering obvious on the home page (a seasonal banner via `announcement` in site.json is ideal).
- Demo rules (standard 15): the visible "Demo site by Dawid Pankiewicz. Not a real business." line on
  every page, `noindex`, no LocalBusiness structured data.
