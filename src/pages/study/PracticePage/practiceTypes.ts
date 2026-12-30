import type { PracticeQuestionType } from "../../../services/practice/practiceQuestionTypes";

export type QuestionType = "mixed" | PracticeQuestionType;
export type Difficulty = "mixed" | "easy" | "medium" | "hard";
export type QuestionAmount = 5 | 10 | 20 | "all";
export type PracticeStage = "setup" | "session" | "result";

export const QUESTION_TYPE_LABEL: Record<PracticeQuestionType, string> = {
  "multiple-choice": "Flervalg",
  "number-answer": "Tallsvar",
  "true-false-error": "True, False eller Error",
  "fill-in": "Utfylling",
  code: "Programmering",
};
