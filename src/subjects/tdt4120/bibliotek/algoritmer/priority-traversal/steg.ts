import type { Adjacency } from "../../graftraversering/graf";
import { node, value, type TraversalStep } from "../../graftraversering/steg";
import { traverse, type Traversal, type TraversalView } from "../../graftraversering/traversering";

/** The queue has the lowest number first. `visits` is the order the nodes were taken out in. */
export type PriorityView = TraversalView & { queue: string[]; visits: Record<string, number> };
export type Priorities = Readonly<Record<string, number>>;

/** The numbers are chosen for the example, and they are not a part of BFS. They make the order different from that of BFS. */
export const EXAMPLE_PRIORITIES: Priorities = { A: 0, B: 3, C: 1, D: 4, E: 2 };
const BFS_ORDER = ["A", "B", "C", "E", "D"];

/** The general traversal in appendix F, with a priority queue. The texts belong to the example graph. */
export function priorityTraversalSteps(adjacency: Adjacency, start: string, priorities: Priorities): TraversalStep<PriorityView>[] {
  const steps: TraversalStep<PriorityView>[] = [];
  const run: Traversal = { state: Object.fromEntries(Object.keys(adjacency).map(x => [x, "w"])), pi: {}, queue: [], tree: new Set() };
  const visits: Record<string, number> = {}, order: string[] = [];
  const lowestFirst = (queue: string[]) => queue.sort((a, b) => priorities[a] - priorities[b]);
  const push = (line: string[], heading: string, text: string, u: string | null = null, v: string | null = null, final = false) => {
    const { state, tree } = structuredClone(run), queue = lowestFirst([...run.queue]);
    steps.push({
      line, heading, text, final, vars: [["u", u || "–"], ["v", v || "–"], ["Q", queue.length ? queue.join(" ") : "∅"]],
      view: { state, tree, queue, visits: { ...visits }, u, v },
    });
  };

  push([], "Før startnoden legges i køen", `Lavest tall tas ut først. Tallene er valgt her, og de er ikke en del av BFS. Med en vanlig kø ville ${value("v", "B")} blitt tatt ut før ${value("v", "C")}.`);
  run.state[start] = "g";
  run.queue.push(start);
  push(["1"], `${value("s", start)} er grå og i køen`, `Køen har bare ${value("s", start)}, med [[p:p]] = ${value("p", priorities[start])}.`);
  for (const event of traverse(adjacency, run, queue => lowestFirst(queue).shift())) {
    const { u } = event, U = value("u", u);
    if (event.kind === "take") {
      order.push(u);
      visits[u] = order.length;
      push(["2", "3"], `u = ${U} tas ut: lavest prioritetstall (${value("p", priorities[u])})`, `Dette er besøk nummer ${value("list", order.length)}. Den som ble oppdaget først, er ikke nødvendigvis den som tas ut.`, u);
    } else if (event.kind === "done") {
      push(["7"], `${U} er ferdig`, "Alle utgående naboer er undersøkt.", u);
    } else {
      const { v, isNew } = event, V = value("v", v);
      if (isNew) push(["4", "5", "6"], `${V} oppdages`, `${V} blir grå og legges i køen med prioritetstall ${value("p", priorities[v])}.`, u, v);
      else push(["4", "5"], `${V} er allerede oppdaget`, "Køen og traverseringstreet endres ikke.", u, v);
    }
  }
  push(["2"], `Rekkefølgen er ${order.map(x => value("list", x)).join(" ")}`, `Med vanlig kø (BFS) ville den vært ${BFS_ORDER.map(node).join(" → ")}. Hver nådd node settes inn og tas ut én gang. F forblir hvit.`, null, null, true);
  return steps;
}
