import { SpanningTreePlayer } from "../../spenntraer/Avspiller";
import { MARK_COLOURS } from "../../spenntraer/farger";
import { ForestFigure, ForestValues } from "../../spenntraer/SkogFigur";
import { DISJOINT_SETS_CODE } from "./pseudokode";
import { disjointSetSteps } from "./steg";

const STEPS = disjointSetSteps();

export function DisjointSetsSimulation() {
  return (
    <SpanningTreePlayer
      title="Disjunkte mengder som skog: Make-Set, Union, Find-Set"
      codeTitle="Skog-implementasjonen"
      steps={STEPS}
      code={DISJOINT_SETS_CODE}
      nodeValues={step => <ForestValues {...step} />}
      figure={step => <ForestFigure {...step} activeColour={step.phase === "Same-Component" ? MARK_COLOURS.u : MARK_COLOURS.x} />}
    />
  );
}
