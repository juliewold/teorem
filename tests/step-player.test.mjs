// The parts of the shared player that every algorithm relies on.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server, StepPlayer, roundTargets;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  const load = file => server.ssrLoadModule(`/src/components/lesson/StepPlayer/${file}`);
  [{ StepPlayer }, { roundTargets }] = await Promise.all([load("StepPlayer.tsx"), load("rounds.ts")]);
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
