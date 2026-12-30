import type { Kodeoppgave } from "../../components/code-exercise/types";

export type QuestionDifficulty =
  | "easy"
  | "medium"
  | "hard";

export type ExamFrequency =
  | "low"
  | "medium"
  | "high";

export type BasePracticeQuestion = {
  id: string;
  subjectId: string;
  topic: string;
  difficulty: QuestionDifficulty;

  // Metadata (valgfrie)
  tags?: string[];
  estimatedTime?: number;
  examFrequency?: ExamFrequency;

  /** A composite task: the id of a PracticeSection that the task belongs to. Its tasks are shown in order. */
  sectionId?: string;
  /** Hint shown one at a time. Code tasks keep their hints in their Kodeoppgave. */
  hint?: readonly string[];
};

/** The three answers of the exam format «True, False eller Error». */
export const CHOICE_ANSWERS = ["True", "False", "Error"] as const;
export type ChoiceAnswer = typeof CHOICE_ANSWERS[number];

export type MultipleChoiceQuestion =
  BasePracticeQuestion & {
    type: "multiple-choice";
    question: string;
    /** Code shown above the question, for example the lines to follow. */
    code?: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  };

export type NumberAnswerQuestion =
  BasePracticeQuestion & {
    type: "number-answer";
    question: string;
    code?: string;
    correctAnswer: number;
    explanation: string;
  };

/**
 * A question in the exam format «True, False eller Error». `code` runs first, when it is given. Then `expression`
 * is evaluated: True or False when it gives a boolean, and Error when Python raises an error. The bank test checks
 * `correctAnswer` against Python.
 */
export type TrueFalseErrorQuestion =
  BasePracticeQuestion & {
    type: "true-false-error";
    question: string;
    code?: string;
    expression: string;
    correctAnswer: ChoiceAnswer;
    explanation: string;
  };

export type FillInBlank = {
  /** The key in the template: `{{key}}`. */
  key: string;
  options: string[];
  correctAnswer: string;
};

/**
 * Code with blanks, filled from drop-down lists. `template` is the complete code with `{{key}}` in place of each
 * blank. `output` is what the complete code prints, and is shown after the answer.
 */
export type FillInQuestion =
  BasePracticeQuestion & {
    type: "fill-in";
    question: string;
    template: string;
    blanks: readonly FillInBlank[];
    output: string;
    explanation: string;
  };

/**
 * A programming task with automatic tests, the same as a Kodeoppgave in a lecture. A task counts as correct when
 * its last run passes every test.
 */
export type CodeQuestion =
  BasePracticeQuestion & {
    type: "code";
    question: string;
    kodeoppgave: Kodeoppgave;
    explanation: string;
  };

export type PracticeQuestion =
  | MultipleChoiceQuestion
  | NumberAnswerQuestion
  | TrueFalseErrorQuestion
  | FillInQuestion
  | CodeQuestion;

export type PracticeQuestionType = PracticeQuestion["type"];

// Every type a stored answer can have. An answer of another type is dropped when history is loaded, so a new
// question type must be added here before its answers are saved.
export const PRACTICE_QUESTION_TYPES: readonly PracticeQuestionType[] = [
  "multiple-choice",
  "number-answer",
  "true-false-error",
  "fill-in",
  "code",
];

/** Shared text for the tasks of a composite task. Shown above each task that refers to it. */
export type PracticeSection = {
  id: string;
  subjectId: string;
  title: string;
  /** Plain text, with `code` written as inline code. */
  text: string;
  /** Code that the tasks of the section start from. */
  code?: string;
};
