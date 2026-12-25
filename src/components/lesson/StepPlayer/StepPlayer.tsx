import { useContext, type ReactNode } from "react";
import { SimPlayLabel } from "../../lecture/LectureContent/LectureContent";
import { ReservertHoyde } from "./ReservertHoyde";
import { SimulationPresentation } from "./simulationPresentation";
import { useSteps } from "./useSteps";
import "./StepPlayer.css";

type Slot<S> = (step: S) => ReactNode;
type Explanation = { heading: ReactNode; text: ReactNode; extra?: ReactNode };
type Props<S extends object> = {
  title: ReactNode;
  steps: readonly S[];
  /** "figure" gives the figure all the extra width. "even" shares it, for a compact figure with longer explanations. */
  columns?: "figure" | "even";
  /** The part of the run a step belongs to, for algorithms that repeat the same steps for each node or round. */
  phase?: Slot<S>;
  figure: Slot<S>;
  /** What the algorithm keeps next to the figure, for example a queue. */
  belowFigure?: Slot<S>;
  code?: Slot<S>;
  variables?: Slot<S>;
  /** A question the step answers. It stands right above the explanation. */
  question?: Slot<S>;
  explanation?: (step: S) => Explanation;
  footer?: Slot<S>;
};

function ExplanationBox({ heading, text, extra }: Explanation) {
  return (
    <div className="step-player-explanation" aria-live="polite">
      <div className="step-player-heading">{heading}</div>
      <div className="step-player-text">{text}</div>
      {extra}
    </div>
  );
}

/**
 * Plays any list of steps. The player owns the controls and the layout, and the caller draws each part of a step.
 * It knows nothing about algorithms: put what is special to one of them in its slots.
 */
export function StepPlayer<S extends object>({ title, steps, columns = "figure", phase, figure, belowFigure, code, variables, question, explanation, footer }: Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const player = useSteps(steps.length);
  const last = steps.length - 1;
  const current = Math.min(player.i, last);
  const step = steps[current];
  // The height of the tallest step is reserved, so nothing below moves between steps.
  const explain = showExplanation ? explanation : undefined;
  const reserved = (slot: Slot<S>) => <ReservertHoyde steg={steps} st={step} vis={slot} />;

  return (
    <section data-sim="1" className={`step-player${columns === "even" ? " is-even" : ""}`}>
      <header className="step-player-header">
        <b>{title}</b>
        <span className="counter">Steg {current + 1}/{steps.length}</span>
      </header>
      {phase && <div className="step-player-phase">{phase(step)}</div>}
      <div className="step-player-body">
        <div className="step-player-main">
          <div className="step-player-figure">{figure(step)}</div>
          {belowFigure && reserved(belowFigure)}
        </div>
        <div className="step-player-side">
          <div className="step-player-controls">
            <button type="button" onClick={player.reset}>⏮ Start</button>
            <button type="button" onClick={player.prev} disabled={current === 0}>◀ Forrige</button>
            <button type="button" onClick={() => player.setPlay(!player.play)}><SimPlayLabel playing={player.play} /></button>
            <button type="button" onClick={player.next} disabled={current >= last}>Neste ▶</button>
            <button type="button" onClick={player.end}>⏭ Siste</button>
          </div>
          {showCode && code && reserved(code)}
          {variables && reserved(variables)}
          {(question || explain) && reserved(item => (
            <>
              {question?.(item)}
              {explain && <ExplanationBox {...explain(item)} />}
            </>
          ))}
          {footer && reserved(footer)}
        </div>
      </div>
    </section>
  );
}
