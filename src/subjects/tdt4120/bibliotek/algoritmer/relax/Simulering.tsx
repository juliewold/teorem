import { useMemo } from "react";
import { ShortestPathPlayer } from "../../korteste-vei/Avspiller";
import { ShortestPathFigure } from "../../korteste-vei/GrafFigur";
import type { PathVariable } from "../../korteste-vei/Paneler";
import { relaxVariables, showNumber } from "../../korteste-vei/tekst";
import { RELAX_EXAMPLE } from "./eksempler";
import { Comparison } from "./Figur";
import { explainStep } from "./forklaring";
import { runRelaxations, type RelaxStep } from "./kjoring";
import { RELAX_CODE } from "./pseudokode";

const { graph, source, order } = RELAX_EXAMPLE;

/** The weight comes last, next to the comparison it is part of. */
function variables({ d, relaxed }: RelaxStep): PathVariable[] {
  if (!relaxed) return graph.V.map(node => [`${node}.d`, showNumber(d[node])]);
  const [u, v, w, ...estimates] = relaxVariables(relaxed);
  return [u, v, ...estimates, w];
}

export function RelaxSimulation() {
  const steps = useMemo(() => runRelaxations(graph, source, order), []);
  return (
    <ShortestPathPlayer
      title="RELAX: én kant om gangen"
      code={RELAX_CODE}
      codeTitle="RELAX"
      nodes={graph.V}
      steps={steps}
      phase={({ relaxed }) => (relaxed ? `Relaksering av (${relaxed.u}, ${relaxed.v})` : "Start")}
      figure={({ d, pi, relaxed }) => <ShortestPathFigure graph={graph} d={d} pi={pi} u={relaxed?.u} v={relaxed?.v} />}
      belowFigure={({ relaxed }) => relaxed && <Comparison {...relaxed} />}
      variables={variables}
      explain={step => explainStep(step, steps.indexOf(step), step === steps.at(-1))}
    />
  );
}
