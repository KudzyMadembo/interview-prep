import { Router } from "express";
import { db, allSettings, setSetting } from "./db.ts";

export const progressRouter = Router();

type Rating = "again" | "hard" | "good" | "easy";

function todayLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function addDays(dateIso: string, days: number): string {
  const d = new Date(dateIso + "T00:00:00");
  d.setDate(d.getDate() + Math.round(days));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Simplified SM-2. Returns the new review row. */
function schedule(
  prev: { interval_days: number; ease: number; reps: number; lapses: number } | undefined,
  rating: Rating,
  date: string,
) {
  let interval = prev?.interval_days ?? 0;
  let ease = prev?.ease ?? 2.5;
  let reps = prev?.reps ?? 0;
  let lapses = prev?.lapses ?? 0;
  if (rating === "again") {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    lapses += 1;
    reps = 0;
  } else {
    if (reps === 0) interval = rating === "easy" ? 4 : 1;
    else if (reps === 1) interval = rating === "easy" ? 7 : 3;
    else {
      const mult = rating === "hard" ? 1.2 : rating === "easy" ? ease * 1.3 : ease;
      interval = Math.max(interval + 1, interval * mult);
    }
    if (rating === "hard") ease = Math.max(1.3, ease - 0.15);
    if (rating === "easy") ease = ease + 0.15;
    reps += 1;
  }
  const due = interval === 0 ? date : addDays(date, interval);
  return { interval_days: interval, ease, reps, lapses, due };
}

function bumpDaily(date: string, xp: number, items: number) {
  db.prepare(
    `INSERT INTO daily(date, xp, items) VALUES (?, ?, ?)
     ON CONFLICT(date) DO UPDATE SET xp = xp + excluded.xp, items = items + excluded.items`,
  ).run(date, xp, items);
}

function streak(dates: Set<string>, today: string, goalMet: (d: string) => boolean): number {
  // Count back from today (or yesterday if today has nothing yet) while the daily goal was met.
  let n = 0;
  let d = today;
  if (!goalMet(d)) d = addDays(d, -1);
  while (dates.has(d) && goalMet(d)) {
    n += 1;
    d = addDays(d, -1);
  }
  return n;
}

progressRouter.get("/state", (_req, res) => {
  const settings = allSettings();
  const goal = Number(settings.dailyGoalXp ?? 100);
  const progress = db.prepare("SELECT * FROM progress").all();
  const reviews = db.prepare("SELECT * FROM reviews").all();
  const daily = db
    .prepare("SELECT * FROM daily WHERE date >= ? ORDER BY date")
    .all(addDays(todayLocal(), -90)) as { date: string; xp: number; items: number; minutes: number }[];
  const totals = db.prepare("SELECT COALESCE(SUM(xp),0) AS xp, COALESCE(SUM(items),0) AS items FROM daily").get() as {
    xp: number;
    items: number;
  };
  const mocks = db
    .prepare("SELECT id, at, type, company, week, boss, passed, score_total, rubric, fixes FROM mocks ORDER BY at DESC")
    .all() as Record<string, unknown>[];
  const overrides = db.prepare("SELECT * FROM overrides").all();
  const today = todayLocal();
  const usageToday = db.prepare("SELECT COALESCE(SUM(cost_usd),0) AS c FROM ai_usage WHERE date = ?").get(today) as {
    c: number;
  };
  const usageAll = db.prepare("SELECT COALESCE(SUM(cost_usd),0) AS c FROM ai_usage").get() as { c: number };
  const byDate = new Map(daily.map((d) => [d.date, d]));
  const s = streak(new Set(daily.map((d) => d.date)), today, (d) => (byDate.get(d)?.xp ?? 0) >= goal);
  res.json({
    today,
    settings,
    progress,
    reviews,
    daily,
    totals,
    streak: s,
    mocks: mocks.map((m) => ({
      ...m,
      rubric: m.rubric ? JSON.parse(m.rubric as string) : null,
      fixes: m.fixes ? JSON.parse(m.fixes as string) : null,
    })),
    overrides,
    ai: {
      todayUsd: usageToday.c,
      totalUsd: usageAll.c,
      capUsd: Number(process.env.DAILY_COST_CAP_USD ?? 3),
      configured: Boolean(process.env.ANTHROPIC_API_KEY),
      model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5",
    },
  });
});

progressRouter.post("/attempt", (req, res) => {
  const b = req.body as {
    itemId: string;
    kind: string;
    unitId: string;
    correct: boolean;
    xp?: number;
    step?: number;
    ms?: number;
    data?: unknown;
    rating?: Rating;
    date?: string;
  };
  if (!b?.itemId || !b.kind || !b.unitId) return res.status(400).json({ error: "itemId, kind, unitId required" });
  const date = b.date ?? todayLocal();
  const now = new Date().toISOString();
  const prev = db.prepare("SELECT * FROM progress WHERE item_id = ?").get(b.itemId) as
    | { attempts: number; correct: number; step: number; status: string; best_ms: number | null }
    | undefined;
  const attempts = (prev?.attempts ?? 0) + 1;
  const correctCount = (prev?.correct ?? 0) + (b.correct ? 1 : 0);
  const step = Math.max(prev?.step ?? 0, b.step ?? 0);
  let status = prev?.status ?? "seen";
  if (b.correct) status = correctCount >= 3 || (prev?.status === "done" && b.rating === "easy") ? "mastered" : "done";
  else status = "failed";
  const bestMs = b.ms && b.correct ? Math.min(prev?.best_ms ?? Infinity, b.ms) : prev?.best_ms ?? null;
  db.prepare(
    `INSERT INTO progress(item_id, kind, unit_id, status, attempts, correct, step, best_ms, last_at, data)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(item_id) DO UPDATE SET status = excluded.status, attempts = excluded.attempts, correct = excluded.correct,
       step = excluded.step, best_ms = excluded.best_ms, last_at = excluded.last_at, data = COALESCE(excluded.data, progress.data)`,
  ).run(
    b.itemId,
    b.kind,
    b.unitId,
    status,
    attempts,
    correctCount,
    step,
    Number.isFinite(bestMs as number) ? bestMs : null,
    now,
    b.data === undefined ? null : JSON.stringify(b.data),
  );

  // Spaced review: wrong answers come back today; right ones move out.
  const rating: Rating = b.rating ?? (b.correct ? "good" : "again");
  const prevReview = db.prepare("SELECT * FROM reviews WHERE item_id = ?").get(b.itemId) as
    | { interval_days: number; ease: number; reps: number; lapses: number }
    | undefined;
  const next = schedule(prevReview, rating, date);
  db.prepare(
    `INSERT INTO reviews(item_id, kind, unit_id, interval_days, ease, reps, lapses, due) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(item_id) DO UPDATE SET interval_days = excluded.interval_days, ease = excluded.ease, reps = excluded.reps,
       lapses = excluded.lapses, due = excluded.due`,
  ).run(b.itemId, b.kind, b.unitId, next.interval_days, next.ease, next.reps, next.lapses, next.due);

  const xp = b.correct ? Math.max(0, Math.round(b.xp ?? 10)) : 0;
  db.prepare("INSERT INTO events(at, type, item_id, unit_id, xp, data) VALUES (?, ?, ?, ?, ?, ?)").run(
    now,
    b.correct ? "correct" : "wrong",
    b.itemId,
    b.unitId,
    xp,
    JSON.stringify({ kind: b.kind, step: b.step ?? null, ms: b.ms ?? null }),
  );
  bumpDaily(date, xp, 1);
  const daily = db.prepare("SELECT * FROM daily WHERE date = ?").get(date);
  res.json({ ok: true, status, attempts, step, xp, review: next, daily });
});

progressRouter.post("/lesson-done", (req, res) => {
  const b = req.body as { lessonId: string; unitId: string; date?: string };
  if (!b?.lessonId || !b.unitId) return res.status(400).json({ error: "lessonId, unitId required" });
  const date = b.date ?? todayLocal();
  const now = new Date().toISOString();
  const existed = db.prepare("SELECT 1 FROM progress WHERE item_id = ? AND status = 'done'").get(b.lessonId);
  db.prepare(
    `INSERT INTO progress(item_id, kind, unit_id, status, attempts, correct, step, last_at)
     VALUES (?, 'lesson', ?, 'done', 1, 1, 0, ?) ON CONFLICT(item_id) DO UPDATE SET status = 'done', last_at = excluded.last_at`,
  ).run(b.lessonId, b.unitId, now);
  const xp = existed ? 0 : 15;
  if (xp) {
    db.prepare("INSERT INTO events(at, type, item_id, unit_id, xp) VALUES (?, 'lesson', ?, ?, ?)").run(now, b.lessonId, b.unitId, xp);
    bumpDaily(date, xp, 1);
  }
  res.json({ ok: true, xp });
});

progressRouter.post("/time", (req, res) => {
  const b = req.body as { date?: string; minutes: number };
  const date = b.date ?? todayLocal();
  db.prepare(
    `INSERT INTO daily(date, minutes) VALUES (?, ?) ON CONFLICT(date) DO UPDATE SET minutes = minutes + excluded.minutes`,
  ).run(date, Math.max(0, Math.min(10, Math.round(b.minutes ?? 1))));
  res.json({ ok: true });
});

progressRouter.post("/settings", (req, res) => {
  const b = req.body as Record<string, unknown>;
  for (const [k, v] of Object.entries(b)) {
    if (!/^[a-zA-Z0-9_]{1,40}$/.test(k)) continue;
    setSetting(k, typeof v === "string" ? v : JSON.stringify(v));
  }
  res.json({ ok: true, settings: allSettings() });
});

progressRouter.post("/mock", (req, res) => {
  const b = req.body as {
    type: string;
    company?: string;
    week?: number;
    boss?: boolean;
    passed?: boolean;
    scoreTotal?: number;
    rubric?: unknown;
    fixes?: unknown;
    transcript?: unknown;
    date?: string;
  };
  if (!b?.type) return res.status(400).json({ error: "type required" });
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO mocks(at, type, company, week, boss, passed, score_total, rubric, fixes, transcript)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      now,
      b.type,
      b.company ?? null,
      b.week ?? null,
      b.boss ? 1 : 0,
      b.passed === undefined ? null : b.passed ? 1 : 0,
      b.scoreTotal ?? null,
      b.rubric ? JSON.stringify(b.rubric) : null,
      b.fixes ? JSON.stringify(b.fixes) : null,
      b.transcript ? JSON.stringify(b.transcript) : null,
    );
  const xp = 50;
  db.prepare("INSERT INTO events(at, type, item_id, unit_id, xp, data) VALUES (?, 'mock', ?, NULL, ?, ?)").run(
    now,
    String(info.lastInsertRowid),
    xp,
    JSON.stringify({ type: b.type, company: b.company ?? null, passed: b.passed ?? null }),
  );
  bumpDaily(b.date ?? todayLocal(), xp, 1);
  res.json({ ok: true, id: info.lastInsertRowid, xp });
});

