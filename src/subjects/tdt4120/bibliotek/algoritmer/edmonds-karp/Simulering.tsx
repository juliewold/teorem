import { useMemo } from "react";
import { FlowPlayer } from "../../maksimal-flyt/Avspiller";
import { SHADES } from "../../maksimal-flyt/farger";
import { NetworkPair } from "../../maksimal-flyt/Figur";
import { residualEdges } from "../../maksimal-flyt/flyt";
import { NETWORK_B } from "../../maksimal-flyt/nettverk";
import { FLOW_TITLE, flowItems, residualItems, type NodeLooks } from "../../maksimal-flyt/tegning";
import { FORD_FULKERSON_METHOD_CODE } from "../ford-fulkerson/pseudokode";
import { explainRun } from "./forklaring";
import { runEdmondsKarp } from "./kjoring";

export function EdmondsKarpSimulation() {
  const steps = useMemo(() => explainRun(NETWORK_B, runEdmondsKarp(NETWORK_B)), []);
  return (
    <FlowPlayer
      title="Simulering: Edmonds-Karp på nettverk B (CLRS 24.1)"
      steps={steps}
      code={FORD_FULKERSON_METHOD_CODE}
      codeTitle="Pseudokode, lysark 159–163"
      panels={2}
      figure={({ flow, path = [], bottleneck, d = {}, u }) => {
        const nodes: NodeLooks = Object.fromEntries(Object.entries(d).map(([node, distance]) => [
          node, { label: [{ t: "d=", c: "d" }, { t: String(distance), c: "d" }], ring: node === u ? SHADES.Q.light : undefined },
        ]));
        return (
          <NetworkPair
            id="ek"
            left={{ pos: NETWORK_B.layout, title: FLOW_TITLE, items: flowItems(NETWORK_B, flow, path.map(edge => edge.key)) }}
            right={{
              pos: NETWORK_B.layout, title: [{ t: "Restnett og " }, { t: "d", c: "d" }, { t: " (avstand fra s)" }],
              items: residualItems(residualEdges(NETWORK_B, flow), path, bottleneck), nodes,
            }}
          />
        );
      }}
    />
  );
}
