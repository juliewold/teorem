import type { PracticeQuestion } from "../../subjects/practiceQuestions";
import { getQuestionProgressForSubject } from "./practiceQuestionProgress";
import { selectPracticeQuestionsByRules, type PracticeSelectionMode } from "./practiceSelectionRules";

export type { PracticeSelectionMode } from "./practiceSelectionRules";
export { groupQuestionsBySection } from "./practiceSelectionRules";

export const selectPracticeQuestions = ({
  subjectId,
  questions,
  amount,
  mode,
}: {
  subjectId: string;
  questions: PracticeQuestion[];
  amount: number;
  mode: PracticeSelectionMode;
}) => selectPracticeQuestionsByRules({
  questions,
  amount,
  mode,
  statuses: getQuestionProgressForSubject(subjectId),
});
