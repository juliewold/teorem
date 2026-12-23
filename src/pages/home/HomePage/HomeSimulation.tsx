import { useState } from "react";
import "../../../components/lecture/forelesninger.css";
import { Button } from "../../../components/ui/Button/Button";
import { IN_ROWS, IN_STEPS, InsFigur, InsertionCode } from "../../../subjects/tdt4120/lectures/forelesning-01/lec1-insertion-sim";

/** Insertion sort from lecture 1 in TDT4120: the same steps, figure and pseudocode, without the explanations. */
export default function HomeSimulation() {
  const [index, setIndex] = useState(0);
  const step = IN_STEPS[index];
  const isLast = index === IN_STEPS.length - 1;
  return <section className="home-section" aria-labelledby="home-simulation-title">
    <header className="home-section-header">
      <h2 id="home-simulation-title">Prøv selv</h2>
      <p>Innsettingssortering · TDT4120</p>
    </header>
    <div className="home-simulation">
      <div>
        <div className="fl-root"><InsFigur st={step} rows={IN_ROWS} /></div>
        <div className="home-simulation-steps">
          <Button variant="quiet" size="small" disabled={index === 0} onClick={() => setIndex(index - 1)}>Forrige</Button>
          <span aria-live="polite">Steg {index + 1} av {IN_STEPS.length}</span>
          <Button variant="quiet" size="small" onClick={() => setIndex(isLast ? 0 : index + 1)}>{isLast ? "Start på nytt" : "Neste"}</Button>
        </div>
      </div>
      <div className="fl-root"><InsertionCode active={step.line ? [step.line] : []} /></div>
    </div>
  </section>;
}
