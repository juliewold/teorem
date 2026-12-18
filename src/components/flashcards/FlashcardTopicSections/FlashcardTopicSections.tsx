import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import "./FlashcardTopicSections.css";

import { Link } from "react-router-dom";

import type { DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { FlashcardProgressBar } from "../FlashcardProgressBar/FlashcardProgressBar";

type FlashcardTopicSectionsProps = {
  subjectId: string;
  topics: DatabaseTopic[];
  isLoading: boolean;
  errorMessage: string;
  flashcards: DatabaseFlashcard[];
  progress: Map<string, FlashcardProgress>;
  eligibleCardIds: ReadonlySet<string>;
  onStartPractice: (title: string, flashcards: DatabaseFlashcard[]) => void;
};

/**
 * One compact row per tema, in the order of the subject's topics. A row with cards opens
 * the tema page, where the subtopics and practice are. Flashcards are written in the admin editor.
 * The current filters decide which cards the row counts and practises.
 */
export const FlashcardTopicSections = ({ subjectId, topics, isLoading, errorMessage, flashcards, progress, eligibleCardIds, onStartPractice }: FlashcardTopicSectionsProps) => {
  const topicRows = topics.map((topic) => ({
    key: topic.id,
    title: topic.name,
    topicId: topic.id as string | undefined,
    allCards: flashcards.filter(({ topicId }) => topicId === topic.id),
  }));
  // Some courses hide temaer without cards (the support lectures), and never hide a card without a tema.
  const hidesEmptyTopics = subjectConfig(subjectId).hideEmptyTopics === true;
  const withoutTopic = flashcards.filter(({ topicId }) => !topics.some(({ id }) => id === topicId));
  const rows = [
    ...topicRows.filter(({ allCards }) => !hidesEmptyTopics || allCards.length > 0),
    ...(hidesEmptyTopics && topics.length > 0 && withoutTopic.length > 0
      ? [{ key: "without-topic", title: "Uten tema", topicId: undefined, allCards: withoutTopic }]
      : []),
  ];

  if (isLoading && rows.length === 0) {
    return <LoadingPlaceholder label="Laster temaer..." />;
  }

  if (rows.length === 0) {
    return errorMessage ? <p className="flashcards-error">{errorMessage}</p> : null;
  }

  return (
    <div className="flashcard-topic-list">
      {errorMessage && <p className="flashcards-error">{errorMessage}</p>}

      {rows.map(({ key, title, topicId, allCards }) => {
        const cards = allCards.filter(({ id }) => eligibleCardIds.has(id));
        const content = (
          <>
            <div className="flashcard-topic-row-text">
              <h2>{title}</h2>
              <p>{allCards.length === 0
                ? "Flashcards kommer"
                : cards.length !== allCards.length
                  ? `${cards.length} av ${allCards.length} kort`
                  : `${allCards.length} kort`}</p>
            </div>
            {allCards.length > 0 && (
              <FlashcardProgressBar counts={countFlashcardLevels(allCards, progress)} />
            )}
          </>
        );

        return (
          <div key={key} className={`flashcard-topic-row ${allCards.length === 0 ? "flashcard-topic-row-empty" : ""}`}>
            {topicId && allCards.length > 0 ? (
              <Link to={`/fag/${subjectId}/flashcards/${topicId}`} className="flashcard-topic-open">
                {content}
              </Link>
            ) : (
              <div className="flashcard-topic-open">{content}</div>
            )}
            {allCards.length > 0 && (
              <button
                type="button"
                className="flashcard-primary-button flashcard-topic-start"
                onClick={() => onStartPractice(title, cards)}
              >
                Start øving
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
