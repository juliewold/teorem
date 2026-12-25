import { useContext, type ReactNode } from "react";
import { ReservertHoyde } from "./ReservertHoyde";
import { roundTargets, type Rounds } from "./rounds";
import { SimulationPresentation } from "./simulationPresentation";
import { useSteps } from "./useSteps";
import "./StepPlayer.css";

type Slot<S> = (step: S) => ReactNode;
/** `answer` is the result of a test in the step. `finished` puts «Ferdig!» first, for the last step. */
type Explanation = { heading: ReactNode; text: ReactNode; answer?: ReactNode; extra?: ReactNode; finished?: boolean };
type Props<S extends object> = {
  title: ReactNode;
  steps: readonly S[];
  /** What the example is about. It stands above the figure in every step. */
  intro?: ReactNode;
  /**
   * "figure" gives the figure all the extra width. "even" shares it, for a compact figure with longer explanations.
   * "wide" is for a wide figure. It gets the full width, with the rest below, unless there is plenty of room.
   */
  columns?: "figure" | "even" | "wide";
  /** Adds buttons that jump between rounds. They are left out when no step starts a round. */
  rounds?: Rounds<S>;
  /** The part of the run a step belongs to, for algorithms that repeat the same steps for each node or round. */
  phase?: Slot<S>;
  /** Its height must be the same in every step. Content that changes height goes in `belowFigure`. */
  figure?: Slot<S>;
  /** Values that belong to the figure, for example a table of the nodes. They go below the figure when there is no room. */
  besideFigure?: Slot<S>;
  /** What the algorithm keeps next to the figure, for example a queue. */
  belowFigure?: Slot<S>;
  code?: Slot<S>;
  variables?: Slot<S>;
  /** A question the step answers. It stands right above the explanation. */
  question?: Slot<S>;
  explanation?: (step: S) => Explanation;
  footer?: Slot<S>;
  /** Milliseconds per step in automatic playback, for simulations with many small steps. */
  interval?: number;
};

/** Both labels take up room, so the button keeps its width when it changes. */
function PlayLabel({ playing }: { playing: boolean }) {
  return (
    <span className="step-player-toggle">
      <span aria-hidden={playing || undefined}>▶ Spill av</span>
      <span aria-hidden={!playing || undefined}>⏸ Pause</span>
    </span>
  );
}

function ExplanationBox({ heading, text, answer, extra, finished }: Explanation) {
  return (
    <div className="step-player-explanation lys-flate" aria-live="polite">
      <div className="step-player-heading">{finished && <span className="step-player-finished">Ferdig!</span>}{heading}</div>
      {text && <div className="step-player-text">{text}</div>}
      {answer && <div className="step-player-answer">Svar: {answer}</div>}
      {extra}
    </div>
  );
}

/**
 * Plays any list of steps. The player owns the controls and the layout, and the caller draws each part of a step.
 * It knows nothing about algorithms: put what is special to one of them in its slots.
 */
export function StepPlayer<S extends object>({ title, steps, intro, columns = "figure", rounds, phase, figure, besideFigure, belowFigure, code, variables, question, explanation, footer, interval }: Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const player = useSteps(steps.length, interval);
  const last = steps.length - 1;
  const current = Math.min(player.i, last);
  const step = steps[current];
  const jump = rounds && roundTargets(steps, rounds, current);
  const round = rounds?.label ?? "runde";
  // The height of the tallest step is reserved, so nothing below moves between steps.
  const explain = showExplanation ? explanation : undefined;
  const reserved = (slot: Slot<S>) => <ReservertHoyde steg={steps} st={step} vis={slot} />;

  return (
    <section data-sim="1" className={`step-player is-${columns}`}>
      <header className="step-player-header">
        <b>{title}</b>
        <span className="counter" style={{ minWidth: `${6 + 2 * String(steps.length).length}ch` }}>Steg {current + 1}/{steps.length}</span>
      </header>
      {intro}
      {phase && reserved(item => <div className="step-player-phase">{phase(item)}</div>)}
      <div className="step-player-body">
        <div className="step-player-main">
          {figure && (
            <div className="step-player-figure">
              {besideFigure ? (
                <>
                  <div className="step-player-drawing">{figure(step)}</div>
                  <div className="step-player-beside">{besideFigure(step)}</div>
                </>
              ) : figure(step)}
            </div>
          )}
          {belowFigure && reserved(belowFigure)}
        </div>
        <div className={`step-player-side${showCode && code ? " has-code" : ""}`}>
          <div className="step-player-controls">
            <button type="button" onClick={player.reset}>⏮ Start</button>
            <button type="button" onClick={player.prev} disabled={current === 0}>◀ Forrige</button>
            <button type="button" onClick={() => player.setPlay(!player.play)}><PlayLabel playing={player.play} /></button>
            <button type="button" onClick={player.next} disabled={current >= last}>Neste ▶</button>
            <button type="button" onClick={player.end}>⏭ Siste</button>
          </div>
          {jump && (
            <div className="step-player-controls">
              <button type="button" onClick={() => player.go(jump.previous)} disabled={current === 0}>⤺ Forrige {round}</button>
              <button type="button" onClick={() => jump.next !== null && player.go(jump.next)} disabled={jump.next === null}>Neste {round} ⤻</button>
            </div>
          )}
          {showCode && code && <div className="step-player-code">{reserved(code)}</div>}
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
