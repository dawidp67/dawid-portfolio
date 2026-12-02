<!-- Last changed: 2026-12-01 -->

# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the iPhone home-screen portfolio with a person-first Next.js site that shows Dawid's apps to colleges/employers and brings in web design inquiries.

**Architecture:** One static Next.js App Router site. All copy lives in typed data files under `content/`; `lib/content.ts` decides what is visible (TODO fields, unapproved concepts, the resume link) so pages stay dumb. Home page is one long scroll of sections; each project with real content gets a statically generated `/work/[id]` page.

**Tech Stack:** Next.js 16.2.9, React 19.2.4, TypeScript 5, Tailwind CSS 4, shadcn/ui (new-york, neutral, lucide), `motion` 12, Vitest for the content rules, Formspree for the form, Vercel for hosting.

**Spec:** `docs/superpowers/specs/2026-12-01-portfolio-redesign-design.md` (read it before starting any task).

## Global Constraints

- Every source file starts with a header comment: one or two lines on what the file is, then `Last changed: YYYY-MM-DD`.
- Copy: only true statements, taken from the old `app.js` (commit `ddb8707`) or the spec. Plain human sentences, few em-dashes, none of: "elevate", "seamless", "unlock", "cutting-edge", "in today's digital landscape". No testimonials, client counts or "trusted by".
- Pending content is written as a string starting with `TODO` (e.g. `"TODO: StopBy pitch"`). In production a visitor never sees it; in `next dev` it renders highlighted.
- Prices, exact: "Websites from $450. Care plan $35/month."
- Concept label, exact: "Concept redesign. Not commissioned by Ivaska Builders."
- Gerardo's Auto Repair does not appear anywhere.
- Contact email `dawidsapps@gmail.com`; GitHub `https://github.com/dawidp67`.
- Fonts: self-hosted Funnel Display (headings) and Funnel Sans (body) unless the Task 3 pick says otherwise.
- Every animation is disabled under `prefers-reduced-motion: reduce`. Scroll-linked effects use CSS scroll-driven animations, not JS scroll listeners.
- Mobile-first; no horizontal scroll at 320px wide.
- Mirror `E:\Prog Folder\newivaskaweb` for versions, `components.json`, `lib/utils.ts` (`cn`) and file layout (`components/*.tsx` sections, `components/ui/*` primitives).
- Components copied from reference libraries (shadcn, Magic UI, Skiper, Uiverse, Vengeance UI, animmasterlib, details.so) go in `components/ui/` with a header comment naming the source URL.
- Do not create the Vercel project, buy anything, or touch `E:\Prog Folder`'s outer git repo. Push only to `origin` (`github.com/dawidp67/dawid-portfolio`).
- Preview quirk: the in-app preview breaks on paths with spaces, and its `requestAnimationFrame` may be frozen (Motion animations won't tick). Launch through the no-space `.cmd` from Task 1 and verify with DOM checks rather than waiting on animations.

## Review Focus

1. **Form with JavaScript off:** the inquiry form must still submit as a plain POST to Formspree. Pinned in Task 7 (built-HTML check for `action` + `method`).
2. **Formspree ID missing in production:** visitors must get a working email link, not a dead form. Pinned in Task 2 (`formspreeAction(undefined)` is `null`) and Task 7.
3. **Double-click on Send:** one submission, button disabled while sending. Pinned in Task 7 browser check.
4. **`/work/stopby` or `/work/anything-else`:** a 404 page, not a crash or an empty TODO page. Pinned in Task 2 (`hasDetailPage`) and Task 5 build check.
5. **320px-wide phone:** no sideways scrolling from long names, stats rows or the slider. Pinned in Task 9 check.

---

### Task 1: Next.js app in place of the old site

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `components.json`, `lib/utils.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/fonts/funnel-display.woff2`, `app/fonts/funnel-sans.woff2`, `.gitignore`, `vitest.config.ts`, `.claude/launch.json`, `C:\Users\apank\portfolio-dev.cmd` (outside the repo)
- Move: `assets/icons/*` → `public/icons/`, `assets/shots/*` → `public/shots/`
- Keep for now: `app.js` (Task 2 migrates it, then deletes it)
- Delete: `index.html`, `styles.css`, `assets/wallpaper.svg`, `assets/squircle.svg`, `assets/icons/pickyup.png`, `assets/icons/changelog.svg`, `assets/icons/mail.svg`, `assets/icons/resume.svg`, `assets/icons/about.svg`, `assets/icons/github.svg`, then the empty `assets/`

- [ ] **Step 1:** Scaffold with `npx create-next-app@16.2.9` into a scratch folder (TypeScript, Tailwind, ESLint, App Router, no `src/`, alias `@/*`), copy its files into the repo root, and pin `next`/`eslint-config-next` to `16.2.9`, `react`/`react-dom` to `19.2.4`. Add `class-variance-authority clsx tailwind-merge lucide-react motion @radix-ui/react-slot`, dev `vitest`.
- [ ] **Step 2:** Copy `components.json` and `lib/utils.ts` from `newivaskaweb`; `.gitignore` must include `node_modules`, `.next`, `.env*.local`, `.vercel`, `next-env.d.ts`, `*.tsbuildinfo`.
- [ ] **Step 3:** Load the two Funnel fonts with `next/font/local` in `app/layout.tsx` as CSS variables `--font-display` and `--font-sans`; `app/page.tsx` renders only `<main><h1>Dawid Pankiewicz</h1></main>`.
- [ ] **Step 4:** Add `"test": "vitest run"` to scripts; `vitest.config.ts` with `test.environment: "node"`.
- [ ] **Step 5:** Write `C:\Users\apank\portfolio-dev.cmd` modeled on `C:\Users\apank\ivaska-dev.cmd` but running `npm run dev` in `E:\Prog Folder\PortfolioWebsite`; `.claude/launch.json` config `portfolio-dev` → that `.cmd`, port 3000.
- [ ] **Step 6: Verify:** `npm run build` exits 0; `npm run lint` exits 0; preview shows "Dawid Pankiewicz" in Funnel Display (check `getComputedStyle(h1).fontFamily`).
- [ ] **Step 7: Commit:** `chore: replace static site with Next.js scaffold`

### Task 2: Content files and visibility rules

**Files:**
- Create: `content/types.ts`, `content/projects.ts`, `content/site.ts`, `content/concepts.ts`, `lib/content.ts`, `lib/content.test.ts`
- Delete: `app.js` (after migration)

**Interfaces:**
- Produces (`content/types.ts`):
  - `type Shot = { src: string; frame: "phone" | "browser"; alt: string }`
  - `type Project = { id: string; name: string; title?: string; icon: string; color: string; tagline: string; category: string; status: string; stats: [string, string][]; links: [string, string][]; shots: Shot[]; sections: [string, string][] }`
  - `type Concept = { id: string; business: string; label: string; liveUrl: string; before: { desktop: string; phone: string }; after: { desktop: string; phone: string }; notes: string[]; approved: boolean }`
  - `type TimelineEntry = { period: string; items: string[] }`
- Produces (`content/site.ts`): `CONTACT_EMAIL`, `GITHUB_URL`, `RESUME_URL` (`"TODO: add public/resume.pdf"`), `PRICE_FROM = 450`, `CARE_PLAN_MONTHLY = 35`, `INCLUDED: string[]`, `ABOUT: [string, string][]`, `TIMELINE: TimelineEntry[]`
- Produces (`lib/content.ts`):
  - `isTodo(value: string): boolean`
  - `SHOW_TODOS: boolean` (`process.env.NODE_ENV !== "production"`)
  - `visible<T>(items: T[], text: (item: T) => string, showTodos = SHOW_TODOS): T[]`
  - `hasDetailPage(p: Project): boolean` (true when at least one section body is not TODO)
  - Callers filter stats and sections by their second element: `visible(p.stats, ([, v]) => v)`
  - `detailProjects(): Project[]`
  - `visibleConcepts(showUnapproved = SHOW_TODOS): Concept[]`
  - `resumeHref(): string | null`
  - `formspreeAction(id: string | undefined): string | null`

- [ ] **Step 1: Write the failing tests** in `lib/content.test.ts`:

```ts
expect(isTodo("TODO: pitch")).toBe(true);
expect(isTodo("  TODO")).toBe(true);
expect(isTodo("Todo list app")).toBe(false);
expect(visible(["a", "TODO: b"], (s) => s, false)).toEqual(["a"]);
expect(visible(["a", "TODO: b"], (s) => s, true)).toEqual(["a", "TODO: b"]);
expect(hasDetailPage(byId("studio"))).toBe(true);
expect(hasDetailPage(byId("stopby"))).toBe(false); // every section is TODO
expect(detailProjects().map((p) => p.id)).not.toContain("stopby");
expect(isTodo(byId("stopby").tagline)).toBe(true);
expect(visible(byId("stopby").stats, ([, v]) => v, false)).toEqual([["Status", "Building now"]]);
expect(visibleConcepts(false)).toEqual([]);          // Ivaska not approved yet
expect(visibleConcepts(true).map((c) => c.id)).toEqual(["ivaska"]);
expect(formspreeAction(undefined)).toBeNull();
expect(formspreeAction("")).toBeNull();
expect(formspreeAction("TODO")).toBeNull();
expect(formspreeAction("xabc123")).toBe("https://formspree.io/f/xabc123");
expect(PRICE_FROM).toBe(450);
expect(CARE_PLAN_MONTHLY).toBe(35);
expect(JSON.stringify([projects, concepts, TIMELINE])).not.toMatch(/gerardo/i);
```

(`byId` is a test-local helper over the `projects` array.)

- [ ] **Step 2:** `npm test` fails (modules missing).
- [ ] **Step 3:** Move the six project entries from `app.js` into `content/projects.ts` word for word (icon paths become `/icons/...`, shot paths `/shots/...`); StopBy's unknown fields stay `TODO` strings, and its tagline becomes `"TODO: one-line pitch"` (the spec shows StopBy with no tagline; "More details soon" goes). Drop the old `badge` field and the `changelog`/`about` pseudo-apps. `content/site.ts`: `ABOUT` from the old About sections; `TIMELINE` from the old changelog, periods "Sophomore year · 2026–27", "Summer 2026", "Freshman year · 2025–26", items word for word (drop the added/learning tags, keep "Learning USACO..." as plain text). `INCLUDED`: `"A site designed for phones first"`, `"A contact form that sends to your email"`, `"Set up on your domain and live"`, `"TODO: confirm with Dawid what else is included"`. `content/concepts.ts`: Ivaska with `label` = the exact concept label, `liveUrl: "https://new-ivaska-web.vercel.app"`, image paths `/concepts/ivaska-{before,after}-{desktop,phone}.webp`, `notes: ["TODO: 2–3 sentences on what changed, from Dawid"]`, `approved: false` with `// TODO: confirm with Ken Ivaska`. Implement `lib/content.ts`.
- [ ] **Step 4:** `npm test` passes.
- [ ] **Step 5:** `git rm app.js`; commit `feat: move site content into typed data with visibility rules`.

### Task 3: Pick the look (needs Dawid)

**Files:**
- Create: `app/mockups/page.tsx` (temporary)
- Modify: `app/globals.css`, `app/layout.tsx`
- Delete: `app/mockups/` at the end of the task

- [ ] **Step 1:** On `/mockups`, build three stacked variants, each with the real hero copy ("I'm Dawid. I build iPhone apps and websites." / "High school developer, Chicago area." / buttons "See my work", "Get a website") and two real work cards (Studio, Python Grader): **A** light and editorial, **B** dark with a subtle glow, **C** neutral with one accent color. Borrow treatments from the reference sites listed in the spec.
- [ ] **Step 2:** Screenshot each at 1280px and 375px, show Dawid, and stop until he picks (he may mix).
- [ ] **Step 3:** Put the chosen palette, radius and type scale into `app/globals.css` as shadcn CSS variables (light/dark as the pick needs); record the pick in one line in the spec under "Visual direction" with the date.
- [ ] **Step 4:** Delete `app/mockups/`; `npm run build` exits 0.
- [ ] **Step 5: Commit:** `feat: visual direction tokens`

### Task 4: Header, hero and footer

**Files:**
- Create: `components/site-header.tsx`, `components/hero.tsx`, `components/site-footer.tsx`, `components/todo.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: `CONTACT_EMAIL`, `GITHUB_URL`, `resumeHref()`, `SHOW_TODOS`, `isTodo`
- Produces: `<Todo>{text}</Todo>` (renders the text with a yellow highlight when `SHOW_TODOS`, else `null`); home section anchors `#work`, `#websites`, `#about`, `#contact`

- [ ] **Step 1:** Header: name on the left linking to `/`, links Work / Websites / Contact to the anchors above; collapses to a menu button under `sm`. Hero: copy from Task 3; "See my work" → `#work`, "Get a website" → `#contact`. Footer: Resume (only when `resumeHref()` is non-null), GitHub, Email (`mailto:`).
- [ ] **Step 2:** `app/layout.tsx` metadata: title "Dawid Pankiewicz · iOS apps and websites", description "High school developer in the Chicago area. I build iPhone apps and websites for small businesses.", `metadataBase` from `process.env.NEXT_PUBLIC_SITE_URL` falling back to `http://localhost:3000` (`// TODO: domain`).
- [ ] **Step 3: Verify:** build exits 0; in preview, Tab reaches every header link with a visible focus ring; with `RESUME_URL` still TODO, the production build (`npm run build && npm start`) has no Resume link.
- [ ] **Step 4: Commit:** `feat: header, hero and footer`

### Task 5: Work section and project pages

**Files:**
- Create: `components/work.tsx`, `components/project-card.tsx`, `app/work/[id]/page.tsx`

**Interfaces:**
- Consumes: `projects`, `visible`, `hasDetailPage`, `detailProjects`, `<Todo>`

- [ ] **Step 1:** `#work` lists all six projects in `projects.ts` order. Card: icon, title (or name), status, tagline. Cards with `hasDetailPage` link to `/work/[id]`; others (StopBy) are not links and show only name + "In development".
- [ ] **Step 2:** `/work/[id]`: `generateStaticParams` from `detailProjects()`, `dynamicParams = false`, `notFound()` otherwise. Order: title, tagline, category · status, stats row, links (external, `rel="noopener"`), shots (`next/image`; `frame: "phone"` in a rounded phone-shaped frame, `"browser"` in a simple window bar; plain CSS, no Apple bezels), then sections as `h2` + paragraph, all TODO-filtered via `visible`. Per-page `generateMetadata` uses the tagline. Back link to `/#work`.
- [ ] **Step 3: Verify:** build output lists `/work/studio`, `/work/grader`, `/work/studyhub`, `/work/pickyup`, `/work/sideline` and not `/work/stopby`; `npm start`, then `curl -s -o NUL -w "%{http_code}" localhost:3000/work/stopby` prints `404`; every shot has non-empty `alt`.
- [ ] **Step 4: Commit:** `feat: work section and project pages`

### Task 6: Before/after slider

**Files:**
- Create: `components/before-after.tsx`, `components/concepts.tsx`, `public/concepts/ivaska-{before,after}-{desktop,phone}.webp`

**Interfaces:**
- Consumes: `visibleConcepts()`, `<Todo>`

- [ ] **Step 1:** Capture the four screenshots: `https://www.ivaskabuilders.com` (before) and `https://new-ivaska-web.vercel.app` (after), top of page, at 1280×800 and 375×812; save as WebP under 200 KB each.
- [ ] **Step 2:** `BeforeAfter({ before, after, alt })`: two stacked images, the top one clipped with `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`; a visually-hidden-label native `<input type="range" min=0 max=100>` spans the whole image and sets `--pos` (keyboard and touch for free). Labels "Before" / "After" in the corners.
- [ ] **Step 3:** `#websites` section (inside `components/concepts.tsx`) renders nothing when `visibleConcepts()` is empty. Per concept: business name, exact `label`, phone pair under `md` and desktop pair at `md`+, link "See the full concept" → `liveUrl`, notes via `visible`. When the concept is unapproved (dev only), show a "Not approved by the business yet" badge.
- [ ] **Step 4: Verify:** in dev, the slider moves with arrow keys and drag; production build HTML has no `id="websites"` section and no "Ivaska" string (`curl -s localhost:3000 | findstr /i ivaska` prints nothing).
- [ ] **Step 5: Commit:** `feat: before/after concept slider`

### Task 7: "Need a website?" and the inquiry form

**Files:**
- Create: `components/hire.tsx`, `components/inquiry-form.tsx`, `.env.example`

**Interfaces:**
- Consumes: `PRICE_FROM`, `CARE_PLAN_MONTHLY`, `INCLUDED`, `visible`, `formspreeAction`, `CONTACT_EMAIL`

- [ ] **Step 1:** `#contact` section: heading "Need a website?", the exact price line, `INCLUDED` via `visible`, then the form.
- [ ] **Step 2:** `InquiryForm` (client component). If `formspreeAction(process.env.NEXT_PUBLIC_FORMSPREE_ID)` is `null`, render "Email me at dawidsapps@gmail.com" as a `mailto:` link instead (plus a `<Todo>` note in dev). Otherwise a `<form action={url} method="POST">` with labeled fields `name` (required), `business` (required), `email` (required, `type="email"`), `website` (optional, `type="url"`), `message` (required textarea), and a hidden honeypot `_gotcha`. With JS, intercept submit, `fetch` with `Accept: application/json`, disable the button and show "Sending…", then a success message ("Thanks, I'll get back to you within a couple of days." `// TODO: confirm reply time with Dawid`) or an error that keeps the typed text and offers the mailto link.
- [ ] **Step 3:** `.env.example` with `NEXT_PUBLIC_FORMSPREE_ID=` and `NEXT_PUBLIC_SITE_URL=`.
- [ ] **Step 4: Verify:** with a fake id in `.env.local` (`NEXT_PUBLIC_FORMSPREE_ID=test123`), the built HTML contains `action="https://formspree.io/f/test123"` and `method="post"` (case-insensitive); without the variable, the built HTML contains `mailto:dawidsapps@gmail.com` and no `<form`; in preview, double-clicking Send triggers one request (check network log) and the button is disabled meanwhile. Remove the fake `.env.local` afterwards.
- [ ] **Step 5: Commit:** `feat: pricing and inquiry form`

### Task 8: About and timeline

**Files:**
- Create: `components/about.tsx`

- [ ] **Step 1:** `#about`: `ABOUT` sections as short paragraphs, then `TIMELINE` as a vertical list (period heading, items). No "version" numbers.
- [ ] **Step 2: Verify:** every sentence in the section appears in `content/site.ts`; build exits 0.
- [ ] **Step 3: Commit:** `feat: about and timeline`

### Task 9: Motion, social image, README and final check

**Files:**
- Create: `app/opengraph-image.tsx` (or a static `app/opengraph-image.png`), `components/fade-in.tsx` if the pick uses entrance motion
- Modify: `README.md`, `app/page.tsx`

- [ ] **Step 1:** Entrance and scroll motion as the Task 3 pick calls for, all behind `@media (prefers-reduced-motion: no-preference)` (or `useReducedMotion` for `motion`).
- [ ] **Step 2:** Open Graph image: name + "iOS apps and websites" in the chosen style.
- [ ] **Step 3:** Rewrite `README.md`: what the site is, `npm install` / `npm run dev` / `npm test` / `npm run build`, where content lives (`content/*.ts`), how TODOs behave, env vars, deploy (Vercel, preset Next.js, set both env vars), and the open TODO list: resume PDF, Formspree form id, Ken's OK for Ivaska + the Ivaska notes, StopBy content and icon, "what's included" extras, reply time, domain, App Store screenshots for Studio, PickyUp screenshots.
- [ ] **Step 4: Verify (all must hold):**
  - `npm test`, `npm run lint`, `npm run build` all exit 0.
  - Production build at 320, 375 and 1280 px: `document.documentElement.scrollWidth <= window.innerWidth` is `true` on `/` and `/work/studio`.
  - With reduced motion emulated, no element has a running animation (`document.getAnimations().length === 0` after load).
  - Production HTML of every route contains no `TODO` (`curl` each route, search case-sensitively).
  - Every file under `app/`, `components/`, `content/`, `lib/` starts with a header comment containing `Last changed:`.
  - Copy check: read every visible sentence against `content/` and the spec; nothing invented.
- [ ] **Step 5:** Commit `feat: motion, social image and README`; `git push origin main`.
- [ ] **Step 6:** Ask Dawid for the go-ahead to create the Vercel project from `dawidp67/dawid-portfolio` and to add `NEXT_PUBLIC_FORMSPREE_ID` and `NEXT_PUBLIC_SITE_URL` there; do not do it without his yes.
