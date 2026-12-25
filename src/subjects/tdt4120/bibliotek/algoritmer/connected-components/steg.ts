import { copyOf, findSet, link, makeSet, pathToRoot, type DisjointSets, type Forest } from "../../spenntraer/disjunkteMengder";
import type { Pair } from "../../spenntraer/eksempelgraf";
import type { SpanningTreeStep } from "../../spenntraer/steg";

/** `edge` is the place of the edge we look at. */
export type ComponentStep = SpanningTreeStep & Forest & { active?: string; path?: readonly string[]; edge?: number };

/** The last edge has both ends in the same set, so it changes nothing. */
export const COMPONENT_GRAPH: { nodes: readonly string[]; edges: readonly Pair[] } = {
  nodes: ["A", "B", "C", "D", "E"],
  edges: [["A", "B"], ["C", "B"], ["D", "E"], ["A", "C"]],
};
const QUESTIONS: readonly Pair[] = [["A", "C"], ["A", "D"]];

export function connectedComponentSteps({ nodes, edges } = COMPONENT_GRAPH, questions = QUESTIONS): ComponentStep[] {
  const steps: ComponentStep[] = [];
  // Every node is its own parent in the figure from the start, but it has no rank before Make-Set.
  const sets: DisjointSets = { p: Object.fromEntries(nodes.map(x => [x, x])), rank: {} };
  const push = (step: Omit<ComponentStep, keyof DisjointSets>) => { steps.push({ ...copyOf(sets), ...step }); };
  /** The two representatives, and the nodes on the way to them before the paths were compressed. */
  const findBoth = (u: string, v: string) => {
    const path = [...pathToRoot(sets, u), ...pathToRoot(sets, v)];
    return { path, ru: findSet(sets, u), rv: findSet(sets, v) };
  };

  push({ line: [], heading: "Connected-Components(G)", text: "Start med én mengde per node. Så går vi gjennom kantene, og slår sammen mengdene i hver kant med ulik representant.", phase: "Connected-Components", vars: [] });
  for (const v of nodes) {
    makeSet(sets, v);
    push({ line: ["CC1", "CC2"], active: v, heading: `Make-Set(${v})`, text: `${v} blir sin egen mengde: ${v}.p = ${v}, og rang 0.`, phase: "Make-Set", vars: [["v", v], ["rang", 0]], changed: [v] });
  }
  edges.forEach(([u, v], edge) => {
    push({ line: ["CC3"], edge, active: u, heading: `(u, v) = (${u}, ${v})`, text: `Kant nummer ${edge + 1}: ${u} og ${v}.`, phase: "Union", vars: [["u", u], ["v", v]] });
    const { path, ru, rv } = findBoth(u, v);
    const same = ru === rv;
    push({
      line: ["CC4"], edge, active: u, path, phase: "Union", vars: [["Find-Set(u)", ru], ["Find-Set(v)", rv]],
      next: same ? [{ n: "CC3", c: "nei", tag: "usant → neste kant" }] : [{ n: "CC5", c: "ja", tag: "sant → union" }],
      heading: `Find-Set(${u}) ≠ Find-Set(${v})?  ${same ? `[[bad:${ru} = ${rv}]]` : `[[ok:${ru} ≠ ${rv}]]`}`,
      text: same ? `${u} og ${v} har samme representant, ${ru}. De er allerede i samme komponent, så kanten gir ingenting nytt.` : `${u} er i mengden til ${ru}, og ${v} er i mengden til ${rv}. Ulike representanter, så vi slår dem sammen.`,
    });
    if (same) return;
    const child = link(sets, ru, rv);
    push({
      line: ["CC5"], edge, active: u, changed: [child], phase: "Union", vars: [["u", u], ["v", v]],
      heading: `Union(${u}, ${v}): Link(${ru}, ${rv})`, text: `${child} blir barn av ${sets.p[child]}. Den med størst rang blir rot.`,
    });
  });

  push({ line: [], heading: "Komponentene er ferdige", text: "Tre noder i én komponent og to i en annen. Nodene som har samme rot, er i samme komponent.", phase: "Ferdig", vars: [] });
  questions.forEach(([u, v], question) => {
    const { path, ru, rv } = findBoth(u, v);
    const same = ru === rv;
    push({
      line: ["S1"], active: u, path, phase: "Same-Component", vars: [["u", u], ["v", v], ["Find-Set(u)", ru], ["Find-Set(v)", rv]],
      next: same ? [{ n: "S2", c: "ja", tag: "sant → return true" }] : [{ n: "S3", c: "nei", tag: "usant → return false" }],
      heading: `Same-Component(${u}, ${v}):  ${same ? `[[ok:${ru} == ${rv}]]` : `[[bad:${ru} == ${rv}]]`}`,
      text: same ? `${u} og ${v} har samme representant, så de er i samme komponent.` : `${u} og ${v} har ulike representanter, så de er i ulike komponenter.`,
    });
    push({
      line: [same ? "S2" : "S3"], active: u, phase: "Same-Component", vars: [["u", u], ["v", v]], final: question === questions.length - 1,
      heading: same ? "return [[ok:true]]" : "return [[bad:false]]",
      text: same ? `Svaret er ja: ${u} og ${v} er i samme komponent.` : `Svaret er nei: ${u} og ${v} er i ulike komponenter.`,
    });
  });
  return steps;
}
