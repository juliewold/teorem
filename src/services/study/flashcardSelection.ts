import type { DatabaseFlashcard } from "./flashcardsService";

/**
 * A subtopic inside a tema, as one selectable unit on the flashcards page. Cards without a
 * subtopic share one unit per tema, with an empty subtopic id.
 */
export type SelectionUnit = {
  key: string;
  topicId: string;
  subtopicId: string;
  subtopicName: string;
  subtopicOrder?: number;
  cards: DatabaseFlashcard[];
};

export const selectionUnitKey = (card: Pick<DatabaseFlashcard, "topicId" | "subtopicId">): string =>
  `${card.topicId}::${card.subtopicId}`;

/** Groups the cards of one tema into subtopics, in curriculum order. */
export function groupBySubtopic(cards: readonly DatabaseFlashcard[]): SelectionUnit[] {
  const groups = new Map<string, SelectionUnit>();

  cards.forEach((card) => {
    const key = selectionUnitKey(card);
    const group = groups.get(key) ?? {
      key,
      topicId: card.topicId,
      subtopicId: card.subtopicId,
      subtopicName: card.subtopicName,
      subtopicOrder: card.subtopicOrder,
      cards: [],
    };

    group.cards.push(card);
    groups.set(key, group);
  });

  return [...groups.values()].sort(
    (first, second) =>
      (first.subtopicOrder ?? Infinity) - (second.subtopicOrder ?? Infinity) ||
      first.subtopicName.localeCompare(second.subtopicName, "nb"),
  );
}

/**
 * The learner's choice is stored as the units that are unticked. A unit that is not in the
 * set is selected, so subtopics added later start out selected.
 */
export function setUnitsSelected(
  excluded: ReadonlySet<string>,
  keys: readonly string[],
  selected: boolean,
): Set<string> {
  const next = new Set(excluded);

  keys.forEach((key) => {
    if (selected) {
      next.delete(key);
    } else {
      next.add(key);
    }
  });

  return next;
}

export const selectedFlashcards = (
  flashcards: readonly DatabaseFlashcard[],
  excluded: ReadonlySet<string>,
): DatabaseFlashcard[] => flashcards.filter((card) => !excluded.has(selectionUnitKey(card)));

/**
 * Cards grouped by their exam sub-task, sorted by the task's label. Cards without an exam task are
 * left out. The settings dialog uses this for practice per exam task.
 */
export function groupByExamTask(cards: readonly DatabaseFlashcard[]): { label: string; flashcards: DatabaseFlashcard[] }[] {
  const groups = new Map<string, DatabaseFlashcard[]>();

  cards.forEach((card) => {
    if (!card.examTask) return;

    groups.set(card.examTask, [...(groups.get(card.examTask) ?? []), card]);
  });

  return Array.from(groups.entries())
    .map(([label, flashcards]) => ({ label, flashcards }))
    .sort((first, second) => first.label.localeCompare(second.label, "nb"));
}
