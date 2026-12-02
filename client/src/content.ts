import unitsJson from "../../content/units.json";
import exercisesCore from "../../content/exercises-core.json";
import exercisesAnalyst from "../../content/exercises-analyst.json";
import sqlJson from "../../content/sql.json";
import flashCore from "../../content/flashcards-core.json";
import flashAnalyst from "../../content/flashcards-analyst.json";
import designJson from "../../content/design.json";
import behaviouralJson from "../../content/behavioural.json";
import companiesJson from "../../content/companies.json";
import { lessonIndex, problemIndex } from "virtual:content-index";
import type { Unit, Lesson, LessonMeta, Exercise, Problem, ProblemMeta, Flashcard, DesignPrompt, BehaviouralQ, Company } from "./types";

export const units = ([...(unitsJson as unknown as Unit[])] as Unit[]).sort((a, b) => a.order - b.order);
export const unitById = new Map(units.map((u) => [u.id, u]));

// Lessons and problems ship as a light index; bodies, statements and tests load on demand (see loadLesson / loadProblem).
export const lessons: LessonMeta[] = [...lessonIndex].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
export const lessonById = new Map(lessons.map((l) => [l.id, l]));

const sqlExercises = (sqlJson as unknown as Exercise[]).map((s) => ({ ...s, type: "sql" as const, unitId: s.unitId ?? "sql" }));
export const exercises: Exercise[] = [
  ...(exercisesCore as unknown as Exercise[]),
  ...(exercisesAnalyst as unknown as Exercise[]),
  ...sqlExercises,
];
export const exerciseById = new Map(exercises.map((e) => [e.id, e]));

export const problems: ProblemMeta[] = [...problemIndex].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
export const problemById = new Map(problems.map((p) => [p.id, p]));

const LESSON_FILES: Record<LessonMeta["file"], () => Promise<{ default: unknown }>> = {
  core: () => import("../../content/lessons-core.json"),
  developer: () => import("../../content/lessons-developer.json"),
  analyst: () => import("../../content/lessons-analyst.json"),
};
const PROBLEM_FILES: Record<ProblemMeta["file"], () => Promise<{ default: unknown }>> = {
  a: () => import("../../content/problems-a.json"),
  b: () => import("../../content/problems-b.json"),
};
const fileCache = new Map<string, Promise<unknown[]>>();
function loadFile<T>(key: string, loader: () => Promise<{ default: unknown }>): Promise<T[]> {
  let pending = fileCache.get(key);
  if (!pending) {
    pending = loader().then((m) => m.default as unknown[]);
    pending.catch(() => fileCache.delete(key));
    fileCache.set(key, pending);
  }
  return pending as Promise<T[]>;
}

/** Full lesson (body, resources); the chunk for its file is fetched once and cached. */
export async function loadLesson(id: string): Promise<Lesson | undefined> {
  const meta = lessonById.get(id);
  if (!meta) return undefined;
  const all = await loadFile<Lesson>(`lesson:${meta.file}`, LESSON_FILES[meta.file]);
  return all.find((l) => l.id === id);
}

/** Full problem (statement, tests, solution); the chunk for its file is fetched once and cached. */
export async function loadProblem(id: string): Promise<Problem | undefined> {
  const meta = problemById.get(id);
  if (!meta) return undefined;
  const all = await loadFile<Problem>(`problem:${meta.file}`, PROBLEM_FILES[meta.file]);
  return all.find((p) => p.id === id);
}

/** Every full problem, for the coding mock picker. */
export async function loadProblems(): Promise<Problem[]> {
  const parts = await Promise.all((Object.keys(PROBLEM_FILES) as ProblemMeta["file"][]).map((f) => loadFile<Problem>(`problem:${f}`, PROBLEM_FILES[f])));
  return parts.flat().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export const flashcards = [...(flashCore as unknown as Flashcard[]), ...(flashAnalyst as unknown as Flashcard[])];
export const flashcardById = new Map(flashcards.map((f) => [f.id, f]));

export const designPrompts = designJson as unknown as DesignPrompt[];
export const behavioural = behaviouralJson as unknown as BehaviouralQ[];
export const companies = companiesJson as unknown as Company[];

export function lessonsFor(unitId: string): LessonMeta[] {
  return lessons.filter((l) => l.unitId === unitId);
}
export function exercisesFor(unitId: string): Exercise[] {
  return exercises.filter((e) => e.unitId === unitId);
}
export function problemsFor(unitId: string): ProblemMeta[] {
  return problems.filter((p) => p.unitId === unitId);
}
export function flashcardsFor(unitId: string): Flashcard[] {
  return flashcards.filter((f) => f.unitId === unitId);
}

/** Every gradeable item in a unit, used for completion percentages. Flashcards are review-only. */
export function itemsFor(unitId: string): { id: string; kind: "lesson" | "exercise" | "problem" }[] {
  return [
    ...lessonsFor(unitId).map((l) => ({ id: l.id, kind: "lesson" as const })),
    ...exercisesFor(unitId).map((e) => ({ id: e.id, kind: "exercise" as const })),
    ...problemsFor(unitId).map((p) => ({ id: p.id, kind: "problem" as const })),
  ];
}

export const PATTERNS = [
  "arrays-strings",
  "hashing",
  "two-pointers",
  "sliding-window",
  "stack",
  "queue-monotonic",
  "linked-list",
  "binary-search",
  "sorting",
  "trees-bfs-dfs",
  "heap",
  "graphs",
  "backtracking",
  "dp-1d",
  "dp-2d",
  "tries-intervals-bits",
] as const;

export const COMPANIES = ["google", "meta", "amazon", "microsoft", "apple", "general"] as const;
