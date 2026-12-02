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
const INDEX_ID = "virtual:content-index";
const GLOSSARY_ID = "virtual:glossary";
const LOADERS_ID = "virtual:lesson-loaders";
const LESSON_PREFIX = "virtual:lesson/";

/**
 * Content modules built from content/*.json at build time:
 * - `virtual:content-index`: the light fields of every lesson and problem (title, unit, order,
 *   difficulty...) so the main bundle can render lists and the path without shipping bodies.
 * - `virtual:lesson-loaders`: one dynamic import per lesson, so each lesson is its own small chunk.
 * - `virtual:lesson/<id>`: one full lesson record.
 * Full problems still load per file from src/content.ts.
 */
function contentModules(): Plugin {
  const read = (file: string) => JSON.parse(readFileSync(path.join(contentDir, file), "utf8")) as Record<string, unknown>[];
  const allLessons = () => Object.values(LESSON_FILES).flatMap((f) => read(f));
  const watch = (ctx: { addWatchFile: (id: string) => void }) => {
    for (const f of [...Object.values(LESSON_FILES), ...Object.values(PROBLEM_FILES)]) ctx.addWatchFile(path.join(contentDir, f));
  };
  return {
    name: "content-modules",
    resolveId(id) {
      if (id === INDEX_ID || id === LOADERS_ID || id === GLOSSARY_ID || id.startsWith(LESSON_PREFIX)) return "\0" + id;
      return undefined;
    },
    load(id) {
      if (!id.startsWith("\0virtual:")) return undefined;
      const vid = id.slice(1);
      watch(this);
      if (vid === INDEX_ID) {
        const lessons = Object.entries(LESSON_FILES).flatMap(([file, f]) =>
          read(f).map((l) => ({ id: l.id, unitId: l.unitId, order: l.order, title: l.title, summary: l.summary, file, hasVideo: Boolean(l.video), hasCheck: Array.isArray(l.check) && l.check.length > 0 })),
        );
        const problems = Object.entries(PROBLEM_FILES).flatMap(([file, f]) =>
          read(f).map((p) => ({ id: p.id, unitId: p.unitId, pattern: p.pattern, order: p.order, title: p.title, difficulty: p.difficulty, file })),
        );
        return `export const lessonIndex = ${JSON.stringify(lessons)};\nexport const problemIndex = ${JSON.stringify(problems)};\n`;
      }
      if (vid === GLOSSARY_ID) {
        // Every lesson's glossary merged into one dictionary: first definition wins, all teaching lessons listed.
        const byTerm = new Map<string, { term: string; meaning: string; lessons: { id: string; title: string }[] }>();
        for (const l of allLessons()) {
          for (const g of (l.glossary as { term: string; meaning: string }[] | undefined) ?? []) {
            const key = g.term.toLowerCase();
            const entry = byTerm.get(key) ?? { term: g.term, meaning: g.meaning, lessons: [] };
            entry.lessons.push({ id: String(l.id), title: String(l.title) });
            byTerm.set(key, entry);
          }
        }
        const list = [...byTerm.values()].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
        return `export const glossary = ${JSON.stringify(list)};\n`;
      }
      if (vid === LOADERS_ID) {
        const entries = allLessons().map((l) => `  ${JSON.stringify(l.id)}: () => import(${JSON.stringify(LESSON_PREFIX + String(l.id))}),`);
        return `export const lessonLoaders = {\n${entries.join("\n")}\n};\n`;
      }
      if (vid.startsWith(LESSON_PREFIX)) {
        const lessonId = vid.slice(LESSON_PREFIX.length);
        const lesson = allLessons().find((l) => l.id === lessonId);
        if (!lesson) this.error(`Unknown lesson ${lessonId}`);
        // With bites the long-form body is an archive the app never shows; leave it out of the bundle.
        const shipped = Array.isArray(lesson!.bites) && (lesson!.bites as unknown[]).length ? { ...lesson, body: "" } : lesson;
        return `export default ${JSON.stringify(shipped)};\n`;
      }
      return undefined;
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "/interview-prep/" : "/",
  plugins: [
    contentModules(),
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
