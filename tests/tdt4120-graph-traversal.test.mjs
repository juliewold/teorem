// Graph traversal in the TDT4120 library: the results are right for any graph, and the texts and the code belong together.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

const server = await createServer({
  configFile: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/bibliotek/" + path);
const { adjacencyOf, transpose } = await load("graftraversering/graf.ts");
const { depthFirstSearch, initializeDfs, newDfs } = await load("graftraversering/dfs.ts");
const { EXAMPLE_ADJACENCY, EXAMPLE_START } = await load("graftraversering/eksempelgraf.ts");
const { BFS_CODE } = await load("algoritmer/bfs/pseudokode.ts");
const { bfsSteps } = await load("algoritmer/bfs/steg.ts");
const { BFS_PRINT_PATH_CODE } = await load("algoritmer/bfs-print-path/pseudokode.ts");
const { bfsPrintPathSteps } = await load("algoritmer/bfs-print-path/steg.ts");
const { DFS_CODE } = await load("algoritmer/dfs/pseudokode.ts");
const { dfsSteps } = await load("algoritmer/dfs/steg.ts");
const { PRIORITY_TRAVERSAL_CODE } = await load("algoritmer/priority-traversal/pseudokode.ts");
const { EXAMPLE_PRIORITIES, priorityTraversalSteps } = await load("algoritmer/priority-traversal/steg.ts");
const { TOPOLOGICAL_SORT_CODE } = await load("algoritmer/topological-sort/pseudokode.ts");
const { CLOTHES } = await load("algoritmer/topological-sort/eksempler.ts");
const { topologicalSortSteps } = await load("algoritmer/topological-sort/steg.ts");
const { SCC_CODE } = await load("algoritmer/strongly-connected-components/pseudokode.ts");
const { FOUR_COMPONENTS } = await load("algoritmer/strongly-connected-components/eksempler.ts");
const { firstSearch, sccSteps } = await load("algoritmer/strongly-connected-components/steg.ts");

const last = steps => steps[steps.length - 1];
/** The same directed graphs in every run. With `acyclic`, every edge goes from an earlier node to a later one. */
function graphs(count, acyclic = false) {
  let seed = 11;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => {
    const nodes = Array.from({ length: 3 + Math.floor(next() * 6) }, (_, i) => String(i + 1)).sort(() => next() - 0.5);
    const edges = nodes.flatMap((u, i) => nodes.filter((v, j) => (acyclic ? i < j : i !== j) && next() < 0.3).map(v => [u, v]));
    if (edges.length < 2) edges.splice(0, edges.length, [nodes[0], nodes[1]], [nodes[0], nodes[2]]);
    return { nodes: [...nodes].sort(), edges };
  });
}
function reachableFrom(adjacency, start) {
  const reached = new Set([start]);
  for (const u of reached) for (const v of adjacency[u]) reached.add(v);
  return reached;
}
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.map(line => line.n));
  for (const step of steps) {
    for (const line of step.line) assert.ok(lines.has(line), `line ${line}`);
    assert.doesNotMatch(step.heading + step.text + step.vars.flat().join(" "), /undefined|null|NaN|Infinity|\[object/);
  }
  assert.deepEqual(steps.map(step => Boolean(step.final)), steps.map((_, i) => i === steps.length - 1));
}

test("BFS finds the fewest edges to every node, and the queue is right in every step", () => {
  for (const graph of graphs(100)) {
    const adjacency = adjacencyOf(graph), [start] = graph.nodes;
    const distance = { [start]: 0 };
    for (const u of reachableFrom(adjacency, start)) for (const v of adjacency[u]) distance[v] = Math.min(distance[v] ?? Infinity, distance[u] + 1);
    const steps = bfsSteps(adjacency, start, Object.keys(distance).at(-1));
    assertReadable(steps, BFS_CODE);
    for (const x of graph.nodes) assert.equal(last(steps).view.d[x], distance[x] ?? "∞");
    for (const { view: { queue, state, d, pi, tree } } of steps) {
      for (const [i, u] of queue.entries()) {
        assert.equal(state[u], "g");
        if (i > 0) assert.ok(d[u] >= d[queue[i - 1]] && d[u] <= d[queue[0]] + 1);
      }
      for (const [v, u] of Object.entries(pi)) if (u !== "nil") assert.ok(adjacency[u].includes(v) && d[v] === d[u] + 1 && tree.has(`${u}>${v}`));
    }
  }
});

test("Print-Path writes the nodes on the way back, or that there is no path", () => {
  const { pi } = last(bfsSteps(EXAMPLE_ADJACENCY, EXAMPLE_START, "D")).view;
  const found = bfsPrintPathSteps(pi, "A", "D"), missing = bfsPrintPathSteps(pi, "A", "F");
  assertReadable(found, BFS_PRINT_PATH_CODE);
  assertReadable(missing, BFS_PRINT_PATH_CODE);
  assert.deepEqual(found.map(step => step.view.v), ["D", "C", "A", "C", "D"]);
  assert.deepEqual(last(found).view.output, ["A", "C", "D"]);
  assert.deepEqual(last(missing).view.output, ["no path from A to F"]);
});

