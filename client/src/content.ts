import unitsJson from "../../content/units.json";
import lessonsCore from "../../content/lessons-core.json";
import lessonsDev from "../../content/lessons-developer.json";
import lessonsAnalyst from "../../content/lessons-analyst.json";
import exercisesCore from "../../content/exercises-core.json";
import exercisesAnalyst from "../../content/exercises-analyst.json";
import sqlJson from "../../content/sql.json";
import problemsA from "../../content/problems-a.json";
import problemsB from "../../content/problems-b.json";
import flashCore from "../../content/flashcards-core.json";
import flashAnalyst from "../../content/flashcards-analyst.json";
import designJson from "../../content/design.json";
import behaviouralJson from "../../content/behavioural.json";
import companiesJson from "../../content/companies.json";
import type { Unit, Lesson, Exercise, Problem, Flashcard, DesignPrompt, BehaviouralQ, Company } from "./types";

export const units = ([...(unitsJson as unknown as Unit[])] as Unit[]).sort((a, b) => a.order - b.order);
export const unitById = new Map(units.map((u) => [u.id, u]));

export const lessons = [
  ...(lessonsCore as unknown as Lesson[]),
  ...(lessonsDev as unknown as Lesson[]),
  ...(lessonsAnalyst as unknown as Lesson[]),
].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
export const lessonById = new Map(lessons.map((l) => [l.id, l]));

const sqlExercises = (sqlJson as unknown as Exercise[]).map((s) => ({ ...s, type: "sql" as const, unitId: s.unitId ?? "sql" }));
export const exercises: Exercise[] = [
  ...(exercisesCore as unknown as Exercise[]),
  ...(exercisesAnalyst as unknown as Exercise[]),
  ...sqlExercises,
];
export const exerciseById = new Map(exercises.map((e) => [e.id, e]));

export const problems = [...(problemsA as unknown as Problem[]), ...(problemsB as unknown as Problem[])].sort(
  (a, b) => (a.order ?? 0) - (b.order ?? 0),
);
export const problemById = new Map(problems.map((p) => [p.id, p]));

export const flashcards = [...(flashCore as unknown as Flashcard[]), ...(flashAnalyst as unknown as Flashcard[])];
export const flashcardById = new Map(flashcards.map((f) => [f.id, f]));

export const designPrompts = designJson as unknown as DesignPrompt[];
export const behavioural = behaviouralJson as unknown as BehaviouralQ[];
export const companies = companiesJson as unknown as Company[];

export function lessonsFor(unitId: string): Lesson[] {
  return lessons.filter((l) => l.unitId === unitId);
}
export function exercisesFor(unitId: string): Exercise[] {
  return exercises.filter((e) => e.unitId === unitId);
}
export function problemsFor(unitId: string): Problem[] {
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
