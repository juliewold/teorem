import type { PracticeQuestion, PracticeSection } from "../services/practice/practiceQuestionTypes";
import { tma4412Questions } from "./tma4412/practice";
import { tdt4109Questions, tdt4109Sections } from "./tdt4109/practice";

export type {
  CodeQuestion,
  FillInQuestion,
  MultipleChoiceQuestion,
  NumberAnswerQuestion,
  PracticeQuestion,
  PracticeSection,
  QuestionDifficulty,
  TrueFalseErrorQuestion,
} from "../services/practice/practiceQuestionTypes";

export const practiceQuestions: PracticeQuestion[] = [
  ...tma4412Questions,
  ...tdt4109Questions,
];

export const practiceSections: PracticeSection[] = [
  ...tdt4109Sections,
];
