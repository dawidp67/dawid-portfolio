// sitemap.xml, built from the route map in src/lib/site.ts: every page in English and Polish, each with
// its hreflang alternates. New pages go in that route map. Last changed: 2026-12-04

import { site, routes } from "../lib/site";

export function GET() {
  const abs = (p: string) => new URL(p, site.url).href;
  const urls = Object.values(routes)
    .flatMap((r) =>
      Object.values(r).map((path) => {
        const alts = Object.entries(r)
          .map(([lang, p]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${abs(p)}"/>`)
          .join("\n");
        return `  <url>\n    <loc>${abs(path)}</loc>\n${alts}\n  </url>`;
      }),
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
