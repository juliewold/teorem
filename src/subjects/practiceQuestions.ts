import type { PracticeQuestion } from "../services/practice/practiceQuestionTypes";
import { tma4412Questions } from "./tma4412/practice";

export type {
  MultipleChoiceQuestion,
  NumberAnswerQuestion,
  PracticeQuestion,
  QuestionDifficulty,
} from "../services/practice/practiceQuestionTypes";

export const practiceQuestions: PracticeQuestion[] = [
  ...tma4412Questions,
];