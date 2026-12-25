import { flowValue, zeroFlow, type Network } from "../../maksimal-flyt/flyt";
import { nodesText, nodeText } from "../../maksimal-flyt/tekst";
import { bottleneckText, pathName, redirectText, updateStep, type AugmentingStep } from "../ford-fulkerson/forklaring";
import type { FlowRun } from "../ford-fulkerson/kjoring";
import { searchPath } from "./kjoring";

/** The figure also shows the distances in the search, and the node that was taken out of the queue. */
type EdmondsKarpStep = AugmentingStep & { d?: Record<string, number>; u?: string };

/** The steps of the simulation. Every round is a breadth-first search, the path it found, and the update. */
export function explainRun(network: Network, { rounds, flow }: FlowRun): EdmondsKarpStep[] {
  const steps: EdmondsKarpStep[] = [{
    lines: ["1"], vars: [["|f|", 0, "f"]], phase: "Start", flow: zeroFlow(network),
    heading: "Start: null flyt",
    text: "Edmonds-Karp er Ford-Fulkerson der {o:stien} velges med BFS: den første sti som BFS finner, har færrest kanter.",
  }];
  for (const [index, round] of rounds.entries()) {
    const { path, bottleneck, before } = round;
    const number = index + 1, name = `Runde ${number}`, phase = `${name}: BFS`;
    steps.push({
      lines: ["2"], vars: [["Q", "[s]", "Q"], ["d(s)", 0, "d"], ["runde", number, "cf"]], phase, startsRound: true, flow: before, d: { s: 0 },
      heading: `{cf:${name}}: BFS starter i ${nodeText("s")}`,
      text: `{Q:Køen Q} starter med ${nodeText("s")}. {d:Avstanden d(s) = 0}. BFS tar ut nodene i rekkefølge, og gir hver ny node avstand {d:+1}.`,
    });
    for (const { u, added, queue, d } of searchPath(network, before).search) {
      const found = added.map(node => `${nodeText(node)} ({d:d} = {d:${d[node]}})`).join(", ") || "ingen nye noder";
      const distances = Object.entries(d).map(([node, distance]) => `${nodeText(node)} = {d:${distance}}`).join(", ");
      steps.push({
        lines: ["2"], vars: [["Q", `[${queue.join(", ")}]`, "Q"], ["u", u, "d"]], phase, flow: before, d, u,
        heading: `BFS tar ut ${nodeText(u)}, legger til ${nodesText(added) || "ingen"}`,
        text: `Nye noder: ${found}. {d:Avstander} så langt: ${distances}.`,
      });
    }
    steps.push({
      lines: ["2"], vars: [["c_f(p)", bottleneck, "D"], ["sti", pathName(path), "o"]], phase: `${name}: forøkende sti`, flow: before, path, bottleneck,
      heading: `Korteste sti: {o:${pathName(path)}}`,
      text: `BFS fant ${nodeText("t")} etter {cf:${path.length}} kanter, og den har færrest. ${bottleneckText(round)}${redirectText(round)}`,
    });
    const update = updateStep(network, round, ["3"], name);
    steps.push({ ...update, heading: `Oppdater flyt: ${update.heading}` });
  }
  const value = flowValue(network, flow);
  steps.push({
    lines: ["2"], vars: [["|f|", value, "f"]], phase: "Ferdig", flow,
    heading: `Ingen sti fra ${nodeText("s")} til ${nodeText("t")}: maks-flyt er {f:${value}}`,
    text: `BFS når ikke ${nodeText("t")}, så det finnes ingen forøkende sti. Noder som kan nås fra ${nodeText("s")} er {D:S}, og det gir det minimale snittet (tema 5).`,
  });
  return steps;
}
