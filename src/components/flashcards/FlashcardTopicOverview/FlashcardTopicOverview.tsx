import "./FlashcardTopicOverview.css";

import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardSegmentBar } from "../FlashcardProgressSummary/FlashcardProgressSummary";
import type { DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";

type FlashcardTopicOverviewProps = {
  subjectId: string;
  topics: DatabaseTopic[];
  isLoading: boolean;
  errorMessage: string;
  flashcards: DatabaseFlashcard[];
  progress: Map<string, FlashcardProgress>;
};

/**
 * One informative panel per tema, in the order of the subject's topics. The panels are not links
 * and do not start practice; practice per tema is handled by the settings dialog.
 */
export const FlashcardTopicOverview = ({ subjectId, topics, isLoading, errorMessage, flashcards, progress }: FlashcardTopicOverviewProps) => {
  // Some courses hide temaer without cards (the support lectures), and never hide a card without a tema.
  const hidesEmptyTopics = subjectConfig(subjectId).hideEmptyTopics === true;
  const withoutTopic = flashcards.filter(({ topicId }) => !topics.some(({ id }) => id === topicId));
  const rows = [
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

  if (isLoading && rows.length === 0) {
    return <LoadingPlaceholder label="Laster temaer..." />;
  }

  if (rows.length === 0) {
    return errorMessage ? <p className="flashcards-error">{errorMessage}</p> : null;
  }

  return (
    <section className="flashcard-topic-overview" aria-labelledby="flashcard-topic-overview-title">
      <h2 id="flashcard-topic-overview-title">Temaoversikt</h2>

      {errorMessage && <p className="flashcards-error">{errorMessage}</p>}

      <ul className="flashcard-topic-grid">
        {rows.map(({ key, title, cards }) => {
          const counts = countFlashcardLevels(cards, progress);
          const percent = cards.length === 0 ? 0 : Math.round((counts.green / cards.length) * 100);

          return (
            <li key={key} className="flashcard-topic-panel">
              <p className="flashcard-topic-name">{title}</p>

              <div className="flashcard-topic-meta">
                <span>{cards.length === 0 ? "Flashcards kommer" : `${cards.length} kort`}</span>
                {cards.length > 0 && <span>{percent} % kan godt</span>}
              </div>

              {cards.length > 0 && <FlashcardSegmentBar counts={counts} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
