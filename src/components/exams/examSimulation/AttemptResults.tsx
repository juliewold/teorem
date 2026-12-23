import { Alert } from "../../ui/Alert/Alert";
import "./examSimulation.css";
import { useState } from "react";
import { colorPseudo } from "../../lesson/pseudocode";
import { rt } from "../../lesson/teachingText";
import {
  setSelfAssessment,
  type AttemptTask,
  type ExamAttempt,
} from "../../../services/exams/examAttemptsService";
import {
  attemptStatusLabel,
  choiceLetter,
  countSelfAssessments,
  isAnswered,
  SELF_ASSESSMENT_OPTIONS,
  type SelfAssessment,
  type TaskAnswerView,
} from "./examAttemptModel";
import type { QuestionCard } from "./AttemptQuestion";
import { Button } from "../../ui/Button/Button";

type Props = {
  attempt: ExamAttempt;
  resolveCard: (taskKey: string) => QuestionCard | null;
  solutionHref: (task: AttemptTask) => string | null;
  hasPdf: boolean;
};

const dateTime = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" }) : "";

const taskNumber = (label: string) => label.replace(/^Oppgave\s*/i, "");

type Tone = "right" | "wrong" | "open";

// Ett oppgaveutfall for oversikten. Flervalg rettes automatisk. Langsvar får egenvurderingen.
function toneOf(task: AttemptTask, selfAssessment: SelfAssessment): Tone {
  if (task.kind === "choice") {
    if (task.choiceKey === null) return "open";
    return task.isCorrect ? "right" : "wrong";
  }
  if (selfAssessment === "correct") return "right";
  if (selfAssessment === "wrong") return "wrong";
  return "open";
}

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

