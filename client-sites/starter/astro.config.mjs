// Astro config: static output, Tailwind via Vite, site URL taken from src/content/site.json.
// Last changed: 2026-12-04

import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import site from "./src/content/site.json" with { type: "json" };

export default defineConfig({
  site: site.url,
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  vite: { plugins: [tailwindcss()] },
});
