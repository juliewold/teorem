import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./FlashcardsPage.css";
import "./FlashcardFigure.css";
import { FlashcardSessionDialog } from "../../../components/flashcards/FlashcardSessionDialog/FlashcardSessionDialog";
import { FlashcardTopicSelection } from "../../../components/flashcards/FlashcardTopicSelection/FlashcardTopicSelection";
import { FlashcardProgressSummary } from "../../../components/flashcards/FlashcardProgressSummary/FlashcardProgressSummary";
import { FlashcardPracticePanel } from "../../../components/flashcards/FlashcardPracticePanel/FlashcardPracticePanel";
import { FlashcardPractice } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import { FlashcardDrill } from "../../../components/flashcards/FlashcardDrill/FlashcardDrill";
import { buildDrillUnits, type DrillCategory, type DrillMode, type DrillUnit } from "../../../services/study/flashcardDrill";
import {
  countFlashcardLevels,
  filterFlashcardsByStatus,
  type FlashcardStatusFilter,
} from "../../../services/study/flashcardProgressStats";
import { selectedFlashcards } from "../../../services/study/flashcardSelection";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getFlashcardProgress,
  type FlashcardProgress,
} from "../../../services/study/flashcardProgressService";
import {
  orderFlashcardsForPractice,
  type PracticeLength,
  type PracticeOrder,
} from "../../../services/study/flashcardPracticeOrder";
import { defaultPracticeSettings, loadPracticeSettings } from "../../../services/study/practiceSettings";
import { compareCurriculumOrder, withTopics } from "../../../services/study/flashcardTopics";
import { getTopicsBySubject, type DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import {
  getFlashcardsBySubject,
  type DatabaseFlashcard,
} from "../../../services/study/flashcardsService";

type PracticeSession = {
  title: string;
  flashcards: DatabaseFlashcard[];
  /** Set for subjects that practise algorithms as grouped units. */
  drill?: { units: DrillUnit<DatabaseFlashcard>[]; mode: DrillMode };
};

export const FlashcardsPage = () => {
  const { subjectId } = useParams();
  return <SubjectFlashcards key={subjectId} subjectId={subjectId} />;
};

const SubjectFlashcards = ({ subjectId }: { subjectId?: string }) => {

  const [loadedCards, setFlashcards] = useState<DatabaseFlashcard[]>([]);
  const [topics, setTopics] = useState<DatabaseTopic[]>([]);
  const [isLoadingTopics, setIsLoadingTopics] = useState(Boolean(subjectId));
  const [topicsError, setTopicsError] = useState("");

  const [progress, setProgress] = useState<Map<string, FlashcardProgress>>(
    () => new Map(),
  );

  const [isLoadingFlashcards, setIsLoadingFlashcards] = useState(true);

  const [errorMessage, setErrorMessage] = useState("");

  const [practiceSession, setPracticeSession] =
    useState<PracticeSession | null>(null);

  // Which cards the learner wants to practise: all, not rated, red, yellow, green or needing practice.
  const [statusFilter, setStatusFilter] = useState<FlashcardStatusFilter>("all");

  // Undertema the learner has unticked. Everything else is selected, including new subtopics.
  const [excludedUnits, setExcludedUnits] = useState<ReadonlySet<string>>(() => new Set());

  const [practiceSetup, setPracticeSetup] = useState<PracticeSession | null>(null);

  useEffect(() => {
    const loadFlashcards = async () => {
      if (!subjectId) {
        setFlashcards([]);
        setIsLoadingFlashcards(false);
        return;
      }

      setIsLoadingFlashcards(true);
      setErrorMessage("");

      try {
        const loadedFlashcards = await getFlashcardsBySubject(subjectId);

        setFlashcards(loadedFlashcards);
      } catch (error) {
        console.error("Kunne ikke hente flashcards:", error);

        setErrorMessage("Kunne ikke hente flashcards.");
      } finally {
        setIsLoadingFlashcards(false);
      }
    };

    loadFlashcards();
  }, [subjectId]);

  useEffect(() => {
    let isCurrent = true;

    getFlashcardProgress()
      .then((loadedProgress) => {
        if (isCurrent) setProgress(loadedProgress);
      })
      .catch((error: unknown) => {
        // Practice still works without progress; ratings just cannot be shown yet.
        console.error("Kunne ikke hente fremdriften:", error);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (!subjectId) return;
    let isCurrent = true;

    getTopicsBySubject(subjectId)
      .then((result) => {
        if (isCurrent) setTopics(result);
      })
      .catch((error: unknown) => {
        // "Hele faget" still works without the temaer.
        console.error("Kunne ikke hente temaene:", error);

        if (isCurrent) setTopicsError("Kunne ikke hente temaene.");
      })
      .finally(() => {
        if (isCurrent) setIsLoadingTopics(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [subjectId]);

  const handleProgressChange = (
    flashcardId: string,
    next: FlashcardProgress | null,
  ) => {
    setProgress((currentProgress) => {
      const updatedProgress = new Map(currentProgress);

      if (next) {
        updatedProgress.set(flashcardId, next);
      } else {
        updatedProgress.delete(flashcardId);
      }

      return updatedProgress;
    });
  };

  const flashcards = useMemo(() => withTopics(loadedCards, topics), [loadedCards, topics]);
  const visibleFlashcards = useMemo(
    () => filterFlashcardsByStatus(flashcards, progress, statusFilter),
    [flashcards, progress, statusFilter],
  );
  const eligibleCardIds = useMemo(() => new Set(visibleFlashcards.map(({ id }) => id)), [visibleFlashcards]);
  // The current selection: the ticked temaer and undertema, after the mestringsnivå filter.
  const selectedCards = useMemo(
    () => selectedFlashcards(visibleFlashcards, excludedUnits),
    [visibleFlashcards, excludedUnits],
  );

  const subjectTitle = subjectId?.toUpperCase() ?? "Hele faget";

  const openPractice = (title: string, cards: DatabaseFlashcard[]) =>
    setPracticeSetup({ title, flashcards: cards });

  // Exam sub-tasks, so practice can follow an exam task instead of the curriculum structure.
  const examTaskGroups = (() => {
    const groups = new Map<string, DatabaseFlashcard[]>();

    visibleFlashcards.forEach((flashcard) => {
      if (!flashcard.examTask) return;

      groups.set(flashcard.examTask, [...(groups.get(flashcard.examTask) ?? []), flashcard]);
    });

    return Array.from(groups.entries())
      .map(([label, cards]) => ({ label, flashcards: cards }))
      .sort((first, second) => first.label.localeCompare(second.label, "nb"));
  })();

  const curriculumRanks = useMemo(
    () => new Map([...flashcards].sort(compareCurriculumOrder).map(({ id }, index) => [id, index])),
    [flashcards],
  );

  const isDrillSubject = subjectConfig(subjectId).drillFlashcards === true;

  const startPractice = (
    title: string,
    cards: DatabaseFlashcard[],
    length: PracticeLength,
    order: PracticeOrder,
    category: DrillCategory,
    mode: DrillMode,
  ) => {
    if (cards.length === 0) {
      return;
    }

    const curriculumRank = ({ id }: { id: string }) => curriculumRanks.get(id) ?? 0;

    setPracticeSetup(null);
    setPracticeSession({
      title,
      flashcards: orderFlashcardsForPractice(cards, progress, length, order, curriculumRank),
      drill: isDrillSubject
        ? { mode, units: buildDrillUnits(cards, { category, order, length, progress, curriculumRank }) }
        : undefined,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // «Start øving» practises the whole selection with the saved choices, without the settings dialog.
  // The dialog stays available through «Tilpass øving».
  const startSelectedPractice = () => {
    const settings = isDrillSubject
      ? { ...loadPracticeSettings(), length: "all" as const }
      : { ...defaultPracticeSettings, length: "all" as const, order: "practice" as const };

    startPractice(subjectTitle, selectedCards, settings.length, settings.order, settings.category, settings.mode);
  };

  const endPractice = () => {
    setPracticeSession(null);
  };

  if (practiceSession?.drill) {
    return (
      <FlashcardDrill
        title={practiceSession.title}
        units={practiceSession.drill.units}
        mode={practiceSession.drill.mode}
        progress={progress}
        onProgressChange={handleProgressChange}
        onExit={endPractice}
      />
    );
  }

  if (practiceSession) {
    return (
      <FlashcardPractice
        title={practiceSession.title}
        flashcards={practiceSession.flashcards}
        progress={progress}
        onProgressChange={handleProgressChange}
        onExit={endPractice}
      />
    );
  }

  return (
    <main className="page-container">

      <SubjectPageHeader subjectId={subjectId} title="Flashcards" description="Velg hvilke flashcards du vil øve på." />

      {isLoadingFlashcards && <LoadingPlaceholder label="Laster flashcards..." />}

      {errorMessage && <p className="flashcards-error">{errorMessage}</p>}

      {!isLoadingFlashcards && !errorMessage && flashcards.length === 0 && (
        <p>Ingen flashcards er lagt til ennå.</p>
      )}

      {!isLoadingFlashcards && !errorMessage && flashcards.length > 0 && (
        <div className="flashcard-overview">
          <FlashcardProgressSummary counts={countFlashcardLevels(flashcards, progress)} />

          <FlashcardPracticePanel
            selectedCount={selectedCards.length}
            totalCount={flashcards.length}
            onStart={startSelectedPractice}
            onCustomize={() => openPractice(subjectTitle, selectedCards)}
          />
        </div>
      )}

      {!isLoadingFlashcards && !errorMessage && flashcards.length > 0 && subjectId && (
        <FlashcardTopicSelection
          subjectId={subjectId}
          topics={topics}
          isLoading={isLoadingTopics}
          errorMessage={topicsError}
          flashcards={flashcards}
          progress={progress}
          eligibleCardIds={eligibleCardIds}
          excludedUnits={excludedUnits}
          onExcludedUnitsChange={setExcludedUnits}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      )}

      {!isLoadingFlashcards && !errorMessage && examTaskGroups.length > 0 && (
        <section className="flashcard-exam-tasks" aria-labelledby="flashcard-exam-title">
          <h2 id="flashcard-exam-title" className="flashcard-exam-heading">Eksamensoppgaver</h2>

          <ul className="flashcard-exam-task-list">
            {examTaskGroups.map((group) => (
              <li key={group.label} className="flashcard-exam-task-row">
                <span className="flashcard-exam-task-name">{group.label}</span>

                <span className="flashcard-exam-task-count">{group.flashcards.length} kort</span>

                <button
                  type="button"
                  className="flashcard-exam-task-button"
                  onClick={() => openPractice(group.label, group.flashcards)}
                >
                  Øv på oppgaven
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {practiceSetup && (
        <FlashcardSessionDialog
          title={practiceSetup.title}
          cards={practiceSetup.flashcards}
          drill={isDrillSubject}
          onClose={() => setPracticeSetup(null)}
          onStart={(...choice) => startPractice(practiceSetup.title, ...choice)}
        />
      )}
    </main>
  );
};
