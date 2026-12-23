import { Alert } from "../../ui/Alert/Alert";
import "./examSimulation.css";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Check, Flag } from "lucide-react";
import { useExamPdfUrl } from "../../../hooks/useExamPdfUrl";
import {
  saveExamAnswer,
  submitExamAttempt,
  type AnswerState,
  type ExamAttempt,
} from "../../../services/exams/examAttemptsService";
import {
  countAttemptTasks,
  formatCountdown,
  groupAttemptTasks,
  isAnswered as isAnsweredView,
  remainingSeconds,
  type AnswerKind,
  type TaskAnswerView,
} from "./examAttemptModel";
import type { ExamSet } from "../examSet/examSetModel";
import { AttemptQuestion, type QuestionCard } from "./AttemptQuestion";

// Oppgavetypene i lagrede sett lastes først når et slikt sett åpnes.
const SetQuestion = lazy(() => import("../examSet/SetQuestion").then(module => ({ default: module.SetQuestion })));
const SharedSection = lazy(() => import("../examSet/SetQuestion").then(module => ({ default: module.SharedSection })));
const AidsDialog = lazy(() => import("../examSet/AidsDialog").then(module => ({ default: module.AidsDialog })));

type Props = {
  attempt: ExamAttempt;
  /** Oppgavene, når eksamenen er et lagret sett. */
  examSet: ExamSet | null;
  title: string;
  pdfPath: string | null;
  resolveCard: (taskKey: string) => QuestionCard | null;
  onFinished: () => void;
};

const taskNumber = (label: string) => label.replace(/^Oppgave\s*/i, "");

function saveLabel(status: "idle" | "saving" | "saved" | "error"): string {
  if (status === "saving") return "Lagrer…";
  if (status === "saved") return "Alle endringer er lagret";
  if (status === "error") return "Lagring feilet";
  return "";
}

const SAVE_DELAY_MS = 500;
const RETRY_DELAY_MS = 4000;
const WARNING_SECONDS = 300;

function toView(
  kind: AnswerKind,
  answer: AnswerState | undefined,
): TaskAnswerView {
  return {
    kind,
    choiceKey: answer?.choiceKey ?? null,
    answerText: answer?.answerText ?? null,
    marked: answer?.marked ?? false,
    isCorrect: null,
    selfAssessment: "unrated",
  };
}

function ExamPdfPane({ path, title }: { path: string; title: string }) {
  const access = useExamPdfUrl(path);
  if (!access.url) {
    return (
      <p className="attempt-muted" role="status">
        {access.loading ? "Laster oppgavesettet…" : access.error}
      </p>
    );
  }
  return <iframe className="attempt-pdf" src={`${access.url}#view=FitH`} title={title} />;
}

