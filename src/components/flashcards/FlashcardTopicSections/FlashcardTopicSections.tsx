import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import "./FlashcardTopicSections.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getTopicsBySubject, type DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { FlashcardProgressBar } from "../FlashcardProgressBar/FlashcardProgressBar";

export type FlashcardTopicGroup = {
  topicId: string;
  topicName: string;
  subtopics: {
    subtopicId: string;
    subtopicName: string;
    flashcards: DatabaseFlashcard[];
  }[];
};

type FlashcardTopicSectionsProps = {
  subjectId: string;
  groups: FlashcardTopicGroup[];
  progress: Map<string, FlashcardProgress>;
  lectureGroups: { id: string; title: string; flashcards: DatabaseFlashcard[] }[];
  eligibleCardIds: ReadonlySet<string>;
  onStartPractice: (title: string, flashcards: DatabaseFlashcard[]) => void;
};

/**
 * One compact row per tema, in the order of the subject's topics. A row with cards opens
 * the tema page, where the subtopics and practice are. Flashcards are written in the admin editor.
 * The current filters decide which cards the row counts and practises.
 */
export const FlashcardTopicSections = ({ subjectId, groups, progress, lectureGroups, eligibleCardIds, onStartPractice }: FlashcardTopicSectionsProps) => {
  const [topics, setTopics] = useState<DatabaseTopic[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    getTopicsBySubject(subjectId)
      .then((result) => {
        if (!ignore) setTopics(result);
      })
      .catch((error) => {
        console.error("Kunne ikke hente temaene:", error);

        if (!ignore) setErrorMessage("Kunne ikke hente temaene.");
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [subjectId]);

  const lectureCardIds = new Set(lectureGroups.flatMap((lecture) => lecture.flashcards.map(({ id }) => id)));
  const topicRows = topics.map((topic) => {
    const allCards = groups.find(({ topicId }) => topicId === topic.id)
      ?.subtopics.flatMap((subtopic) => subtopic.flashcards) ?? [];
    return {
      key: `topic-${topic.id}`,
      title: topic.name,
      topicId: topic.id,
      allCards,
    };
  });
  const rows = [
    ...lectureGroups.map(({ id, title, flashcards }) => ({
      key: `lecture-${id}`,
      title,
      topicId: topicRows.find((topic) =>
        topic.allCards.length === flashcards.length &&
        flashcards.every((card) => card.topicId === topic.topicId),
      )?.topicId,
      allCards: flashcards,
    })),
    ...topicRows.filter(({ allCards }) =>
      (subjectId !== "tdt4120" && allCards.length === 0) || allCards.some(({ id }) => !lectureCardIds.has(id)),
    ),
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
