import { type Adjacency, type NodeState } from "../../graftraversering/graf";
import { isFalse, isTrue, node, value, type TraversalStep } from "../../graftraversering/steg";
import { traverse, type Traversal, type TraversalView } from "../../graftraversering/traversering";

export type BfsView = TraversalView & { d: Record<string, number | "∞">; pi: Record<string, string>; queue: string[] };

/** Runs BFS from the start node. The last step explains the shortest path to the target, which must be a node that can be reached. */
export function bfsSteps(adjacency: Adjacency, start: string, target: string): TraversalStep<BfsView>[] {
  const nodes = Object.keys(adjacency), others = nodes.filter(x => x !== start);
  const steps: TraversalStep<BfsView>[] = [];
  const run: Traversal = { state: {}, pi: {}, queue: [], tree: new Set() };
  const d: Record<string, number> = {};
  const S = value("s", start);
  const push = (line: string[], heading: string, text: string, u: string | null = null, v: string | null = null, final = false) => {
    const { state, pi, queue, tree } = structuredClone(run);
    steps.push({
      line, heading, text, final, vars: [["u", u || "–"], ["v", v || "–"], ["Q", queue.length ? queue.join(" ") : "∅"]],
      view: { state, pi, queue, tree, u, v, d: Object.fromEntries(Object.entries(d).map(([x, n]) => [x, n === Infinity ? "∞" : n])) },
    });
  };
  const discover = (x: string, state: NodeState, distance: number) => { run.state[x] = state; d[x] = distance; run.pi[x] = "nil"; };

  for (const x of others) discover(x, "w", Infinity);
  push(["1", "2", "3", "4"], `Alle noder unntatt ${S} er hvite`, `Hvit betyr at noden ikke er oppdaget. ${value("d", "∞")} betyr at vi ikke har nådd den ennå.`);
  discover(start, "g", 0);
  push(["5", "6", "7"], `${S} blir grå: d[${start}] = ${value("d", 0)}`, `Grå betyr oppdaget, men ikke ferdig. ${S} er startnoden.`);
  run.queue.push(start);
  push(["8", "9"], `Køen starter med Q = ${value("Q", start)}`, `Køen er først inn, først ut. Bare ${value("Q", start)} er i køen.`);

  for (const event of traverse(adjacency, run, queue => queue.shift())) {
    const { u } = event, U = value("u", u);
    if (event.kind === "take") {
      push(["10", "11"], `u = ${U} tas ut først i køen`, `${U} ble oppdaget først. Nå sjekker vi naboene til ${U}.`, u);
    } else if (event.kind === "done") {
      push(["18"], `u = ${U} er svart`, `Alle naboene til ${U} er sjekket. Svart betyr ferdig.`, u);
    } else {
      const { v, isNew } = event, V = value("v", v);
      if (isNew) {
        d[v] = d[u] + 1;
        push(["12", "13", "14", "15", "16", "17"], `v = ${V} er hvit: ${isTrue("sant")}`, `d[${v}] = ${value("d", d[v])} og π[${v}] = ${value("pi", u)}. ${V} legges bakerst i køen.`, u, v);
      } else {
        push(["12", "13"], `v = ${V} er hvit: ${isFalse("usant")}`, `${V} er ${run.state[v] === "g" ? "grå" : "svart"}, så den er allerede oppdaget. Vi gjør ingenting.`, u, v);
      }
    }
  }

  const path = [target];
  while (path[0] !== start) path.unshift(run.pi[path[0]]);
  const back = [node(target), ...path.slice(1, -1).reverse().map(x => value("pi", x)), S].join(" ← ");
  const missed = nodes.filter(x => run.state[x] === "w").map(x => ` ${x} er fortsatt hvit med avstand ∞.`).join("");
  push(["10"], `Køen er tom, og d[${target}] = ${value("d", d[target])}`, `[[d:d]] er antall kanter fra ${S}. Følg [[pi:π]] bakover: ${back}. Korteste vei er ${path.map(node).join(" → ")}.${missed}`, null, null, true);
  return steps;
}
