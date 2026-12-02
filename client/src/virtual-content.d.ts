declare module "virtual:content-index" {
  import type { LessonMeta, ProblemMeta } from "./types";
  export const lessonIndex: LessonMeta[];
  export const problemIndex: ProblemMeta[];
}
