import type { ReactNode } from "react";
import { rt } from "../teachingText";
import "./LessonCalculation.css";

/** One operation per line, with a short reason. The last line is the answer. Conditions go in a sentence before it. */
export function LessonCalculation({ lines }: { lines: readonly { result: ReactNode; reason: ReactNode }[] }) {
  return (
    <ol className="teaching-calculation">
      {lines.map(({ result, reason }, k) => (
        <li key={k}><span>{rt(result)}</span><span className="teaching-calculation-reason">{rt(reason)}</span></li>
      ))}
    </ol>
  );
}
