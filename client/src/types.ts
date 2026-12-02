export type Track = "core" | "developer" | "analyst";

export interface Unit {
  id: string;
  order: number;
  track: Track;
  title: string;
  week: number;
  icon: string;
  pillar: string;
  summary: string;
  mupiwa?: string;
}

export interface Resource {
  title: string;
  url: string;
  type: string;
  free?: boolean;
}

export interface LessonVideo {
  youtubeId: string;
  title: string;
  channel: string;
  start?: number;
}

export interface CheckQuestion {
  q: string;
  rubric: string[];
}

/** A quick tap-to-answer question at the end of a bite. `answer` is the index of the right option. */
export interface BiteQuiz {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

/** One small screen of a lesson: a single idea, explained from zero. */
export interface LessonBite {
  title: string;
  emoji: string;
  body: string;
  /** The idea in three plain answers, shown as a card before the details. */
  explain?: { what: string; how: string; why: string };
  /** Glossary terms this bite introduces (shown as a "New words" card). */
  words?: string[];
  quiz?: BiteQuiz;
}

/** A term and its plain-English meaning. */
export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  order: number;
  title: string;
  summary: string;
  keyPoints: string[];
  body: string;
  resources: Resource[];
  /** Short lecture to watch after reading; null when none fits. */
  video?: LessonVideo | null;
  /** Understanding questions graded by the AI coach (self-assessed without a key). */
  check?: CheckQuestion[];
  /** The reading split into small screens, one idea each. When present it replaces `body` in the Read step. */
  bites?: LessonBite[];
  /** Every term the lesson uses, explained for someone with no computing background. */
  glossary?: GlossaryTerm[];
}

/** Lesson without its body and resources; what lists, the path and Home need. */
export type LessonMeta = Pick<Lesson, "id" | "unitId" | "order" | "title" | "summary"> & { file: "core" | "developer" | "analyst"; hasVideo: boolean; hasCheck: boolean };

export interface TestCase {
  args: unknown[];
  expected: unknown;
}

export type ExerciseType = "mcq" | "fill" | "order" | "predict" | "bigo" | "fixbug" | "code" | "sql" | "spoken";

export interface Exercise {
  id: string;
  unitId: string;
  type: ExerciseType;
  prompt: string;
  explanation?: string;
  snack?: boolean;
  xp?: number;
  // mcq
  options?: string[];
  answer?: number | string[] | number[];
  multi?: boolean;
  // order
  items?: string[];
  // predict / bigo / fixbug / code
  code?: string;
  space?: number;
  tests?: TestCase[];
  bugHint?: string;
  starter?: string;
  functionName?: string;
  // sql
  schema?: string;
  question?: string;
  expected?: unknown[][];
  orderMatters?: boolean;
  solution?: string;
  hint?: string;
  difficulty?: string;
  topic?: string;
  order?: number;
  // spoken
  rubric?: string[];
  company?: string;
  principle?: string;
}

export interface Problem {
  id: string;
  unitId: string;
  pattern: string;
  order: number;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  functionName: string;
  starter: string;
  tests: TestCase[];
  hiddenTests: TestCase[];
  unordered?: boolean;
  edgeCaseIdeas: string[];
  hints: string[];
  solution: string;
  complexity: { time: string; space: string };
  complexityOptions: string[];
  leetcodeUrl?: string;
  videoUrl?: string;
  clarifyingQuestions: string[];
}

/** Problem without statement, tests or solution; what lists, the path and Home need. */
export type ProblemMeta = Pick<Problem, "id" | "unitId" | "pattern" | "order" | "title" | "difficulty"> & { file: "a" | "b" };

export interface Flashcard {
  id: string;
  unitId: string;
  q: string;
  a: string;
}

export interface DesignPrompt {
  id: string;
  title: string;
  level: "intro" | "standard" | "hard";
  prompt: string;
  requirements: string[];
  scaleNumbers: string[];
  components: string[];
  deepDives: string[];
  pitfalls: string[];
  readUrl?: string;
}

export interface BehaviouralQ {
  id: string;
  company: string;
  principle?: string;
  question: string;
  lookingFor: string[];
  starNotes: string;
}

export interface Company {
  id: string;
  name: string;
  process: string[];
  codingStyle: string;
  designStyle: string;
  behavioural: string;
  analystNotes: string;
  newGradBar: string;
  sources: { title: string; url: string }[];
}

/* ---------------------------------------------------------------- server state */

export interface ProgressRow {
  item_id: string;
  kind: string;
  unit_id: string;
  status: "seen" | "failed" | "done" | "mastered";
  attempts: number;
  correct: number;
  step: number;
  best_ms: number | null;
  last_at: string;
  data: string | null;
}
export interface ReviewRow {
  item_id: string;
  kind: string;
  unit_id: string;
  interval_days: number;
  ease: number;
  reps: number;
  lapses: number;
  due: string;
}
export interface DailyRow {
  date: string;
  xp: number;
  items: number;
  minutes: number;
}
export interface MockRow {
  id: number;
  at: string;
  type: string;
  company: string | null;
  week: number | null;
  boss: number;
  passed: number | null;
  score_total: number | null;
  rubric: Record<string, number> | null;
  fixes: string[] | null;
}
export interface ServerState {
  today: string;
  settings: Record<string, string>;
  progress: ProgressRow[];
  reviews: ReviewRow[];
  daily: DailyRow[];
  totals: { xp: number; items: number };
  streak: number;
  mocks: MockRow[];
  overrides: { week: number; at: string; reason: string | null }[];
  ai: { todayUsd: number; totalUsd: number; capUsd: number; configured: boolean; model: string };
}

export type Rating = "again" | "hard" | "good" | "easy";

export interface AttemptInput {
  itemId: string;
  kind: string;
  unitId: string;
  correct: boolean;
  xp?: number;
  step?: number;
  ms?: number;
  data?: unknown;
  rating?: Rating;
}
