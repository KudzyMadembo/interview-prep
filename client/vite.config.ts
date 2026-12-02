import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const contentDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../content");
const LESSON_FILES = { core: "lessons-core.json", developer: "lessons-developer.json", analyst: "lessons-analyst.json" };
const PROBLEM_FILES = { a: "problems-a.json", b: "problems-b.json" };
const VIRTUAL_ID = "virtual:content-index";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

/**
 * Serves `virtual:content-index`: the light fields of every lesson and problem (title, unit,
 * order, difficulty...) so the main bundle can render lists and the path without shipping
 * lesson bodies, problem statements and tests. The full records are loaded on demand by
 * dynamic imports in src/content.ts and end up in their own chunks.
 */
function contentIndex(): Plugin {
  const read = (file: string) => JSON.parse(readFileSync(path.join(contentDir, file), "utf8")) as Record<string, unknown>[];
  return {
    name: "content-index",
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      for (const f of [...Object.values(LESSON_FILES), ...Object.values(PROBLEM_FILES)]) this.addWatchFile(path.join(contentDir, f));
      const lessons = Object.entries(LESSON_FILES).flatMap(([file, f]) =>
        read(f).map((l) => ({ id: l.id, unitId: l.unitId, order: l.order, title: l.title, summary: l.summary, keyPoints: l.keyPoints, file, hasVideo: Boolean(l.video), hasCheck: Array.isArray(l.check) && l.check.length > 0 })),
      );
      const problems = Object.entries(PROBLEM_FILES).flatMap(([file, f]) =>
        read(f).map((p) => ({ id: p.id, unitId: p.unitId, pattern: p.pattern, order: p.order, title: p.title, difficulty: p.difficulty, file })),
      );
      return `export const lessonIndex = ${JSON.stringify(lessons)};\nexport const problemIndex = ${JSON.stringify(problems)};\n`;
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "/interview-prep/" : "/",
  plugins: [
    contentIndex(),
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg", "py-worker.js"],
      manifest: {
        name: "Interview Prep",
        short_name: "Prep",
        description: "Kudzai's interview-prep path: data structures, algorithms, SQL, system design, mocks.",
        theme_color: "#0f766e",
        background_color: "#faf7ef",
        display: "standalone",
        start_url: "./",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        globPatterns: ["**/*.{js,css,html,svg,png,wasm,woff2}"],
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/pyodide\//,
            handler: "CacheFirst",
            options: { cacheName: "pyodide", expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 90 } },
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
    proxy: { "/api": { target: "http://localhost:8787", changeOrigin: false } },
    fs: { allow: [".."] },
  },
  build: { outDir: "dist", sourcemap: false, chunkSizeWarningLimit: 900 },
}));
