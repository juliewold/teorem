import type { ReactNode } from "react";
import { rt } from "../teachingText";
import "./LessonDefinition.css";

type Definition = {
  term: ReactNode;
  /** Only the claim, with its conditions. Explanations and examples go below the frame. */
  text: ReactNode;
};

/** Formal definitions the student must be able to state exactly, in one frame. */
export function LessonDefinitions({ definitions }: { definitions: readonly Definition[] }) {
  return (
    <div className="teaching-definition">
      <p className="teaching-definition-heading">Definisjoner</p>
      <dl>{definitions.map(({ term, text }, k) => <div key={k}><dt>{rt(term)}</dt><dd>{rt(text)}</dd></div>)}</dl>
    </div>
  );
}
