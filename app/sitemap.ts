// sitemap.xml for search engines: every public page plus each project page that has a write-up.
// Last changed: 2026-12-04

import type { MetadataRoute } from "next";
import { detailProjects, visibleConcepts } from "@/lib/content";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawidapps.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", ...(visibleConcepts().length > 0 ? ["/websites"] : []), "/about", "/contact", "/privacy"];
  return [
    ...pages.map((path) => ({ url: `${SITE}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...detailProjects().map((p) => ({ url: `${SITE}/work/${p.id}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
