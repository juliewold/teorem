import type { DatabaseTopic } from "../subjects/subjectStructureService";
import type { DatabaseFlashcard } from "./flashcardsService";

/** The cards of one tema, as shown in the temaoversikt and as a choice in the settings dialog. */
export type TopicGroup = {
  key: string;
  title: string;
  cards: DatabaseFlashcard[];
};

/**
 * One group per tema, in the order of the subject's topics. Some courses hide temaer without
 * cards; then cards without a known tema get a group of their own, so no card is lost.
 */
export function groupFlashcardsByTopic(
  topics: readonly DatabaseTopic[],
  flashcards: readonly DatabaseFlashcard[],
  hidesEmptyTopics: boolean,
): TopicGroup[] {
  const withoutTopic = flashcards.filter(({ topicId }) => !topics.some(({ id }) => id === topicId));

  return [
    ...topics
      .map((topic) => ({
        key: topic.id,
        title: topic.name,
        cards: flashcards.filter(({ topicId }) => topicId === topic.id),
      }))
      .filter(({ cards }) => !hidesEmptyTopics || cards.length > 0),
    ...(hidesEmptyTopics && topics.length > 0 && withoutTopic.length > 0
      ? [{ key: "without-topic", title: "Uten tema", cards: withoutTopic }]
      : []),
  ];
}
