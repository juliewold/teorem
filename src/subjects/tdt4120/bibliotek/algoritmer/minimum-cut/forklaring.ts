import type { FlowStep } from "../../maksimal-flyt/Avspiller";
import { cutOf, flowValue, netFlowAcross, reachable, type Cut, type Flow, type Network } from "../../maksimal-flyt/flyt";
import { edgeText, nodesText, nodeText } from "../../maksimal-flyt/tekst";

type CutStep = FlowStep & { cut?: Cut };

/** Compares the given cuts with a maximum flow, and then finds the minimum cut from the residual network. */
export function explainCuts(network: Network, maximumFlow: Flow, examples: readonly string[][]): CutStep[] {
  const value = flowValue(network, maximumFlow);
  const steps: CutStep[] = [{
    vars: [["|f|", value, "f"]],
    heading: `Maks-flyten er {f:${value}}`,
    text: `Det er maks-flyt, fra simuleringen i tema 4. Nå ser vi på snitt ({D:S}, {nd:T}), der ${nodeText("s")} er i {D:S} og ${nodeText("t")} er i {nd:T}.`,
  }];
  for (const S of examples) {
    const cut = cutOf(network, S);
    const edges = cut.edges.map(([from, to, c]) => `${edgeText({ from, to })} ({c:${c}})`).join(", ");
    const sum = cut.edges.map(([, , c]) => `{c:${c}}`).join(" + ");
    // No cut has a smaller capacity than the flow.
    const comparison = cut.capacity === value
      ? `Det er lik {f:|f| = ${value}}, så snittet er minimalt.`
      : `Det er større enn {f:|f| = ${value}}, så det gir ingen bedre øvre grense.`;
    steps.push({
      cut, vars: [["c(S, T)", cut.capacity, "D"]],
      heading: `Snitt med {D:S} = ${nodesText(S)}: {D:kapasitet ${cut.capacity}}`,
      text: `Kanter fra {D:S} til {nd:T}: ${edges}. Kapasiteten er ${sum} = {D:${cut.capacity}}. ${comparison}`,
    });
  }
  const cut = cutOf(network, reachable(network, maximumFlow));
  const across = netFlowAcross(network, maximumFlow, cut.S);
  steps.push({
    cut, vars: [["S", `{${cut.S.join(", ")}}`, "D"]],
    heading: "Restnettet bestemmer {D:S}",
    text: `Ingen forøkende sti finnes, så nodene som kan nås fra ${nodeText("s")} i {cf:restnettet}, er {D:S}. Alle kanter fra {D:S} til {nd:T} er fulle.`,
  }, {
    cut, vars: [["f(S, T)", across, "f"], ["c(S, T)", cut.capacity, "D"]],
    heading: `Netto flyt over snittet: {f:|f| = ${across}}`,
    text: "{f:Flyten over snittet} er flyt fra {D:S} til {nd:T} minus flyt fra {nd:T} til {D:S}. Den er lik {f:|f|}, og det er lik {D:kapasiteten} til snittet. Da er snittet minimalt, og flyten maksimal.",
  });
  return steps;
}
