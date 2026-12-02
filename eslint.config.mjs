// ESLint flat config: Next.js core-web-vitals + TypeScript rules.
// Last changed: 2026-12-01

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
    // Old static-site script; Task 2 migrates it, deletes it, and removes this line.
    "app.js",
  ]),
]);

export default eslintConfig;
