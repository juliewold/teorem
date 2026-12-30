// Rules for answering and grading a practice question. No React here, so the same rules are used by the page and by
// the tests. A new question type is added here first.
import type { PracticeQuestion } from "./practiceQuestionTypes";

/** The result of the last run of a code task: how many of its tests passed. */
export type CodeRun = { bestatt: number; antall: number };

/** Everything the student has entered for the current question. */
export type AnswerState = {
  /** The chosen option, for multiple choice and True/False/Error. */
  choice: string;
  /** The typed number, for number answers. */
  number: string;
  /** The chosen values of a fill-in question, as JSON: `{"key": "value"}`. */
  fill: string;
  /** The last run of a code task, or null when the student has not run it. */
  codeRun: CodeRun | null;
};

export const EMPTY_ANSWER: AnswerState = { choice: "", number: "", fill: "", codeRun: null };

/** The chosen values of a fill-in question. Anything that is not a map of text values gives an empty answer. */
export function parseFillAnswer(raw: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([, v]) => typeof v === "string"));
  } catch {
    return {};
  }
}

export function serializeFillAnswer(values: Record<string, string>): string {
  return JSON.stringify(values);
}

/** True when the student can check the answer. */
export function isAnswerComplete(question: PracticeQuestion, answer: AnswerState): boolean {
  switch (question.type) {
    case "multiple-choice":
    case "true-false-error":
      return answer.choice !== "";
    case "number-answer":
      return answer.number.trim() !== "";
    case "fill-in": {
      const values = parseFillAnswer(answer.fill);
      return question.blanks.every(blank => (values[blank.key] ?? "") !== "");
    }
    case "code":
      return answer.codeRun !== null;
  }
}

/** True when the answer is right. A code task is right when its last run passed every test. */
export function isAnswerCorrect(question: PracticeQuestion, answer: AnswerState): boolean {
  switch (question.type) {
    case "multiple-choice":
    case "true-false-error":
      return answer.choice === question.correctAnswer;
    case "number-answer": {
      const parsed = Number(answer.number);
      return Number.isFinite(parsed) && parsed === question.correctAnswer;
    }
    case "fill-in": {
      const values = parseFillAnswer(answer.fill);
      return question.blanks.every(blank => values[blank.key] === blank.correctAnswer);
    }
    case "code":
      return answer.codeRun !== null && answer.codeRun.antall > 0 && answer.codeRun.bestatt === answer.codeRun.antall;
  }
}

/** The answer as it is stored and shown on the result page. */
export function describeUserAnswer(question: PracticeQuestion, answer: AnswerState): string {
  switch (question.type) {
    case "multiple-choice":
    case "true-false-error":
      return answer.choice;
    case "number-answer":
      return answer.number;
    case "fill-in": {
      const values = parseFillAnswer(answer.fill);
      return question.blanks.map(blank => values[blank.key] ?? "ikke besvart").join(" · ");
    }
    case "code":
      return answer.codeRun ? `${answer.codeRun.bestatt} av ${answer.codeRun.antall} tester bestått` : "";
  }
}

/** The right answer, as text, for the result page. */
export function describeCorrectAnswer(question: PracticeQuestion): string {
  switch (question.type) {
    case "multiple-choice":
    case "true-false-error":
      return question.correctAnswer;
    case "number-answer":
      return String(question.correctAnswer);
    case "fill-in":
      return question.blanks.map(blank => blank.correctAnswer).join(" · ");
    case "code":
      return "Alle tester bestått";
  }
}
