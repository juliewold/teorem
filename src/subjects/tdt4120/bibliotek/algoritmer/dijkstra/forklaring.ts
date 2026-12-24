import { distanceList, dOf, dValue, explainRelax, nodeName, relaxComparison } from "../../korteste-vei/tekst";
import type { DijkstraExample } from "./eksempler";
import type { DijkstraStep } from "./kjoring";

export const hasNegativeEdge = ({ graph }: DijkstraExample) => graph.E.some(([, , weight]) => weight < 0);

/** The part of the run a step belongs to. */
export function phaseOf({ action, u }: DijkstraStep) {
  if (u !== null) return `Ta ut ${u}`;
  return action === "done" ? "Ferdig" : "Initialisering";
}

/** The explanation of a step, in the markup from korteste-vei/tekst.tsx. With a negative edge an extracted node is not known to be finished. */
export function explainStep(step: DijkstraStep, example: DijkstraExample): { heading: string; text: string } {
  const { source, conclusion } = example;
  const { d, u, S, relaxed } = step;
  const from = nodeName(source);
  const node = nodeName(u ?? "");

  switch (step.action) {
    case "initialize": return { heading: "Initialize-Single-Source", text: `${dOf(source)} = ${dValue(0)}, og alle andre har ${dValue(Infinity)}.` };
    case "empty-sets": return { heading: "S = ∅ og Q = ∅", text: "Opprett tomme S og Q." };
    case "insert-all": return { heading: "Insert(Q, u) for alle noder", text: "Alle nodene legges i Q med d som nøkkel." };
    case "extract-min": return {
      heading: `Extract-Min: ${node} har lavest d i Q (${dValue(d[u!])})`,
      text: `${node} har lavest d i Q og legges i S. ` + (hasNegativeEdge(example)
        ? `Med negative kanter kan en senere relaksering fortsatt senke ${dOf(u!)}.`
        : `Alle kanter er ikke-negative, så en vei via noder som fortsatt er i Q, kan ikke bli kortere enn ${dValue(d[u!])}. Derfor er ${dOf(u!)} riktig nå.`),
    };
    case "relax": {
      const { v, updated } = relaxed!;
      const queue = !updated ? "" : S.includes(v)
        ? ` ${nodeName(v)} er allerede i S, så nøkkelen i Q kan ikke oppdateres. Her brytes forutsetningen for algoritmen. Figuren fortsetter uten å sette noden inn igjen.`
        : " Nøkkelen i Q oppdateres (Decr-Key).";
      return { heading: relaxComparison(relaxed!), text: explainRelax(relaxed!, source) + queue };
    }
    case "done": return conclusion ?? {
      heading: "Q er tom",
      text: `Alle nodene er i S. Endelige avstander fra ${from}: ${distanceList(d, source)}. [[π:π]]-pilene danner det korteste-vei-treet.`,
    };
  }
}
