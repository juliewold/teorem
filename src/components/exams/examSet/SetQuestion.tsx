import "./examSet.css";
import { useMemo } from "react";
import type { AnswerState } from "../../../services/exams/examAttemptsService";
import { AnswersContext, NO_ANSWER, type Answers } from "./answers";
import { Blocks } from "./Blocks";
import { formatPoints, type ExamSetSection, type ExamSetTask } from "./examSetModel";
import { Button } from "../../ui/Button/Button";

/** En oppgave fra et lagret eksamenssett, med alle svarfeltene. */
export function SetQuestion({ task, answers, marked, disabled, onChange, onToggleMark }: {
  task: ExamSetTask;
  answers: Record<string, AnswerState>;
  marked: boolean;
  disabled: boolean;
  onChange: (field: string, patch: Partial<AnswerState>, delay: number) => void;
  onToggleMark: () => void;
}) {
  const context: Answers = {
    value: field => answers[field] ?? NO_ANSWER,
    disabled,
    onChange: (field, patch, delay = 0) => onChange(field, patch, delay),
  };
  const points = task.fields.reduce((sum, field) => sum + field.points, 0);
  return (
    <article className="attempt-question exam-set" aria-labelledby="attempt-question-title">
      <header className="attempt-question-header">
        <h2 id="attempt-question-title">{task.label} {task.title}</h2>
        <Button variant="quiet" size="small" className={marked ? "attempt-mark is-marked" : "attempt-mark"} aria-pressed={marked} onClick={onToggleMark} disabled={disabled}>
          {marked ? "Markert for gjennomgang" : "Marker"}
        </Button>
      </header>
      <p className="attempt-muted exam-points">
        Maks {formatPoints(points)} poeng{task.fields.length > 1 ? ` · ${task.fields.length} felt` : ""}
      </p>
      <AnswersContext value={context}><Blocks blocks={task.content.blocks} /></AnswersContext>
    </article>
  );
}

/** Tekst og data som flere oppgaver deler. */
export function SharedSection({ section, open }: { section: ExamSetSection; open: boolean }) {
  const content = useMemo(() => <Blocks blocks={section.blocks} />, [section]);
  return (
    <details className="exam-set exam-shared" open={open}>
      <summary>{section.title}</summary>
      {content}
    </details>
  );
}
