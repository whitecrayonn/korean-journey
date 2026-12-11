import { defineConfig } from "vitest/config";
import preact from "@preact/preset-vite";
import { VitePWA } from "vite-plugin-pwa";

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// sub-paths and on any static host without extra configuration.
export default defineConfig({
  base: "./",
  plugins: [
    preact(),
    // Fase E: installable PWA that works offline. "prompt" (not autoUpdate) so a
    // new version never reloads the page in the middle of a mock exam.
    VitePWA({
      registerType: "prompt",
      injectRegister: false,
      includeAssets: ["icon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "한국어 여정 — Korean Journey",
        short_name: "한국어 여정",
        description: "Belajar bahasa Korea dari nol sampai TOPIK 6, dengan Agency Track.",
        lang: "id",
        start_url: "./",
        scope: "./",
        display: "standalone",
        orientation: "portrait",
        background_color: "#12101f",
        theme_color: "#7c5cff",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Precache every build asset (vocab + TOPIK chunks included); skip source maps.
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [{
          // Pretendard web font from jsDelivr: cache after first online visit.
          urlPattern: /^https:\/\/cdn\.jsdelivr\.net\//,
          handler: "CacheFirst",
          options: { cacheName: "cdn-fonts", expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
        }],
      },
    }),
  ],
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
