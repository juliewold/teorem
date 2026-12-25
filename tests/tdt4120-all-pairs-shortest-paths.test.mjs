// Shortest paths between all pairs in the TDT4120 library, checked against other ways to find the same answer.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

const server = await createServer({
  configFile: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/bibliotek/algoritmer/" + path);
const { runFloydWarshall } = await load("floyd-warshall/kjoring.ts");
const { FLOYD_EXAMPLE, FLOYD_PAIR } = await load("floyd-warshall/eksempler.ts");
const { runBellmanFord } = await load("bellman-ford/kjoring.ts");
const { runPrintAllPairs } = await load("print-all-pairs/kjoring.ts");
const { runTransitiveClosure } = await load("transitive-closure/kjoring.ts");
const { TRANSITIVE_EXAMPLE } = await load("transitive-closure/eksempler.ts");

const nodes = n => Array.from({ length: n }, (_, index) => index + 1);
// Node 4 cannot be reached, and cannot reach anything.
const DISCONNECTED = { n: 4, edges: [[1, 2, 2], [2, 3, -1], [1, 3, 4]] };

test("Floyd-Warshall finds the same distances as Bellman-Ford from every node", () => {
  for (const { n, edges } of [FLOYD_EXAMPLE, DISCONNECTED]) {
    const steps = runFloydWarshall(n, edges);
    assert.equal(steps.length, n ** 3 + 1);
    const { D } = steps.at(-1);
    const graph = { V: nodes(n).map(String), E: edges.map(([u, v, w]) => [String(u), String(v), w]) };
    for (const i of nodes(n)) {
      const { d } = runBellmanFord(graph, String(i)).at(-1);
      assert.deepEqual(D[i].slice(1), nodes(n).map(j => d[j]));
    }
  }
});

test("Floyd-Warshall changes one cell at most in a step, and only for a shorter way", () => {
  const steps = runFloydWarshall(FLOYD_EXAMPLE.n, FLOYD_EXAMPLE.edges);
  for (const [index, { D, compared, lines }] of steps.slice(0, -1).entries()) {
    const { i, j, via, old, now, updated } = compared;
    assert.equal(updated, old > via);
    assert.equal(now, Math.min(old, via));
    assert.equal(lines.includes("6"), updated);
    if (index) assert.deepEqual(D, steps[index - 1].D.map((row, r) => row.map((cell, c) => (r === i && c === j ? now : cell))));
  }
});

test("the path that is printed from Π has the weight in D", () => {
  for (const { n, edges } of [FLOYD_EXAMPLE, DISCONNECTED]) {
    const { D, Pi } = runFloydWarshall(n, edges).at(-1);
    for (const i of nodes(n)) for (const j of nodes(n)) {
      const last = runPrintAllPairs(Pi, i, j).at(-1);
      if (D[i][j] === Infinity) { assert.notEqual(last.action, "done"); continue; }
      const path = last.output;
      assert.deepEqual([path[0], path.at(-1)], [i, j]);
      const weights = path.slice(1).map((v, index) => edges.find(edge => edge[0] === path[index] && edge[1] === v)[2]);
      assert.equal(weights.reduce((sum, w) => sum + w, 0), D[i][j]);
    }
  }
  const { Pi } = runFloydWarshall(FLOYD_EXAMPLE.n, FLOYD_EXAMPLE.edges).at(-1);
  assert.deepEqual(runPrintAllPairs(Pi, FLOYD_PAIR.i, FLOYD_PAIR.j).at(-1).output, [1, 5, 4, 3, 2]);
});

test("the transitive closure has 1 exactly where there is a path", () => {
  for (const { n, edges } of [TRANSITIVE_EXAMPLE, DISCONNECTED]) {
    const { T } = runTransitiveClosure(n, edges).at(-1);
    for (const i of nodes(n)) {
      const reached = new Set([i]);
      for (const u of reached) for (const [from, to] of edges) if (from === u) reached.add(to);
      assert.deepEqual(T[i].slice(1), nodes(n).map(j => Number(reached.has(j))));
    }
  }
});
