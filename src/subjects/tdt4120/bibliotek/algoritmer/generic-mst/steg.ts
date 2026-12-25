import type { WeightedEdge, WeightedGraph } from "../../spenntraer/eksempelgraf";
import { edgeCount, setText, type SpanningTreeStep } from "../../spenntraer/steg";

/** S is one side of the cut, A are the edges that are chosen, `crossing` are the edges across the cut, and `chosen` is the light one. */
export type GenericMstStep = SpanningTreeStep & { S: readonly string[]; A: readonly string[]; crossing?: readonly WeightedEdge[]; chosen?: WeightedEdge };

/** Generic-MST on a connected graph. The cut goes around the tree from the first node, so it always respects A. */
export function genericMstSteps({ nodes, edges }: WeightedGraph): GenericMstStep[] {
  const steps: GenericMstStep[] = [];
  let S = [nodes[0]], A: string[] = [], weight = 0;
  steps.push({ line: ["1"], S: [], A, heading: "[[A:A]] = ∅", text: "Vi har ingen kanter ennå. [[A:A]] skal bli en del av et minimalt spenntre.", why: "Generic-MST utvider [[A:A]] med én trygg kant om gangen.", vars: [["A", "∅"]] });
  while (A.length < nodes.length - 1) {
    const crossing = edges.filter(([u, v]) => S.includes(u) !== S.includes(v));
    const chosen = crossing.reduce((light, edge) => (edge[2] < light[2] ? edge : light));
    const [u, v, w] = chosen;
    steps.push({ line: ["2"], S: [], A, heading: "Er [[A:A]] et spenntre ennå?", text: `[[A:A]] har ${edgeCount(A.length)}. Et spenntre på ${nodes.length} noder har ${nodes.length - 1}.`, why: "Vi fortsetter så lenge A ikke er et spenntre.", vars: [["A", setText(A)], ["|A|", A.length]] });
    steps.push({ line: ["3"], S, A, crossing, heading: `Snitt: [[S:S]] = ${setText(S)}`, text: `Lilla noder er i [[S:S]]. Stiplede kanter krysser snittet: ${crossing.map(([a, b]) => a + b).join(", ")}. Ingen kant i [[A:A]] krysser snittet, så snittet respekterer [[A:A]].`, why: "Den letteste av disse er trygg.", vars: [["S", setText(S)], ["A", setText(A)]] });
    steps.push({ line: ["3"], S, A, crossing, chosen, heading: `Lett kant over snittet: ${u}${v} (w = [[w:${w}]])`, text: `Gul kant: ${u}${v} er den letteste over snittet, så den er trygg.`, why: "Trygg betyr at den kan legges til A uten at A slutter å være en del av et minimalt spenntre.", vars: [["u", u], ["v", v], ["w", w], ["S", setText(S)]] });
    A = [...A, u + v];
    weight += w;
    const done = A.length === nodes.length - 1;
    steps.push({ line: ["4"], S, A, heading: `Legg (${u}, ${v}) til [[A:A]]`, text: `Nå har [[A:A]] ${edgeCount(A.length)}.`, why: done ? `Nå er det ${A.length} kanter og ${nodes.length} noder. A er et spenntre.` : "Vi gjentar med et større snitt.", vars: [["A", setText(A)], ["w(A)", weight]] });
    S = [...S, S.includes(u) ? v : u];
  }
  steps.push({ line: ["5"], S: nodes, A, heading: `[[A:A]] er et minimalt spenntre med vekt [[ok:${weight}]]`, text: `Alle ${nodes.length} noder er med, og [[A:A]] har ${A.length} kanter.`, why: "Generic-MST er ikke en konkret algoritme. Kruskal og Prim er to måter å velge den trygge kanten på.", vars: [["w(A)", weight]], final: true });
  return steps;
}
