<!-- Last changed: 2026-12-03 -->

# Dawid Pankiewicz: portfolio

My personal site. It shows my iOS apps to colleges and employers, and it's where local businesses can ask me for a website.
One static Next.js site (App Router, Tailwind CSS 4, shadcn/ui), hosted on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000, shows TODOs highlighted
npm test        # content visibility rules (Vitest)
npm run lint
npm run build   # production build, TODOs hidden
```

## Client sites

`docs/client-site-standard.md` is the standard every session follows when building a client's website:
stack and hosting, design do's and don'ts, security, privacy, the optional admin panel, and the launch
checklist. Copy it into each client repo as `CLAUDE.md`.

## Link previews

Each project page has its own preview image in `public/og/<id>.png`. After changing a project's name, tagline, badges or screenshots, run:

```bash
node --experimental-strip-types scripts/og-images.mts
```

It needs Playwright's Chromium (`npx playwright install chromium` once). Projects whose tagline is still a TODO are skipped and use the site-wide image, `app/opengraph-image.png`.

## Pages

- `/`: intro, selected apps and the Rang Productions before/after.
- `/work` and `/work/<id>`: every project, and a case study for each one with written sections.
- `/websites`: client sites and concept redesigns, each with a before/after slider. Hidden when there are none to show.
- `/about`: About text and the timeline.
- `/contact`: prices, what's included and the inquiry form.

The look (alternating dark and cream sections that slide over each other, words that rise in, scroll-lit text,
hand-drawn marks, rolling button labels, the frosted header, phone screenshots in Apple's iPhone bezel) comes
from the Studio website.

## Where things live

- `content/site.ts`: contact details, prices, what's included, About text, timeline.
- `content/projects.ts`: the apps. A project gets its own `/work/<id>` page once it has at least one finished section.
- `content/concepts.ts`: client sites (`kind: "client"`) and concept redesigns for `/websites`. Before/after screenshots go in `public/concepts/` (desktop 1280×800, phone 375×812).
- `public/shots/`: real app screenshots. Phone screenshots are 600×1304 and are framed by `public/bezels/`.
- `lib/content.ts`: the rules for what is visible. Pages just render what it returns.
- `components/ui-bits.tsx` (sections, buttons, phone frame) and `components/fx.tsx` (motion effects). Under reduced motion nothing moves and nothing waits to appear.

## How TODOs work

Any string that starts with `TODO` is unfinished content. In `npm run dev` it shows highlighted in yellow; in a production build it's hidden.
Unapproved concepts (`approved: false`) are hidden in production too, along with their nav link.

## Environment variables

Copy `.env.example` to `.env.local` for local testing.

- `NEXT_PUBLIC_FORMSPREE_ID`: the Formspree form id (the part after `formspree.io/f/`). Without it the contact section shows an email link instead of the form.
- `NEXT_PUBLIC_CLARITY_ID`: the Microsoft Clarity project id (set in Vercel for production only). It loads Clarity (heatmaps and recordings, form fields masked) and shows a one-line notice in the footer. Without it neither appears.
- `NEXT_PUBLIC_SITE_URL`: the live URL, `https://dawidapps.dev`. Used for the social preview image links.

## Deploy

Import `dawidp67/dawid-portfolio` into Vercel with the Next.js preset, set both environment variables for Production, and deploy.

The domain `dawidapps.dev` is registered at name.com (DNS on name.com's nameservers). `dawid@dawidapps.dev` forwards to Gmail through name.com's MX and SPF records. When connecting the domain in Vercel, add only the A and CNAME records Vercel asks for and keep the existing MX and TXT records.

## Still to do

- [ ] Ivaska Builders: Ken's OK (then `approved: true`) and 2–3 sentences on what changed
- [ ] StopBy: pitch and sections (screenshots once it has a UI)
- [ ] Rang Productions: waiting on their rebrand. Then retake the after screenshots and set `liveUrl` in `content/concepts.ts` (that turns on the "Visit the site" button)
- [ ] Python Grader: a line from the teacher (`quote` in `content/projects.ts`)
- [ ] PickyUp: screenshots, if it gets a styled UI
