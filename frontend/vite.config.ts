import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: "./src/tests/setup/setup-tests.ts",
    // Style sheets are empty in tests by default. Tests of the design tokens need the real ones.
    css: { include: /src\/styles\// },
    coverage: {
      provider: "v8",
      // Lists every application file, so files that no test loads are measured too.
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/tests/**"],
      // Only financial and schema files have a required percentage (OQ-20). Functions count as well,
      // because a formula without conditions has no branches and would pass untested (OQ-31).
      thresholds: {
        "src/helpers/{decimal,calculations,recommendation,slider-range}.ts": {
          branches: 100,
          functions: 100,
        },
        "src/schemas/**/*.ts": { branches: 100, functions: 100 },
      },
    },
  },
});
