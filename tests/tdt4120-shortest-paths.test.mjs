// Shortest paths from one node in the TDT4120 library: the runs, and how the simulation of Dijkstra is played.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  configFile: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/" + path);

const algorithm = (name, ...files) => Promise.all(files.map(file => load(`bibliotek/algoritmer/${name}/${file}.ts`))).then(parts => Object.assign({}, ...parts));
const { runRelaxations, RELAX_EXAMPLE } = await algorithm("relax", "kjoring", "eksempler");
const { runBellmanFord, BELLMAN_FORD_EXAMPLE, NEGATIVE_CYCLE_EXAMPLE } = await algorithm("bellman-ford", "kjoring", "eksempler");
const { runDagShortestPaths, DAG_EXAMPLE } = await algorithm("dag-shortest-paths", "kjoring", "eksempler");
const { runPrintPath } = await algorithm("print-path", "kjoring");
const dijkstra = Object.assign({}, ...await Promise.all(
  ["kjoring.ts", "forklaring.ts", "eksempler.ts", "pseudokode.ts", "Simulering.tsx"].map(file => load("bibliotek/algoritmer/dijkstra/" + file))));
const { DIJKSTRA_CODE, DIJKSTRA_EXAMPLE, NEGATIVE_EDGE_EXAMPLE, DijkstraSimulation, explainStep, runDijkstra } = dijkstra;

function checkRelaxations(steps) {
  for (const [index, { d, pi, relaxed, action }] of steps.entries()) {
    if (!relaxed) continue;
    const { u, v, w, du, dv, sum, updated } = relaxed, before = steps[index - 1];
    assert.equal(du, before.d[u]);
    assert.equal(dv, before.d[v]);
    assert.equal(sum, du + w);
    assert.equal(updated, dv > sum);
    const changed = updated && action !== "check" && action !== "return-false";
    assert.deepEqual(d, changed ? { ...before.d, [v]: sum } : before.d);
    assert.deepEqual(pi, changed ? { ...before.pi, [v]: u } : before.pi);
  }
}

test("RELAX changes only its target and leaves equal and worse routes intact", () => {
  const steps = runRelaxations(RELAX_EXAMPLE.graph, RELAX_EXAMPLE.source, RELAX_EXAMPLE.order);
  checkRelaxations(steps);
  assert.deepEqual(steps.map(step => step.d.b), [Infinity, Infinity, 7, 6, 6, 6, 6]);
  assert.equal(steps.at(-1).pi.c, "b");
});

test("Bellman-Ford matches the four passes in CLRS Figure 22.4", () => {
  const { graph, source, order } = BELLMAN_FORD_EXAMPLE;
  const steps = runBellmanFord(graph, source, order);
  checkRelaxations(steps);
  const checkpoints = [[6, Infinity, 7, Infinity], [6, 4, 7, 2], [2, 4, 7, 2], [2, 4, 7, -2]];
  checkpoints.forEach((distances, index) => {
    const round = steps.filter(step => step.round === index + 1);
    assert.deepEqual(round.map(({ relaxed }) => [relaxed.u, relaxed.v]), order);
    assert.deepEqual(["t", "x", "y", "z"].map(node => round.at(-1).d[node]), distances);
  });
  assert.equal(steps.at(-1).action, "return-true");
});

test("Bellman-Ford's final scan detects only reachable negative cycles and changes no estimates", () => {
  const { graph, source, order } = NEGATIVE_CYCLE_EXAMPLE;
  const steps = runBellmanFord(graph, source, order);
  checkRelaxations(steps);
  assert.equal(steps.at(-1).action, "return-false");
  const disconnected = runBellmanFord({ ...graph, E: graph.E.slice(1) }, source);
  checkRelaxations(disconnected);
  assert.equal(disconnected.at(-1).action, "return-true");
  assert.equal(disconnected.at(-1).d.b, Infinity);
});

test("DAG shortest paths sort before initialization and relax each outgoing edge once", () => {
  const { graph, source } = DAG_EXAMPLE;
  const steps = runDagShortestPaths(graph, source);
  const { order } = steps[0];
  assert.equal(steps[0].d.s, undefined);
  assert.equal(steps[1].d.s, 0);
  checkRelaxations(steps);
  for (const [u, v] of graph.E) {
    assert.ok(order.indexOf(u) < order.indexOf(v));
    assert.equal(steps.filter(({ relaxed }) => relaxed?.u === u && relaxed.v === v).length, 1);
  }
  assert.deepEqual(Object.values(steps.at(-1).d), [Infinity, 0, 2, 6, 5, 3]);
});

