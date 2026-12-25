import type { PathExplanation } from "../../korteste-vei/Avspiller";
import { distanceList, dOf, dValue, explainRelax, nodeName, relaxComparison } from "../../korteste-vei/tekst";
import type { DagStep } from "./kjoring";

/** The part of the run a step belongs to. */
export function phaseOf({ action, u }: DagStep) {
  switch (action) {
    case "sort": return "Topologisk sortering";
    case "initialize": return "Initialisering";
    case "done": return "Ferdig";
    default: return `Behandle ${u}`;
  }
}

export function explainStep({ action, u, relaxed, d }: DagStep, source: string): PathExplanation {
  const from = nodeName(source);
  switch (action) {
    case "sort": return {
      heading: "Topologisk sortering",
      text: "Hver kant peker framover i rekkefølgen. Da er alle inn-kanter til en node behandlet før noden selv. Samme sortering som i forelesning 8.",
    };
    case "initialize": return { heading: "Initialize-Single-Source", text: `${dOf(source)} = ${dValue(0)}, og alle andre har ${dValue(Infinity)}.` };
    case "visit": return {
      heading: `Behandle ${nodeName(u!)}: ${dOf(u!)} er riktig nå`,
      text: `Alle inn-kanter til ${nodeName(u!)} er behandlet før ${nodeName(u!)}. Derfor er ${dOf(u!)} riktig, og nå relakseres ut-kantene fra ${nodeName(u!)}.`,
    };
    case "relax": return {
      heading: relaxComparison(relaxed!),
      text: explainRelax(relaxed!, source),
      note: relaxed!.updated && relaxed!.w < 0
        ? "Negativ kant: den nye veien er kortere, og det er ikke noe problem. I en DAG behandles hver node én gang, etter at alle inn-kantene er behandlet."
        : undefined,
    };
    case "done": return {
      heading: "Alle nodene er behandlet",
      text: `Hver node ble behandlet én gang, i topologisk rekkefølge. [[d:d]]-verdiene er korteste avstander fra ${from}, og [[π:π]]-pilene viser veien tilbake. Avstandene er ${distanceList(d, source)}.`,
    };
  }
}
