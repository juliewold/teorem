import { useMemo } from "react";
import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { StepCounters } from "../../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_WINDOW, codeColours, COLOUR, FILL } from "../../sortering/farger";
import { markedText } from "../../sortering/tekst";
import { VariablePanel } from "../../sortering/Variabelpanel";
import { MergeSortFigure } from "./Figur";
import { MERGE_SORT_CODE } from "./pseudokode";
import { MERGE_SORT_EXAMPLE, mergeSortSteps } from "./steg";

const COLOURS = codeColours("p", "q", "r", "i", "j", "k", "L", "R", "A");
const VALUES = {
  bi: { border: COLOUR.i, fill: FILL.i }, bj: { border: COLOUR.j, fill: FILL.j },
  bL: { border: COLOUR.L, fill: FILL.L, text: "var(--fg)" }, bR: { border: COLOUR.R, fill: FILL.R, text: "var(--fg)" },
  bg: { border: "var(--green)", fill: "var(--green-soft)" },
};
const text = (content: string) => markedText(content, { values: VALUES });

export function MergeSortSimulation() {
  const { steps, tree } = useMemo(() => mergeSortSteps(MERGE_SORT_EXAMPLE), []);
  return (
    <StepPlayer
      title="Merge-Sort: del, sorter og flett"
      steps={steps}
      figure={step => <MergeSortFigure step={step} tree={tree} />}
      code={step => <PseudocodeWindow lines={MERGE_SORT_CODE} active={step.lines} title="MERGE-SORT og MERGE" colors={COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(11px, 2.4vw, 13px)" lineHeight={1.35} />}
      variables={step => <VariablePanel vars={step.vars} />}
      explanation={step => ({ heading: text(step.heading), text: text(step.text), extra: step.note && <div className="step-player-note">{text(step.note)}</div> })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
