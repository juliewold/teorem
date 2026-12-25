import { useMemo } from "react";
import { activeLines } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { StepCounters } from "../../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_WINDOW, codeColours, COLOUR, FILL } from "../../sortering/farger";
import { markedText } from "../../sortering/tekst";
import { VariablePanel } from "../../sortering/Variabelpanel";
import { SearchFigure } from "./Figur";
import { BISECT_CODE } from "./pseudokode";
import { SEARCH_EXAMPLE, searchSteps } from "./steg";

const COLOURS = codeColours("p", "q", "r", "v", "A");
const VALUES = { vv: { border: COLOUR.v, fill: FILL.v }, vq: { border: COLOUR.q, fill: FILL.q } };
const text = (content: string) => markedText(content, { values: VALUES });

/** `find` chooses between the value that takes the longest to find and the one found at the first try. */
export function BinarySearchSimulation({ find = "last" }: { find?: "last" | "first" }) {
  const { values } = SEARCH_EXAMPLE, v = SEARCH_EXAMPLE[find];
  const steps = useMemo(() => searchSteps(values, v), [values, v]);
  return (
    <StepPlayer
      title="Binærsøk: halver søkeområdet"
      steps={steps}
      columns="wide"
      figure={step => <SearchFigure step={step} values={values} v={v} />}
      code={step => <PseudocodeWindow lines={BISECT_CODE} active={activeLines(steps, step)} next={step.next} title="BISECT(A, p, r, v)" colors={COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(11px, 3.1vw, 15px)" />}
      variables={step => <VariablePanel vars={step.vars} large />}
      explanation={step => ({ heading: text(step.heading), text: text(step.text), answer: step.answer })}
      footer={step => <StepCounters counters={[["Sammenligninger", step.comparisons]]} />}
    />
  );
}
