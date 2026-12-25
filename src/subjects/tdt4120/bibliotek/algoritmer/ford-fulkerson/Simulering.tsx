import { useMemo } from "react";
import { FlowPlayer } from "../../maksimal-flyt/Avspiller";
import { NetworkPair } from "../../maksimal-flyt/Figur";
import { reachable, residualEdges, residualPath } from "../../maksimal-flyt/flyt";
import { NETWORK_A } from "../../maksimal-flyt/nettverk";
import { FLOW_TITLE, flowItems, markCut, markNodes, residualItems } from "../../maksimal-flyt/tegning";
import { UNFORTUNATE_PATHS } from "./eksempler";
import { explainRun } from "./forklaring";
import { runFordFulkerson } from "./kjoring";
import { FORD_FULKERSON_CODE } from "./pseudokode";

export function FordFulkersonSimulation() {
  const steps = useMemo(() => explainRun(NETWORK_A, runFordFulkerson(NETWORK_A,
    (flow, round) => (round < UNFORTUNATE_PATHS.length ? residualPath(NETWORK_A, flow, UNFORTUNATE_PATHS[round]) : null))), []);
  return (
    <FlowPlayer
      title="Simulering: Ford-Fulkerson med uheldige stier"
      steps={steps}
      code={FORD_FULKERSON_CODE}
      codeTitle="Pseudokode, lysark 164–175"
      panels={2}
      figure={step => {
        const { flow, path = [], bottleneck } = step, { layout } = NETWORK_A;
        const items = flowItems(NETWORK_A, flow, path.map(edge => edge.key));
        // The minimum cut: S is grey in both panels, and the full edges out of S are black.
        const S = step === steps.at(-1) ? reachable(NETWORK_A, flow) : null;
        const nodes = S ? markNodes(S) : undefined;
        return (
          <NetworkPair
            id="ff"
            left={{ pos: layout, title: FLOW_TITLE, items: S ? markCut(items, (from, to) => S.has(from) && !S.has(to)) : items, nodes }}
            right={{ pos: layout, title: [{ t: "Restnett: " }, { t: "restkapasitet", c: "cf" }], items: residualItems(residualEdges(NETWORK_A, flow), path, bottleneck), nodes }}
          />
        );
      }}
    />
  );
}
