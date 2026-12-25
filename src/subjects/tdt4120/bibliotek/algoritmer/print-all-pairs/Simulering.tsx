import { useMemo } from "react";
import { MatrixPlayer } from "../../korteste-vei-alle-par/Avspiller";
import { FLOYD_EXAMPLE, FLOYD_PAIR } from "../floyd-warshall/eksempler";
import { runFloydWarshall } from "../floyd-warshall/kjoring";
import { PrintAllPairsFigure } from "./Figur";
import { explainStep, variablesOf } from "./forklaring";
import { runPrintAllPairs } from "./kjoring";
import { PRINT_ALL_PAIRS_CODE } from "./pseudokode";

/** Follows Π after Floyd-Warshall. */
export function PrintAllPairsSimulation() {
  const { i, j } = FLOYD_PAIR;
  const { Pi } = useMemo(() => runFloydWarshall(FLOYD_EXAMPLE.n, FLOYD_EXAMPLE.edges).at(-1)!, []);
  const steps = useMemo(() => runPrintAllPairs(Pi, i, j), [Pi, i, j]);
  return (
    <MatrixPlayer
      title={`Skriv ut stien fra ${i} til ${j} med Π (lysark s. 433)`}
      code={PRINT_ALL_PAIRS_CODE}
      codeTitle="PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)"
      steps={steps}
      figure={step => <PrintAllPairsFigure step={step} Pi={Pi} />}
      variables={step => variablesOf(step, Pi)}
      explain={step => explainStep(step, Pi)}
    />
  );
}
