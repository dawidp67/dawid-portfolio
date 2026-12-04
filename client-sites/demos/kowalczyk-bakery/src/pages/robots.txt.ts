// robots.txt: allow everything and point to the sitemap on the site's real domain.
// Last changed: 2026-12-04

import { site } from "../lib/site";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site.url).href}\n`, {
    headers: { "Content-Type": "text/plain" },
  });
}