progressRouter.get("/mock/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM mocks WHERE id = ?").get(Number(req.params.id)) as Record<string, unknown> | undefined;
  if (!row) return res.status(404).json({ error: "not found" });
  res.json({
    ...row,
    rubric: row.rubric ? JSON.parse(row.rubric as string) : null,
    fixes: row.fixes ? JSON.parse(row.fixes as string) : null,
    transcript: row.transcript ? JSON.parse(row.transcript as string) : null,
  });
});

progressRouter.post("/override", (req, res) => {
  const b = req.body as { week: number; reason?: string };
  if (!b?.week) return res.status(400).json({ error: "week required" });
  db.prepare("INSERT INTO overrides(week, at, reason) VALUES (?, ?, ?) ON CONFLICT(week) DO UPDATE SET at = excluded.at, reason = excluded.reason").run(
    b.week,
    new Date().toISOString(),
    b.reason ?? null,
  );
  res.json({ ok: true });
});

const TABLES = ["settings", "progress", "reviews", "events", "daily", "ai_usage", "mocks", "overrides"] as const;

progressRouter.get("/export", (_req, res) => {
  const dump: Record<string, unknown[]> = {};
  for (const t of TABLES) dump[t] = db.prepare(`SELECT * FROM ${t}`).all();
  res.setHeader("Content-Disposition", `attachment; filename="interview-prep-export-${todayLocal()}.json"`);
  res.json({ version: 1, exportedAt: new Date().toISOString(), tables: dump });
});

progressRouter.post("/import", (req, res) => {
  const b = req.body as { version: number; tables: Record<string, Record<string, unknown>[]> };
  if (!b?.tables) return res.status(400).json({ error: "tables required" });
  db.exec("BEGIN");
  try {
    for (const t of TABLES) {
      const rows = b.tables[t];
      if (!Array.isArray(rows)) continue;
      db.exec(`DELETE FROM ${t}`);
      for (const row of rows) {
        const cols = Object.keys(row).filter((c) => /^[a-z_]+$/.test(c));
        if (!cols.length) continue;
        db.prepare(`INSERT INTO ${t}(${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(
          ...cols.map((c) => row[c] as string | number | null),
        );
      }
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    return res.status(400).json({ error: String(e) });
  }
  res.json({ ok: true });
});
