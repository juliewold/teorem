import type { FlashcardProgress } from "./flashcardProgressService";

export const flashcardPriorityLabels = {
  core: "Grunnleggende",
  extended: "Utvidet",
  advanced: "Avansert",
} as const;

export type FlashcardPriority = keyof typeof flashcardPriorityLabels;
export type PracticeLength = 10 | 20 | 30 | "all";
export type PracticeOrder = "practice" | "random" | "curriculum";

const practiceRank = { red: 0, yellow: 2, green: 3 };

export function orderFlashcardsForPractice<Card extends { id: string }>(
  cards: Card[],
  progress: ReadonlyMap<string, Pick<FlashcardProgress, "level">>,
  length: PracticeLength,
  order: PracticeOrder,
  curriculumRank: (card: Card) => number,
): Card[] {
  const ordered = [...new Map(cards.map((card) => [card.id, card])).values()];
  if (order === "curriculum") {
    ordered.sort((first, second) => curriculumRank(first) - curriculumRank(second));
  } else {
    for (let index = ordered.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [ordered[index], ordered[other]] = [ordered[other], ordered[index]];
    }
    if (order === "practice") {
      const rank = (card: Card) => {
        const level = progress.get(card.id)?.level;
        return level ? practiceRank[level] : 1;
      };
      ordered.sort((first, second) => rank(first) - rank(second));
    }
  }
  return length === "all" ? ordered : ordered.slice(0, length);
}
