import type { ReactNode } from "react";
import { LectureFold } from "../../lecture/LectureContent/LectureContent";
import { rt } from "../teachingText";
import "./ExamTask.css";

const ORIGIN = {
  original: "Original eksamensoppgave",
  adapted: "Bearbeidet eksamensoppgave",
  exercise: "Øvingsoppgave, ikke eksamen",
  own: "Laget av Teorem",
} as const;

/** Where the task comes from. Set «original» or «adapted» only after the text has been compared with the exam paper. */
export type ExamOrigin = {
  kind: keyof typeof ORIGIN;
  /** What the student should know about the origin, for example what has been changed. */
  detail?: string;
};

/** The frame of a task in a topic: closed from the start, with the source and the title visible. */
export function ExamTask({ source, title, children }: { source: ReactNode; title: ReactNode; children: ReactNode }) {
  return <LectureFold tag={source} title={rt(title)}>{children}</LectureFold>;
}

/** The task text, followed by its origin and source. */
export function ExamTaskText({ origin, source, children }: { origin: ExamOrigin; source?: ReactNode; children: ReactNode }) {
  return (
    <div className="exam-task-text">
      {children}
      <p className="exam-task-origin">{ORIGIN[origin.kind]}.{origin.detail && <> {rt(origin.detail)}</>}</p>
      {source && <div className="exam-task-origin">{source}</div>}
    </div>
  );
}

type Solution = {
  /** Said before the solution, for example an assumption. */
  note?: ReactNode;
  figure?: ReactNode;
  steps: readonly ReactNode[];
  /** The finished code, for tasks where the student writes a program. */
  code?: ReactNode;
  thinking?: readonly ReactNode[];
  /** Why the wrong answers are wrong. */
  mistakes?: readonly { answer: ReactNode; why: ReactNode }[];
  /** What the student could write in the exam. */
  written?: ReactNode;
};

export function ExamTaskSolution({ note, figure, steps, code, thinking = [], mistakes = [], written }: Solution) {
  return (
    <div className="exam-task-solution">
      {note && <p>{rt(note)}</p>}
      {figure}
      {steps.length > 0 && <h4>Løsning</h4>}
      {steps.map((step, k) => <div key={k} className="exam-task-step"><strong>Steg {k + 1}:</strong> {rt(step)}</div>)}
      {code && <><h4>Ferdig kode</h4>{code}</>}
      {thinking.length > 0 && <><h4>Slik tenker du</h4><ul>{thinking.map((text, k) => <li key={k}>{rt(text)}</li>)}</ul></>}
      {mistakes.length > 0 && (
        <><h4>Misforståelser bak de gale svarene</h4><ul>{mistakes.map(({ answer, why }, k) => <li key={k}><strong>{rt(answer)}:</strong> {rt(why)}</li>)}</ul></>
      )}
      {written && <div className="exam-task-written"><strong>Dette kan du skrive på eksamen:</strong><div>{rt(written)}</div></div>}
    </div>
  );
}
