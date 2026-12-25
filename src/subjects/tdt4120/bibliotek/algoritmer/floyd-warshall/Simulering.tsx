import { useMemo } from "react";
import { MatrixPlayer } from "../../korteste-vei-alle-par/Avspiller";
import { startsRound } from "../../korteste-vei-alle-par/matriser";
import { FLOYD_EXAMPLE } from "./eksempler";
import { FloydFigure } from "./Figur";
import { explainStep, variablesOf } from "./forklaring";
import { runFloydWarshall } from "./kjoring";
import { FLOYD_CODE } from "./pseudokode";

export function FloydSimulation() {
  const steps = useMemo(() => runFloydWarshall(FLOYD_EXAMPLE.n, FLOYD_EXAMPLE.edges), []);
  return (
    <MatrixPlayer
      title="Floyd-Warshall på grafen i lysark s. 407 (5 noder, to negative kanter)"
      code={FLOYD_CODE}
      codeTitle="FLOYD-WARSHALL'(W, n)"
      steps={steps}
      startsRound={({ compared }) => compared !== null && startsRound(compared)}
      figure={step => <FloydFigure step={step} />}
      variables={variablesOf}
      explain={explainStep}
    />
  );
}
