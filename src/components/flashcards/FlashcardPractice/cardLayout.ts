/** Text longer than this makes a card use the flowing layout. */
export const CENTRED_TEXT_LENGTH = 180;

type LayoutCard = {
  question: string;
  answer: string;
  distractors: string[];
  questionImagePath: string | null;
  answerImagePath: string | null;
  figureKey: string | null;
};

/**
 * Short cards without figures are centred: the question sits in the middle of the card, and the solution or
 * feedback sits below it. Long cards, figures and code start at the top and flow downwards.
 *
 * The decision depends only on the card's content, never on whether the answer is shown. That way the card
 * does not change layout when the learner flips it or answers it.
 */
export function usesCentredLayout(card: LayoutCard): boolean {
  const texts = [card.question, card.answer, ...card.distractors];
  const isShort = texts.every((text) => text.length <= CENTRED_TEXT_LENGTH && !text.includes("```"));
  const hasFigure = Boolean(card.questionImagePath || card.answerImagePath || card.figureKey);

  return isShort && !hasFigure;
}
