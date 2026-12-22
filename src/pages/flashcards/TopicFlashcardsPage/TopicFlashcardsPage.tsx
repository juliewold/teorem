import { Alert } from "../../../components/ui/Alert/Alert";
import "./TopicFlashcardsPage.css";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { PracticeCard } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import { FlashcardProgressBar } from "../../../components/flashcards/FlashcardProgressBar/FlashcardProgressBar";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { useFlashcardRating } from "../../../hooks/useFlashcardRating";
import { useFlashcardProgress } from "../../../hooks/useFlashcardProgress";
import { ProgressLoadError } from "../../../components/progress/ProgressLoadError/ProgressLoadError";
import { FlashcardStatusFilter as StatusFilterChips } from "../../../components/flashcards/FlashcardStatusFilter/FlashcardStatusFilter";
import {
  countFlashcardLevels,
  filterFlashcardsByStatus,
  type FlashcardStatusFilter,
} from "../../../services/study/flashcardProgressStats";
import {
  getFlashcardsBySubject,
  type DatabaseFlashcard,
} from "../../../services/study/flashcardsService";
import { withTopics } from "../../../services/study/flashcardTopics";
import { getTopicsBySubject } from "../../../services/subjects/subjectStructureService";

export const TopicFlashcardsPage = () => {
  const { subjectId, topicId } = useParams();

  const [topicName, setTopicName] = useState("");
  const [flashcards, setFlashcards] = useState<DatabaseFlashcard[]>([]);
  const { progress, handleProgressChange, isLoadingProgress, progressFailed, reloadProgress } = useFlashcardProgress();
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusFilter, setStatusFilter] = useState<FlashcardStatusFilter>("all");

  useEffect(() => {
    let isCurrent = true;

    const load = async () => {
      if (!subjectId || !topicId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorMessage("");

      try {
        const [topics, subjectCards] = await Promise.all([
          getTopicsBySubject(subjectId),
          getFlashcardsBySubject(subjectId),
        ]);

        if (!isCurrent) return;

        setTopicName(topics.find((topic) => topic.id === topicId)?.name ?? "");
        setFlashcards(withTopics(subjectCards, topics).filter((flashcard) => flashcard.topicId === topicId));
      } catch (error) {
        console.error("Kunne ikke hente flashcards:", error);

        if (isCurrent) setErrorMessage("Kunne ikke hente flashcards.");
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    load();

    return () => {
      isCurrent = false;
    };
  }, [subjectId, topicId]);

  const { rate, isSaving, errorMessage: ratingError } = useFlashcardRating(progress, handleProgressChange);

  // The cards that match the status filter. Subtopics without matching cards are left out.
  const visibleFlashcards = useMemo(
    () => filterFlashcardsByStatus(flashcards, progress, statusFilter),
    [flashcards, progress, statusFilter],
  );

  // Subtopics inside this tema, in alphabetical order.
  const subtopics = useMemo(() => {
    const groups = new Map<string, { id: string; name: string; flashcards: DatabaseFlashcard[] }>();

    visibleFlashcards.forEach((flashcard) => {
      const id = flashcard.subtopicId || "without-subtopic";
      const group = groups.get(id) ?? {
        id,
        name: flashcard.subtopicName || "Uten undertema",
        flashcards: [],
      };

      group.flashcards.push(flashcard);
      groups.set(id, group);
    });

    return Array.from(groups.values()).sort((first, second) => first.name.localeCompare(second.name, "nb"));
  }, [visibleFlashcards]);

  const counts = countFlashcardLevels(flashcards, progress);

  return (
    <main className="page-container">

      <p className="page-label">Tema</p>

      <h1>{topicName || "Tema"}</h1>

      {(isLoading || isLoadingProgress) && <LoadingPlaceholder label="Laster flashcards..." />}

      {errorMessage && <Alert>{errorMessage}</Alert>}

      {!isLoading && !errorMessage && flashcards.length === 0 && <p>Flashcards kommer.</p>}

      {!isLoading && !isLoadingProgress && !errorMessage && flashcards.length > 0 && (
        <>
          {progressFailed ? <ProgressLoadError onRetry={reloadProgress} /> : (
            <section className="flashcard-subject-progress" aria-label="Fremdrift">
              <FlashcardProgressBar counts={counts} />

              <p>
                {counts.green} av {counts.total} kan godt
              </p>
            </section>
          )}

          {ratingError && <Alert>{ratingError}</Alert>}

          <StatusFilterChips
            flashcards={flashcards}
            progress={progress}
            value={statusFilter}
            onChange={setStatusFilter}
          />

          {visibleFlashcards.length === 0 && <p>Ingen kort i dette filteret.</p>}

          <div className="flashcard-tema-cards">
            {subtopics.map((subtopic) => (
              <section key={subtopic.id} className="flashcard-tema-group">
                <h3>{subtopic.name}</h3>

                {subtopic.flashcards.map((flashcard) => (
                  <div key={flashcard.id} className="flashcard-tema-item">
                    <PracticeCard
                      flashcard={flashcard}
                      progress={progress.get(flashcard.id)}
                      isSaving={isSaving}
                      onRate={(level) => rate(flashcard.id, level)}
                    />
                  </div>
                ))}
              </section>
            ))}
          </div>
        </>
      )}
    </main>
  );
};
