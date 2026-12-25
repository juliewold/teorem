import type { ReactNode } from "react";
import type { CodeLine, LineNo } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { EXPLANATION_COLORS, PATH_CODE_VARS, PATH_COLORS } from "./farger";
import { EstimateTable, VariablePanel, type PathVariable } from "./Paneler";
import type { Estimates, Relaxation } from "./relax";
import { markedText } from "./tekst";

/** The state after the lines have run. `u` is the node being processed, and `relaxed` the edge that was compared. */
type PathStep = Estimates & { lines: readonly LineNo[]; u?: string | null; relaxed?: Relaxation | null };
/** Text in the markup from tekst.tsx. */
export type PathExplanation = { heading: string; text: string; note?: string };

type Props<S extends PathStep> = {
  title: string;
  code: readonly CodeLine[];
  codeTitle: string;
  nodes: readonly string[];
  steps: readonly S[];
  phase: (step: S) => string;
  /** Adds buttons that jump to the next part of the run. */
  jumpBetweenPhases?: boolean;
  figure: (step: S) => ReactNode;
  belowFigure?: (step: S) => ReactNode;
  variables: (step: S) => readonly PathVariable[] | null;
  explain: (step: S) => PathExplanation;
};

/** The simulations of shortest paths from one node: the graph with d and π for every node, the code and the explanation. */
export function ShortestPathPlayer<S extends PathStep>({ title, code, codeTitle, nodes, steps, phase, jumpBetweenPhases, figure, belowFigure, variables, explain }: Props<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      rounds={jumpBetweenPhases ? { startsAt: step => step === steps[0] || phase(step) !== phase(steps[steps.indexOf(step) - 1]) } : undefined}
      phase={phase}
      figure={figure}
      besideFigure={({ d, pi, u, relaxed }) => <EstimateTable nodes={nodes} d={d} pi={pi} marked={[u ?? relaxed?.u, relaxed?.v]} />}
      belowFigure={belowFigure}
      code={step => <PseudocodeWindow title={codeTitle} lines={code} active={step.lines} colors={PATH_COLORS} colorVars={PATH_CODE_VARS} />}
      variables={step => {
        const vars = variables(step);
        return vars && <VariablePanel vars={vars} />;
      }}
      explanation={step => {
        const { heading, text, note } = explain(step);
        return {
          heading: markedText(heading, EXPLANATION_COLORS),
          text: markedText(text, EXPLANATION_COLORS),
          extra: note && <div className="step-player-note">{markedText(note, EXPLANATION_COLORS)}</div>,
          finished: step === steps.at(-1),
        };
      }}
    />
  );
}
