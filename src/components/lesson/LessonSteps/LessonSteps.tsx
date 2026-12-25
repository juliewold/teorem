import type { ReactNode } from "react";
import { rt } from "../teachingText";
import { TeX } from "../TeX";
import "./LessonSteps.css";

export type LessonStep = {
  title: ReactNode;
  /** `result` is LaTeX without dollar signs. `reason` explains how we got there. */
  lines: readonly { result: string; reason?: ReactNode }[];
  /** The partial answer the next steps build on. */
  answer?: ReactNode;
};

/** An argument in several steps, where each step needs its own explanation. Use `LessonCalculation` for one expression worked out line by line. */
export function LessonSteps({ steps }: { steps: readonly LessonStep[] }) {
  return (
    <ol className="teaching-steps">
      {steps.map(({ title, lines, answer }, k) => (
        <li key={k}>
          <p className="teaching-steps-title">Steg {k + 1}: {rt(title)}</p>
          {lines.map(({ result, reason }, i) => (
            <div key={i} className="teaching-steps-line">
              <span className="teaching-steps-math"><TeX s={result} block /></span>
              {reason && <p className="teaching-steps-reason">{rt(reason)}</p>}
            </div>
          ))}
          {answer && <p><b>Resultat:</b> {rt(answer)}</p>}
        </li>
      ))}
    </ol>
  );
}
