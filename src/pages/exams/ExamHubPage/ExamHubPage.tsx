import { Alert } from "../../../components/ui/Alert/Alert";
import "./ExamHubPage.css";
import "../../../components/exams/examSimulation/examSimulation.css";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardProgressBar } from "../../../components/flashcards/FlashcardProgressBar/FlashcardProgressBar";
import { ExamStartDialog } from "../../../components/exams/ExamStartDialog/ExamStartDialog";
import { simulationTasksFor } from "../../../components/exams/examSimulation/simulationTasks";
import { attemptStatusLabel } from "../../../components/exams/examSimulation/examAttemptModel";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import {
  listExamAttempts,
  listSimulatableExams,
  startExamAttempt,
  type AttemptSummary,
  type SimulatableExam,
} from "../../../services/exams/examAttemptsService";
import { getExamsBySubject, type DatabaseExam } from "../../../services/exams/examsService";
import { getProgressForExams } from "../../../services/exams/examTaskProgressService";
import type { ExamCardEntry } from "../../../services/exams/examBank/examBankModel";
import { useExamSources } from "../../../hooks/useExamSources";
import { ExamBankProgressProvider } from "../../../components/exams/examBank/examBankProgress";
import { useExamBankProgress } from "../../../components/exams/examBank/examBankContext";
import { formatPoints } from "../../../components/exams/examSet/examSetModel";
import { buildHubRows, groupRowsByYear, type HubRow } from "./examHubRows";
import { Button } from "../../../components/ui/Button/Button";
import { buttonClass } from "../../../components/ui/Button/buttonClass";

type Tab = "sett" | "forsok";

// Fremdriften i banken er kan-godt-nivåer. Den vises som egen linje, aldri blandet med fullførte PDF-oppgaver.
function BankMastery({ cards }: { cards: ExamCardEntry[] | null | undefined }) {
  const { progress, ready } = useExamBankProgress();
  if (!ready || !cards?.length) return null;
  const counts = countFlashcardLevels(cards, progress);
  return (
    <div className="exam-row-progress">
      <span>{counts.green} av {counts.total} kan godt</span>
      <span className="exam-row-bar" role="img" aria-label={`${counts.green} av ${counts.total} oppgaver kan godt`}>
        <FlashcardProgressBar counts={counts} />
      </span>
    </div>
  );
}

function SetRow({ row, cards, subjectId, pending, onSimulate }: {
  row: HubRow;
  /** The tasks, when the set is in the exam bank. */
  cards: ExamCardEntry[] | null | undefined;
  subjectId: string;
  pending: AttemptSummary | undefined;
  onSimulate: (row: HubRow) => void;
}) {
  const base = `/fag/${subjectId}`;
  const practice = row.kind === "bank" && row.bankSetId
    ? { to: `${base}/forelesninger/bank/eksamen/${row.bankSetId}`, label: "Øv" }
    : row.kind === "pdf" && row.pdfExamId
      ? { to: `${base}/eksamen/database/${row.pdfExamId}`, label: "Øv" }
      : row.kind === "solution" && row.solutionKey
        ? { to: `${base}/forelesninger/${row.solutionKey}`, label: "Øv" }
        : null;
  const pdfPercent = row.pdfTotal ? Math.round(((row.pdfCompleted ?? 0) / row.pdfTotal) * 100) : 0;

  return (
    <li className={`exam-row exam-row-${row.kind}`}>
      <div className="exam-row-main">
        <div className="exam-row-title">
          <span className="exam-row-name">{row.title}</span>
          <span className={`exam-cover tone-${row.coverage.tone}`}>{row.coverage.label}</span>
          <span className={`exam-cover exam-form tone-${row.form.tone}`}>{row.form.label}</span>
        </div>
        <p className="exam-row-meta">{row.meta}</p>
        {row.kind === "bank" && <BankMastery cards={cards} />}
        {row.kind === "pdf" && row.pdfTotal !== undefined && (
          <div className="exam-row-progress">
            <span>Oppgaver fullført {row.pdfCompleted ?? 0} av {row.pdfTotal}</span>
            <span className="exam-row-bar" aria-hidden="true">
              <span style={{ width: `${pdfPercent}%` }} />
            </span>
          </div>
        )}
      </div>
      <div className="exam-row-actions">
        {practice && <Link className={buttonClass("quiet", "small")} to={practice.to}>{practice.label}</Link>}
        {row.pdfAlternative && (
          <Link className="exam-row-link" to={`${base}/eksamen/database/${row.pdfAlternative.id}`}>PDF</Link>
        )}
        {row.kind === "pdf" && row.pdfExamId && row.pdfResources?.solution && (
          <Link className="exam-row-link" to={`${base}/eksamen/database/${row.pdfExamId}/solution`}>Løsning</Link>
        )}
        {row.kind === "pdf" && row.pdfExamId && row.pdfResources?.ipad && (
          <Link className="exam-row-link" to={`${base}/eksamen/database/${row.pdfExamId}/ipad`}>iPad</Link>
        )}
        {pending && row.examRef && (
          <Link className={buttonClass("primary", "small")} to={`${base}/eksamen/forsok/${pending.id}`}>Fortsett</Link>
        )}
        {!pending && row.examRef && (
          <Button variant="quiet" size="small" onClick={() => onSimulate(row)}>Simuler</Button>
        )}
      </div>
    </li>
  );
}

