import { addDays, localDate, schedule } from "../../shared/progress";
import type { AttemptInput, ServerState } from "./types";

type Saved = Pick<ServerState, "settings" | "progress" | "reviews" | "daily" | "overrides">;
const storageKey = "interview-prep-progress-v1";
const ai = { todayUsd: 0, totalUsd: 0, capUsd: 0, model: "", configured: false };

function read(): Saved {
  const raw = localStorage.getItem(storageKey);
  return raw ? JSON.parse(raw) as Saved : { settings: {}, progress: [], reviews: [], daily: [], overrides: [] };
}

function change<T>(update: (state: Saved) => T): T {
  const state = read();
  const result = update(state);
  localStorage.setItem(storageKey, JSON.stringify(state));
  return result;
}

function todayRow(state: Saved) {
  const date = localDate();
  const row = state.daily.find((entry) => entry.date === date);
  if (row) return row;
  const next = { date, xp: 0, items: 0, minutes: 0 };
  state.daily.push(next);
  return next;
}

function credit(state: Saved, xp: number) {
  const day = todayRow(state);
  day.xp += xp;
  day.items += 1;
}

function put<T>(rows: T[], item: T, matches: (row: T) => boolean) {
  const index = rows.findIndex(matches);
  if (index < 0) rows.push(item);
  else rows[index] = item;
}

export const localApi = {
  authStatus: async () => ({ enabled: false, authed: true }),
  state: async (): Promise<ServerState> => {
    const saved = read();
    const today = localDate();
    const goal = Number(saved.settings.dailyGoalXp ?? 100);
    const dates = new Map(saved.daily.map((row) => [row.date, row.xp]));
    let day = (dates.get(today) ?? 0) >= goal ? today : addDays(today, -1);
    let streak = 0;
    while (dates.has(day) && dates.get(day)! >= goal) {
      streak += 1;
      day = addDays(day, -1);
    }
    const totals = saved.daily.reduce((sum, row) => ({ xp: sum.xp + row.xp, items: sum.items + row.items }), { xp: 0, items: 0 });
    const daily = saved.daily.filter((row) => row.date >= addDays(today, -90)).sort((a, b) => a.date.localeCompare(b.date));
    return { ...saved, today, daily, totals, streak, mocks: [], ai };
  },
  attempt: async (a: AttemptInput) => change((state) => {
    const previous = state.progress.find((row) => row.item_id === a.itemId);
    const correct = (previous?.correct ?? 0) + Number(a.correct);
    const mastered = correct >= 3 || (previous?.status === "done" && a.rating === "easy");
    const status = a.correct ? (mastered ? "mastered" : "done") : "failed";
    const xp = a.correct ? Math.max(0, Math.round(a.xp ?? 10)) : 0;
    put(state.progress, {
      item_id: a.itemId, kind: a.kind, unit_id: a.unitId, status,
      attempts: (previous?.attempts ?? 0) + 1, correct, step: Math.max(previous?.step ?? 0, a.step ?? 0),
      best_ms: a.ms && a.correct ? Math.min(previous?.best_ms ?? Infinity, a.ms) : previous?.best_ms ?? null,
      last_at: new Date().toISOString(), data: a.data === undefined ? previous?.data ?? null : JSON.stringify(a.data),
    }, (row) => row.item_id === a.itemId);
    const next = schedule(state.reviews.find((row) => row.item_id === a.itemId), a.rating ?? (a.correct ? "good" : "again"), localDate());
    put(state.reviews, { ...next, item_id: a.itemId, kind: a.kind, unit_id: a.unitId }, (row) => row.item_id === a.itemId);
    credit(state, xp);
    return { ok: true, status, xp };
  }),
  lessonDone: async (lessonId: string, unitId: string) => change((state) => {
    if (state.progress.some((row) => row.item_id === lessonId && row.status === "done")) return { ok: true, xp: 0 };
    put(state.progress, {
      item_id: lessonId, unit_id: unitId, kind: "lesson", status: "done", attempts: 1, correct: 1,
      step: 0, best_ms: null, last_at: new Date().toISOString(), data: null,
    }, (row) => row.item_id === lessonId);
    credit(state, 15);
    return { ok: true, xp: 15 };
  }),
  time: async (minutes: number) => change((state) => {
    todayRow(state).minutes += Math.max(0, Math.min(10, Math.round(minutes)));
    return { ok: true };
  }),
  settings: async (patch: Record<string, unknown>) => change((state) => {
    for (const [key, value] of Object.entries(patch)) {
      if (/^[a-zA-Z0-9_]{1,40}$/.test(key)) state.settings[key] = typeof value === "string" ? value : JSON.stringify(value);
    }
    return { ok: true, settings: state.settings };
  }),
  override: async (week: number, reason: string) => change((state) => {
    put(state.overrides, { week, reason, at: new Date().toISOString() }, (row) => row.week === week);
    return { ok: true };
  }),
  usage: async () => ({ ...ai, days: [] }),
  exportLocal: () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, browserProgress: read() }, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "interview-prep-progress.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
  importData: async (payload: unknown) => {
    const data = (payload as { browserProgress?: Saved } | null)?.browserProgress;
    const rows = [data?.progress, data?.reviews, data?.daily, data?.overrides];
    if (!data?.settings || typeof data.settings !== "object" || Array.isArray(data.settings) ||
        rows.some((list) => !Array.isArray(list) || list.some((row) => !row || typeof row !== "object"))) {
      throw new Error("Choose a backup exported from the browser edition.");
    }
    localStorage.setItem(storageKey, JSON.stringify(data));
    return { ok: true };
  },
};
