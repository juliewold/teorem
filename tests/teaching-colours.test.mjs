// Colours in teaching content must stay readable in both themes (docs/standarder/design-tokens.md, «Farger i undervisningen»).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server, tex, mathText, lec3, spanningTrees, allPairs, maximumFlow, clock, roles, player;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  const load = path => server.ssrLoadModule(`/src/${path}`);
  [tex, mathText, lec3, spanningTrees, allPairs, maximumFlow, clock, roles, player] = await Promise.all([
    "components/lesson/TeX.tsx",
    "components/common/MathText/texToHtml.ts",
    "subjects/tdt4120/lectures/forelesning-03/lec3-splitt-og-hersk-farger.tsx",
    "subjects/tdt4120/bibliotek/spenntraer/tekst.tsx",
    "subjects/tdt4120/bibliotek/korteste-vei-alle-par/farger.ts",
    "subjects/tdt4120/bibliotek/maksimal-flyt/farger.ts",
    "subjects/tdt4160/lectures/shared/klokkesyklus.tsx",
    "subjects/tdt4160/lectures/forelesning-03/lec3-farger.ts",
    "components/lesson/StepPlayer/StepPlayer.tsx",
  ].map(load));
});
after(() => server.close());

const html = (type, props) => renderToStaticMarkup(createElement(type, props));
const luminance = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

test("a formula colour becomes a CSS variable with the light colour as its fallback", () => {
  const name = mathText.formulaColour("--v-test", "#123456");
  assert.match(name, /^[a-z]+$/, "KaTeX only accepts letters in a colour name");
  assert.equal(mathText.formulaColour("--v-test", "#123456"), name, "the same colour keeps its name");
  const markup = mathText.texToHtml(`\\textcolor{${name}}{x}`);
  assert.ok(markup.includes("color:var(--v-test, #123456)"));
  assert.ok(!markup.includes(`color:${name}`));
  assert.ok(!markup.includes("katex-error"));
});

test("unregistered colour names and plain hex colours are left alone", () => {
  assert.ok(mathText.texToHtml("\\textcolor{temafargejjj}{x}").includes("color:temafargejjj"));
  assert.ok(mathText.texToHtml("\\textcolor{#123456}{x}").includes("color:#123456"));
});

test("many formula colours keep separate values", () => {
  const names = Array.from({ length: 25 }, (_, i) => mathText.formulaColour(`--v-many-${i}`, "#000000"));
  assert.equal(new Set(names).size, 25);
  names.forEach((name, i) => assert.ok(mathText.texToHtml(`\\color{${name}}{x}`).includes(`var(--v-many-${i}, `)));
});

test("the symbols in the master theorem and in lectures 11 and 12 follow the theme", () => {
  assert.ok(html(tex.TeX, { s: lec3.mc("k", "k") }).includes("color:var(--v-p, #92400e)"));
  const markup = mathText.texToHtml(allPairs.colourFormula("d_{ij} + \\pi"));
  for (const role of ["d", "i", "j", "pi"]) assert.ok(markup.includes(`color:var(--c11-${role}, `), role);
  const flow = mathText.texToHtml(maximumFlow.colourFormula("c_f(u, v) = c(u, v) - f(u, v)"));
  for (const role of ["cf", "c", "f"]) assert.ok(flow.includes(`color:var(--c12-${role}, `), role);
  assert.ok(!/style="color:#/.test(markup + flow), "no fixed colours in formulas");
});

test("lecture 9 uses theme colours on the page and turns them off in the yellow box", async () => {
  const css = await readFile(new URL("../src/components/lecture/forelesninger.css", import.meta.url), "utf8");
  const page = renderToStaticMarkup(createElement("p", null, spanningTrees.stepText("Grafen: 5 noder. key og rank")));
  assert.ok(page.includes("var(--theme-text, #1c1917)"), "neutral numbers follow the theme");
  const light = [...css.matchAll(/\.fl-root \.lys-flate \{([^}]*)\}/g)].map(match => match[1]).join("");
  for (const [, name] of page.matchAll(/var\((--theme-[\w-]+), #/g)) assert.ok(light.includes(`${name}: initial;`), name);
  const dark = css.match(/:root\[data-theme="dark"\] \.fl-root \{\s*--v-i[^}]*\}/)[0];
  for (const [, name] of dark.matchAll(/(--theme-v-[\w]+):/g)) assert.ok(light.includes(`${name}: initial;`), name);
  for (const [, name] of dark.matchAll(/(--v-[\w]+):/g)) assert.match(light, new RegExp(`${name}: #`), `${name} has its light value in the box`);
  const box = { title: "t", steps: [{}], figure: () => null, explanation: () => ({ heading: "u", text: "v" }) };
  assert.match(html(player.StepPlayer, box), /class="step-player-explanation lys-flate"/);
});

test("the pipeline overview sets text colours that the stylesheet cannot override", () => {
  const rader = [
    { navn: "I1", tekst: "lw x1, 0(x2)", k: 0, celler: ["I", "D", "E", "M", "W"].map((s, i) => ({ c: i + 1, s })) },
    { navn: "I2", tekst: "add x3, x1, x4", k: 1, celler: [{ c: 2, s: "I" }, { c: 3, s: "F" }, { c: 4, s: "F" }] },
  ];
  const markup = html(clock.Klokkeoversikt, { rader, sykler: 5, aktiv: 3, tittel: "Test" });
  const cell = text => [...markup.matchAll(new RegExp(`<text[^>]*style="fill:([^"]*)"[^>]*>${text}</text>`, "g"))].map(m => m[1]);
  assert.deepEqual(["IF", "ID", "EX", "MEM", "WB"].map(t => cell(t)[0]),
    ["opcode", "rs1", "funct3", "minne", "rd"].map(r => `var(--f3-${r}-tekst)`));
  assert.deepEqual(cell("tømt"), ["#991b1b", "var(--theme-danger-text, #b91c1c)"], "dark red on the light active column, theme red elsewhere");
  assert.deepEqual(cell("3"), ["var(--f3-pc-tekst)"], "the active cycle number stands on a light column");
});

test("text on pastel is readable for every role", () => {
  for (const [role, colour] of Object.entries(roles.F3_FARGER)) {
    assert.ok(contrast(colour.tekst, colour.bg) >= 4.5, `${role}: text`);
    assert.ok(contrast(roles.F3_FARGER.minne.c, colour.bg) >= 4.5, `${role}: muted text`);
    assert.ok(contrast("#1c1917", colour.bg) >= 4.5, `${role}: neutral text`);
    assert.ok(contrast(colour.mSide, "#2b2636") >= 4.5, `${role}: on the page in the dark theme`);
  }
});
