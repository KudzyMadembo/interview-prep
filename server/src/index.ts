import express from "express";
import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { authEnabled, checkPassword, isAuthed, requireAuth, setSessionCookie, clearSessionCookie } from "./auth.ts";
import { progressRouter } from "./progress.ts";
import { aiRouter } from "./ai.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "8mb" }));

// Auth (single password, optional)
app.get("/api/auth/status", (req, res) => res.json({ enabled: authEnabled, authed: isAuthed(req) }));
app.post("/api/auth/login", (req, res) => {
  const { password } = (req.body ?? {}) as { password?: string };
  if (!authEnabled) return res.json({ ok: true });
  if (typeof password !== "string" || !checkPassword(password)) {
    return res.status(401).json({ ok: false, error: "wrong_password" });
  }
  setSessionCookie(res);
  res.json({ ok: true });
});
app.post("/api/auth/logout", (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.use("/api", requireAuth);
app.use("/api", progressRouter);
app.use("/api/ai", aiRouter);
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Production: serve the built client. In dev, Vite serves it on :5173 and proxies /api here.
const dist = path.resolve(here, "../../client/dist");
if (existsSync(dist)) {
  app.use(express.static(dist, { maxAge: "1h", index: false }));
  app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

// API_PORT, not PORT: dev-server launchers set PORT for the front end.
const port = Number(process.env.API_PORT ?? 8787);
const host = process.env.API_HOST ?? "0.0.0.0";
app.listen(port, host, () => {
  console.log(`interview-prep server on http://localhost:${port} (auth ${authEnabled ? "on" : "off"}, AI ${process.env.ANTHROPIC_API_KEY ? "on" : "off: set ANTHROPIC_API_KEY in .env"})`);
});
