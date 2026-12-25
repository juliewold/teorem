import { dfsWriter } from "../../graftraversering/dfssteg";
import { adjacencyOf, type DrawnGraph } from "../../graftraversering/graf";
import { value } from "../../graftraversering/steg";

/** Topological-Sort is a DFS that puts each node first in the list when it finishes. So the list is `finished` in the opposite order. */
export function topologicalSortSteps(graph: Pick<DrawnGraph, "nodes" | "edges">) {
  const writer = dfsWriter({
    adjacency: adjacencyOf(graph), nodes: graph.nodes, lines: { init: ["T1"], root: ["T1"], skip: ["T1"] },
    finish: (u, f) => ({ line: ["V8", "V9", "V10", "T2"], heading: `${value("u", u)} er ferdig: f[${u}] = ${value("f", f)}`, text: `${value("list", u)} settes først i listen. Svart betyr ferdig.` }),
  });
  writer.push({ line: ["T1"], heading: "Vi kjører DFS over alle noder", text: "Vi trenger bare sluttidene [[f:f]]. Listen bygges mens DFS fullfører nodene." });
  writer.initialize();
  writer.search(graph.nodes);
  writer.push({
    line: ["T3"], heading: `Listen er klar, med ${value("list", writer.run.finished.at(-1)!)} først`,
    text: `Alle piler peker mot høyre i listen, for eksempel ${graph.edges[1].map(x => value("list", x)).join(" → ")}. Den som ble ferdig sist, står først.`,
  }, {}, { final: true });
  return writer.steps;
}
