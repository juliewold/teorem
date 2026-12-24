import { useState } from "react";
import "../../../components/lecture/forelesninger.css";
import { Button } from "../../../components/ui/Button/Button";
import { InsertionSortFigure } from "../../../subjects/tdt4120/bibliotek/algoritmer/insertion-sort/Figur";
import { InsertionSortCode } from "../../../subjects/tdt4120/bibliotek/algoritmer/insertion-sort/Kodevindu";
import { INSERTION_SORT_EXAMPLE, runInsertionSort } from "../../../subjects/tdt4120/bibliotek/algoritmer/insertion-sort/kjoring";

const STEPS = runInsertionSort(INSERTION_SORT_EXAMPLE);

/** Insertion sort from lecture 1 in TDT4120: the same steps, figure and pseudocode, without the explanations. */
export default function HomeSimulation() {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;
  return <section className="home-section" aria-labelledby="home-simulation-title">
    <header className="home-section-header">
      <h2 id="home-simulation-title">Prøv selv</h2>
      <p>Innsettingssortering · TDT4120</p>
    </header>
    <div className="home-simulation">
      <div className="fl-root"><InsertionSortFigure step={step} /></div>
      <div className="fl-root"><InsertionSortCode active={step.line ? [step.line] : []} /></div>
      <div className="home-simulation-steps">
        <Button variant="quiet" size="small" disabled={index === 0} onClick={() => setIndex(index - 1)}>Forrige</Button>
        <span aria-live="polite">Steg {index + 1} av {STEPS.length}</span>
        <Button variant="quiet" size="small" onClick={() => setIndex(isLast ? 0 : index + 1)}>{isLast ? "Start på nytt" : "Neste"}</Button>
      </div>
    </div>
  </section>;
}
