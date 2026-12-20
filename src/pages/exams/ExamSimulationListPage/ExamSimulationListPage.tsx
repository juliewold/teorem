import "../ExamHubPage/ExamHubPage.css";
import "../../../components/exams/examSimulation/examSimulation.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { getBankSetCards } from "../../../data/tdt4120-forelesninger/eksamen/examSetAccess";
import {
  listExamAttempts,
  listSimulatableExams,
  startExamAttempt,
  type AttemptSummary,
  type SimulatableExam,
} from "../../../services/exams/examAttemptsService";

const EXTRA_TIME_OPTIONS = [0, 10, 15, 30, 60];

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} minutter`;
  if (rest === 0) return `${hours} ${hours === 1 ? "time" : "timer"}`;
  return `${hours} t ${rest} min`;
};

// Oppgavene som sendes ved start. Bankoppgaver har nøkler i klienten. PDF-eksamener får oppgavene fra databasen.
const tasksFor = (examRef: string) => {
  if (!examRef.startsWith("bank:")) return [];
  return (getBankSetCards(examRef) ?? []).map((card) => ({
    key: card.id,
    label: `Oppgave ${card.oppg}`,
  }));
};

export const ExamSimulationListPage = () => {
  const { subjectId = "" } = useParams();
  const navigate = useNavigate();
  const [exams, setExams] = useState<SimulatableExam[]>([]);
  const [attempts, setAttempts] = useState<AttemptSummary[]>([]);
  const [extra, setExtra] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([listSimulatableExams(subjectId), listExamAttempts(subjectId)])
      .then(([loadedExams, loadedAttempts]) => {
        if (cancelled) return;
        setExams(loadedExams);
        setAttempts(loadedAttempts);
      })
      .catch((caught: unknown) => {
        if (cancelled) return;
        setError(caught instanceof Error ? caught.message : "Kunne ikke hente eksamenene.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const start = async (exam: SimulatableExam) => {
    setStarting(exam.examRef);
    setError("");
    try {
      const attemptId = await startExamAttempt(exam.examRef, (extra[exam.examRef] ?? 0) * 60, tasksFor(exam.examRef));
      navigate(`/fag/${subjectId}/eksamen/forsok/${attemptId}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Kunne ikke starte eksamensforsøket.");
      setStarting(null);
    }
  };

  const activeFor = (examRef: string) =>
    attempts.find((attempt) => attempt.examRef === examRef && attempt.status === "in_progress");

  return (
    <main className="page-container exam-hub">
      <p className="page-label">{subjectId.toUpperCase()}</p>
      <h1>Eksamenssimulering</h1>
      <p className="attempt-muted">
        Eksamen gjennomføres med original varighet. Løsningsforslag og fasit vises først etter innlevering.
      </p>

      {loading && <LoadingPlaceholder label="Laster eksamener..." />}
      {error && <p className="attempt-notice attempt-error" role="alert">{error}</p>}

      {!loading && exams.length === 0 && (
        <p>Det finnes ingen eksamener med registrert varighet ennå.</p>
      )}

      {!loading && exams.length > 0 && (
        <ul className="exam-hub-list simulation-list">
          {exams.map((exam) => {
            const pending = activeFor(exam.examRef);
            const selected = extra[exam.examRef] ?? 0;
            return (
              <li key={exam.examRef} className="exam-hub-row simulation-row">
                <div className="exam-hub-row-text">
                  <span className="exam-hub-row-title">{exam.title}</span>
                  <span className="exam-hub-row-description">Varighet {formatDuration(exam.durationMinutes)}</span>
                </div>
                <div className="simulation-actions">
                  <label className="simulation-extra">
                    <span>Tilleggstid</span>
                    <select
                      value={selected}
                      onChange={(event) => setExtra((current) => ({ ...current, [exam.examRef]: Number(event.target.value) }))}
                      disabled={Boolean(pending) || starting !== null}
                    >
                      {EXTRA_TIME_OPTIONS.map((minutes) => (
                        <option key={minutes} value={minutes}>
                          {minutes === 0 ? "Ingen" : `+${minutes} min`}
                        </option>
                      ))}
                    </select>
                  </label>
                  {pending ? (
                    <Link className="attempt-submit simulation-start" to={`/fag/${subjectId}/eksamen/forsok/${pending.id}`}>
                      Fortsett
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="attempt-submit simulation-start"
                      onClick={() => void start(exam)}
                      disabled={starting !== null}
                    >
                      {starting === exam.examRef ? "Starter…" : "Start"}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
};
