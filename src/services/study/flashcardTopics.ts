// Flashcards are grouped by the tema and undertema they are linked to in the database.
import { runtimeStudyMetadata } from "../../data/flashcards/tdt4120StudyPlan.ts";
import { COURSE_LECTURES } from "../../data/tdt4120-forelesninger/lectureIndex.ts";

type Topic = { id: string; name: string; sortOrder: number };
type Card = { id: string; topicId: string; topicName: string; topicOrder?: number };

/**
 * Seeded TDT4120 cards were saved without a link. Until the database has one for them, their
 * lecture decides the tema. A link in the database always wins.
 */
export const withTopics = <Value extends Card>(cards: readonly Value[], topics: readonly Topic[]): Value[] =>
  cards.map((card) => {
    if (card.topicId) return card;
    const lecture = runtimeStudyMetadata.get(card.id)?.lecture;
    const title = COURSE_LECTURES.find(({ no }) => no === lecture)?.title;
    const topic = topics.find(({ name }) => name === title);
    return topic
      ? { ...card, topicId: topic.id, topicName: topic.name, topicOrder: topic.sortOrder }
      : card;
  });

type OrderedCard = Card & { subtopicOrder?: number; createdAt: string };

/** Curriculum order: tema, then the study plan inside it, then cards added later in admin. */
export const compareCurriculumOrder = (first: OrderedCard, second: OrderedCard): number =>
  (first.topicOrder ?? Infinity) - (second.topicOrder ?? Infinity) ||
  (runtimeStudyMetadata.get(first.id)?.rank ?? Infinity) -
    (runtimeStudyMetadata.get(second.id)?.rank ?? Infinity) ||
  (first.subtopicOrder ?? Infinity) - (second.subtopicOrder ?? Infinity) ||
  first.createdAt.localeCompare(second.createdAt) ||
  first.id.localeCompare(second.id);
