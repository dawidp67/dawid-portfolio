// sitemap.xml, built from the page list below. Add each new page here.
// Last changed: 2026-12-04

import { site } from "../lib/site";

const PAGES = ["/", "/privacy"];

export function GET() {
  const urls = PAGES.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
