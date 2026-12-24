import type { ReactNode } from "react";
import { rt } from "../teachingText";
import { TeX } from "../TeX";
import "./LessonFormula.css";

type Formula = {
  /** LaTeX without dollar signs. */
  latex: string;
  /** A short explanation, for example what the symbols mean. */
  caption?: ReactNode;
};

/** A formula on its own line. A formula that is too long scrolls sideways instead of being cut off. */
export function LessonFormula({ latex, caption }: Formula) {
  return (
    <div className="teaching-formula">
      <div className="teaching-formula-math"><TeX s={latex} block /></div>
      {caption && <p>{rt(caption)}</p>}
    </div>
  );
}

/** Short formulas that belong together. They stand side by side when there is room. */
export function LessonFormulas({ formulas }: { formulas: readonly Formula[] }) {
  return <div className="teaching-formulas">{formulas.map(formula => <LessonFormula key={formula.latex} {...formula} />)}</div>;
}
