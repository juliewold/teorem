import { useMemo } from "react";
import { FlowPlayer } from "../../maksimal-flyt/Avspiller";
import { NetworkFigure } from "../../maksimal-flyt/Figur";
import { NETWORK_B } from "../../maksimal-flyt/nettverk";
import { flowItems, markCut, markNodes } from "../../maksimal-flyt/tegning";
import { runEdmondsKarp } from "../edmonds-karp/kjoring";
import { explainCuts } from "./forklaring";

/** Two cuts that are too large, and the minimum cut. */
const CUTS = [["s"], ["s", "v1", "v2", "v3", "v4"], ["s", "v1", "v2", "v4"]];

export function MinimumCutSimulation() {
  const { flow } = useMemo(() => runEdmondsKarp(NETWORK_B), []);
  const steps = useMemo(() => explainCuts(NETWORK_B, flow, CUTS), [flow]);
  return (
    <FlowPlayer
      title="Simulering: snitt, kapasitet og minimalt snitt på nettverk B"
      steps={steps}
      panels={1}
      figure={({ cut }) => (
        <NetworkFigure
          id="mc"
          pos={NETWORK_B.layout}
          title={[{ t: cut ? "Snitt (S, T): S-siden er grå" : "Flytnett med maks-flyt" }]}
          items={markCut(flowItems(NETWORK_B, flow), (from, to) => Boolean(cut?.edges.some(([u, v]) => u === from && v === to)))}
          nodes={markNodes(cut?.S ?? [])}
        />
      )}
    />
  );
}
