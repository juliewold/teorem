import type { FlowStep, FlowVariable } from "../../maksimal-flyt/Avspiller";
import { cutOf, flowValue, reachable, residualEdges, zeroFlow, type Flow, type Network, type ResidualEdge } from "../../maksimal-flyt/flyt";
import { capacityText, edgeText, nodesText, nodeText } from "../../maksimal-flyt/tekst";
import type { Augmentation, FlowRun } from "./kjoring";

/** What the figure needs in a step: the flow, the path, and its bottleneck when that is found. */
export type AugmentingStep = FlowStep & { flow: Flow; path?: ResidualEdge[]; bottleneck?: number };

export const pathName = (path: readonly ResidualEdge[]) => ["s", ...path.map(edge => edge.to)].join(" → ");
const withArrow = (edge: ResidualEdge) => edgeText(edge) + (edge.back ? " (↩)" : "");

/** The residual capacities along the path, and the edge that has the smallest. */
export function bottleneckText({ path, bottleneck }: Augmentation) {
  const smallest = path.find(edge => edge.capacity === bottleneck)!;
  return `Restkapasitetene langs stien: ${path.map(edge => `${withArrow(edge)} ${capacityText(edge)}`).join(", ")}. `
    + `Den minste er {D:${bottleneck}} på ${withArrow(smallest)}, så vi kan øke med {D:${bottleneck}}.`;
}

/** Backward edges on the path cancel flow. */
export function redirectText({ path }: Augmentation) {
  const back = path.filter(edge => edge.back);
  if (!back.length) return "";
  const cancelled = back.map(({ from, to, capacity }) => `${edgeText({ from: to, to: from })} (flyt {f:${capacity}})`).join(", ");
  return ` Bakoverkanten {back:${back.map(({ from, to }) => `${from} → ${to}`).join(", ")}} opphever flyt på ${cancelled}, slik at flyten omdirigeres.`;
}

/** The step that changes the flow: the calculation for every edge, and the edges that leave, enter or change in the residual network. */
export function updateStep(network: Network, { path, bottleneck, before, after }: Augmentation, lines: string[], phase: string): AugmentingStep {
  const value = `${flowValue(network, before)} → ${flowValue(network, after)}`;
  const vars: FlowVariable[] = [["|f|", value, "f"]], sums: string[] = [];
  for (const { from, to, back, key } of path) {
    const [u, v] = back ? [to, from] : [from, to];
    const capacity = network.edges.find(edge => edge[0] === u && edge[1] === v)![2];
    vars.push([`f(${u}, ${v})`, `${before[key]} → ${after[key]}`, "f"]);
    sums.push(`{f:f(${u}, ${v}) = ${before[key]} ${back ? "−" : "+"} ${bottleneck} = ${after[key]}}, {cf:restkapasitet framover} = ${capacity} − ${after[key]} = ${capacity - after[key]}`);
  }

  const name = ({ from, to }: ResidualEdge) => `${from}>${to}`;
  const old = residualEdges(network, before), now = residualEdges(network, after);
  const capacities = new Map(old.map(edge => [name(edge), edge.capacity])), remaining = new Set(now.map(name));
  const gone = old.filter(edge => !remaining.has(name(edge)));
  const added = now.filter(edge => !capacities.has(name(edge)));
  const changed = now.filter(edge => capacities.has(name(edge)) && capacities.get(name(edge)) !== edge.capacity);
  const effects = [
    gone.length && `{D:Forsvinner fra restnettet}: ${gone.map(edgeText).join(", ")} (restkapasitet {cf:0})`,
    added.length && `{back:Nye buer i restnettet}: ${added.map(withArrow).join(", ")}`,
    changed.length && `Endret restkapasitet (buen blir ikke borte): ${changed.map(edge => `${edgeText(edge)} {cf:${capacities.get(name(edge))}} → {cf:${edge.capacity}}`).join(", ")}`,
  ].filter(Boolean);
  return { lines, vars, heading: `{f:|f| ${value}}`, text: `Regning: ${sums.join(". ")}. ${effects.join(". ")}.`, flow: after, path, bottleneck, phase };
}

/** The steps of the simulation. The last one shows the minimum cut that proves that the flow is maximal. */
export function explainRun(network: Network, { rounds, flow }: FlowRun): AugmentingStep[] {
  const steps: AugmentingStep[] = [{
    lines: ["1", "2"], vars: [["|f|", 0, "f"]], phase: "Initialisering", flow: zeroFlow(network),
    heading: "Start: null flyt på alle kanter",
    text: "Alle kanter har {f:flyt 0}, så {cf:restnettet} er lik flytnettet. Vi øker flyten én {o:sti} om gangen.",
  }];
  for (const [index, round] of rounds.entries()) {
    const { path, bottleneck, before } = round;
    const number = index + 1, phase = `Runde ${number}`, value: FlowVariable = ["|f|", flowValue(network, before), "f"];
    steps.push({
      lines: ["3"], vars: [value, ["runde", number, "cf"]], phase, startsRound: true, flow: before, path,
      heading: `{cf:Runde ${number}}: forøkende sti {o:${pathName(path)}}`,
      text: `Stien finnes i {cf:restnettet}. En {back:bakoverkant (rød, stiplet)} betyr at vi kan oppheve {f:flyt} på en kant.${redirectText(round)}`,
    });
    steps.push({
      lines: ["4"], vars: [["c_f(p)", bottleneck, "D"], value], phase, flow: before, path, bottleneck,
      heading: `{D:Flaskehalsen er ${bottleneck}}`, text: bottleneckText(round),
    });
    const update = updateStep(network, round, ["5", "6", "7", "8"], phase);
    steps.push({ ...update, heading: `Oppdater flyten: ${update.heading}` });
  }

  const S = [...reachable(network, flow)], others = S.filter(node => node !== "s");
  const cut = cutOf(network, S), value = flowValue(network, flow);
  const reached = others.length
    ? `Fra ${nodeText("s")} kan vi nå ${nodesText(others)} i {cf:restnettet}, men ikke ${nodeText("t")}.`
    : `Alle kanter ut av ${nodeText("s")} er fulle, så ${nodeText("s")} kan ikke nå noen andre noder i {cf:restnettet}.`;
  steps.push({
    lines: ["3", "9"], vars: [["|f|", value, "f"], ["c(S, T)", cut.capacity, "D"]], phase: "Ferdig", flow,
    heading: "Ingen forøkende sti: flyten er maksimal",
    text: `${reached} Snittet mellom {D:S} og {nd:T} har kapasitet {D:${cut.capacity}}, og det er lik flyten. {D:S} er nodene som kan nås fra ${nodeText("s")}: ${nodesText(S)}. `
      + `Kantene fra {D:S} til {nd:T} er de svarte kantene, og alle er fulle. {f:Flyten} er {f:${value}}, og den er maks-flyt.`,
  });
  return steps;
}
