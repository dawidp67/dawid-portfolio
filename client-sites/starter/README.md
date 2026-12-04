<!-- Starter for Dawid's client websites: how to start a new client site from it, run it, and launch it.
     Last changed: 2026-12-04 -->

# Client site starter

The starting point for every client website: Astro (static), Tailwind CSS, a Formspree contact form,
security headers, sitemap, robots.txt, structured data, privacy page and 404 page. It ships no
JavaScript to visitors.

Its look follows dawidapps.dev (dark and light sections that slide over each other, big display type,
headings whose words rise into place). It's a starting quality bar, not a design to reuse: every client
gets their own colors, fonts and layout (standard section 5).

`CLAUDE.md` holds the client site standard that every build session follows, with a **Client notes**
section on top to fill in per client.

## Start a new client site

1. On GitHub, open this repo and click **Use this template → Create a new repository**.
   Name it after the business (`rang-productions-site`) and keep it **Private**.
2. Fill in **Client notes** at the top of `CLAUDE.md` from the intake.
3. Start a Claude Code session on the new repo and ask it to build the site. It fills
   `src/content/site.json`, restyles `src/styles/global.css`, and reshapes the pages.
4. Before launch, `npm run check` must say "No TODOs left", and the pre-launch checklist in
   `CLAUDE.md` (section 11) must pass.

## Where things are

| To change | Edit |
| --- | --- |
| Name, phone, address, hours, services, prices, banner | `src/content/site.json` |
| Colors and fonts | `src/styles/global.css` (the `@theme` block) and the `@fontsource` imports in `src/layouts/Base.astro` |
| Page layout | `src/pages/*.astro`, `src/components/*.astro` |
| Contact form | set `formspreeId` in `site.json` (the part after `/f/` in the Formspree form URL) |
| Security headers | `public/_headers` |
| Photos | files in `public/images/` (resized, WebP, location data stripped), listed under `photos` in `site.json` (3 hero, 5 gallery) |
| Link preview image | add `public/og.png`, 1200×630 |
| New page | add it to `src/pages/` and to the list in `src/pages/sitemap.xml.ts` |

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # builds to dist/
npm run preview   # serves dist/ to check the real build
```

## Deploy on Cloudflare

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**, pick the repo.
2. Framework preset **Astro**; build command `npm run build`; output directory `dist`.
3. Every push to `main` deploys; every other branch gets its own preview link.
4. At launch: **Custom domains → Set up a domain**. Add only the DNS records Cloudflare asks for and
   never touch MX, SPF or other TXT records (that breaks the owner's email).

## Uptime alerts (UptimeRobot, free)

Sends Dawid an email if a client site goes down. Set up once per account, then one monitor per site.

1. Sign up at uptimerobot.com (free plan: 50 monitors, checked every 5 minutes). Turn on two-factor
   authentication in **My Settings**.
2. **+ New monitor** → type **HTTP(s)**.
   - Friendly name: the business name
   - URL: the live site's main address, e.g. `https://example.com`
   - Interval: 5 minutes
3. Alert contacts: Dawid's email (it's added by default). Optionally add the Uptime Robot phone app
   for push alerts.
4. Optional, catches a broken page that still loads: edit the monitor, choose **Keyword**, and set the
   keyword to the business name with "Alert when keyword doesn't exist".
5. Do this for every care plan site at launch. When a site leaves the care plan, pause or delete its
   monitor.

When an alert comes in: open the site on your phone, then check the latest deploy in Cloudflare.
A failed or bad deploy can be rolled back from **Deployments → ⋯ → Rollback**.
