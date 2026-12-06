import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../src/data/tdt4120-forelesninger/forelesning-10/lec10-algoritmer.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
});
const trace = new vm.SourceTextModule(outputText);
await trace.link(() => {});
await trace.evaluate();
const {
  GRAPH_A, BF_ORDER_A, GRAPH_NEG, BF_ORDER_NEG, GRAPH_DAG, GRAPH_DJ,
  GRAPH_FAIL, GRAPH_R, RELAX_ORDER, traceBF, traceDAG, traceDijkstra, traceRelax,
} = trace.namespace;

function checkRelaxations(steps) {
  for (const [index, step] of steps.entries()) {
    if (step.v === undefined) continue;
    const before = steps[index - 1];
    assert.equal(step.du, before.d[step.u]);
    assert.equal(step.dv, before.d[step.v]);
    assert.equal(step.sum, step.du + step.w);
    assert.equal(step.updated, step.dv > step.sum);
    const changed = step.updated && !step.check;
    for (const node of Object.keys(step.d)) {
      assert.equal(step.d[node], changed && node === step.v ? step.sum : before.d[node]);
      assert.equal(step.pi[node], changed && node === step.v ? step.u : before.pi[node]);
    }
  }
}

test("RELAX changes only its target and leaves equal and worse routes intact", () => {
  const steps = traceRelax(GRAPH_R, RELAX_ORDER, "s");
  checkRelaxations(steps);
  assert.deepEqual(Array.from(steps, step => step.d.b), [Infinity, Infinity, 7, 6, 6, 6, 6]);
  assert.equal(steps.at(-1).pi.c, "b");
});

test("Bellman-Ford matches the four passes in CLRS Figure 22.4", () => {
  const steps = traceBF(GRAPH_A, BF_ORDER_A, "s");
  checkRelaxations(steps);
  const checkpoints = [[6, Infinity, 7, Infinity], [6, 4, 7, 2], [2, 4, 7, 2], [2, 4, 7, -2]];
  checkpoints.forEach((distances, index) => {
    const pass = steps.filter(step => step.pass === index + 1);
    assert.deepEqual(Array.from(pass, step => [step.u, step.v]), Array.from(BF_ORDER_A, edge => Array.from(edge)));
    assert.deepEqual(["t", "x", "y", "z"].map(node => pass.at(-1).d[node]), distances);
  });
  assert.equal(steps.at(-1).result, true);
});

test("Bellman-Ford's final scan detects only reachable negative cycles and changes no estimates", () => {
  const steps = traceBF(GRAPH_NEG, BF_ORDER_NEG, "s");
  checkRelaxations(steps);
  assert.equal(steps.at(-1).result, false);
  const graph = { ...GRAPH_NEG, E: GRAPH_NEG.E.slice(1) };
  const disconnected = traceBF(graph, BF_ORDER_NEG.slice(1), "s");
  checkRelaxations(disconnected);
  assert.equal(disconnected.at(-1).result, true);
  assert.equal(disconnected.at(-1).d.b, Infinity);
});

test("DAG shortest paths sort before initialization and relax each outgoing edge once", () => {
  const steps = traceDAG(GRAPH_DAG, "s");
  const { topo } = steps[0];
  assert.equal(steps[0].d.s, undefined);
  assert.equal(steps[1].d.s, 0);
  checkRelaxations(steps);
  for (const [u, v] of GRAPH_DAG.E) {
    assert.ok(topo.indexOf(u) < topo.indexOf(v));
    assert.equal(steps.filter(step => step.u === u && step.v === v).length, 1);
  }
  assert.deepEqual(Object.values(steps.at(-1).d), [Infinity, 0, 2, 6, 5, 3]);
});

test("Dijkstra extracts the minimum and highlights a key decrease only for elements still in Q", () => {
  for (const graph of [GRAPH_DJ, GRAPH_FAIL]) {
    const steps = traceDijkstra(graph, "s");
    checkRelaxations(steps);
    for (const [index, step] of steps.entries()) {
      if (step.extract) {
        const { Q, d } = steps[index - 1];
        assert.equal(step.d[step.u], Math.min(...Q.map(node => d[node])));
        assert.equal(step.Q.includes(step.u), false);
        assert.ok(step.S.includes(step.u));
      }
      if (step.v !== undefined) {
        assert.ok(step.line.includes(11));
        assert.equal(step.line.includes(12), step.updated && step.Q.includes(step.v));
      }
    }
    assert.equal(steps.at(-1).Q.length, 0);
  }
  assert.deepEqual(Object.values(traceDijkstra(GRAPH_DJ, "s").at(-1).d), [0, 8, 9, 5, 7]);
  assert.equal(traceDijkstra(GRAPH_FAIL, "s").at(-1).d.c, 3);
});
