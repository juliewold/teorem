// Problems and reductions in the TDT4120 library: the examples are right, and the texts and the code belong together.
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
const { EXAMPLE_EDGES } = await load("np-kompletthet/eksempelgraf.ts");
const { SIX_NODES, edgeName } = await load("np-kompletthet/grafkanter.ts");
const { VERIFY_SHORT_PATH_CODE } = await load("algoritmer/verify-short-path/pseudokode.ts");
const { VALID_STEPS, VERIFY_STEPS } = await load("algoritmer/verify-short-path/steg.ts");
const { COMPLEMENT_EDGES, EDGES, K, REDUCTION_STEPS } = await load("algoritmer/reductions/steg.ts");
const { HAM_CYCLE, HAM_GRAPH } = await load("algoritmer/ham-cycle/eksempler.ts");
const { SUBSET_ROWS, SUBSET_TARGET } = await load("algoritmer/subset-sum/eksempler.ts");

const has = (edges, a, b) => edges.some(([u, v]) => (String(u) === String(a) && String(v) === String(b)) || (String(u) === String(b) && String(v) === String(a)));

test("VERIFY-SHORT-PATH answers every edge test as the graph does, and marks lines in the code", () => {
  const numbers = new Set(VERIFY_SHORT_PATH_CODE.filter(line => !line.hdr).map(line => line.n));
  let tested = 0;
  for (const step of VERIFY_STEPS) {
    for (const line of [step.line ?? []].flat()) assert.ok(numbers.has(line), `line ${line}`);
    const edge = step.eq.match(/\((\d), (\d)\) ∈ G\.E\?/);
    if (!edge) continue;
    tested += 1;
    assert.equal(step.cond, has(EXAMPLE_EDGES, edge[1], edge[2]) ? "Ja" : "Nei", step.eq);
  }
  assert.equal(tested, 6);
});

test("the valid certificate ends with yes, and the other one with no", () => {
  assert.equal(VERIFY_STEPS[VALID_STEPS - 1].line, "8");
  assert.equal(VERIFY_STEPS.at(-1).line, "7");
  assert.ok(VERIFY_STEPS[VALID_STEPS - 1].final && VERIFY_STEPS.at(-1).final);
});

test("a set is independent in G exactly when it is a clique in the complement graph", () => {
  assert.equal(EDGES.length + COMPLEMENT_EDGES.length, 10);
  for (const { S, clique } of REDUCTION_STEPS.filter(step => step.S.length)) {
    assert.equal(S.length, K);
    assert.equal(!has(EDGES, ...S), has(COMPLEMENT_EDGES, ...S));
    if (clique) assert.ok(has(COMPLEMENT_EDGES, ...S));
  }
});

test("the Hamiltonian cycle uses edges in the graph and passes every node twice", () => {
  const edges = new Set(HAM_GRAPH.map(([a, b]) => edgeName(a, b)));
  assert.ok(HAM_CYCLE.every(edge => edges.has(edge)));
  const ends = HAM_CYCLE.flatMap(edge => edge.split("|"));
  for (const node of Object.keys(SIX_NODES)) assert.equal(ends.filter(end => end === node).length, 2, node);
});

test("the chosen numbers in SUBSET-SUM add up to the target, digit by digit", () => {
  const chosen = SUBSET_ROWS.filter(row => row.sel);
  assert.deepEqual(SUBSET_TARGET.map((_, digit) => chosen.reduce((sum, row) => sum + row.v[digit], 0)), SUBSET_TARGET);
});