test("DFS gives nested intervals, and the edge types follow from them", () => {
  for (const graph of graphs(100)) {
    const run = newDfs();
    initializeDfs(run, graph.nodes);
    for (const event of depthFirstSearch(adjacencyOf(graph), run, graph.nodes)) {
      const gray = graph.nodes.filter(x => run.state[x] === "g").sort();
      assert.deepEqual([...run.stack].sort(), gray, event.kind);
    }
    const { d, f, pi, edges } = run;
    assert.deepEqual([...Object.values(d), ...Object.values(f)].sort((a, b) => a - b), Array.from({ length: 2 * graph.nodes.length }, (_, i) => i + 1));
    assert.equal(Object.keys(edges).length, new Set(graph.edges.map(String)).size);
    for (const [key, kind] of Object.entries(edges)) {
      const [u, v] = key.split(">");
      const inside = d[u] < d[v] && f[v] < f[u], around = d[v] < d[u] && f[u] < f[v];
      assert.equal(kind, inside ? (pi[v] === u ? "tree" : "fwd") : around ? "back" : "cross", key);
    }
  }
});

test("DFS on the example graph shows all four edge types", () => {
  const steps = dfsSteps(), { edges, stack, pi, d, f } = last(steps).view;
  assertReadable(steps, DFS_CODE);
  assert.deepEqual([edges["C>D"], edges["D>A"], edges["A>C"], edges["E>D"]], ["tree", "back", "fwd", "cross"]);
  assert.deepEqual([stack.length, pi.F, d.F, f.F], [0, "nil", 11, 12]);
});

test("the general traversal takes the lowest number first and visits each node once", () => {
  const steps = priorityTraversalSteps(EXAMPLE_ADJACENCY, EXAMPLE_START, EXAMPLE_PRIORITIES), { visits, tree, queue, state } = last(steps).view;
  assertReadable(steps, PRIORITY_TRAVERSAL_CODE);
  assert.deepEqual(visits, { A: 1, C: 2, E: 3, B: 4, D: 5 });
  assert.deepEqual([tree.size, queue.length, state.F], [4, 0, "w"]);
  for (const { view } of steps) assert.deepEqual(view.queue, [...view.queue].sort((a, b) => EXAMPLE_PRIORITIES[a] - EXAMPLE_PRIORITIES[b]));
});

test("a topological order respects each edge", () => {
  for (const graph of [CLOTHES, ...graphs(100, true)]) {
    const steps = topologicalSortSteps(graph), list = [...last(steps).view.finished].reverse();
    assertReadable(steps, TOPOLOGICAL_SORT_CODE);
    assert.deepEqual([...list].sort(), [...graph.nodes].sort());
    for (const [u, v] of graph.edges) assert.ok(list.indexOf(u) < list.indexOf(v), `${u} before ${v}`);
  }
});

test("the trees of the second DFS are the nodes that can reach each other", () => {
  for (const graph of [FOUR_COMPONENTS, ...graphs(100)]) {
    const steps = sccSteps(graph), { components, edges } = last(steps).view, adjacency = adjacencyOf(graph);
    assertReadable(steps, SCC_CODE);
    assert.equal(components.flatMap(({ members }) => members).length, graph.nodes.length);
    for (const { members } of components) {
      const [first] = members;
      assert.deepEqual(members, graph.nodes.filter(x => reachableFrom(adjacency, first).has(x) && reachableFrom(adjacency, x).has(first)));
    }
    assert.equal(Object.values(edges).filter(kind => kind === "tree").length, graph.nodes.length - components.length);
  }
});

test("the second DFS follows the finishing times of the first, one finished tree at a time", () => {
  const steps = sccSteps(FOUR_COMPONENTS), { order, f } = firstSearch(FOUR_COMPONENTS);
  assert.deepEqual(order, [...FOUR_COMPONENTS.nodes].sort((a, b) => f[b] - f[a]));
  assert.deepEqual(last(steps).view.components.map(({ members }) => members), [["1", "2", "5"], ["3", "4"], ["6", "7"], ["8"]]);
  assert.deepEqual(steps.find(step => step.phase.n === 3).view.mapping, transpose(FOUR_COMPONENTS.edges).map(([u, v]) => `${u}→${v}`));
  const second = steps.filter(step => step.phase.n === 4);
  assert.deepEqual(second.flatMap(step => step.view.treeDone ?? []), [1, 2, 3, 4]);
  for (const { view, heading } of second) {
    assert.deepEqual([view.order, view.firstFinish, view.reversed], [order, f, true]);
    if (heading.startsWith("Nytt DFS-tre")) assert.deepEqual([view.order[view.at], view.state[view.u]], [view.u, "w"]);
    const done = new Set(view.components.flatMap(({ members }) => members));
    assert.ok(!view.open?.members.some(x => done.has(x)));
  }
});
