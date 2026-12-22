import { Alert } from "../../ui/Alert/Alert";
import "./FlashcardTopicOverview.css";

import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardSegmentBar } from "../FlashcardProgressSummary/FlashcardProgressSummary";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { groupFlashcardsByTopic } from "../../../services/study/flashcardTopicGroups";
import type { DatabaseTopic } from "../../../services/subjects/subjectStructureService";

type FlashcardTopicOverviewProps = {
  subjectId: string;
  topics: DatabaseTopic[];
  isLoading: boolean;
  errorMessage: string;
  flashcards: DatabaseFlashcard[];
  /** Left out when the saved ratings could not be loaded. */
  progress?: Map<string, FlashcardProgress>;
};

/**
 * One informative panel per tema, in the order of the subject's topics. The panels are not links
 * and do not start practice; practice per tema is handled by the settings dialog.
 */
export const FlashcardTopicOverview = ({ subjectId, topics, isLoading, errorMessage, flashcards, progress }: FlashcardTopicOverviewProps) => {
  // Some courses hide temaer without cards (the support lectures), and never hide a card without a tema.
  const rows = groupFlashcardsByTopic(topics, flashcards, subjectConfig(subjectId).hideEmptyTopics === true);

  if (isLoading && rows.length === 0) {
    return <LoadingPlaceholder label="Laster temaer..." />;
  }

  if (rows.length === 0) {
    return errorMessage ? <Alert>{errorMessage}</Alert> : null;
  }

  return (
    <section className="flashcard-topic-overview" aria-labelledby="flashcard-topic-overview-title">
      <h2 id="flashcard-topic-overview-title">Temaoversikt</h2>

      {errorMessage && <Alert>{errorMessage}</Alert>}

      <ul className="flashcard-topic-grid">
        {rows.map(({ key, title, cards }) => {
          const counts = progress && countFlashcardLevels(cards, progress);
          const percent = !counts || cards.length === 0 ? 0 : Math.round((counts.green / cards.length) * 100);

          return (
            <li key={key} className="flashcard-topic-panel">
              <p className="flashcard-topic-name">{title}</p>

              <div className="flashcard-topic-meta">
                <span>{cards.length === 0 ? "Flashcards kommer" : `${cards.length} kort`}</span>
                {counts && cards.length > 0 && <span>{percent} % kan godt</span>}
              </div>

              {counts && cards.length > 0 && <FlashcardSegmentBar counts={counts} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
