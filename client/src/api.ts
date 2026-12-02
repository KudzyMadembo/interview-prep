import type { AttemptInput, ServerState } from "./types";
import { localApi } from "./local-api";
export const pagesMode = import.meta.env.MODE === "pages";

export function localDate(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function j<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let body: { error?: string; message?: string } = {};
    try {
      body = await res.json();
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, body.message ?? body.error ?? res.statusText, body.error);
  }
  return (await res.json()) as T;
}

const serverApi = {
  authStatus: () => fetch("/api/auth/status").then(j<{ enabled: boolean; authed: boolean }>),
  login: (password: string) =>
    fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }).then(
      j<{ ok: boolean }>,
    ),
  logout: () => fetch("/api/auth/logout", { method: "POST" }).then(j<{ ok: boolean }>),
  state: () => fetch("/api/state").then(j<ServerState>),
  attempt: (a: AttemptInput) =>
    fetch("/api/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...a, date: localDate() }),
    }).then(j<{ ok: boolean; status: string; xp: number }>),
  lessonDone: (lessonId: string, unitId: string) =>
    fetch("/api/lesson-done", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, unitId, date: localDate() }),
    }).then(j<{ ok: boolean; xp: number }>),
  time: (minutes: number) =>
    fetch("/api/time", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ minutes, date: localDate() }),
    }).then(j<{ ok: boolean }>),
  settings: (patch: Record<string, unknown>) =>
    fetch("/api/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) }).then(
      j<{ ok: boolean; settings: Record<string, string> }>,
    ),
  mock: (m: Record<string, unknown>) =>
    fetch("/api/mock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...m, date: localDate() }),
    }).then(j<{ ok: boolean; id: number; xp: number }>),
  mockDetail: (id: number) => fetch(`/api/mock/${id}`).then(j<Record<string, unknown>>),
  override: (week: number, reason: string) =>
    fetch("/api/override", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ week, reason }) }).then(
      j<{ ok: boolean }>,
    ),
  importData: (data: unknown) =>
    fetch("/api/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(j<{ ok: boolean }>),
  grade: <T>(kind: string, payload: unknown) =>
    fetch("/api/ai/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, payload }) }).then(
      j<{ result: T; cost: number; todayUsd: number; capUsd: number }>,
    ),
  usage: () => fetch("/api/ai/usage").then(j<{ todayUsd: number; capUsd: number; model: string; configured: boolean; days: unknown[] }>),
};

export const api: typeof serverApi & { exportLocal: typeof localApi.exportLocal } = {
  ...serverApi,
  exportLocal: localApi.exportLocal,
  ...(pagesMode ? localApi : {}),
};

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** Streams an AI reply. Calls onToken for each text delta; resolves with the full text and cost info. */
export async function streamChat(
  body: { role: string; company?: string; context?: Record<string, unknown>; messages: ChatMessage[] },
  onToken: (t: string) => void,
  signal?: AbortSignal,
): Promise<{ text: string; cost?: number; todayUsd?: number; capUsd?: number; stop?: string }> {
  const res = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) await j(res);
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let text = "";
  let meta: { cost?: number; todayUsd?: number; capUsd?: number; stop?: string } = {};
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const parts = buf.split("\n\n");
    buf = parts.pop() ?? "";
    for (const part of parts) {
      const line = part.split("\n").find((l) => l.startsWith("data: "));
      if (!line) continue;
      const ev = JSON.parse(line.slice(6)) as { t?: string; done?: boolean; error?: string; cost?: number; todayUsd?: number; capUsd?: number; stop?: string };
      if (ev.t) {
        text += ev.t;
        onToken(ev.t);
      }
      if (ev.error) throw new ApiError(500, ev.error);
      if (ev.done) meta = { cost: ev.cost, todayUsd: ev.todayUsd, capUsd: ev.capUsd, stop: ev.stop };
    }
  }
  return { text, ...meta };
}
