import { buildDrillUnits, type DrillCard, type DrillCategory } from "./flashcardDrill.ts";
import type { PracticeLength } from "./flashcardPracticeOrder";

/**
 * How many items a practice session gets for the chosen cards. Drill subjects practise units (one
 * per algorithm or theory card), so the count is in units; the other subjects practise cards.
 * The length is applied to these units, the same way the session applies it, so the number shown
 * before the start is the number the session starts with. Order and progress do not change it.
 */
export function practiceSessionSize<Card extends DrillCard>(
  cards: readonly Card[],
  options: { drill: boolean; category: DrillCategory; length: PracticeLength },
): { items: number; selectedCards: number } {
  const selectedCards = new Set(cards.map(({ id }) => id)).size;
  const available = options.drill
    ? buildDrillUnits(cards, {
        category: options.category,
        order: "curriculum",
        length: "all",
        progress: new Map(),
        curriculumRank: () => 0,
      }).length
    : selectedCards;

  return {
    items: options.length === "all" ? available : Math.min(available, options.length),
    selectedCards,
  };
}
