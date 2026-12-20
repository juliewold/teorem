import "../../../components/exams/examSimulation/examSimulation.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { attemptStatusLabel } from "../../../components/exams/examSimulation/examAttemptModel";
import { listExamAttempts, type AttemptSummary } from "../../../services/exams/examAttemptsService";

const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" });

// Historikken over eksamensforsøk for faget. Ingen karakter vises.
export const ExamAttemptHistoryPage = () => {
  const { subjectId = "" } = useParams();
  const [attempts, setAttempts] = useState<AttemptSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    listExamAttempts(subjectId)
      .then((loaded) => {
        if (!cancelled) setAttempts(loaded);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(caught instanceof Error ? caught.message : "Kunne ikke hente forsøkene.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  return (
    <main className="page-container attempt-results">
      <p className="page-label">{subjectId.toUpperCase()}</p>
      <h1>Mine eksamensforsøk</h1>

      {loading && <LoadingPlaceholder label="Laster forsøk..." />}
      {error && <p className="attempt-notice attempt-error" role="alert">{error}</p>}

      {!loading && !error && attempts.length === 0 && (
        <p>Du har ikke gjennomført noen eksamenssimuleringer ennå.</p>
      )}

      {!loading && attempts.length > 0 && (
        <ul className="attempt-history-list">
          {attempts.map((attempt) => (
            <li key={attempt.id}>
              <Link to={`/fag/${subjectId}/eksamen/forsok/${attempt.id}`}>
                <span>
                  <strong>{attempt.examTitle}</strong>
                  <br />
                  <small>{dateTime(attempt.startedAt)} · {attemptStatusLabel(attempt.status)}</small>
                </span>
                <span>
                  <small>
                    Besvart {attempt.answeredCount} av {attempt.taskCount}
                    {attempt.choiceCount > 0 && ` · Flervalg riktige ${attempt.correctCount} av ${attempt.choiceCount}`}
                    {attempt.assessedCount > 0 && ` · Egenvurdert ${attempt.assessedCount}`}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};
