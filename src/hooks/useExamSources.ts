import { use } from "react";
import { examSources, type ExamSources } from "../services/exams/examSources";

/** The built-in exam material of a subject. The page shows its loading text while it is downloaded. */
export function useExamSources(subjectId: string): ExamSources {
  const sources = examSources(subjectId);
  return sources instanceof Promise ? use(sources) : sources;
}
