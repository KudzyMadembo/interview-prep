import type { Request, Response, NextFunction } from "express";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const SECRET = process.env.SESSION_SECRET ?? "dev-secret-change-me";
const HASH = process.env.APP_PASSWORD_HASH ?? "";
const COOKIE = "ip_session";
const MAX_AGE_S = 60 * 60 * 24 * 30;

/** When no password hash is configured (local development) the app is open. */
export const authEnabled = HASH.length > 0;

/**
 * A deployed copy is on the public internet and spends real money on AI calls,
 * so production refuses to start without a password and a real session secret.
 */
export function productionAuthProblem(): string | null {
  if (process.env.NODE_ENV !== "production") return null;
  if (!authEnabled) return "APP_PASSWORD_HASH is not set. Generate it with: npm run hash-password -- 'your password'";
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32 || SECRET === "change-me") return "SESSION_SECRET must be a random string of at least 32 characters (for example: openssl rand -hex 32).";
  return null;
}

/** Login throttle: at most 8 wrong passwords per address per 15 minutes, 40 overall. */
const WINDOW_MS = 15 * 60_000;
const failures = new Map<string, number[]>();
function recent(key: string, now: number): number[] {
  const list = (failures.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  failures.set(key, list);
  return list;
}
export function loginBlocked(ip: string, now = Date.now()): boolean {
  return recent(ip, now).length >= 8 || recent("*", now).length >= 40;
}
export function noteLoginFailure(ip: string, now = Date.now()): void {
  recent(ip, now).push(now);
  recent("*", now).push(now);
}

/** Stored format: scrypt / saltHex / hashHex, joined with "$". */
export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return ["scrypt", salt.toString("hex"), hash.toString("hex")].join("$");
}
export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const hash = scryptSync(password, Buffer.from(saltHex, "hex"), 64);
  const expected = Buffer.from(hashHex, "hex");
  return hash.length === expected.length && timingSafeEqual(hash, expected);
}
export function checkPassword(password: string): boolean {
  return authEnabled && verifyPassword(password, HASH);
}

function sign(payload: string): string {
  return createHmac("sha256", SECRET).update(payload).digest("base64url");
}
function makeToken(): string {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_S;
  const payload = exp + "." + randomBytes(8).toString("hex");
  return payload + "." + sign(payload);
}
function validToken(token: string | undefined): boolean {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const sig = token.slice(i + 1);
  const good = sign(payload);
  if (good.length !== sig.length || !timingSafeEqual(Buffer.from(good), Buffer.from(sig))) return false;
  const exp = Number(payload.split(".")[0]);
  return Number.isFinite(exp) && exp > Date.now() / 1000;
}

function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.cookie;
  if (!raw) return undefined;
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

export function setSessionCookie(res: Response): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    COOKIE + "=" + makeToken() + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + MAX_AGE_S + secure,
  );
}
export function clearSessionCookie(res: Response): void {
  res.setHeader("Set-Cookie", COOKIE + "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0");
}
export function isAuthed(req: Request): boolean {
  return !authEnabled || validToken(readCookie(req, COOKIE));
}
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (isAuthed(req)) return next();
  res.status(401).json({ error: "auth_required" });
}
