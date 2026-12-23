import "../../../components/exams/examSimulation/examSimulation.css";
import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ExamSimulationView } from "../../../components/exams/examSimulation/ExamSimulationView";
import { AttemptResults } from "../../../components/exams/examSimulation/AttemptResults";
import type { QuestionCard } from "../../../components/exams/examSimulation/AttemptQuestion";
import { useExamSources } from "../../../hooks/useExamSources";
import {
  getExamAttempt,
  type AttemptTask,
  type ExamAttempt,
} from "../../../services/exams/examAttemptsService";
import type { ExamSet } from "../../../components/exams/examSet/examSetModel";
import { getExamSet, isStoredSet } from "../../../services/exams/examSetsService";
import { getExamsBySubject, type DatabaseExam } from "../../../services/exams/examsService";

const SetResults = lazy(() => import("../../../components/exams/examSet/SetResults").then(module => ({ default: module.SetResults })));

// Ett forsøk: simuleringen mens det pågår, og resultatet etterpå. Samme adresse for begge.
export const ExamAttemptPage = () => {
  const { subjectId = "", attemptId = "" } = useParams();
  const { bank } = useExamSources(subjectId);
  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const [pdfExam, setPdfExam] = useState<DatabaseExam | null>(null);
  const [examSet, setExamSet] = useState<ExamSet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const loaded = await getExamAttempt(attemptId);
        if (cancelled) return;
        let pdf: DatabaseExam | null = null;
        if (loaded.examRef.startsWith("db:")) {
          const exams = await getExamsBySubject(subjectId);
          pdf = exams.find((exam) => exam.id === loaded.examRef.slice(3)) ?? null;
        }
        const stored = isStoredSet(loaded.examRef) ? await getExamSet(loaded.examRef) : null;
        if (cancelled) return;
        setExamSet(stored);
        setAttempt(loaded);
        setPdfExam(pdf);
        setError("");
      } catch (caught) {
        if (cancelled) return;
        setError(caught instanceof Error ? caught.message : "Kunne ikke hente eksamensforsøket.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [attemptId, subjectId, reloadKey]);

  if (loading && !attempt) {
    return (
      <main className="page-container">
        <LoadingPlaceholder label="Laster eksamensforsøk..." />
      </main>
    );
  }

  if (error || !attempt) {
    return (
      <main className="page-container">
        <Link to={`/fag/${subjectId}/eksamen/forsok`} className="attempt-back">← Mine eksamensforsøk</Link>
        <h1>Fant ikke eksamensforsøket</h1>
        {error && <p>{error}</p>}
      </main>
    );
  }

  const resolveCard = (taskKey: string): QuestionCard | null => {
    const card = bank?.cards(attempt.examRef)?.find((item) => item.id === taskKey);
    return (card as QuestionCard | undefined) ?? null;
  };

  // Løsningsforslag: bankoppgaver åpnes i øvingsvisningen, PDF-eksamener i løsningsvisningen.
  const solutionHref = (task: AttemptTask): string | null => {
    if (attempt.examRef.startsWith("bank:")) {
      const setId = attempt.examRef.slice("bank:".length);
      return `/fag/${subjectId}/forelesninger/bank/eksamen/${setId}/${encodeURIComponent(task.key)}`;
    }
    if (!pdfExam?.solutionFilePath) return null;
    return `/fag/${subjectId}/eksamen/database/${pdfExam.id}/solution/${encodeURIComponent(task.key)}`;
  };

  const finished = attempt.status !== "in_progress";

  if (!finished) {
    return (
      <main className="page-container attempt-page">
        <ExamSimulationView
          key={attempt.id}
          attempt={attempt}
          examSet={examSet}
          title={attempt.examTitle}
          pdfPath={pdfExam?.examFilePath ?? null}
          resolveCard={resolveCard}
          onFinished={() => setReloadKey((value) => value + 1)}
        />
      </main>
    );
  }

  if (examSet) {
    return (
      <main className="page-container attempt-page">
        <Suspense fallback={<LoadingPlaceholder label="Laster resultatet..." />}>
          <SetResults attempt={attempt} examSet={examSet} />
        </Suspense>
      </main>
    );
  }

  return (
    <main className="page-container attempt-page">
      <AttemptResults
        attempt={attempt}
        resolveCard={resolveCard}
        solutionHref={solutionHref}
        hasPdf={Boolean(pdfExam?.examFilePath)}
      />
    </main>
  );
};