function AttemptRow({ attempt, subjectId }: { attempt: AttemptSummary; subjectId: string }) {
  const points = attempt.maxPoints === null ? null
    : `${formatPoints(attempt.awardedPoints)} av ${formatPoints(attempt.maxPoints)} poeng${attempt.assessedCount < attempt.codeCount ? " så langt" : ""}`;
  const result = attempt.status === "in_progress"
    ? `Besvart ${attempt.answeredCount} av ${attempt.taskCount}`
    : points ?? (attempt.choiceCount > 0
      ? `${attempt.correctCount} av ${attempt.choiceCount} flervalg riktige`
      : `Besvart ${attempt.answeredCount} av ${attempt.taskCount}`);
  const dateTime = new Date(attempt.startedAt).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" });
  return (
    <li className="exam-row exam-row-attempt">
      <Link to={`/fag/${subjectId}/eksamen/forsok/${attempt.id}`} className="exam-attempt-link">
        <span className="exam-row-main">
          <span className="exam-row-title">
            <span className="exam-row-name">{attempt.examTitle}</span>
            <span className={`exam-cover tone-${attempt.status === "in_progress" ? "custom" : "original"}`}>
              {attemptStatusLabel(attempt.status)}
            </span>
          </span>
          <span className="exam-row-meta">
            {dateTime} · {result}{attempt.assessedCount > 0 ? ` · Egenvurdert ${attempt.assessedCount}${attempt.codeCount ? ` av ${attempt.codeCount}` : ""}` : ""}
          </span>
        </span>
        <span className={buttonClass(attempt.status === "in_progress" ? "primary" : "quiet", "small")}>{attempt.status === "in_progress" ? "Fortsett" : "Se resultat"}</span>
      </Link>
    </li>
  );
}