test("PRINT-PATH follows π back and prints forwards, and says when there is no path", () => {
  const pi = { s: null, a: "s", b: "a", x: null };
  assert.deepEqual(runPrintPath(pi, "s", "b").at(-1).output, ["s", "a", "b"]);
  assert.deepEqual(runPrintPath(pi, "s", "s").at(-1).output, ["s"]);
  assert.deepEqual(runPrintPath(pi, "s", "x").map(step => step.action), ["missing"]);
});

test("Dijkstra extracts the minimum and highlights a key decrease only for elements still in Q", () => {
  for (const { graph, source } of [DIJKSTRA_EXAMPLE, NEGATIVE_EDGE_EXAMPLE]) {
    const steps = runDijkstra(graph, source);
    checkRelaxations(steps);
    for (const [index, step] of steps.entries()) {
      if (step.action === "extract-min") {
        const { Q, d } = steps[index - 1];
        assert.equal(step.d[step.u], Math.min(...Q.map(node => d[node])));
        assert.equal(step.Q.includes(step.u), false);
        assert.ok(step.S.includes(step.u));
      }
      if (step.action === "relax") {
        assert.ok(step.lines.includes("11"));
        assert.equal(step.lines.includes("12"), step.relaxed.updated && step.Q.includes(step.relaxed.v));
      }
    }
    assert.equal(steps.at(-1).Q.length, 0);
  }
  assert.deepEqual(Object.values(runDijkstra(DIJKSTRA_EXAMPLE.graph, "s").at(-1).d), [0, 8, 9, 5, 7]);
  assert.equal(runDijkstra(NEGATIVE_EDGE_EXAMPLE.graph, "s").at(-1).d.c, 3);
});

// Another source, equal distances, and a node that cannot be reached.
const OTHER_EXAMPLE = {
  title: "Test", source: "a",
  graph: {
    V: ["a", "b", "c", "x"], E: [["a", "b", 2], ["a", "c", 2], ["b", "c", 0], ["x", "a", 1]],
    pos: { a: [40, 40], b: [160, 40], c: [160, 160], x: [40, 160] },
  },
};

test("Dijkstra runs on any graph, also with nodes that cannot be reached", () => {
  const last = runDijkstra(OTHER_EXAMPLE.graph, "a").at(-1);
  assert.deepEqual(last.d, { a: 0, b: 2, c: 2, x: Infinity });
  assert.deepEqual(last.S, ["a", "b", "c", "x"]);
  assert.equal(last.pi.c, "a");
});

test("every step of Dijkstra points at lines in the pseudocode and has an explanation", () => {
  const lines = new Set(DIJKSTRA_CODE.map(line => line.n));
  for (const example of [DIJKSTRA_EXAMPLE, NEGATIVE_EDGE_EXAMPLE, OTHER_EXAMPLE]) {
    for (const step of runDijkstra(example.graph, example.source)) {
      assert.ok(step.lines.every(line => lines.has(line)));
      const { heading, text } = explainStep(step, example);
      assert.ok(heading && text);
      assert.doesNotMatch(heading + text, /null|undefined|NaN|Infinity/);
    }
  }
  const extracted = example => explainStep(runDijkstra(example.graph, example.source).find(step => step.action === "extract-min"), example).text;
  assert.match(extracted(DIJKSTRA_EXAMPLE), /riktig nå/);
  assert.doesNotMatch(extracted(NEGATIVE_EDGE_EXAMPLE), /riktig nå/);
});

test("the simulation of Dijkstra shows its phase and Q, and follows the presentation of the page", async () => {
  const { SimulationPresentation } = await server.ssrLoadModule("/src/components/lesson/StepPlayer/simulationPresentation.ts");
  const html = (props, presentation = { showCode: true, showExplanation: true }) => renderToStaticMarkup(
    createElement(SimulationPresentation.Provider, { value: presentation }, createElement(DijkstraSimulation, props)));
  assert.match(html(), /Steg 1\/19.*step-player-phase">Initialisering.*Q \(minst d først\).*S \(ferdige\)/s);
  assert.match(html({ example: NEGATIVE_EDGE_EXAMPLE }), /S \(tatt ut\)/);
  assert.match(html({ example: OTHER_EXAMPLE }), /Steg 1\/\d+/);
  assert.doesNotMatch(html({}, { showCode: false, showExplanation: false }), /pseudocode-window|step-player-explanation/);
});
