import { FlowPlayer } from "../../maksimal-flyt/Avspiller";
import { NetworkPair } from "../../maksimal-flyt/Figur";
import { residualEdges } from "../../maksimal-flyt/flyt";
import { FLOW_TITLE, flowItems, residualItems } from "../../maksimal-flyt/tegning";
import { RESIDUAL_STEPS } from "./steg";

export function ResidualNetworkSimulation() {
  return (
    <FlowPlayer
      title="Simulering: flytnett og restnett side om side"
      steps={RESIDUAL_STEPS}
      panels={2}
      figure={({ network, flow, path = [], bottleneck }) => (
        <NetworkPair
          id="rs"
          left={{ pos: network.layout, title: FLOW_TITLE, items: flowItems(network, flow, path.map(edge => edge.key)) }}
          right={{
            pos: network.layout, title: [{ t: "Restnett: " }, { t: "framover", c: "cf" }, { t: " og " }, { t: "↩ bakover", c: "back" }],
            items: residualItems(residualEdges(network, flow), path, bottleneck),
          }}
        />
      )}
    />
  );
}
