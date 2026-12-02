import { units, itemsFor, problemsFor, exercisesFor, lessonsFor } from "../content";
import type { ServerState, Unit, ProgressRow, MockRow, Track } from "../types";

export type TrackChoice = "both" | "developer" | "analyst";

export function enabledTracks(settings: Record<string, string>): Track[] {
  const t = (settings.tracks as TrackChoice) ?? "both";
  return t === "developer" ? ["core", "developer"] : t === "analyst" ? ["core", "analyst"] : ["core", "developer", "analyst"];
}

export function progressMap(state: ServerState): Map<string, ProgressRow> {
  return new Map(state.progress.map((p) => [p.item_id, p]));
}

/** Fraction of a unit's gradeable items that are done or mastered (problems count once they reach step 3: code passing). */
export function unitCompletion(unitId: string, pm: Map<string, ProgressRow>): { done: number; total: number; pct: number } {
  const items = itemsFor(unitId);
  let done = 0;
  for (const it of items) {
    const p = pm.get(it.id);
    if (!p) continue;
    if (it.kind === "problem") {
      if (p.step >= 3 || p.status === "done" || p.status === "mastered") done += 1;
    } else if (p.status === "done" || p.status === "mastered") done += 1;
  }
  const total = items.length;
  return { done, total, pct: total ? done / total : 0 };
}

/** Which weeks are open: week 1 always; week W+1 opens when the week-W boss mock passed or an override was recorded. */
export function openWeeks(state: ServerState): number {
  const passedBoss = new Set(state.mocks.filter((m) => m.boss && m.passed).map((m) => m.week ?? 0));
  const overridden = new Set(state.overrides.map((o) => o.week));
  let w = 1;
  while (w < 8 && (passedBoss.has(w) || overridden.has(w))) w += 1;
  return w;
}

export interface UnitStatus {
  unit: Unit;
  unlocked: boolean;
  weekLocked: boolean;
  completion: { done: number; total: number; pct: number };
  complete: boolean;
  current: boolean;
}

/** The path: each unit unlocks when the previous enabled unit is at least half done and its week is open. */
export function pathStatus(state: ServerState): UnitStatus[] {
  const tracks = enabledTracks(state.settings);
  const pm = progressMap(state);
  const weeks = openWeeks(state);
  const list = units.filter((u) => tracks.includes(u.track));
  const out: UnitStatus[] = [];
  let prevOk = true;
  let currentSet = false;
  for (const u of list) {
    const completion = unitCompletion(u.id, pm);
    const weekLocked = u.week > weeks;
    const unlocked: boolean = prevOk && !weekLocked;
    const complete = completion.total > 0 && completion.pct >= 0.8;
    const current = unlocked && !complete && !currentSet;
    if (current) currentSet = true;
    out.push({ unit: u, unlocked, weekLocked, completion, complete, current });
    prevOk = unlocked && (completion.pct >= 0.5 || completion.total === 0);
  }
  return out;
}

export function currentWeek(state: ServerState): number {
  const ps = pathStatus(state);
  const cur = ps.find((p) => p.current);
  return cur?.unit.week ?? openWeeks(state);
}

/* ------------------------------------------------------------------ readiness */

export interface Gate {
  label: string;
  met: boolean;
  detail: string;
}
export interface Readiness {
  score: number; // 0-100
  verdict: "not ready" | "close" | "ready";
  gates: Gate[];
  parts: { label: string; weight: number; value: number }[];
}

function avg(xs: number[]): number {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
}
function unitPct(ids: string[], pm: Map<string, ProgressRow>): number {
  return avg(ids.map((id) => unitCompletion(id, pm).pct));
}
function mocksPassed(mocks: MockRow[], type: string): number {
  return mocks.filter((m) => m.type === type && m.passed).length;
}
function verdict(score: number, gates: Gate[]): Readiness["verdict"] {
  const allGates = gates.every((g) => g.met);
  if (score >= 80 && allGates) return "ready";
  if (score >= 60) return "close";
  return "not ready";
}

