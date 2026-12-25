// Disjoint sets and spanning trees in the TDT4120 library: the results are right for any graph, and the texts and the code belong together.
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
const { findSet, link, makeSets, pathToRoot } = await load("spenntraer/disjunkteMengder.ts");
const { EXAMPLE_GRAPH, isEdge } = await load("spenntraer/eksempelgraf.ts");
const { DISJOINT_SETS_CODE } = await load("algoritmer/disjoint-sets/pseudokode.ts");
const { disjointSetSteps } = await load("algoritmer/disjoint-sets/steg.ts");
const { CONNECTED_COMPONENTS_CODE } = await load("algoritmer/connected-components/pseudokode.ts");
const { connectedComponentSteps } = await load("algoritmer/connected-components/steg.ts");
const { GENERIC_MST_CODE } = await load("algoritmer/generic-mst/pseudokode.ts");
const { genericMstSteps } = await load("algoritmer/generic-mst/steg.ts");
const { KRUSKAL_CODE } = await load("algoritmer/kruskal/pseudokode.ts");
const { kruskalSteps } = await load("algoritmer/kruskal/steg.ts");
const { PRIM_CODE } = await load("algoritmer/prim/pseudokode.ts");
const { primSteps } = await load("algoritmer/prim/steg.ts");

const last = steps => steps[steps.length - 1];
function numbers(seed) {
  return () => (seed = (seed * 48271) % 2147483647) / 2147483647;
}
/** The same connected graphs in every run. Some weights are equal. */
function samples(count) {
  const next = numbers(5);
  return Array.from({ length: count }, () => {
    const nodes = [..."ABCDEFGH"].slice(0, 3 + Math.floor(next() * 6));
    const weight = () => 1 + Math.floor(next() * 12);
    const edges = nodes.flatMap((v, i) => {
      const parent = Math.floor(next() * i);
      return nodes.slice(0, i).flatMap((u, j) => (j === parent || next() < 0.35 ? [[u, v, weight()]] : []));
    });
    return { nodes, edges };
  });
}
/** The weight of the lightest spanning tree, found by trying every choice of edges. */
function lightestTree({ nodes, edges }) {
  let best = Infinity;
  const choose = (from, sets, left, weight) => {
    if (left === 0) best = Math.min(best, weight);
    if (weight >= best) return;
    for (let i = from; i <= edges.length - left; i++) {
      const [u, v, w] = edges[i];
      if (sets[u] !== sets[v]) choose(i + 1, Object.fromEntries(nodes.map(x => [x, sets[x] === sets[u] ? sets[v] : sets[x]])), left - 1, weight + w);
    }
  };
  choose(0, Object.fromEntries(nodes.map(x => [x, x])), nodes.length - 1, 0);
  return best;
}
const weightOf = ({ edges }, tree) => tree.reduce((sum, name) => sum + edges.find(edge => isEdge(edge, name[0], name[1]))[2], 0);
const variable = (step, name) => step.vars.find(([key]) => key === name)[1];
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.map(line => line.n));
  for (const step of steps) {
    for (const line of [...step.line, ...(step.next ?? []).map(({ n }) => n)]) assert.ok(lines.has(line), `line ${line}`);
    assert.doesNotMatch([step.heading, step.text, step.why ?? "", ...step.vars.flat()].join(" "), /undefined|null|NaN|Infinity|\[object/);
  }
  assert.deepEqual(steps.map(step => Boolean(step.final)), steps.map((_, i) => i === steps.length - 1));
}

test("the forest keeps the sets, compresses paths, and has ranks that bound the height", () => {
  const next = numbers(3), nodes = [..."ABCDEFGH"];
  for (let round = 0; round < 100; round++) {
    const sets = makeSets(nodes);
    let expected = Object.fromEntries(nodes.map(x => [x, x]));
    for (let i = 0; i < 6; i++) {
      const [x, y] = [0, 0].map(() => nodes[Math.floor(next() * nodes.length)]);
      const path = pathToRoot(sets, x), a = findSet(sets, x), b = findSet(sets, y);
      assert.equal(path.at(-1), a);
      for (const node of path) assert.equal(sets.p[node], a);
      assert.equal(a === b, expected[x] === expected[y]);
      if (a === b) continue;
      assert.equal(link(sets, a, b), sets.p[a] === b ? a : b);
      expected = Object.fromEntries(nodes.map(node => [node, expected[node] === expected[x] ? expected[y] : expected[node]]));
    }
    for (const x of nodes) if (sets.p[x] !== x) assert.ok(sets.rank[x] < sets.rank[sets.p[x]]);
  }
});

