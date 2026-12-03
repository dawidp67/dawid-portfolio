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

## Where things live

- `content/site.ts`: contact details, prices, what's included, About text, timeline.
- `content/projects.ts`: the apps. A project gets its own `/work/<id>` page once it has at least one finished section.
- `content/concepts.ts`: website concept redesigns for the before/after slider. Screenshots go in `public/concepts/`.
- `lib/content.ts`: the rules for what is visible. Pages just render what it returns.
- `components/`: one file per section (`hero`, `work`, `concepts`, `about`, `hire`, ...).

## How TODOs work

Any string that starts with `TODO` is unfinished content. In `npm run dev` it shows highlighted in yellow; in a production build it's hidden.
Unapproved concepts (`approved: false`) are hidden in production too, along with their nav link.

## Environment variables

Copy `.env.example` to `.env.local` for local testing.

- `NEXT_PUBLIC_FORMSPREE_ID`: the Formspree form id (the part after `formspree.io/f/`). Without it the contact section shows an email link instead of the form.
- `NEXT_PUBLIC_SITE_URL`: the live URL, `https://dawidapps.dev`. Used for the social preview image links.

## Deploy

Import `dawidp67/dawid-portfolio` into Vercel with the Next.js preset, set both environment variables for Production, and deploy.

The domain `dawidapps.dev` is registered at name.com (DNS on name.com's nameservers). `dawid@dawidapps.dev` forwards to Gmail through name.com's MX and SPF records. When connecting the domain in Vercel, add only the A and CNAME records Vercel asks for and keep the existing MX and TXT records.

## Still to do

- [ ] Resume PDF: add `public/resume.pdf`, set `RESUME_URL = "/resume.pdf"` in `content/site.ts`
- [ ] Formspree: create the form and set `NEXT_PUBLIC_FORMSPREE_ID`
- [ ] Ivaska Builders: Ken's OK (then `approved: true`) and 2–3 sentences on what changed
- [ ] StopBy: pitch, sections and a real icon
- [ ] "What's included": anything beyond the three current items
- [ ] Confirm the reply time in the form's thank-you message
- [ ] Domain: add `dawidapps.dev` and `www` in Vercel, then the A/CNAME records in name.com
- [ ] Email: confirm a test email to `dawid@dawidapps.dev` arrives in Gmail
- [ ] Studio: real App Store screenshots
- [ ] PickyUp: screenshots
