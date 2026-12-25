import { copyOf, findSet, link, makeSets, pathToRoot, type Forest } from "../../spenntraer/disjunkteMengder";
import type { WeightedGraph } from "../../spenntraer/eksempelgraf";
import type { EdgeKind } from "../../spenntraer/farger";
import { edgeCount, listText, setText, type SpanningTreeStep } from "../../spenntraer/steg";

export type EdgeStates = Record<string, EdgeKind>;
/** `edge` is the edge we look at, `edges` is the state of every edge, and `rootOf` is the root of every node. */
export type KruskalStep = SpanningTreeStep & { action: "prepare" | "sort" | "check" | "add" | "skip" | "end"; edge?: string; edges: EdgeStates; rootOf: Record<string, string>; forest: Forest };

/** Kruskal on a connected graph. The words in the first step belong to the example graph. */
export function kruskalSteps({ nodes, edges }: WeightedGraph): KruskalStep[] {
  const steps: KruskalStep[] = [];
  const sets = makeSets(nodes);
  const sorted = [...edges].sort((a, b) => a[2] - b[2]);
  const states: EdgeStates = Object.fromEntries(sorted.map(([u, v]) => [u + v, "plain"]));
  let A: string[] = [], weight = 0;
  const chosen: number[] = [];
  const push = (step: Omit<KruskalStep, "edges" | "rootOf" | "forest" | "phase">, changed: string[] = []) => {
    steps.push({
      phase: step.action === "prepare" || step.action === "sort" ? "Fase 1: forberedelse" : "Fase 2: kantene i rekkefølge",
      edges: { ...states }, rootOf: Object.fromEntries(nodes.map(x => [x, pathToRoot(sets, x).at(-1)!])), forest: { ...copyOf(sets), changed }, ...step,
    });
  };

  push({ action: "prepare", line: ["1", "2", "3"], heading: "Start: hver node er sin egen mengde", text: "[[A:A]] er tom. Hver node er sin egen mengde, og skogen har fem trær med én node hver.", why: "Make-Set på hver node. Skogen er det vi bruker til å sjekke sykler.", vars: [["A", "∅"]] });
  push({ action: "sort", line: ["4", "5"], heading: "Sorter kantene etter vekt", text: "Kantene står nå i stigende rekkefølge. Kruskal går gjennom listen fra den letteste.", why: "Den letteste kanten som ikke lager en sykel, er alltid trygg.", vars: [["A", "∅"]] });
  for (const [u, v, w] of sorted) {
    const edge = u + v, before = { ...sets.p };
    const ru = findSet(sets, u), rv = findSet(sets, v), same = ru === rv;
    states[edge] = "cur";
    push({
      action: "check", line: ["6", "7"], edge,
      heading: `Kant ${edge} (vekt [[w:${w}]]): ${same ? `[[bad:Find-Set(${u}) ≠ Find-Set(${v}) er usann]]` : `[[ok:Find-Set(${u}) ≠ Find-Set(${v}) er sann]]`}`,
      text: `Find-Set(${u}) = ${ru} og Find-Set(${v}) = ${rv}. ${same ? `${u} og ${v} er allerede i samme tre, så kanten ville lage en sykel. Kanten hoppes over.` : "Ulike trær, så kanten lager ingen sykel. Den er gul til den legges til."}`,
      why: same ? "Hoppet over: ingen ny kobling." : "Den letteste kanten som ikke lager en sykel, legges til.",
      vars: [["u", u], ["v", v], ["Find-Set(u)", ru], ["Find-Set(v)", rv], ["w", w], ["w(A)", weight]],
    }, nodes.filter(x => before[x] !== sets.p[x]));
    if (same) {
      states[edge] = "rej";
      push({ action: "skip", line: ["7"], edge, heading: `Hopp over ${edge}`, text: "Endepunktene har samme representant. Kantsettet A endres ikke.", vars: [["u", u], ["v", v], ["A", setText(A)], ["w(A)", weight]] });
      continue;
    }
    states[edge] = "tree";
    A = [...A, edge];
    chosen.push(w);
    weight += w;
    const child = link(sets, ru, rv);
    push({
      action: "add", line: ["8", "9"], edge,
      heading: `Legg (${u}, ${v}) til [[A:A]]`, text: `Kanten blir grønn. Union(${u}, ${v}) binder trærne sammen: roten ${child} peker på den andre roten.`,
      why: `Nå har [[A:A]] ${edgeCount(A.length)}. Vekten er [[w:${weight}]].`, vars: [["u", u], ["v", v], ["w", w], ["A", setText(A)], ["w(A)", weight]],
    }, [child]);
  }
  push({ action: "end", line: ["10"], heading: `[[A:A]] er et minimalt spenntre med vekt [[ok:${weight}]]`, text: `[[A:A]] har ${A.length} kanter, én mindre enn antall noder. Skogen er ett tre.`, why: `Kruskal har valgt ${listText(A)}: ${chosen.join(" + ")} = ${weight}.`, vars: [["A", setText(A)], ["w(A)", weight]], final: true });
  return steps;
}
