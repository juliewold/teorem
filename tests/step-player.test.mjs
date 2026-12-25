// The parts of the shared player that every algorithm relies on.
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server, StepPlayer, roundTargets, activeLines;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  const load = file => server.ssrLoadModule(`/src/components/lesson/StepPlayer/${file}`);
  [{ StepPlayer }, { roundTargets }, { activeLines }] = await Promise.all([load("StepPlayer.tsx"), load("rounds.ts"), load("../PseudocodeWindow/codeLines.ts")]);
});
after(() => server.close());

const steps = [{}, { start: true }, {}, {}, { start: true }, {}];
const rounds = { startsAt: step => Boolean(step.start) };
const render = props => renderToStaticMarkup(createElement(StepPlayer, { title: "Test", steps, figure: () => "figur", ...props }));

test("round jumps go to the closest start in each direction", () => {
  const targets = steps.map((_, current) => roundTargets(steps, rounds, current));
  assert.deepEqual(targets.map(({ next }) => next), [1, 4, 4, 4, null, null]);
  assert.deepEqual(targets.map(({ previous }) => previous), [0, 0, 1, 1, 1, 4]);
  assert.equal(roundTargets([{}, {}], rounds, 0), undefined);
});

test("the round buttons only appear in simulations with rounds", () => {
  assert.doesNotMatch(render({}), /runde/);
  assert.doesNotMatch(render({ steps: [{}, {}], rounds }), /runde/);
  assert.match(render({ rounds }), /disabled="">⤺ Forrige runde<.*>Neste runde ⤻/);
  assert.match(render({ rounds: { ...rounds, label: "k-runde" } }), /Neste k-runde ⤻/);
});

test("the last step can be marked as finished", () => {
  const explanation = finished => () => ({ heading: "Resultat", text: "", finished });
  assert.match(render({ explanation: explanation(true) }), /step-player-finished">Ferdig!<\/span>Resultat/);
  assert.doesNotMatch(render({ explanation: explanation(false) }), /Ferdig!/);
});

test("the answer to a test stands in the explanation", () => {
  const explanation = answer => () => ({ heading: "i > 0?", text: "", answer });
  assert.match(render({ explanation: explanation("Ja") }), /step-player-answer">Svar: Ja</);
  assert.doesNotMatch(render({ explanation: explanation("") }), /Svar:/);
});

test("a last step without its own line keeps the last line that ran", () => {
  const run = [{ line: ["1", "2"] }, { line: null }, { line: null, final: true }];
  assert.deepEqual(run.map(step => activeLines(run, step)), [["1", "2"], [], ["2"]]);
  assert.deepEqual(activeLines([{ line: "4", final: true }], { line: null }), []);
});

test("TDT4120 has no other step player", async () => {
  const root = new URL("../src/subjects/tdt4120/", import.meta.url);
  const files = (await readdir(root, { recursive: true })).filter(name => /\.tsx?$/.test(name));
  assert.ok(files.length > 100);
  const own = /useSteps|ReservertHoyde|data-sim=|⏮|⏭|Spill av|(?:◀|←) Forrige|Neste(?: \S+)? (?:▶|→)|setInterval|setTimeout/;
  const found = await Promise.all(files.map(async name => own.test(await readFile(new URL(name, root), "utf8")) && name));
  assert.deepEqual(found.filter(Boolean), []);
});
