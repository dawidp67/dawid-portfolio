<!-- Last changed: 2026-12-01 -->

# Portfolio redesign: design

## Why

Dawid is a high school sophomore in Des Plaines, IL who builds iPhone apps and is starting a freelance web design business. He is buying one domain that has to do two jobs:

1. Show his work to **colleges and employers**.
2. Bring in **web design clients** (local small businesses).

The current site (`index.html`, `app.js`, `styles.css`, built ~2026-11-17) pretends to be an iPhone home screen. Dawid wants it gone: he likes iOS-quality polish but not the iPhone/iPad metaphor, and it needs to look modern and professional to a business owner who has never heard of him.

## Goals

- A person-first site: a visitor learns who Dawid is in one screen, then sees real work.
- A business owner can see what Dawid does for websites, what it costs, and send an inquiry without leaving the page.
- A college reader can open any app and read the real story behind it (problem, what he built, hard part, stack).
- Looks like it belongs next to his references (see Visual direction).

## Non-goals

- Blog, CMS, admin panel, user accounts, analytics dashboards.
- Online payments or booking.
- Redirects from the old `/#/studio` hash links (the old site was never on the new domain).

## Anti-goals (fails even if it works)

- **Any claim that isn't true.** No fake clients, testimonials, reviews, client counts or "trusted by" logos. As of 2026-12-01 **no website work is live**; the Ivaska Builders redesign is an unsolicited concept and must be labeled that way everywhere it appears.
- **AI-sounding copy.** Plain human sentences, Dawid's own existing wording from `app.js` wherever possible, few em-dashes, no marketing-bot phrases ("elevate", "seamless", "unlock", "in today's digital landscape").
- **The iPhone home-screen look** (app icon grid, dock, status bar, "tap an app").
- A sales-page feel that would put off a college reader.

## Constraints (Dawid's standing rules)

