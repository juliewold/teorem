// Maximum flow in the TDT4120 library: the known answers, and that every round gives a legal flow.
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
const { cutOf, flowValue, netFlowAcross, reachable, residualPath, edgeKey } = await load("maksimal-flyt/flyt.ts");
const { NETWORK_A, NETWORK_B } = await load("maksimal-flyt/nettverk.ts");
const { runFordFulkerson } = await load("algoritmer/ford-fulkerson/kjoring.ts");
const { UNFORTUNATE_PATHS } = await load("algoritmer/ford-fulkerson/eksempler.ts");
const { FORD_FULKERSON_CODE, FORD_FULKERSON_METHOD_CODE } = await load("algoritmer/ford-fulkerson/pseudokode.ts");
const { explainRun: explainFordFulkerson } = await load("algoritmer/ford-fulkerson/forklaring.ts");
const { runEdmondsKarp, searchPath } = await load("algoritmer/edmonds-karp/kjoring.ts");
const { explainRun: explainEdmondsKarp } = await load("algoritmer/edmonds-karp/forklaring.ts");
const { matchingFrom, toFlowNetwork } = await load("algoritmer/bipartite-matching/reduksjon.ts");
const { MATCHING_EXAMPLE } = await load("algoritmer/bipartite-matching/eksempler.ts");

const unfortunate = () => runFordFulkerson(NETWORK_A, (flow, round) => (UNFORTUNATE_PATHS[round] ? residualPath(NETWORK_A, flow, UNFORTUNATE_PATHS[round]) : null));
const nodesOf = path => ["s", ...path.map(edge => edge.to)].join(" ");
// The sink cannot be reached.
const DISCONNECTED = { nodes: ["s", "a", "t"], edges: [["s", "a", 3]] };

test("network A: four rounds with unfortunate paths, two with Edmonds-Karp", () => {
  const { rounds, flow } = unfortunate();
  assert.equal(flowValue(NETWORK_A, flow), 4);
  assert.deepEqual(rounds.map(round => round.bottleneck), [1, 1, 1, 1]);
  assert.ok(rounds[1].path[1].back, "round 2 uses the backward edge");
  const edmondsKarp = runEdmondsKarp(NETWORK_A);
  assert.deepEqual(edmondsKarp.rounds.map(round => nodesOf(round.path)), ["s a t", "s b t"]);
  assert.equal(flowValue(NETWORK_A, edmondsKarp.flow), 4);
});

test("network B: three rounds, and the maximum flow equals the minimum cut", () => {
  const { rounds, flow } = runEdmondsKarp(NETWORK_B);
  assert.equal(rounds.length, 3);
  assert.equal(flowValue(NETWORK_B, flow), 23);
  const cut = cutOf(NETWORK_B, reachable(NETWORK_B, flow));
  assert.deepEqual([...cut.S].sort(), ["s", "v1", "v2", "v4"]);
  assert.equal(cut.capacity, 23);
});

test("the flow across every cut is |f|, and no cut has a smaller capacity", () => {
  const { flow } = runEdmondsKarp(NETWORK_B);
  const inner = NETWORK_B.nodes.filter(node => node !== "s" && node !== "t");
  for (let chosen = 0; chosen < 2 ** inner.length; chosen++) {
    const S = ["s", ...inner.filter((_, index) => chosen & (1 << index))];
    assert.equal(netFlowAcross(NETWORK_B, flow, S), 23);
    assert.ok(cutOf(NETWORK_B, S).capacity >= 23);
  }
});

test("matching: the maximum flow is the number of pairs, and no node is used twice", () => {
  const network = toFlowNetwork(MATCHING_EXAMPLE.graph);
  const { flow } = runEdmondsKarp(network);
  const matching = matchingFrom(MATCHING_EXAMPLE.graph, flow);
  assert.equal(flowValue(network, flow), 3);
  assert.equal(matching.length, 3);
  assert.equal(new Set(matching.flat()).size, 6);
});

test("every round keeps the capacities and the flow conservation, and adds the bottleneck", () => {
  for (const [network, { rounds }] of [[NETWORK_A, unfortunate()], [NETWORK_B, runEdmondsKarp(NETWORK_B)]]) {
    for (const { before, after: now, bottleneck } of rounds) {
      for (const [u, v, capacity] of network.edges) assert.ok(now[edgeKey(u, v)] >= 0 && now[edgeKey(u, v)] <= capacity, `${u}-${v}`);
      for (const node of network.nodes) if (node !== "s" && node !== "t") assert.equal(flowValue(network, now, node), 0);
      assert.equal(flowValue(network, now), flowValue(network, before) + bottleneck);
    }
  }
});

test("without a path to the sink the flow is zero", () => {
  assert.deepEqual(runEdmondsKarp(DISCONNECTED), { rounds: [], flow: { "s-a": 0 } });
  assert.deepEqual(searchPath(DISCONNECTED, { "s-a": 0 }).search.map(step => step.u), ["s", "a"]);
});

test("every step points at lines in the pseudocode and has an explanation", () => {
  for (const [steps, code] of [
    [explainFordFulkerson(NETWORK_A, unfortunate()), FORD_FULKERSON_CODE],
    [explainEdmondsKarp(NETWORK_B, runEdmondsKarp(NETWORK_B)), FORD_FULKERSON_METHOD_CODE],
    [explainFordFulkerson(DISCONNECTED, runEdmondsKarp(DISCONNECTED)), FORD_FULKERSON_CODE],
  ]) {
    const lines = new Set(code.map(line => line.n));
    for (const step of steps) {
      assert.ok(step.lines.every(line => lines.has(line)));
      assert.doesNotMatch(step.heading + step.text, /undefined|NaN|Infinity|\[object/);
    }
  }
});
