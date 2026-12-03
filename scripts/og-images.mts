// Renders a 1200×630 link preview image for each project page into public/og/<id>.png, in the site's
// style: name, category, tagline and badges on the left, real screenshots on the right.
// Run after changing a project's name, tagline or screenshots:
//   node --experimental-strip-types scripts/og-images.mts
// Needs Playwright with Chromium (npx playwright install chromium). Projects whose tagline is still a
// TODO are skipped; their pages fall back to the site-wide preview.
// Last changed: 2026-12-03

import { writeFileSync, mkdirSync, readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { projects } from "../content/projects.ts";

const root = resolve(import.meta.dirname, "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const url = (p: string) => pathToFileURL(resolve(root, p)).href;
const isTodo = (s: string) => /^\s*TODO/.test(s);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const bezel = url("public/bezels/iphone-17-pro-deep-blue.webp");
const phone = (src: string, style: string) =>
  `<div class="ph" style="${style}"><div class="s"><img src="${url("public" + src)}"></div><img class="bz" src="${bezel}"></div>`;

function art(p: (typeof projects)[number]): string {
  const phones = p.shots.filter((s) => s.frame === "phone");
  const screens = p.shots.filter((s) => s.frame === "browser");
  if (phones.length >= 2)
    return phone(phones[0].src, "right:290px;top:120px;transform:rotate(-6deg)") + phone(phones[1].src, "right:70px;top:170px;transform:rotate(4deg)");
  if (screens.length)
    return `<div class="scr" style="right:-60px;top:150px">${`<img src="${url("public" + screens[0].src)}">`}</div>` +
      (screens[1] ? `<div class="scr" style="right:140px;top:330px;width:440px">${`<img src="${url("public" + screens[1].src)}">`}</div>` : "");
  return "";
}

function html(p: (typeof projects)[number]): string {
  const pic = art(p);
  const wide = pic === "";
  const pills = (p.highlights ?? []).map((h) => `<span class="pill">${esc(h)}</span>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:D;src:url(${url("app/fonts/funnel-display.woff2")})}
@font-face{font-family:S;src:url(${url("app/fonts/funnel-sans.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#14120f;color:#f3efe6;font-family:S;overflow:hidden;position:relative}
.glow{position:absolute;right:-160px;bottom:-240px;width:820px;height:640px;background:radial-gradient(ellipse at center,rgba(233,180,92,.2),transparent 65%)}
.l{position:absolute;left:72px;top:72px;width:${wide ? 1000 : 560}px}
.eb{font-family:ui-monospace,monospace;font-size:17px;letter-spacing:.2em;text-transform:uppercase;color:#9d968a}
h1{font-family:D;font-weight:500;font-size:${wide ? 104 : 84}px;line-height:.98;letter-spacing:-.04em;margin-top:24px}
.tg{font-size:${wide ? 32 : 27}px;line-height:1.35;color:#c9c2b5;margin-top:26px}
.pills{margin-top:28px;display:flex;flex-wrap:wrap;gap:10px}
.pill{border:1.5px solid rgba(233,180,92,.6);color:#e9b45c;border-radius:999px;padding:8px 16px;font-size:19px}
.ft{position:absolute;left:72px;bottom:56px;font-size:22px;color:#9d968a}
.ft b{color:#f3efe6;font-weight:500}
.ph{position:absolute;width:240px;aspect-ratio:1350/2760;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))}
.ph .s{position:absolute;left:5.333%;top:2.5%;width:89.333%;height:95%;border-radius:11%/5.4%;overflow:hidden;background:#f7f0e6}
.ph img{width:100%;height:100%;object-fit:cover}
.ph .bz{position:absolute;inset:0}
.scr{position:absolute;width:560px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}
.scr img{display:block;width:100%}
</style></head><body><div class="glow"></div>${pic}
<div class="l"><p class="eb">${esc(p.category)}</p><h1>${esc(p.title ?? p.name)}</h1><p class="tg">${esc(p.tagline)}</p>${pills ? `<div class="pills">${pills}</div>` : ""}</div>
<p class="ft"><b>Dawid Pankiewicz</b> &nbsp;·&nbsp; dawidapps.dev</p></body></html>`;
}

mkdirSync(resolve(root, "public/og"), { recursive: true });
const work = mkdtempSync(resolve(tmpdir(), "og-"));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of projects) {
  if (isTodo(p.tagline) || !p.sections.some(([, b]) => !isTodo(b))) {
    console.log(`skip ${p.id} (still has TODOs)`);
    continue;
  }
  // A file:// page, so it may load the local fonts and screenshots.
  const tmp = resolve(work, `${p.id}.html`);
  writeFileSync(tmp, html(p));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const out = resolve(root, `public/og/${p.id}.png`);
  writeFileSync(out, await page.screenshot({ type: "png" }));
  console.log(`wrote public/og/${p.id}.png (${readFileSync(out).length >> 10} KB)`);
}
await browser.close();
rmSync(work, { recursive: true, force: true });
