// Insertion-Sort in the TDT4120 library (src/subjects/tdt4120/bibliotek): the run, its explanations and how it is played.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server;
let lib;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  const folder = "/src/subjects/tdt4120/bibliotek/algoritmer/insertion-sort/";
  const files = ["kjoring.ts", "forklaring.ts", "pseudokode.ts", "Simulering.tsx"].map(file => folder + file);
  const shared = ["StepPlayer/simulationPresentation.ts", "PseudocodeWindow/PseudocodeWindow.tsx"].map(file => `/src/components/lesson/${file}`);
  lib = Object.assign({}, ...await Promise.all([...files, ...shared].map(file => server.ssrLoadModule(file))));
});
after(() => server.close());

test("every run ends sorted with the counts from the lecture", () => {
  // [array, steps, comparisons, while tests, moves]
  const cases = [
    [[3, 1, 4, 2], 26, 5, 6, 3], [[1, 2, 3, 4], 17, 3, 3, 0], [[4, 3, 2, 1], 35, 6, 9, 6], [[2, 2, 1, 2], 23, 4, 5, 2],
    [[1], 2, 0, 0, 0], [[6, 5, 4, 3, 2, 1], 72, 15, 20, 15], [[3, 1, 5, 2, 6, 4], 42, 9, 10, 5],
  ];
  for (const [values, length, comparisons, whileTests, moves] of cases) {
    const steps = lib.runInsertionSort(values);
    const last = steps.at(-1);
    assert.deepEqual(last.cells, values.toSorted((a, b) => a - b));
    assert.deepEqual([steps.length, last.comparisons, last.whileTests, last.moves], [length, comparisons, whileTests, moves], String(values));
  }
});

test("every step points at a line in the pseudocode, and a true test leads to the move", () => {
  const lines = new Set(lib.INSERTION_SORT_CODE.map(line => line.n));
  const steps = lib.runInsertionSort([3, 1, 4, 2]);
  for (const [index, step] of steps.entries()) {
    assert.ok(step.line === null || lines.has(step.line));
    if (step.action === "test") assert.equal(lib.nextLine(step)[0].n, steps[index + 1].line);
    const { heading, text } = lib.explainStep(step);
    assert.doesNotMatch(heading + text, /null|undefined/);
  }
});

test("equal values keep their order and are drawn as separate elements", () => {
  const steps = lib.runInsertionSort([2, 2, 1, 2]);
  assert.deepEqual(steps.at(-1).ids, [2, 0, 1, 3]);
  for (const { ids } of steps) {
    const present = ids.filter(id => id !== null);
    assert.equal(new Set(present).size, present.length);
  }
});

test("the simulation takes any array and follows the presentation of the page", () => {
  const html = (values, presentation) => {
    const simulation = createElement(lib.InsertionSortSimulation, { values });
    return renderToStaticMarkup(presentation ? createElement(lib.SimulationPresentation.Provider, { value: presentation }, simulation) : simulation);
  };
  assert.match(html(), /Steg 1\/26/);
  assert.match(html([5, 5, 1, 9, 9, 0]), /Steg 1\/\d+/);
  const compact = html(undefined, { showCode: false, showExplanation: false });
  assert.doesNotMatch(compact, /pseudocode-window|step-player-explanation/);
});

test("the pseudocode window marks the active line and the next jump, and leaves quoted text alone", () => {
  const lines = [{ hdr: true, t: "TEST(A)" }, { n: "1", t: 'if key > i error "key i"' }, { n: "2", ln: 7, t: "return A" }];
  const markup = renderToStaticMarkup(createElement(lib.PseudocodeWindow, { lines, active: [1], next: [{ n: "2", c: "ja" }] }));
  assert.match(markup, /is-active" data-active="true"><span class="pseudocode-window-number">1</);
  assert.match(markup, /is-true"><span class="pseudocode-window-number">7<.*→ sant/);
  assert.match(markup, /<span>&quot;key i&quot;<\/span>/);
});

test("a wrapped line of pseudocode continues inside its own indentation", () => {
  const lines = [{ n: "1", t: "for i = 2 to n" }, { n: "2", t: "    A[j + 1] = A[j]" }];
  const markup = renderToStaticMarkup(createElement(lib.PseudocodeWindow, { lines, active: ["2"] }));
  assert.deepEqual([...markup.matchAll(/--wrap-indent:(\d+)ch/g)].map(match => match[1]), ["2", "6"]);
  assert.match(markup, /is-active" data-active="true"><span class="pseudocode-window-number">2</);
});
