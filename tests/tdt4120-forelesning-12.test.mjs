// Lecture 12: every number in the figures and the text comes from these algorithms, so the known answers are checked here.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "vite";

let server, L;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  L = await server.ssrLoadModule("/src/subjects/tdt4120/lectures/forelesning-12/lec12-algoritmer.ts");
});
after(() => server.close());

const paths = [["s", "a", "b", "t"], ["s", "b", "a", "t"], ["s", "a", "t"], ["s", "b", "t"]];

test("network A: four rounds with unfortunate paths, two with Edmonds-Karp", () => {
  const ff = L.runFlow(L.NET_A, "ff", paths);
  assert.equal(ff.value, 4);
  assert.deepEqual(ff.rounds.map(round => round.delta), [1, 1, 1, 1]);
  assert.ok(ff.rounds[1].path[1].back, "round 2 uses the backward edge");
  const ek = L.runFlow(L.NET_A, "ek");
  assert.deepEqual(ek.rounds.map(round => round.names.join(" ")), ["s a t", "s b t"]);
  assert.equal(ek.value, 4);
  assert.equal(ek.cut.kapasitet, 4);
});

test("network B: three rounds, and the maximum flow equals the minimum cut", () => {
  const ek = L.runFlow(L.NET_B, "ek");
  assert.equal(ek.rounds.length, 3);
  assert.equal(ek.value, 23);
  assert.deepEqual([...ek.cut.S].sort(), ["s", "v1", "v2", "v4"]);
  assert.equal(ek.cut.kapasitet, 23);
  assert.equal(L.netFlowAcross(L.NET_B, ek.fFinal, new Set(ek.cut.S)), 23);
});

test("matching: the maximum flow is the number of pairs", () => {
  const flow = L.runFlow(L.bipartiteToFlow(L.NET_BIP), "ek");
  assert.equal(flow.value, 3);
  assert.equal(L.matchingFrom(L.NET_BIP, flow.fFinal).length, 3);
});

test("no round breaks a capacity", () => {
  for (const [net, run] of [[L.NET_A, L.runFlow(L.NET_A, "ff", paths)], [L.NET_A, L.runFlow(L.NET_A, "ek")], [L.NET_B, L.runFlow(L.NET_B, "ek")]]) {
    for (const round of run.rounds) for (const [u, v, capacity] of net.edges) {
      const flow = round.fNew[L.key(u, v)];
      assert.ok(flow >= 0 && flow <= capacity, `${u}-${v} in round ${round.n}`);
    }
  }
});
