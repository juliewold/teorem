import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { DfsFigure } from "../../graftraversering/DfsFigur";
import type { DfsStep } from "../../graftraversering/dfssteg";
import { FOUR_COMPONENTS } from "./eksempler";
import { ForestFigure, SccProgress, SccValues } from "./Figur";
import { SCC_CODE } from "./pseudokode";
import { sccSteps } from "./steg";

const STEPS = sccSteps(FOUR_COMPONENTS);

/** The player for other runs on the same graph too. Lecture 8 shows one that starts on the wrong node. */
export function SccPlayer({ title, steps, endsWithForest = false }: { title: string; steps: readonly DfsStep[]; endsWithForest?: boolean }) {
  return (
    <TraversalPlayer
      title={title}
      steps={steps}
      code={SCC_CODE}
      figure={(view, { final }) => (final && endsWithForest ? <ForestFigure view={view} /> : <DfsFigure view={view} graph={FOUR_COMPONENTS} showTimes={false} />)}
      nodeValues={view => <SccValues view={view} nodes={FOUR_COMPONENTS.nodes} />}
      extra={view => <SccProgress view={view} />}
    />
  );
}

export function SccSimulation() {
  return <SccPlayer title="Sterke komponenter: fem faser" steps={STEPS} endsWithForest />;
}