export function developerReadiness(state: ServerState): Readiness {
  const pm = progressMap(state);
  const dsAlgo = ["arrays-strings", "big-o-analysis", "hashing", "two-pointers-sliding-window", "stacks-queues", "linked-lists", "binary-search-sorting", "trees", "heaps", "graphs", "backtracking", "dynamic-programming", "tries-intervals-bits"];
  const design = ["system-design-fundamentals", "design-worked-examples"];
  const conduct = ["interview-conduct", "resume-star", "sdlc", "ai-tools", "testing-debugging", "oop-low-level-design", "computing-basics", "company-prep"];
  const solved = state.progress.filter((p) => p.kind === "problem" && p.step >= 3).length;
  const complexityRows = state.progress.filter((p) => p.kind === "problem" && p.step >= 5);
  const complexityRight = complexityRows.filter((p) => {
    try {
      return p.data ? Boolean((JSON.parse(p.data) as { complexityRight?: boolean }).complexityRight) : false;
    } catch {
      return false;
    }
  }).length;
  const codingMocks = mocksPassed(state.mocks, "coding");
  const designMocks = mocksPassed(state.mocks, "design");
  const parts = [
    { label: "Data structures and algorithms units", weight: 35, value: unitPct(dsAlgo, pm) },
    { label: "Coding problems solved (target 80)", weight: 20, value: Math.min(1, solved / 80) },
    { label: "System design units", weight: 15, value: unitPct(design, pm) },
    { label: "Conduct, resume, SDLC, tools", weight: 10, value: unitPct(conduct, pm) },
    { label: "Coding mocks passed (target 2)", weight: 10, value: Math.min(1, codingMocks / 2) },
    { label: "Design mock passed (target 1)", weight: 10, value: Math.min(1, designMocks) },
  ];
  const score = Math.round(parts.reduce((s, p) => s + p.weight * p.value, 0));
  const gates: Gate[] = [
    { label: "60+ coding problems with passing code", met: solved >= 60, detail: `${solved} solved` },
    { label: "2+ coding mocks passed", met: codingMocks >= 2, detail: `${codingMocks} passed` },
    { label: "1+ system design mock passed", met: designMocks >= 1, detail: `${designMocks} passed` },
    {
      label: "Complexity right on 80%+ of finished problems (min 20)",
      met: complexityRows.length >= 20 && complexityRight / complexityRows.length >= 0.8,
      detail: complexityRows.length ? `${complexityRight}/${complexityRows.length} right` : "none finished",
    },
  ];
  return { score, verdict: verdict(score, gates), gates, parts };
}

export function analystReadiness(state: ServerState): Readiness {
  const pm = progressMap(state);
  const sqlDone = state.progress.filter((p) => p.unit_id === "sql" && p.kind === "exercise" && (p.status === "done" || p.status === "mastered")).length;
  const statsPct = unitCompletion("statistics-probability", pm).pct;
  const spokenDone = state.progress.filter((p) => p.kind === "exercise" && (p.status === "done" || p.status === "mastered") && /spoken/.test(p.data ?? "")).length;
  const behaviouralMocks = mocksPassed(state.mocks, "behavioural");
  const parts = [
    { label: "SQL exercises (target 40)", weight: 30, value: Math.min(1, sqlDone / 40) },
    { label: "Statistics and probability", weight: 20, value: statsPct },
    { label: "Experimentation and A/B", weight: 10, value: unitCompletion("experimentation-ab", pm).pct },
    { label: "Pandas", weight: 10, value: unitCompletion("pandas", pm).pct },
    { label: "Metrics, product sense, case studies", weight: 15, value: unitPct(["metrics-product-sense", "case-studies-storytelling"], pm) },
    { label: "Behavioural mocks passed (target 1) and spoken answers (target 10)", weight: 15, value: Math.min(1, (Math.min(1, behaviouralMocks) + Math.min(1, spokenDone / 10)) / 2) },
  ];
  const score = Math.round(parts.reduce((s, p) => s + p.weight * p.value, 0));
  const gates: Gate[] = [
    { label: "40+ SQL exercises solved", met: sqlDone >= 40, detail: `${sqlDone} solved` },
    { label: "Statistics unit 70%+ complete", met: statsPct >= 0.7, detail: `${Math.round(statsPct * 100)}%` },
    { label: "1+ behavioural mock passed", met: behaviouralMocks >= 1, detail: `${behaviouralMocks} passed` },
    { label: "10+ spoken answers graded", met: spokenDone >= 10, detail: `${spokenDone} graded` },
  ];
  return { score, verdict: verdict(score, gates), gates, parts };
}

