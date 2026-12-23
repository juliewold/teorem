import { createContext, useContext } from "react";
import type { AnswerState } from "../../../services/exams/examAttemptsService";

export type FieldReview = { isCorrect: boolean | null; accepted: string[] };

export type Answers = {
  value: (field: string) => AnswerState;
  disabled: boolean;
  onChange: (field: string, patch: Partial<AnswerState>, delay?: number) => void;
  /** Etter innlevering: om svaret var riktig, og hva som er riktig. */
  review?: (field: string) => FieldReview;
};

export const NO_ANSWER: AnswerState = { choiceKey: null, answerText: null, marked: false };

/** Svarene i oppgaven som vises. Blokker uten svarfelt, som i løsningsforslaget, trenger den ikke. */
export const AnswersContext = createContext<Answers>({ value: () => NO_ANSWER, disabled: true, onChange: () => {} });
export const useAnswers = () => useContext(AnswersContext);
