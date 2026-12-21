// Flashcards are grouped by the tema and undertema they are linked to in the database.
// This file knows no course. A subject that seeds cards with a study plan supplies the plan as `study`
// (see flashcardStudy in services/subjects/subjectConfig.ts), so the shared pages do not import course data.

/** Where a seeded card belongs in its subject's study plan. */
export type FlashcardStudyInfo = {
  /** The lecture the card belongs to, such as "1" or "2a". */
  lecture: string;
  /** The title of that lecture, which is also the name of its tema. */
  lectureTitle?: string;
  /** The card's place in the study plan, in curriculum order. */
  rank: number;
};

type Topic = { id: string; name: string; sortOrder: number };
type Card = { id: string; topicId: string; topicName: string; topicOrder?: number; study?: FlashcardStudyInfo };

/**
 * Seeded cards were saved without a link. Until the database has one for them, their
 * lecture decides the tema. A link in the database always wins.
 */
export const withTopics = <Value extends Card>(cards: readonly Value[], topics: readonly Topic[]): Value[] =>
  cards.map((card) => {
    if (card.topicId) return card;
    const title = card.study?.lectureTitle;
    const topic = title === undefined ? undefined : topics.find(({ name }) => name === title);
    return topic
      ? { ...card, topicId: topic.id, topicName: topic.name, topicOrder: topic.sortOrder }
      : card;
  });

type OrderedCard = Card & { subtopicOrder?: number; createdAt: string };

/** Curriculum order: tema, then the study plan inside it, then cards added later in admin. */
export const compareCurriculumOrder = (first: OrderedCard, second: OrderedCard): number =>
  (first.topicOrder ?? Infinity) - (second.topicOrder ?? Infinity) ||
  (first.study?.rank ?? Infinity) - (second.study?.rank ?? Infinity) ||
  (first.subtopicOrder ?? Infinity) - (second.subtopicOrder ?? Infinity) ||
  first.createdAt.localeCompare(second.createdAt) ||
  first.id.localeCompare(second.id);