- Every source file starts with a header comment that includes its last-changed date.
- No placeholder text except where real content is pending, and then marked `TODO` in code and visibly obvious in dev.
- **TODO in production (Claude's call):** a visitor never sees "TODO". Any field still marked TODO is left out of the production render; a list item that is TODO is dropped; a block whose required content is TODO (e.g. a before/after concept) is hidden. A project card with only its name and status filled in (StopBy today) still shows, as name + "In development", with no tagline and no detail-page link until its sections are filled in.
- Ask Dawid before any big structural decision not covered here.
- Mobile-first: business owners will mostly see it on a phone.
- Accessibility basics: semantic HTML, keyboard-usable slider and form, visible focus, alt text, and every animation respects `prefers-reduced-motion`.

## Approaches considered

1. **Next.js + Tailwind + shadcn on Vercel. Picked by Dawid.** Same setup as getstudio.app and the Ivaska mockup (`E:\Prog Folder\newivaskaweb`), and most of his references (shadcn, Magic UI, Skiper, Vengeance UI) ship React + Tailwind components that can be copied in. Cost: install and build step.
2. Keep plain HTML/CSS/JS. Nothing to install, but every effect from the references must be hand-rebuilt and will look less like them.
3. Astro + Tailwind with React islands. Faster pages that nobody would notice at this size, plus a third framework to maintain.

## Decided by Dawid

- **Layout: "you first."** Lead with Dawid himself, not with a sales pitch and not with a two-door split.
- **Before/after section** for the concept redesigns, with a drag slider.
- **Pricing shown publicly:** websites **from $450**, care plan **$35/month**.
- **Stack:** option 1 above.
- **Domain:** Dawid buys it himself; name not chosen yet.

## Page structure (one long home page + app detail pages)

```
Nav:  Dawid Pankiewicz            Work  Websites  Contact
Hero: I'm Dawid. I build iPhone apps and websites.
      High school developer, Chicago area.
      [See my work]  [Get a website]
Work: cards for Studio, Python Grader, Study Hub, PickyUp,
      Sideline (planned), StopBy (building). Card -> /work/<id>
Before / after: drag slider per concept
      Ivaska Builders  - concept redesign
Need a website?  From $450 · $35/mo care plan
      What's included (short list) + inquiry form
About: short bio + timeline (from the old Changelog)
Footer: Resume · GitHub · Email
```

### Work cards and `/work/[id]` pages

- Content comes from the `APPS` array in the current `app.js`, moved to a typed data file (e.g. `content/projects.ts`). Keep every field that exists today: title, tagline, category, status, stats, links, shots, sections.
- Status shows honestly on each card: "Coming to the App Store", "In use", "Live", "Open source", "Planned", "In development".
- Detail page: tagline, stats row, links, screenshots, then the sections in order.
- StopBy keeps its existing `TODO`s until Dawid supplies the content.
- Existing screenshots in `assets/shots/` and icons in `assets/icons/` are reused. `assets/icons/pickyup.png` is an old placeholder and is not carried over.

### Before/after

- One block per concept: business name, a one-line label **"Concept redesign. Not commissioned by [business]."**, and a slider comparing a screenshot of the business's current site (left) with Dawid's redesign (right), on both desktop and phone widths.
- Under each slider: a link to the live concept (Ivaska: `https://new-ivaska-web.vercel.app`) and 2–3 plain sentences on what changed and why.
- **Gated on permission:** each block ships hidden behind a flag in the data file until Dawid confirms the business is OK being shown (`TODO: confirm with Ken Ivaska`). The section hides itself if no block is enabled.
- **Gerardo's Auto Repair is left out** (Dawid, 2026-12-01). The data shape still allows more concepts later.
- Ivaska facts must match the verified list in Dawid's Ivaska notes; nothing about Ivaska beyond what is already on ivaskabuilders.com.

### Need a website?

- Price line: "Websites from $450. Care plan $35/month." Nothing else about price.
- Short list of what's included, written only from what Dawid actually delivers (mobile-first design, contact form, deployed and connected to their domain). Anything not confirmed is marked `TODO` for Dawid.
- Inquiry form fields: name, business name, email, current website (optional), what you need (textarea). Posts to **Formspree** (as on the Ivaska mockup) using an env var `NEXT_PUBLIC_FORMSPREE_ID`; the form id is a `TODO` because Dawid creates the Formspree form himself. Shows clear success and error states; works without JavaScript via a plain form POST.
- Submissions go to `dawidsapps@gmail.com` (the contact email already in `app.js`).

### About

- Bio text from the old About app (sophomore, Des Plaines, what he cares about, next, outside of code).
- Timeline built from the old Changelog entries (10.0 / 9.5 / 9.0), reworded as school years, without the "version" framing. Dawid confirmed every entry is correct on 2026-12-01. "Website concepts for local Chicago-area businesses" stays worded as concepts.

## Visual direction

- References: uiverse.io, details.so/inspo, animmasterlib.dev, skiper-ui.com, vengenceui.com, ui.shadcn.com, magicui.design.
- Before building pages, the builder makes **2–3 small hero + work-card mockups** in different directions (e.g. light and editorial, dark with subtle glow, neutral with one accent) and Dawid picks one. Colors, type and motion follow his pick.
- Picked 2026-12-01: variant A (editorial: oversized type, hairline rules, numbered list) in a dark palette.
- Keep the self-hosted **Funnel Display / Funnel Sans** fonts unless the chosen direction calls for something else.
- Motion is subtle and scroll-safe (CSS or Motion library; scroll effects via CSS scroll-driven animations where possible, the lesson from getstudio.app being choppy with JS-driven scroll).

## Project setup (Claude's calls)

- **Own git repo.** `PortfolioWebsite` currently has no repo of its own; it sits untracked inside a repo at `E:\Prog Folder` whose remote is `dawidp67/studio`. That outer repo is left untouched. The builder runs `git init` in `PortfolioWebsite`, first commits the current static site as-is (so it is kept in history), then builds the Next.js app in the same folder, replacing the old files. A GitHub repo (e.g. `dawidp67/portfolio`) and the Vercel project are created only with Dawid's go-ahead.
- Next.js (App Router) + TypeScript + Tailwind + shadcn, statically rendered. Mirror versions and conventions from `E:\Prog Folder\newivaskaweb`.
- Copied components from the reference libraries live in `components/ui/` with a header comment naming their source.
- `RESUME_URL` stays a `TODO` until Dawid adds `resume.pdf`; the Resume link hides while it's empty.
- Page metadata and one Open Graph image; the description says only true things.
- Domain connected in Vercel once Dawid buys it.

## Done means

- `next build` passes with no type errors.
- Checked at phone (375px) and desktop widths in a browser; slider and form work by keyboard; reduced-motion turns off animation.
- Every sentence on the site traces to `app.js`, this doc, or something Dawid confirmed.
- README updated: how to run, where content lives, the remaining TODO list.

## Left to the builder

- Component choice from the reference libraries, file layout, and the exact copy for the short "what changed" paragraphs (within the copy rules).
- The before/after slider implementation (a small custom one or a copied component).
