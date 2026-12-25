import { useMemo } from "react";
import { MatrixPlayer } from "../../korteste-vei-alle-par/Avspiller";
import { startsRound } from "../../korteste-vei-alle-par/matriser";
import { TRANSITIVE_EXAMPLE } from "./eksempler";
import { TransitiveFigure } from "./Figur";
import { explainStep, variablesOf } from "./forklaring";
import { runTransitiveClosure } from "./kjoring";
import { TRANSITIVE_CODE } from "./pseudokode";

export function TransitiveSimulation() {
  const steps = useMemo(() => runTransitiveClosure(TRANSITIVE_EXAMPLE.n, TRANSITIVE_EXAMPLE.edges), []);
  return (
    <MatrixPlayer
      title="Transitiv lukning på grafen i lysark s. 65 (5 noder, 7 kanter)"
      code={TRANSITIVE_CODE}
      codeTitle="TRANSITIVE-CLOSURE'(G, n)"
      steps={steps}
      startsRound={({ compared }) => compared !== null && startsRound(compared)}
      figure={step => <TransitiveFigure step={step} />}
      variables={variablesOf}
      explain={explainStep}
    />
  );
}