export function AttemptResults({ attempt, resolveCard, solutionHref, hasPdf }: Props) {
  const [assessments, setAssessments] = useState<Record<string, SelfAssessment>>(() =>
    Object.fromEntries(attempt.tasks.map((task) => [task.key, task.selfAssessment])),
  );
  const [selected, setSelected] = useState(0);
  const [error, setError] = useState("");

  const tasks = attempt.tasks;
  const views = tasks.map((task) => toView(task, assessments[task.key] ?? "unrated"));
  const choiceTasks = tasks.filter((task) => task.kind === "choice");
  const textTasks = tasks.filter((task) => task.kind === "text");
  const correct = choiceTasks.filter((task) => task.isCorrect === true).length;
  const wrong = choiceTasks.filter((task) => task.choiceKey !== null && task.isCorrect !== true).length;
  const unanswered = views.filter((view) => !isAnswered(view)).length;
  const assessed = countSelfAssessments(views);
  // Prosent vises bare når alle oppgavene i forsøket er flervalg med fasit. Ellers vises antall.
  const percent = tasks.length > 0 && textTasks.length === 0 && choiceTasks.length === tasks.length
    ? Math.round((correct / tasks.length) * 100)
    : null;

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

  const task = tasks[selected];
  const card = task ? resolveCard(task.key) : null;
  const solution = task ? solutionHref(task) : null;
  const assessment = task ? assessments[task.key] ?? "unrated" : "unrated";

  return (
    <div className="attempt-results">
      <header className="attempt-results-header">
        <p className="attempt-bar-kicker">{attemptStatusLabel(attempt.status)} · {dateTime(attempt.finishedAt)}</p>
        <h1>{attempt.examTitle}</h1>
      </header>

      <section className="attempt-summary" aria-label="Oppsummering">
        {choiceTasks.length > 0 && (
          <>
            <span className="attempt-chip tone-right"><span>Riktige</span><strong>{correct}</strong></span>
            <span className="attempt-chip tone-wrong"><span>Feil</span><strong>{wrong}</strong></span>
          </>
        )}
        <span className="attempt-chip"><span>Ubesvart</span><strong>{unanswered}</strong></span>
        {textTasks.length > 0 && (
          <span className="attempt-chip">
            <span>Egenvurdert</span>
            <strong>{textTasks.length - assessed.unrated} av {textTasks.length}</strong>
          </span>
        )}
        {percent !== null && (
          <span className="attempt-chip"><span>Andel riktige</span><strong>{percent} %</strong></span>
        )}
        <p className="attempt-muted attempt-note">
          {percent !== null
            ? `Andelen gjelder alle ${tasks.length} oppgavene i forsøket. Det beregnes ingen karakter.`
            : "Det beregnes ingen karakter. Langsvar vurderes av deg selv ut fra løsningsforslaget."}
        </p>
      </section>

      {error && <Alert>{error}</Alert>}

      <div className="attempt-review">
        <ol className="attempt-review-list" aria-label="Oppgaver">
          {tasks.map((item, index) => {
            const tone = toneOf(item, assessments[item.key] ?? "unrated");
            return (
              <li key={item.key}>
                <button
                  type="button"
                  className={`tone-${tone}${index === selected ? " is-current" : ""}`}
                  aria-current={index === selected ? "step" : undefined}
                  aria-label={`${item.label}, ${tone === "right" ? "riktig" : tone === "wrong" ? "feil" : "ikke vurdert"}`}
                  onClick={() => setSelected(index)}
                >
                  {taskNumber(item.label)}
                </button>
              </li>
            );
          })}
        </ol>

        {task && (
          <article className="attempt-review-card" aria-label={task.label}>
            <div className="attempt-pager">
              <Button variant="quiet" size="small" onClick={() => setSelected((value) => Math.max(0, value - 1))} disabled={selected === 0}>
                ← Forrige
              </Button>
              <span className="attempt-pager-position">Oppgave {selected + 1} av {tasks.length}</span>
              <Button variant="quiet" size="small"
                onClick={() => setSelected((value) => Math.min(tasks.length - 1, value + 1))}
                disabled={selected >= tasks.length - 1}
              >
                Neste →
              </Button>
            </div>

            <section className="attempt-review-block">
              <h3>{task.label}</h3>
              {card ? (
                <>
                  {card.text.map((paragraph, index) => <p key={index}>{rt(paragraph)}</p>)}
                  {card.figure && <div className="attempt-figure">{card.figure}</div>}
                  {card.code && (
                    <div className="pseudo attempt-code">
                      {card.code.map((line, index) => <span className="ln" key={index}>{colorPseudo(line)}</span>)}
                    </div>
                  )}
                </>
              ) : (
                <p className="attempt-muted">
                  {hasPdf ? "Oppgaveteksten står i oppgavesettet (PDF)." : "Oppgaveteksten er ikke tilgjengelig her."}
                </p>
              )}
            </section>

            {task.kind === "choice" && (
              <section className="attempt-review-block" aria-label="Svaralternativer">
                <h3>Svaralternativer</h3>
                {card?.ownOptions && (
                  <p className="attempt-muted attempt-note">
                    Svaralternativene er utarbeidet av Teorem og er ikke fra den originale eksamenen.
                  </p>
                )}
                {card ? card.options.map((option, index) => {
                  const key = String(index);
                  const isCorrect = task.correctChoice === key;
                  const isChosen = task.choiceKey === key;
                  const classes = [
                    "attempt-review-option",
                    isCorrect && "is-correct",
                    isChosen && !isCorrect && "is-chosen-wrong",
                  ].filter(Boolean).join(" ");
                  return (
                    <div key={key} className={classes}>
                      <span className="attempt-option-letter">{choiceLetter(key)}</span>
                      <span>{rt(option.t)}</span>
                      <span className="tag">
                        {[isChosen && "Ditt svar", isCorrect && "Riktig svar"].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                  );
                }) : <p className="attempt-muted">Svaralternativene er ikke tilgjengelige her.</p>}
                <p>
                  <span className={`attempt-status tone-${task.choiceKey === null ? "none" : task.isCorrect ? "right" : "wrong"}`}>
                    {task.choiceKey === null ? "Ikke besvart" : task.isCorrect ? "Riktig" : "Feil"}
                  </span>
                </p>
              </section>
            )}

            {task.kind === "text" && (
              <section className="attempt-review-block" aria-label="Din besvarelse">
                <h3>Din besvarelse</h3>
                {isAnswered(toView(task, assessment))
                  ? <p className="attempt-answer-readonly">{task.answerText}</p>
                  : <p className="attempt-muted">Ikke besvart</p>}
                <div className="attempt-assess" role="group" aria-label={`Egenvurdering for ${task.label}`}>
                  {SELF_ASSESSMENT_OPTIONS.map((option) => (
                    <Button
                      key={option.value}
                      variant="quiet"
                      size="small"
                      className={assessment === option.value ? "is-selected" : undefined}
                      aria-pressed={assessment === option.value}
                      onClick={() => void assess(task.key, option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </section>
            )}

            {solution && (
              <p className="attempt-review-block">
                <a className="attempt-solution-link" href={solution}>Se løsningsforslag</a>
              </p>
            )}
          </article>
        )}
      </div>
    </div>
  );
}
