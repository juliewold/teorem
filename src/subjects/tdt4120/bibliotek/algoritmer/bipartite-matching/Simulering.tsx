import { useMemo } from "react";
import { FlowPlayer } from "../../maksimal-flyt/Avspiller";
import { NetworkPair } from "../../maksimal-flyt/Figur";
import { FLOW_TITLE, flowItems } from "../../maksimal-flyt/tegning";
import { runEdmondsKarp } from "../edmonds-karp/kjoring";
import { MATCHING_EXAMPLE } from "./eksempler";
import { explainMatching } from "./forklaring";
import { matchingFrom, toFlowNetwork } from "./reduksjon";

const { graph, layout, flowLayout } = MATCHING_EXAMPLE;

export function BipartiteMatchingSimulation() {
  const network = useMemo(() => toFlowNetwork(graph), []);
  const steps = useMemo(() => explainMatching(network, runEdmondsKarp(network)), [network]);
  return (
    <FlowPlayer
      title="Simulering: bipartitt matching som maks-flyt"
      steps={steps}
      panels={2}
      figure={({ flow, path = [] }) => {
        // The matched edges have the colour of flow. Only the augmenting path has the colour of the path.
        const matching = matchingFrom(graph, flow);
        return (
          <NetworkPair
            id="bm"
            left={{ pos: layout, title: [{ t: "Bipartitt graf: matching" }], items: graph.edges.map(edge => ({ from: edge[0], to: edge[1], kind: matching.includes(edge) ? "match" : "flow" })) }}
            right={{ pos: flowLayout, title: FLOW_TITLE, items: flowItems(network, flow, path.map(edge => edge.key)) }}
          />
        );
      }}
    />
  );
}