test("the operations on disjoint sets end with one set, and Find-Set moves A up to the root", () => {
  const steps = disjointSetSteps();
  assertReadable(steps, DISJOINT_SETS_CODE);
  assert.deepEqual(last(steps).p, { A: "D", B: "D", C: "D", D: "D", E: "D" });
  assert.deepEqual(last(steps).rank, { A: 0, B: 1, C: 0, D: 2, E: 0 });
  assert.equal(steps.find(step => step.line.includes("F1")).p.A, "B");
  const [first, second] = steps.filter(step => step.heading.includes("B") && step.line.some(line => line.startsWith("L")));
  assert.deepEqual([first.p.A, first.rank.B, second.rank.B], ["B", 0, 1]);
});

test("Connected-Components puts two nodes in the same set when there is a path between them", () => {
  assertReadable(connectedComponentSteps(), CONNECTED_COMPONENTS_CODE);
  for (const { nodes, edges } of samples(60)) {
    const some = edges.filter((_, i) => i % 2 === 0);
    const { p } = last(connectedComponentSteps({ nodes, edges: some }, [["A", "B"]]));
    const reached = new Set(["A"]);
    for (const u of reached) for (const [a, b] of some) { if (a === u) reached.add(b); if (b === u) reached.add(a); }
    const root = x => (p[x] === x ? x : root(p[x]));
    for (const x of nodes) assert.equal(root(x) === root("A"), reached.has(x));
  }
});

test("Generic-MST, Kruskal and Prim all find a spanning tree with the lowest weight", () => {
  for (const graph of [EXAMPLE_GRAPH, ...samples(60)]) {
    const best = lightestTree(graph), size = graph.nodes.length - 1;
    const generic = genericMstSteps(graph), kruskal = kruskalSteps(graph), prim = primSteps(graph, "A");
    assertReadable(generic, GENERIC_MST_CODE);
    assertReadable(kruskal, KRUSKAL_CODE);
    assertReadable(prim, PRIM_CODE);
    const chosen = Object.entries(last(kruskal).edges).filter(([, kind]) => kind === "tree").map(([name]) => name);
    for (const tree of [last(generic).A, chosen, last(prim).tree]) assert.deepEqual([tree.length, weightOf(graph, tree)], [size, best]);
    assert.deepEqual([variable(last(generic), "w(A)"), variable(last(kruskal), "w(A)"), variable(last(prim), "w(T)")], [best, best, best]);
  }
});

test("all three choose AB, BC, CD and DE in the example graph", () => {
  const tree = ["AB", "BC", "CD", "DE"], kruskal = kruskalSteps(EXAMPLE_GRAPH);
  assert.deepEqual(last(genericMstSteps(EXAMPLE_GRAPH)).A, tree);
  assert.deepEqual(last(primSteps(EXAMPLE_GRAPH, "A")).tree, tree);
  assert.deepEqual(kruskal.filter(step => step.action === "add").map(step => step.edge), tree);
  assert.deepEqual(kruskal.filter(step => step.action === "skip").map(step => step.edge), ["BD", "AC", "CE"]);
  assert.equal(new Set(Object.values(last(kruskal).rootOf)).size, 1);
});

test("Generic-MST picks a light edge across a cut that respects the chosen edges", () => {
  for (const graph of samples(60)) {
    for (const { S, A, crossing, chosen } of genericMstSteps(graph).filter(step => step.chosen)) {
      const crosses = ([u, v]) => S.includes(u) !== S.includes(v);
      assert.ok(A.every(name => !crosses(name)));
      assert.deepEqual(crossing, graph.edges.filter(crosses));
      assert.equal(chosen[2], Math.min(...crossing.map(edge => edge[2])));
    }
  }
});

test("Prim takes out the lowest key, and a changed key is the weight of the edge", () => {
  for (const graph of [EXAMPLE_GRAPH, ...samples(60)]) {
    const steps = primSteps(graph, "A");
    assert.deepEqual([steps[0].queue.length, steps[1].queue.length], [0, graph.nodes.length]);
    for (const [i, step] of steps.entries()) {
      if (step.line.includes("9")) assert.equal(step.key[step.u], Math.min(...steps[i - 1].queue.map(x => step.key[x])));
      if (step.changed) assert.deepEqual([step.pi[step.changed], step.key[step.changed]], [step.edge[0], weightOf(graph, [step.edge.join("")])]);
    }
  }
});