/* ------------------------------------------------------------------ daily session builder */

export interface SessionItem {
  id: string;
  kind: "exercise" | "flashcard" | "problem";
  unitId: string;
  reason: "review" | "new";
}

/** Builds today's mix: due reviews first, then new items from the current frontier, 60/40 developer/analyst by default. */
export function buildSession(
  state: ServerState,
  opts: { size: number; snack: boolean; mixDeveloper?: number },
): SessionItem[] {
  const pm = progressMap(state);
  const today = state.today;
  const mix = opts.mixDeveloper ?? Number(state.settings.mixDeveloper ?? 60) / 100;
  const status = pathStatus(state);
  const unlocked: UnitStatus[] = status.filter((s) => s.unlocked);
  const out: SessionItem[] = [];
  const seen = new Set<string>();

  // 1. due reviews (exercises and flashcards; problems are re-queued through their unit)
  const due = state.reviews
    .filter((r) => r.due <= today && (r.kind === "exercise" || r.kind === "flashcard"))
    .sort((a, b) => a.due.localeCompare(b.due));
  for (const r of due) {
    if (out.length >= Math.ceil(opts.size * 0.4)) break;
    if (opts.snack && r.kind === "exercise") {
      const ex = exercisesFor(r.unit_id).find((e) => e.id === r.item_id);
      if (ex && !ex.snack) continue;
    }
    out.push({ id: r.item_id, kind: r.kind as SessionItem["kind"], unitId: r.unit_id, reason: "review" });
    seen.add(r.item_id);
  }

  // 2. new items from the frontier: the current unit of each enabled track, then earlier unfinished units
  const dev = unlocked.filter((s) => s.unit.track !== "analyst" && !s.complete);
  const ana = unlocked.filter((s) => s.unit.track === "analyst" && !s.complete);
  const want = opts.size - out.length;
  const wantDev = Math.round(want * (ana.length ? mix : 1));
  const take = (pool: UnitStatus[], n: number) => {
    for (const s of pool) {
      for (const ex of exercisesFor(s.unit.id)) {
        if (n <= 0) return;
        if (seen.has(ex.id)) continue;
        const p = pm.get(ex.id);
        if (p && (p.status === "done" || p.status === "mastered")) continue;
        if (opts.snack && !ex.snack) continue;
        out.push({ id: ex.id, kind: "exercise", unitId: s.unit.id, reason: "new" });
        seen.add(ex.id);
        n -= 1;
      }
    }
  };
  take(dev, wantDev);
  take(ana, opts.size - out.length);
  if (out.length < opts.size) take(dev, opts.size - out.length);
  return out.slice(0, opts.size);
}

export function nextProblem(state: ServerState): { unitId: string; problemId: string } | null {
  const pm = progressMap(state);
  for (const s of pathStatus(state)) {
    if (!s.unlocked) continue;
    for (const p of problemsFor(s.unit.id)) {
      const row = pm.get(p.id);
      if (!row || row.step < 5) return { unitId: s.unit.id, problemId: p.id };
    }
  }
  return null;
}

export function nextLesson(state: ServerState): { unitId: string; lessonId: string } | null {
  const pm = progressMap(state);
  for (const s of pathStatus(state)) {
    if (!s.unlocked) continue;
    for (const l of lessonsFor(s.unit.id)) {
      const row = pm.get(l.id);
      if (!row || row.status !== "done") return { unitId: s.unit.id, lessonId: l.id };
    }
  }
  return null;
}

export function levelFor(xp: number): { level: number; into: number; need: number } {
  // Level n needs 100 * n * (n + 1) / 2 total XP (100, 300, 600, 1000, ...)
  let level = 1;
  while (xp >= (100 * level * (level + 1)) / 2) level += 1;
  const base = (100 * (level - 1) * level) / 2;
  const next = (100 * level * (level + 1)) / 2;
  return { level, into: xp - base, need: next - base };
}
