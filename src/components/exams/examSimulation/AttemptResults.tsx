import "./examSimulation.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { rt } from "../../../data/tdt4120-forelesninger/shared/felles-komponenter";
import {
  setSelfAssessment,
  type AttemptTask,
  type ExamAttempt,
} from "../../../services/exams/examAttemptsService";
import {
  attemptStatusLabel,
  autoScore,
  choiceLetter,
  countSelfAssessments,
  isAnswered,
  SELF_ASSESSMENT_OPTIONS,
  type SelfAssessment,
  type TaskAnswerView,
} from "./examAttemptModel";
import type { QuestionCard } from "./AttemptQuestion";

type Props = {
  attempt: ExamAttempt;
  resolveCard: (taskKey: string) => QuestionCard | null;
  solutionHref: (task: AttemptTask) => string | null;
  backHref: string;
};

const dateTime = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" }) : "";

function toView(task: AttemptTask, selfAssessment: SelfAssessment): TaskAnswerView {
  return {
    kind: task.kind,
    choiceKey: task.choiceKey,
    answerText: task.answerText,
    marked: task.marked,
    isCorrect: task.isCorrect,
    selfAssessment,
  };
}

function choiceStatus(task: AttemptTask): { label: string; tone: "right" | "wrong" | "none" } {
  if (task.choiceKey === null) return { label: "Ikke besvart", tone: "none" };
  if (task.isCorrect) return { label: "Riktig", tone: "right" };
  return { label: "Feil", tone: "wrong" };
}

export function AttemptResults({ attempt, resolveCard, solutionHref, backHref }: Props) {
  const [assessments, setAssessments] = useState<Record<string, SelfAssessment>>(() =>
    Object.fromEntries(attempt.tasks.map((task) => [task.key, task.selfAssessment])),
  );
  const [error, setError] = useState("");

  const views = attempt.tasks.map((task) => toView(task, assessments[task.key] ?? "unrated"));
  const score = autoScore(views);
  const assessed = countSelfAssessments(views);
  const textTasks = attempt.tasks.filter((task) => task.kind === "text");

  const assess = async (taskKey: string, value: SelfAssessment) => {
    const previous = assessments[taskKey];
    setAssessments((current) => ({ ...current, [taskKey]: value }));
    setError("");
    try {
      await setSelfAssessment(attempt.id, taskKey, value);
    } catch (caught) {
      setAssessments((current) => ({ ...current, [taskKey]: previous ?? "unrated" }));
      setError(caught instanceof Error ? caught.message : "Kunne ikke lagre egenvurderingen.");
    }
  };

  return (
    <div className="attempt-results">
      <Link className="attempt-back" to={backHref}>← Tilbake til eksamen</Link>

      <header className="attempt-results-header">
        <p className="attempt-bar-kicker">{attemptStatusLabel(attempt.status)} · {dateTime(attempt.finishedAt)}</p>
        <h1>{attempt.examTitle}</h1>
      </header>

      <section className="attempt-summary" aria-label="Oppsummering">
        {score.graded > 0 && (
          <div className="attempt-summary-item">
            <span>Flervalg, automatisk retting</span>
            <strong>{score.correct} av {score.graded} riktige</strong>
          </div>
        )}
        {textTasks.length > 0 && (
          <div className="attempt-summary-item">
            <span>Egenvurdering av langsvar</span>
            <strong>
              {SELF_ASSESSMENT_OPTIONS.map((option) => `${option.label} ${assessed[option.value]}`).join(" · ")}
            </strong>
          </div>
        )}
        <p className="attempt-muted attempt-note">
          Det beregnes ingen karakter. Langsvar vurderes av deg selv ut fra løsningsforslaget.
        </p>
      </section>

      {error && <p className="attempt-notice attempt-error" role="alert">{error}</p>}

      <ol className="attempt-result-list">
        {attempt.tasks.map((task) => {
          const view = toView(task, assessments[task.key] ?? "unrated");
          const solution = solutionHref(task);

          if (task.kind === "choice") {
            const card = resolveCard(task.key);
            const status = choiceStatus(task);
            const chosen = task.choiceKey !== null ? card?.options[Number(task.choiceKey)] : undefined;
            const correct = task.correctChoice !== null ? card?.options[Number(task.correctChoice)] : undefined;
            return (
              <li key={task.key} className="attempt-result">
                <header>
                  <h2>{task.label}</h2>
                  <span className={`attempt-status tone-${status.tone}`}>{status.label}</span>
                </header>
                <dl className="attempt-result-choices">
                  <div>
                    <dt>Ditt svar</dt>
                    <dd>
                      {task.choiceKey !== null
                        ? <>{choiceLetter(task.choiceKey)}{chosen ? <> · {rt(chosen.t)}</> : null}</>
                        : "Ikke besvart"}
                    </dd>
                  </div>
                  <div>
                    <dt>Riktig svar</dt>
                    <dd>
                      {task.correctChoice !== null
                        ? <>{choiceLetter(task.correctChoice)}{correct ? <> · {rt(correct.t)}</> : null}</>
                        : "Ikke tilgjengelig"}
                    </dd>
                  </div>
                </dl>
              </li>
            );
          }

          return (
            <li key={task.key} className="attempt-result">
              <header>
                <h2>{task.label}</h2>
                {solution && <Link className="attempt-solution-link" to={solution}>Vis løsningsforslag</Link>}
              </header>
              <div className="attempt-result-answer">
                {isAnswered(view)
                  ? <p className="attempt-answer-readonly">{task.answerText}</p>
                  : <p className="attempt-muted">Ikke besvart</p>}
              </div>
              <div className="attempt-assess" role="group" aria-label={`Egenvurdering for ${task.label}`}>
                {SELF_ASSESSMENT_OPTIONS.map((option) => {
                  const selected = (assessments[task.key] ?? "unrated") === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={`attempt-assess-option${selected ? " is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => void assess(task.key, option.value)}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
