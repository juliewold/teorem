import { isEdge, type Pair, type WeightedGraph } from "../../spenntraer/eksempelgraf";
import { listText, type SpanningTreeStep } from "../../spenntraer/steg";

/** `queue` is Q in the order the nodes are taken out, `tree` are the edges of the tree, `edge` is the edge we look at, and `changed` is the node with a new key. */
export type PrimStep = SpanningTreeStep & {
  key: Record<string, number>; pi: Record<string, string>; queue: readonly string[]; inTree: readonly string[]; tree: readonly string[];
  u: string | null; edge?: Pair; changed?: string;
};
export const keyText = (key: number) => (key === Infinity ? "∞" : key);

/** Prim on a connected graph. Nodes with the same key are taken out in the order they are listed. */
export function primSteps({ nodes, edges }: WeightedGraph, root: string): PrimStep[] {
  const steps: PrimStep[] = [];
  const key: PrimStep["key"] = {}, pi: PrimStep["pi"] = {}, tree: string[] = [], inTree: string[] = [];
  let queue: string[] = [], u: string | null = null;
  const edgeBetween = (a: string, b: string) => edges.find(edge => isEdge(edge, a, b))!;
  const nameOf = (a: string, b: string) => edgeBetween(a, b).slice(0, 2).join("");
  const push = (step: Omit<PrimStep, "key" | "pi" | "queue" | "inTree" | "tree" | "u">) => {
    queue = nodes.filter(x => queue.includes(x)).sort((a, b) => key[a] === key[b] ? 0 : key[a] - key[b]);
    steps.push({ key: { ...key }, pi: { ...pi }, queue, inTree: [...inTree], tree: [...tree], u, ...step });
  };

  for (const x of nodes) { key[x] = Infinity; pi[x] = "NIL"; }
  key[root] = 0;
  push({ line: ["1", "2", "3", "4"], phase: "Initialisering", heading: `key = ∞ for alle, og key(${root}) = 0`, text: `Startnoden r = ${root} får key 0, så den tas ut først. Alle andre har ∞: vi vet ingen kant til dem ennå.`, why: "key er vekten på den letteste kanten fra treet til noden. Ikke en avstand til startnoden.", vars: [["r", root], [`key(${root})`, 0], ["π", "NIL"]] });
  queue = [...nodes];
  push({ line: ["5", "6", "7"], phase: "Initialisering", heading: `Q = {${nodes.join(", ")}}`, text: "Alle nodene legges i køen. Figuren viser køen i uttaksrekkefølge etter key.", why: "Extract-Min tar alltid ut noden med lavest key.", vars: [["Q", "alle"]] });
  while (queue.length) {
    const taken = queue[0];
    u = taken;
    queue = queue.slice(1);
    inTree.push(taken);
    if (pi[taken] !== "NIL") tree.push(pi[taken] + taken);
    push({ line: ["8", "9"], phase: "Løkken", heading: `Extract-Min: u = ${taken} (key ${keyText(key[taken])})`, text: taken === root ? `${taken} er startnoden, så den tas først. Den legges i treet uten kant.` : `${taken} har lavest key i Q, så kanten ${nameOf(pi[taken], taken)} (vekt ${key[taken]}) legges til treet.`, why: "Etter rotuttaket er forgjengerkanten en lett kant over snittet mellom treet og Q. Derfor er den trygg.", vars: [["u", taken], ["key", keyText(key[taken])], ["π", pi[taken]]] });
    for (const v of nodes) {
      const found = edgeBetween(taken, v);
      if (!found) continue;
      const w = found[2], name = nameOf(taken, v), edge: Pair = [taken, v];
      const check = { line: ["10", "11"], phase: "Løkken", edge };
      if (!queue.includes(v)) {
        push({ ...check, heading: `${v} er allerede i treet`, text: `${v} er ferdig. Kanten ${name} krysser ikke snittet mellom treet og Q.`, why: "Vi ser bare på noder som fortsatt er i Q.", vars: [["u", taken], ["v", v], ["w(u, v)", w]] });
      } else if (w < key[v]) {
        push({ ...check, heading: `Sjekk: ${w} < key(${v}) = ${keyText(key[v])} er [[ok:sann]]`, text: `Gul kant: ${name} er kanten vi vurderer. Den er bedre enn den vi har, så vi oppdaterer ${v}.`, why: "Vi oppdaterer key og π for v.", vars: [["u", taken], ["v", v], ["w(u, v)", w], ["key", keyText(key[v])]] });
        pi[v] = taken;
        key[v] = w;
        push({ line: ["12", "13", "14"], phase: "Løkken", edge, changed: v, heading: `${v}.π = ${taken}, ${v}.key = ${w}`, text: `Decr-Key flytter ${v} opp i køen, fordi key er mindre nå.`, why: "Når en node får lavere key, kan den bli den neste som tas ut.", vars: [["u", taken], ["v", v], ["key", w], ["π", taken]] });
      } else {
        push({ ...check, heading: `Sjekk: ${w} < key(${v}) = ${keyText(key[v])} er [[bad:usann]]`, text: `Vi har allerede en kant til ${v} som er like lett eller lettere. Ingen endring.`, why: "Prim beholder alltid den letteste kanten fra treet til hver node i Q.", vars: [["u", taken], ["v", v], ["w(u, v)", w], ["key", key[v]]] });
      }
    }
  }
  u = null;
  const weights = inTree.slice(1).map(x => key[x]), weight = weights.reduce((sum, w) => sum + w, 0);
  push({ line: ["8"], phase: "Løkken", heading: `Treet er ferdig: vekt [[ok:${weight}]]`, text: `Alle ${nodes.length} nodene er tatt ut, og treet har ${tree.length} kanter. Q er tom.`, why: `Kantene er ${listText(tree)}, med vekt ${weights.join(" + ")} = ${weight}.`, vars: [["Q", "∅"], ["w(T)", weight]], final: true });
  return steps;
}
