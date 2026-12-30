// Rules for choosing practice questions. No React and no storage here, so the same rules are used by the page and by
// the tests. The caller gives the status of each question.
import type { PracticeQuestion } from "./practiceQuestionTypes";

export type PracticeSelectionMode = "recommended" | "new" | "review" | "random";

export type QuestionStatus = "new" | "learning" | "review" | "mastered";

/** The status of each question, by question id. Questions that are missing count as new. */
export type QuestionStatusMap = ReadonlyMap<string, { status: QuestionStatus }>;

const statusOf = (question: PracticeQuestion, statuses: QuestionStatusMap): QuestionStatus =>
  statuses.get(question.id)?.status ?? "new";

const shuffle = <T,>(array: T[]) =>
  [...array].sort(() => Math.random() - 0.5);

const weightQuestion = (question: PracticeQuestion, statuses: QuestionStatusMap) => {
  switch (statusOf(question, statuses)) {
    case "new":
      return 5;

    case "review":
      return 4;

    case "learning":
      return 2;

    case "mastered":
      return 1;
  }
};

/**
 * Splits the questions into units. A composite task (questions with the same sectionId) is one unit, so its parts
 * are always chosen together and keep their order. Other questions are units of their own.
 */
export const groupQuestionsBySection = (questions: PracticeQuestion[]): PracticeQuestion[][] => {
  const units: PracticeQuestion[][] = [];
  const unitBySection = new Map<string, PracticeQuestion[]>();

  for (const question of questions) {
    if (!question.sectionId) {
      units.push([question]);
      continue;
    }

    const key = `${question.subjectId}:${question.sectionId}`;
    let unit = unitBySection.get(key);

    if (!unit) {
      unit = [];
      unitBySection.set(key, unit);
      units.push(unit);
    }

    unit.push(question);
  }

  return units;
};

/** Takes whole units in the given order while they fit in the amount. A unit that does not fit is left out. */
const takeUnits = (units: PracticeQuestion[][], amount: number) => {
  const chosen: PracticeQuestion[] = [];

  for (const unit of units) {
    if (chosen.length >= amount) break;

    if (chosen.length + unit.length <= amount) {
      chosen.push(...unit);
    }
  }

  return chosen;
};

/** The weight of a unit is the rounded average of its questions, so a composite task is not favoured by its size. */
const unitWeight = (unit: PracticeQuestion[], statuses: QuestionStatusMap) => {
  const total = unit.reduce((sum, question) => sum + weightQuestion(question, statuses), 0);
  return Math.max(1, Math.round(total / unit.length));
};

export const selectPracticeQuestionsByRules = ({
  questions,
  amount,
  mode,
  statuses,
}: {
  questions: PracticeQuestion[];
  amount: number;
  mode: PracticeSelectionMode;
  statuses: QuestionStatusMap;
}): PracticeQuestion[] => {
  const units = groupQuestionsBySection(questions);

  const hasStatus = (status: QuestionStatus) => (unit: PracticeQuestion[]) =>
    unit.some((question) => statusOf(question, statuses) === status);

  if (mode === "random") {
    return takeUnits(shuffle(units), amount);
  }

  if (mode === "new") {
    return takeUnits(shuffle(units.filter(hasStatus("new"))), amount);
  }

  if (mode === "review") {
    return takeUnits(shuffle(units.filter(hasStatus("review"))), amount);
  }

  const weightedUnits = units.flatMap((unit) =>
    Array.from({ length: unitWeight(unit, statuses) }).map(() => unit),
  );

  const uniqueUnits = shuffle(weightedUnits).filter(
    (unit, index, array) => array.indexOf(unit) === index,
  );

  return takeUnits(uniqueUnits, amount);
};