function ExamHub({ tab }: { tab: Tab }) {
  const { subjectId = "" } = useParams();
  const navigate = useNavigate();
  const base = `/fag/${subjectId}/eksamen`;
  const { bank, solutionPages } = useExamSources(subjectId);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pdfExams, setPdfExams] = useState<DatabaseExam[]>([]);
  const [pdfCompleted, setPdfCompleted] = useState<Record<string, number>>({});
  const [simulatable, setSimulatable] = useState<SimulatableExam[]>([]);
  const [attempts, setAttempts] = useState<AttemptSummary[]>([]);
  const [dialogRow, setDialogRow] = useState<HubRow | null>(null);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [exams, simulationList, attemptList] = await Promise.all([
          getExamsBySubject(subjectId),
          listSimulatableExams(subjectId),
          listExamAttempts(subjectId),
        ]);
        if (cancelled) return;
        setPdfExams(exams);
        setSimulatable(simulationList);
        setAttempts(attemptList);
        setError("");
        // Fremdriften er et tillegg. Den kan mangle uten at selve eksamensoversikten feiler.
        const progress = exams.length ? await getProgressForExams(exams.map((exam) => exam.id)).catch(() => null) : null;
        if (cancelled || !progress) return;
        setPdfCompleted(Object.fromEntries(exams.map((exam) => [
          exam.id,
          (progress[exam.id] ?? []).filter((task) => task.completed).length,
        ])));
      } catch (caught) {
        if (cancelled) return;
        console.error("Kunne ikke hente eksamensoversikten:", caught);
        setError("Kunne ikke hente eksamen.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const rows = useMemo(
    () => buildHubRows({
      subjectId,
      bankSets: bank?.sets() ?? [],
      pdfExams,
      pdfCompleted,
      simulatable,
      solutions: solutionPages,
    }),
    [subjectId, bank, solutionPages, pdfExams, pdfCompleted, simulatable],
  );

  const groups = useMemo(() => groupRowsByYear(rows), [rows]);
  const pendingAttempts = attempts.filter((attempt) => attempt.status === "in_progress");
  const pendingFor = (examRef: string | null) => (examRef ? pendingAttempts.find((attempt) => attempt.examRef === examRef) : undefined);

  const dialogTasks = dialogRow?.examRef ? simulationTasksFor(bank?.cards(dialogRow.examRef)) : null;

  const start = async (extraMinutes: number) => {
    if (!dialogRow?.examRef) return;
    setStarting(true);
    setStartError("");
    try {
      const attemptId = await startExamAttempt(dialogRow.examRef, extraMinutes * 60, simulationTasksFor(bank?.cards(dialogRow.examRef)).tasks);
      navigate(`${base}/forsok/${attemptId}`);
    } catch (caught) {
      setStartError(caught instanceof Error ? caught.message : "Kunne ikke starte eksamen.");
      setStarting(false);
    }
  };

  return (
    <>
      <nav className="exam-hub-tabs" aria-label="Eksamensområdet">
        <Link to={base} className={tab === "sett" ? "is-current" : undefined} aria-current={tab === "sett" ? "page" : undefined}>
          Eksamenssett
        </Link>
        <Link to={`${base}/forsok`} className={tab === "forsok" ? "is-current" : undefined} aria-current={tab === "forsok" ? "page" : undefined}>
          Mine eksamensforsøk
        </Link>
      </nav>

      {error && <Alert>{error}</Alert>}

      {tab === "sett" && (
        <>
          {loading && <LoadingPlaceholder label="Laster eksamen..." />}
          {!loading && !error && groups.length === 0 && <p className="exam-empty">Ingen eksamenssett er lagt til ennå.</p>}
          {!loading && groups.map((group) => (
            <section className="exam-year" key={group.year} aria-label={String(group.year)}>
              <h2>{group.year}</h2>
              <ul className="exam-rows">
                {group.rows.map((row) => (
                  <SetRow key={row.id} row={row} cards={row.bankSetId ? bank?.cards(`bank:${row.bankSetId}`) : null} subjectId={subjectId} pending={pendingFor(row.examRef)} onSimulate={setDialogRow} />
                ))}
              </ul>
            </section>
          ))}
          {dialogRow && dialogTasks && dialogRow.durationMinutes !== null && (
            <ExamStartDialog
              title={dialogRow.title}
              durationMinutes={dialogRow.durationMinutes}
              excludedTasks={dialogTasks.excluded}
              codeCannotRun={dialogRow.kind === "set"}
              busy={starting}
              error={startError}
              onCancel={() => {
                setDialogRow(null);
                setStartError("");
              }}
              onStart={(extra) => void start(extra)}
            />
          )}
        </>
      )}

      {tab === "forsok" && (
        <>
          {loading && <LoadingPlaceholder label="Laster forsøk..." />}
          {!loading && !error && attempts.length === 0 && (
            <p className="exam-empty">Du har ikke gjennomført noen eksamenssimuleringer ennå.</p>
          )}
          {!loading && attempts.length > 0 && (
            <ul className="exam-rows exam-attempt-list">
              {attempts.map((attempt) => <AttemptRow key={attempt.id} attempt={attempt} subjectId={subjectId} />)}
            </ul>
          )}
        </>
      )}
    </>
  );
}

// Eksamen for ett fag: eksamenssett med «Øv» og «Simuler», og dine eksamensforsøk.
export const ExamHubPage = ({ tab }: { tab: Tab }) => {
  const { subjectId = "" } = useParams();
  return (
    <main className="page-container exam-hub">
      <SubjectPageHeader subjectId={subjectId} title="Eksamen" />
      <ExamBankProgressProvider>
        {/* Nøkkelen gjør at et nytt fag får ny tilstand. Ellers kan rader og lenker fra forrige fag bli stående under innlasting. */}
        <ExamHub key={subjectId} tab={tab} />
      </ExamBankProgressProvider>
    </main>
  );
};
