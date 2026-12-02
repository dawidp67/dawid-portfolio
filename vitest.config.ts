// Vitest config: unit tests run in plain Node.
// Last changed: 2026-12-01

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { environment: "node" },
});
