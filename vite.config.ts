import { defineConfig } from "vitest/config";
import preact from "@preact/preset-vite";

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// sub-paths and on any static host without extra configuration.
export default defineConfig({
  base: "./",
  plugins: [preact()],
  build: { target: "es2022", sourcemap: true },
  test: { environment: "node", include: ["tests/**/*.test.ts"] },
});
