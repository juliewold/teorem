import "./ExamHubPage.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { subjects } from "../../../data/subjects";
import { getSubjectFeatures } from "../../../data/subjectFeatures";
import { listExamAttempts, type AttemptSummary } from "../../../services/exams/examAttemptsService";

type Entry = {
  id: string;
  title: string;
  description: string;
  to: string;
};

// Eksamensforsiden: fire innganger til samme eksamensområde.
export const ExamHubPage = () => {
  const { subjectId = "" } = useParams();
  const subject = subjects.find((item) => item.id === subjectId);
  const subjectCode = subject?.code ?? subjectId.toUpperCase();
  const base = `/fag/${subjectId}`;
  const hasTopicBank = getSubjectFeatures(subjectId).some((feature) => feature.id === "exam_bank");

  const [active, setActive] = useState<AttemptSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    listExamAttempts(subjectId)
      .then((attempts) => {
        if (cancelled) return;
        setActive(attempts.find((attempt) => attempt.status === "in_progress") ?? null);
      })
      .catch(() => {
        if (!cancelled) setActive(null);
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const entries: Entry[] = [
    {
      id: "previous",
      title: "Tidligere eksamener",
      description: "Oppgavesett, løsningsforslag og dine skrevne løsninger som PDF.",
      to: `${base}/eksamen/tidligere`,
    },
    ...(hasTopicBank
      ? [{
          id: "topic",
          title: "Øv etter tema",
          description: "Velg en forelesning eller et tema og øv på relevante eksamensoppgaver.",
          to: `${base}/forelesninger/bank`,
        }]
      : []),
    {
      id: "simulation",
      title: "Eksamenssimulering",
      description: "Gjennomfør en eksamen på tid, med nedtelling og innlevering.",
      to: `${base}/eksamen/simulering`,
    },
    {
      id: "attempts",
      title: "Mine eksamensforsøk",
      description: "Resultater og historikk for eksamensforsøkene dine.",
      to: `${base}/eksamen/forsok`,
    },
  ];

  return (
    <main className="page-container exam-hub">
      <p className="page-label">{subjectCode}</p>
      <h1>Eksamen</h1>

      {active && (
        <Link to={`${base}/eksamen/forsok/${active.id}`} className="exam-hub-active">
          <span>Pågående eksamensforsøk: {active.examTitle}</span>
          <strong>Fortsett</strong>
        </Link>
      )}

      <nav className="exam-hub-list" aria-label="Eksamensområdet">
        {entries.map((entry) => (
          <Link key={entry.id} to={entry.to} className="exam-hub-row">
            <span className="exam-hub-row-text">
              <span className="exam-hub-row-title">{entry.title}</span>
              <span className="exam-hub-row-description">{entry.description}</span>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </main>
  );
};
