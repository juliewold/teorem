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
  /** Opens the practice settings for one tema's cards. */
  onStartPractice: (title: string, cards: DatabaseFlashcard[]) => void;
};

/**
 * One panel per tema, in the order of the subject's topics. A panel with cards starts practice
 * for that tema; the settings dialog handles the choices.
 */
export const FlashcardTopicOverview = ({
  subjectId,
  topics,
  isLoading,
  errorMessage,
  flashcards,
  progress,
  onStartPractice,
}: FlashcardTopicOverviewProps) => {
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
            <li key={key}>
              <button
                type="button"
                className="flashcard-topic-panel"
                disabled={cards.length === 0}
                onClick={() => onStartPractice(title, cards)}
              >
                <span className="flashcard-topic-name">{title}</span>

                <span className="flashcard-topic-meta">
                  <span>{cards.length === 0 ? "Flashcards kommer" : `${cards.length} kort`}</span>
                  {cards.length > 0 && <span>{percent} % kan godt</span>}
                </span>

                {cards.length > 0 && <FlashcardSegmentBar counts={counts} inline />}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
