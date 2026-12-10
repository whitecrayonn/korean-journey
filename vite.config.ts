import { defineConfig } from "vitest/config";
import preact from "@preact/preset-vite";

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// sub-paths and on any static host without extra configuration.
export default defineConfig({
  base: "./",
  plugins: [preact()],
  build: {
    target: "es2022",
    sourcemap: true,
    rolldownOptions: {
      output: {
        // Vocabulary data (~10k words) changes on a different rhythm than app
        // code, so it ships as its own chunk: the browser fetches both in
        // parallel and keeps the data cached across code-only releases. The
        // import stays static, so the core keeps its synchronous API.
        codeSplitting: {
          groups: [
            { name: "vocab", test: /[\\/]src[\\/]data[\\/]vocab\.ts$/ },
            // TOPIK info, 240-item practice bank and writing prompts (Fase C).
            { name: "topik", test: /[\\/]src[\\/]data[\\/]topik\.ts$/ },
          ],
        },
      },
    },
  },
  test: { environment: "node", include: ["tests/**/*.test.ts"] },
});
