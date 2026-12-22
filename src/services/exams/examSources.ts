import { subjectModule } from "../../subjects/modules.ts";
import type { ExamCardEntry } from "./examBank/examBankModel";

// Exam material that is built into the app. A subject declares it in its subject module (src/subjects/<id>/subject.ts),
// so the exam pages never import the content of one subject.

export type BankCoverage = "complete" | "curriculum" | "partial" | "unknown";

/** One set in a structured exam bank, for the exam overview. */
export type BankSetSummary = {
  id: string;
  year: number;
  month: number;
  type: string;
  coverage: BankCoverage;
  taskCount: number;
  /** One or more answer options are written by Teorem, not taken from the exam. */
  customOptions: boolean;
};

/** A structured exam bank. An exam reference such as «bank:2026-8» names the set «2026-8». */
export type ExamBankSource = {
  sets: () => BankSetSummary[];
  /** The tasks of a set in exam order, or null for an unknown reference. */
  cards: (examRef: string) => ExamCardEntry[] | null;
};

/** An exam written as a lecture page with solutions. */
export type SolutionPageSet = {
  key: string;
  title: string;
  year: number;
  dateLabel: string;
  taskCount: number;
};

export type ExamSources = { bank: ExamBankSource | null; solutionPages: SolutionPageSet[] };

const NONE: ExamSources = { bank: null, solutionPages: [] };
const loading = new Map<string, Promise<ExamSources>>();

/**
 * The built-in exam material of a subject. Subjects without any get an answer at once; the others get a promise that is
 * the same on every call, so it can be read with React's use(). A failed download also stays: a new promise per call would
 * make React retry without end. As for other parts loaded on demand, reloading the page tries again.
 */
export function examSources(subjectId: string): ExamSources | Promise<ExamSources> {
  const exams = subjectModule(subjectId)?.exams;
  if (!exams) return NONE;
  let sources = loading.get(subjectId);
  if (!sources) {
    sources = Promise.all([exams.bank?.() ?? null, exams.solutionPages?.() ?? []])
      .then(([bank, solutionPages]) => ({ bank, solutionPages }));
    loading.set(subjectId, sources);
  }
  return sources;
}
