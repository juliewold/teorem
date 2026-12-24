import { useContext, type ReactNode } from "react";
import { SimPlayLabel } from "../../lecture/LectureContent/LectureContent";
import { ReservertHoyde } from "./ReservertHoyde";
import { SimulationPresentation } from "./simulationPresentation";
import { useSteps } from "./useSteps";
import "./StepPlayer.css";

type Slot<S> = (step: S) => ReactNode;
type Props<S extends object> = {
  title: ReactNode;
  steps: readonly S[];
  figure: Slot<S>;
  code?: Slot<S>;
  variables?: Slot<S>;
  explanation?: Slot<S>;
  footer?: Slot<S>;
};

/**
 * Plays any list of steps. The player owns the controls and the layout, and the caller draws each part of a step.
 * It knows nothing about algorithms: put what is special to one of them in its slots.
 */
export function StepPlayer<S extends object>({ title, steps, figure, code, variables, explanation, footer }: Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const player = useSteps(steps.length);
  const last = steps.length - 1;
  const current = Math.min(player.i, last);
  const step = steps[current];
  // The height of the tallest step is reserved, so nothing below moves between steps.
  const reserved = (slot: Slot<S>) => <ReservertHoyde steg={steps} st={step} vis={slot} />;

  return (
    <section data-sim="1" className="step-player">
      <header className="step-player-header">
        <b>{title}</b>
        <span className="counter">Steg {current + 1}/{steps.length}</span>
      </header>
      <div className="step-player-body">
        <div className="step-player-figure">{figure(step)}</div>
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
          {showExplanation && explanation && reserved(item => <div className="step-player-explanation" aria-live="polite">{explanation(item)}</div>)}
          {footer?.(step)}
        </div>
      </div>
    </section>
  );
}
