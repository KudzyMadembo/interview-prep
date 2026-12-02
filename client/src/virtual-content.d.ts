declare module "virtual:content-index" {
  import type { LessonMeta, ProblemMeta } from "./types";
  export const lessonIndex: LessonMeta[];
  export const problemIndex: ProblemMeta[];
}

declare module "virtual:lesson-loaders" {
  import type { Lesson } from "./types";
  export const lessonLoaders: Record<string, () => Promise<{ default: Lesson }>>;
}

declare module "virtual:glossary" {
  export const glossary: { term: string; meaning: string; lessons: { id: string; title: string }[] }[];
}
