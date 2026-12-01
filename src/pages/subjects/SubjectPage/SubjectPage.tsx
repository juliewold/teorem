import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./SubjectPage.css";

import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

import { subjects } from "../../../data/subjects";
import { SubjectMaterialOverview } from "../../../components/subjects/SubjectMaterialOverview/SubjectMaterialOverview";
import { SubjectFeatureCard } from "../../../components/subjects/SubjectFeatureCard/SubjectFeatureCard";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { generateTopicsForSubject } from "../../../services/concepts/knowledgeBaseService";
import { RatingStars } from "../../../components/common/RatingStars/RatingStars";
import { useSubjectContentCounts } from "../../../hooks/useSubjectContentCounts";
import {
  hasCurriculumContent,
  hasPracticeQuestions,
  hasStaticLectures,
  sortEmptyLast,
} from "../../../services/subjects/subjectContent";

const INITIAL_VISIBLE_TOPICS = 4;

type SubjectSection = "oversikt" | "pensum" | "ressurser" | "oving";

export const SubjectPage = ({ section = "oversikt" }: { section?: SubjectSection }) => {
  const { subjectId } = useParams();

  const { semesterSubjects, semesterSubjectsError, addSubject } = useSemesterSubjects();
  const { isAdmin } = useContext(AuthContext);

  const [isGeneratingKnowledgeBase, setIsGeneratingKnowledgeBase] =
    useState(false);

  const [knowledgeBaseMessage, setKnowledgeBaseMessage] = useState<
    string | null
  >(null);

  const [visibleTopicCount, setVisibleTopicCount] = useState(
    INITIAL_VISIBLE_TOPICS,
  );

  const [addingId, setAddingId] = useState<string>();
  const [addErrorId, setAddErrorId] = useState<string>();
  const [structureRevision, setStructureRevision] = useState(0);

  const subject = subjects.find(
    (currentSubject) => currentSubject.id === subjectId,
  );

  const { subjectProgress, isLoading, errorMessage } =
    useSubjectProgress(subjectId, structureRevision);

  const contentCounts = useSubjectContentCounts(subjectId, structureRevision);

  // A card is only marked empty when its check has finished. Unknown counts keep the card active.
  const isResourceCountKnown = !isLoading && !errorMessage;

  const isEmptyCard = {
    topics:
      contentCounts !== null &&
      contentCounts.topics === 0 &&
      !hasCurriculumContent(subject?.id ?? ""),
    notes: isResourceCountKnown && subjectProgress.noteTotal === 0,
    pdfs: isResourceCountKnown && subjectProgress.pdfTotal === 0,
    videos: isResourceCountKnown && subjectProgress.videoTotal === 0,
    flashcards: contentCounts !== null && contentCounts.flashcards === 0,
    practice: !hasPracticeQuestions(subject?.id ?? ""),
    studyPlan:
      contentCounts !== null &&
      contentCounts.studyTopics === 0 &&
      contentCounts.books === 0,
  };

  const visibleTopics = subjectProgress.topicProgress.slice(
    0,
    visibleTopicCount,
  );

  const hasMoreTopics =
    visibleTopicCount < subjectProgress.topicProgress.length;

  const handleGenerateKnowledgeBase = async () => {
    if (!subjectId || isGeneratingKnowledgeBase) {
      return;
    }

    const shouldGenerate = window.confirm(
      `Vil du generere temaene for ${subject?.code ?? "dette faget"} fra notatene? ` +
        "Eksisterende temaer beholdes. Flashcards lages per tema på flashcard-siden.",
    );

    if (!shouldGenerate) {
      return;
    }

    setIsGeneratingKnowledgeBase(true);
    setKnowledgeBaseMessage(null);

    try {
      const result = await generateTopicsForSubject(
        subjectId,
        subject?.name ?? subjectId,
      );

      setKnowledgeBaseMessage(
        (result.structureStatus === "no-content"
          ? "Ingen notater med tekstinnhold, så det ble ikke laget temaer. "
          : result.structureStatus === "not-requested"
            ? "Fagets temaer finnes allerede og er beholdt. "
            : "Temaene er laget fra notatene. ") +
          `${result.topicsCreated} temaer og ` +
          `${result.subtopicsCreated} undertemaer opprettet. ` +
          `${result.topicsReused} temaer og ${result.subtopicsReused} undertemaer gjenbrukt. ` +
          `${result.notesOrganized} notater organisert.` +
          (result.skippedNoteTitles.length > 0
            ? ` ${result.skippedNoteTitles.length} notater ble hoppet over fordi AI-svaret ikke ble godtatt. Kjør knappen igjen for å prøve dem på nytt.`
            : ""),
      );
    } catch (error) {
      console.error("Kunne ikke generere kunnskapsbase:", error);

      setKnowledgeBaseMessage(
        (error instanceof Error ? `${error.message} ` : "Genereringen ble avbrutt. ") +
          "Eksisterende begreper og koblinger er bevart. " +
          "Noe nytt innhold kan være lagret før feilen. Du kan prøve igjen.",
      );
    } finally {
      setIsGeneratingKnowledgeBase(false);
      setStructureRevision(value => value + 1);
    }
  };

  const saved = semesterSubjects.find(item => item.subjectId === subjectId);
  const code = saved?.customCode ?? subject?.code;
  const name = saved?.customName ?? subject?.name;

  if (!subjectId || !code || !name) {
    return (
      <main className="subject-page site-container">
        <h1>Fant ikke faget</h1>
      </main>
    );
  }

  // Subjects with the lecture module show it first and replace the old tema page.
  // Empty cards are moved last by sortEmptyLast.
  const hasLectureModule = hasStaticLectures(subjectId);

  const featureCards = [
    ...(hasLectureModule
      ? [
          {
            title: "Forelesninger",
            section: "pensum",
            description: "Forelesninger, simuleringer, algoritmebanken og eksamensoppgaver",
            link: `/fag/${subjectId}/forelesninger`,
            isEmpty: false,
            emptyText: "",
          },
        ]
      : [
          {
            title: "Temaer og begreper",
            section: "pensum",
            description: "Utforsk temaer, undertemaer og begreper",
            link: `/fag/${subjectId}/tema`,
            isEmpty: isEmptyCard.topics,
            emptyText: "Ingen temaer ennå",
          },
        ]),
    {
      title: "Notater",
      section: "ressurser",
      description: "Les fagnotater og sammendrag",
      link: `/fag/${subjectId}/notater`,
      isEmpty: isEmptyCard.notes,
      emptyText: "Ingen notater ennå",
    },
    {
      title: "Forelesningsnotater",
      section: "ressurser",
      description: "Forelesninger, presentasjoner og pensum",
      link: `/fag/${subjectId}/pdfs`,
      isEmpty: isEmptyCard.pdfs,
      emptyText: "Ingen forelesningsnotater ennå",
    },
    {
      title: "Flashcards",
      section: "oving",
      description: "Repeter med flashcards",
      link: `/fag/${subjectId}/flashcards`,
      isEmpty: isEmptyCard.flashcards,
      emptyText: "Ingen flashcards ennå",
    },
    {
      title: "Videoer",
      section: "ressurser",
      description: "Se forelesninger og videoer",
      link: `/fag/${subjectId}/videoer`,
      isEmpty: isEmptyCard.videos,
      emptyText: "Ingen videoer ennå",
    },
    {
      title: "Oppgaver",
      section: "oving",
      description: "Øv med flervalg og tallsvar",
      link: `/fag/${subjectId}/oppgaver`,
      isEmpty: isEmptyCard.practice,
      emptyText: "Ingen oppgaver ennå",
    },
    {
      title: "Studieplan og bøker",
      section: "pensum",
      description: "Følg pensum og fremdrift",
      link: `/fag/${subjectId}/studieplan`,
      isEmpty: isEmptyCard.studyPlan,
      emptyText: "Ingen pensum ennå",
    },
  ];

  if (section !== "oversikt") {
    const title = { pensum: "Pensum", ressurser: "Ressurser", oving: "Øving" }[section];
    return (
      <main className="subject-page site-container">
        <p className="subject-page-label">{code} · {name}</p>
        <h1>{title}</h1>
        <div className="subject-features-grid">
          {sortEmptyLast(featureCards.filter(card => card.section === section)).map(card => (
            <SubjectFeatureCard key={card.title} {...card} />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="subject-page site-container">
      <Link to="/fag" className="back-link">Alle fag</Link>

      <header className="public-subject-heading">
        <p className="page-label">{code}</p>
        <h1>{name}</h1>
        {subject && <p className="subject-description">{subject.description}</p>}
      </header>
      {subject && <div className="subject-save">
        {saved ? <Link to="/din-side">Lagt til i Mine fag</Link> : (
          <button className="logged-out-primary-button" type="button" disabled={addingId === subjectId || Boolean(semesterSubjectsError)}
            onClick={async () => {
              setAddingId(subjectId);
              setAddErrorId(undefined);
              const success = await addSubject(subjectId);
              if (!success) setAddErrorId(subjectId);
              setAddingId(undefined);
            }}>
            {addingId === subjectId ? "Legger til fag…" : "Legg til i Mine fag"}
          </button>
        )}
        {semesterSubjectsError && <p role="alert">{semesterSubjectsError}</p>}
        {addErrorId === subjectId && <p role="alert">Kunne ikke legge til faget. Prøv igjen.</p>}
      </div>}

      <SubjectMaterialOverview key={subjectId} subjectId={subjectId} signedIn />

      {isAdmin && (
        <section className="subject-knowledge-base">
          <div>
            <p className="subject-progress-label">AI-kunnskapsbase</p>
            <h2>Bygg begreper automatisk</h2>
            <p>
              Analyser fagets notater og opprett begreper og forklaringer
              automatisk.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleGenerateKnowledgeBase()}
            disabled={isGeneratingKnowledgeBase}
          >
            {isGeneratingKnowledgeBase
              ? "Genererer kunnskapsbase..."
              : "Generer kunnskapsbase"}
          </button>

          {knowledgeBaseMessage && <p>{knowledgeBaseMessage}</p>}
        </section>
      )}

      <section className="subject-progress-card">
        <div className="subject-progress-header">
          <div>
            <p className="subject-progress-label">Din progresjon</p>

            <h2>Hvordan du ligger an i faget</h2>
          </div>

          {!isLoading && !errorMessage && (
            <strong className="subject-progress-percentage">
              {subjectProgress.progress} %
            </strong>
          )}
        </div>

        {isLoading ? (
          <LoadingPlaceholder label="Laster progresjon..." />
        ) : errorMessage ? (
          <p className="subject-progress-error">{errorMessage}</p>
        ) : (
          <>
            <div className="subject-progress-bar">
              <div
                className="subject-progress-fill"
                style={{
                  width: `${subjectProgress.progress}%`,
                }}
              />
            </div>

            <div className="subject-progress-summary">
              <p>
                <strong>{subjectProgress.completed}</strong> av{" "}
                <strong>{subjectProgress.total}</strong> ressurser fullført
              </p>

              {subjectProgress.averageRating > 0 && (
                <p>
                  Forståelse:{" "}
                  <span className="subject-progress-stars">
                    <RatingStars value={subjectProgress.averageRating} />
                  </span>
                </p>
              )}
            </div>

            <div className="subject-progress-categories">
              <div className="subject-progress-category">
                <span>Forelesningsnotater</span>

                <strong>
                  {subjectProgress.pdfCompleted} / {subjectProgress.pdfTotal}
                </strong>
              </div>

              <div className="subject-progress-category">
                <span>Notater</span>

                <strong>
                  {subjectProgress.noteCompleted} / {subjectProgress.noteTotal}
                </strong>
              </div>

              <div className="subject-progress-category">
                <span>Videoer</span>

                <strong>
                  {subjectProgress.videoCompleted} /{" "}
                  {subjectProgress.videoTotal}
                </strong>
              </div>
            </div>
          </>
        )}
      </section>

      {!isLoading &&
        !errorMessage &&
        subjectProgress.topicProgress.length > 0 && (
          <section className="subject-topic-progress">
            <div className="subject-topic-progress-header">
              <div>
                <p className="subject-progress-label">Temaoversikt</p>

                <h2>Progresjon per tema</h2>
              </div>

              <p>Basert på notater, videoer og forelesningsnotater</p>
            </div>

            <div className="subject-topic-progress-list">
              {visibleTopics.map((topic) => (
                <article
                  key={topic.topicId}
                  className="subject-topic-progress-item"
                >
                  <div className="subject-topic-progress-top">
                    <div>
                      <h3>{topic.topicName}</h3>

                      <p>
                        {topic.completed} av {topic.total} ressurser fullført
                      </p>
                    </div>

                    <strong>{topic.progress} %</strong>
                  </div>

                  <div className="subject-topic-progress-bar">
                    <div
                      className="subject-topic-progress-fill"
                      style={{
                        width: `${topic.progress}%`,
                      }}
                    />
                  </div>

                  {topic.averageRating > 0 && (
                    <p className="subject-topic-progress-rating">
                      Forståelse: <RatingStars value={topic.averageRating} />
                    </p>
                  )}
                </article>
              ))}
            </div>

            {subjectProgress.topicProgress.length > INITIAL_VISIBLE_TOPICS && (
              <div className="subject-topic-progress-more">
                <button
                  type="button"
                  className="subject-topic-progress-more-button"
                  aria-label={
                    hasMoreTopics ? "Vis flere temaer" : "Vis færre temaer"
                  }
                  onClick={() => {
                    if (hasMoreTopics) {
                      setVisibleTopicCount(
                        subjectProgress.topicProgress.length,
                      );

                      return;
                    }

                    setVisibleTopicCount(INITIAL_VISIBLE_TOPICS);
                  }}
                >
                  {hasMoreTopics ? (
                    <ChevronDown size={24} />
                  ) : (
                    <ChevronUp size={24} />
                  )}
                </button>
              </div>
            )}
          </section>
        )}
    </main>
  );
};