export function ExamSimulationView({ attempt, examSet, title, pdfPath, resolveCard, onFinished }: Props) {
  const tasks = attempt.tasks;

  // Klokken er målt mot serverens tid ved innlasting. Fristen håndheves på serveren uansett.
  const [offsetMs] = useState(() => Date.parse(attempt.serverNow) - Date.now());
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() =>
    Object.fromEntries(
      tasks.map((task) => [
        task.key,
        { choiceKey: task.choiceKey, answerText: task.answerText, marked: task.marked },
      ]),
    ),
  );
  const answersRef = useRef(answers);
  const dirtyRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<Map<string, number>>(new Map());
  const endedRef = useRef(false);
  const autoSubmitRef = useRef(false);

  const [index, setIndex] = useState(0);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [showAids, setShowAids] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  const remaining = remainingSeconds(
    attempt.deadlineAt,
    new Date(nowMs + offsetMs).toISOString(),
    nowMs,
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const endAttempt = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    onFinished();
  }, [onFinished]);

  // Forsøk på nytt peker alltid til den nyeste lagringsfunksjonen.
  const saveTaskRef = useRef<(taskKey: string) => Promise<void>>(async () => {});

  const saveTask = useCallback(
    async (taskKey: string) => {
      if (endedRef.current || !dirtyRef.current.has(taskKey)) return;
      const snapshot = answersRef.current[taskKey];
      setSaveStatus("saving");
      try {
        const result = await saveExamAnswer(attempt.id, taskKey, snapshot);
        if (!result.ok) {
          // Serveren har avsluttet forsøket. Ingen flere endringer kan lagres.
          dirtyRef.current.clear();
          endAttempt();
          return;
        }
        if (JSON.stringify(answersRef.current[taskKey]) === JSON.stringify(snapshot)) {
          dirtyRef.current.delete(taskKey);
        }
        setSaveStatus("saved");
        setMessage("");
      } catch (error) {
        setSaveStatus("error");
        setMessage(error instanceof Error ? error.message : "Kunne ikke lagre svaret.");
        const retry = window.setTimeout(() => void saveTaskRef.current(taskKey), RETRY_DELAY_MS);
        timersRef.current.set(taskKey, retry);
      }
    },
    [attempt.id, endAttempt],
  );

  useEffect(() => {
    saveTaskRef.current = saveTask;
  }, [saveTask]);

  const scheduleSave = useCallback(
    (taskKey: string, delay: number) => {
      const previous = timersRef.current.get(taskKey);
      if (previous) window.clearTimeout(previous);
      const timer = window.setTimeout(() => void saveTaskRef.current(taskKey), delay);
      timersRef.current.set(taskKey, timer);
    },
    [],
  );

  const updateAnswer = (taskKey: string, patch: Partial<AnswerState>, delay: number) => {
    if (endedRef.current) return;
    const next = {
      ...answersRef.current,
      [taskKey]: { ...answersRef.current[taskKey], ...patch },
    };
    answersRef.current = next;
    setAnswers(next);
    dirtyRef.current.add(taskKey);
    scheduleSave(taskKey, delay);
  };

  const flushAll = useCallback(async () => {
    const keys = [...dirtyRef.current];
    for (const key of keys) {
      const timer = timersRef.current.get(key);
      if (timer) window.clearTimeout(timer);
    }
    await Promise.all(keys.map((key) => saveTaskRef.current(key)));
  }, []);

  const submit = useCallback(async () => {
    if (busy || endedRef.current) return;
    setBusy(true);
    try {
      await flushAll();
      await submitExamAttempt(attempt.id);
      endAttempt();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Kunne ikke levere eksamen.");
      setBusy(false);
    }
  }, [attempt.id, busy, endAttempt, flushAll]);

  // Automatisk innlevering når tiden er ute.
  useEffect(() => {
    if (remaining > 0 || autoSubmitRef.current || endedRef.current) return;
    autoSubmitRef.current = true;
    void (async () => {
      try {
        await flushAll();
        await submitExamAttempt(attempt.id);
      } finally {
        endAttempt();
      }
    })();
  }, [remaining, attempt.id, endAttempt, flushAll]);

  // Lagre før fanen skjules, og advar hvis noe ikke er lagret ennå.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === "hidden") void flushAll();
    };
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (dirtyRef.current.size > 0) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", onBeforeUnload);
    const timers = timersRef.current;
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", onBeforeUnload);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [flushAll]);

  // En oppgave med flere felt er besvart når alle feltene har svar. Markeringen lagres på det første feltet.
  const groups = groupAttemptTasks(tasks);
  const groupViews = groups.map((group) => {
    const fields = group.tasks.map((task) => toView(task.kind, answers[task.key]));
    const answered = fields.filter(isAnsweredView).length;
    return { ...(fields.find((field) => !isAnsweredView(field)) ?? fields[0]), marked: fields[0].marked, started: answered > 0 && answered < fields.length };
  });
  const counts = countAttemptTasks(groupViews);
  const group = groups[index];
  const current = group?.tasks[0];
  const currentCard = current ? resolveCard(current.key) : null;
  const setTask = examSet?.tasks.find((task) => task.key === group?.key);
  const section = examSet?.sections.find((item) => item.key === setTask?.section);
  const aids = examSet?.sections.filter((item) => item.aid) ?? [];
  const isLast = index >= groups.length - 1;
  const expired = remaining <= 0;

  // Forrige og Neste sitter under topplinjen. Høyden måles, så de ikke havner under den.
  useEffect(() => {
    const bar = barRef.current;
    const root = rootRef.current;
    if (!bar || !root) return;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--attempt-bar-height", `${bar.offsetHeight}px`);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = () => {
    const unanswered = counts.unanswered;
    const text = unanswered > 0
      ? `Du har ${unanswered} oppgave${unanswered === 1 ? "" : "r"} som mangler svar. Vil du levere eksamen nå?`
      : "Vil du levere eksamen nå? Du kan ikke endre besvarelsen etterpå.";
    if (window.confirm(text)) void submit();
  };

  return (
    <div className={`attempt-sim${pdfPath || section ? " has-pdf" : ""}`} ref={rootRef}>
      <header className="attempt-bar" ref={barRef}>
        <div className="attempt-bar-title">
          <p className="attempt-bar-kicker">Eksamenssimulering</p>
          <h1>{title}</h1>
        </div>
        <p className="attempt-bar-progress" aria-live="polite">
          <span>{counts.answered} av {counts.total} besvart</span>
          {counts.marked > 0 && <span>{counts.marked} markert</span>}
        </p>
        <div className={`attempt-countdown${remaining <= WARNING_SECONDS ? " is-warning" : ""}`}>
          <span className="attempt-countdown-label">Tid igjen</span>
          <strong>{formatCountdown(remaining)}</strong>
        </div>
        {aids.length > 0 && <button type="button" className="attempt-step" onClick={() => setShowAids(true)}>Hjelpemidler</button>}
        <button type="button" className="attempt-submit" onClick={handleSubmit} disabled={busy || expired}>
          {busy ? "Leverer…" : "Lever inn"}
        </button>
      </header>

      {showAids && <Suspense fallback={null}><AidsDialog sections={aids} onClose={() => setShowAids(false)} /></Suspense>}

      {expired && (
        <Alert tone="info">Tiden er ute. Besvarelsen leveres automatisk.</Alert>
      )}
      {message && (
        <Alert>
          {message}
          {saveStatus === "error" ? " Vi prøver igjen automatisk." : ""}
        </Alert>
      )}

      <div className="attempt-body">
        <nav className="attempt-nav" aria-label="Oppgaver">
          <details className="attempt-nav-details" open>
            <summary>
              Oppgaver <span>{counts.answered}/{counts.total}</span>
            </summary>
            <ol className="attempt-grid">
              {groups.map((task, taskIndex) => {
                const view = groupViews[taskIndex];
                const answered = isAnsweredView(view);
                const marked = view.marked;
                const current = taskIndex === index;
                const classes = [
                  "attempt-tile",
                  current && "is-current",
                  answered && "is-answered",
                  marked && "is-marked",
                  view.started && "is-started",
                  taskNumber(task.label).length > 3 && "is-long",
                ].filter(Boolean).join(" ");
                return (
                  <li key={task.key}>
                    <button
                      type="button"
                      className={classes}
                      aria-current={current ? "step" : undefined}
                      aria-label={`${task.label}, ${answered ? "besvart" : view.started ? "delvis besvart" : "ubesvart"}${marked ? ", markert" : ""}`}
                      onClick={() => setIndex(taskIndex)}
                    >
                      <span>{taskNumber(task.label)}</span>
                      {answered && <Check className="attempt-tile-icon" size={11} aria-hidden="true" />}
                      {marked && <Flag className="attempt-tile-icon is-flag" size={11} aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ol>
            <ul className="attempt-legend">
              <li><span className="attempt-tile is-current" aria-hidden="true">1</span>Aktiv</li>
              <li><span className="attempt-tile is-answered" aria-hidden="true"><Check size={11} /></span>Besvart</li>
              <li><span className="attempt-tile" aria-hidden="true">2</span>Ubesvart</li>
              {examSet && <li><span className="attempt-tile is-started" aria-hidden="true">3</span>Delvis besvart</li>}
              <li><span className="attempt-tile is-marked" aria-hidden="true"><Flag size={11} className="is-flag" /></span>Markert</li>
            </ul>
          </details>
        </nav>

        {pdfPath && (
          <section className="attempt-pdf-pane" aria-label="Oppgavesettet">
            <ExamPdfPane path={pdfPath} title={`${title} – oppgavesett`} />
          </section>
        )}

        {section && (
          <section className="attempt-pdf-pane" aria-label={section.title}>
            <Suspense fallback={null}><SharedSection key={section.key} section={section} open /></Suspense>
          </section>
        )}

        {current && (
          <main className="attempt-main">
            <div className="attempt-workarea">
              <div className="attempt-pager">
                <button type="button" className="attempt-step" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0}>
                  ← Forrige
                </button>
                <span className="attempt-pager-position" aria-live="polite">Oppgave {index + 1} av {groups.length}</span>
                <button
                  type="button"
                  className="attempt-step"
                  onClick={() => setIndex((value) => Math.min(groups.length - 1, value + 1))}
                  disabled={isLast}
                >
                  Neste →
                </button>
              </div>
              {setTask ? (
                <Suspense fallback={<p className="attempt-muted" role="status">Laster oppgaven…</p>}>
                  <SetQuestion
                    key={setTask.key}
                    task={setTask}
                    answers={answers}
                    marked={answers[current.key]?.marked ?? false}
                    disabled={expired || busy}
                    onChange={updateAnswer}
                    onToggleMark={() => updateAnswer(current.key, { marked: !answers[current.key]?.marked }, 0)}
                  />
                </Suspense>
              ) : <AttemptQuestion
                label={`Oppgave ${taskNumber(current.label)}`}
                kind={current.kind}
                card={currentCard}
                hasPdf={Boolean(pdfPath)}
                choiceKey={answers[current.key]?.choiceKey ?? null}
                answerText={answers[current.key]?.answerText ?? null}
                marked={answers[current.key]?.marked ?? false}
                disabled={expired || busy}
                onChoose={(choice) => updateAnswer(current.key, { choiceKey: choice }, 0)}
                onText={(value) => updateAnswer(current.key, { answerText: value }, SAVE_DELAY_MS)}
                onToggleMark={() => updateAnswer(current.key, { marked: !answers[current.key]?.marked }, 0)}
              />}
              <p className="attempt-save" role="status" aria-live="polite">{saveLabel(saveStatus)}</p>
              </div>
          </main>
        )}
      </div>
    </div>
  );
}
