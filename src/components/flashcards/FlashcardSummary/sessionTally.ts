import type { FlashcardLevel } from "../../../services/study/flashcardProgressService";

export type AnswerTally = {
  correct: number;
  /** Checked or chosen, but wrong. */
  wrong: number;
  /** Not answered at all in this session. */
  unanswered: number;
};

export type RatingTally = {
  red: number;
  yellow: number;
  green: number;
  /** Not rated in this session, or rated and then cleared. */
  unrated: number;
};

/** The checked answers of this session. A task without a checked answer is unanswered. */
export const tallyAnswers = (taskIds: readonly string[], graded: ReadonlyMap<string, boolean>): AnswerTally => {
  let correct = 0;
  let wrong = 0;
  for (const id of taskIds) {
    const isCorrect = graded.get(id);
    if (isCorrect === true) correct += 1;
    else if (isCorrect === false) wrong += 1;
  }
  return { correct, wrong, unanswered: taskIds.length - correct - wrong };
};

/**
 * The ratings given in this session. Only cards rated in this session count, with the level they have now.
 * Ratings from earlier sessions are not part of this summary.
 */
export const tallyRatings = (
  taskIds: readonly string[],
  rated: ReadonlySet<string>,
  levelOf: (cardId: string) => FlashcardLevel | undefined,
): RatingTally => {
  const tally: RatingTally = { red: 0, yellow: 0, green: 0, unrated: 0 };
  for (const id of taskIds) {
    const level = rated.has(id) ? levelOf(id) : undefined;
    if (level) tally[level] += 1;
    else tally.unrated += 1;
  }
  return tally;
};

/** Share of the answered tasks that were right, in whole percent. Null when nothing was answered. */
export const percentCorrect = ({ correct, wrong }: Pick<AnswerTally, "correct" | "wrong">): number | null => {
  const answered = correct + wrong;
  return answered === 0 ? null : Math.round((correct / answered) * 100);
};
