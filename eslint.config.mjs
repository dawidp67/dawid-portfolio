// ESLint flat config: Next.js core-web-vitals + TypeScript rules.
// Last changed: 2026-12-04

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "client-sites/**", // separate Astro projects with their own tooling
  ]),
]);

export default eslintConfig;
