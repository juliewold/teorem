// The text formats used in lessons, lectures, flashcards and exams, and the HTML they must give.
// Rewriting a renderer is safe as long as these stay the same.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { after, before, test } from "node:test";

import { createElement, Fragment } from "react";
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
  const load = path => server.ssrLoadModule(`/src/components/${path}`);
  lib = Object.assign({}, ...await Promise.all([
    "common/RichText/RichText.tsx", "common/MathText/Latex.tsx", "lesson/teachingText.tsx", "lesson/TeX.tsx",
    "lesson/ValueBox.tsx", "lesson/pseudocode.tsx", "lesson/notation.tsx",
  ].map(load)));
});
after(() => server.close());

const html = node => renderToStaticMarkup(createElement(Fragment, null, node));
const rich = (text, props) => html(createElement(lib.RichText, props, text));
const formulas = markup => [...markup.matchAll(/<annotation encoding="application\/x-tex">(.*?)<\/annotation>/g)].map(match => match[1]);

test("lesson text: bold, formulas and code", () => {
  assert.equal(rich("**fet** og `kode`", { code: true }), "<strong>fet</strong> og <code>kode</code>");
  const nested = html(createElement(lib.RichText, { code: true }, "**Varians $\\sigma^2$** og `a*b*c` og $x_1$"));
  assert.match(nested, /^<strong>Varians .*<\/strong> og <code>a\*b\*c<\/code> og /);
  assert.deepEqual(formulas(nested), ["\\sigma^2", "x_1"]);
});

test("flashcard text keeps backticks and reads lists", () => {
  assert.equal(rich("`kode` og *kursiv*"), "`kode` og <em>kursiv</em>");
  assert.equal(rich("- en\n- to", { mode: "block" }), '<ul class="rich-list"><li>en</li><li>to</li></ul>');
  assert.equal(rich("a\nb", { mode: "block" }), '<span class="rich-p">a<br/>b</span>');
});

test("teaching text: colours, value boxes, formulas and subscripts", () => {
  assert.equal(html(lib.rt("Flytt [[green:elementet]] mot høyre")), 'Flytt <span class="c-green">elementet</span> mot høyre');
  assert.equal(html(lib.rt("[[green:D = [0 3; 1 0]]]")), '<span class="c-green">D = [0 3; 1 0]</span>');
  assert.equal(html(lib.rt("{{cmp:5}} > {{key:4}}")), '<span class="vb r-cmp">5</span> &gt; <span class="vb r-key">4</span>');
  assert.equal(html(lib.rt("vekten w_i og G^T")), "vekten <span>w<sub>i</sub></span> og <span>G<sup>T</sup></span>");
  assert.equal(html(lib.rt("d(k)_ij")), "<span>d<sup>(k)</sup><sub>ij</sub></span>");
  const mixed = html(lib.rt("Tid $\\Theta(n)$ og [[blue:$n^2$ steg]]"));
  assert.match(mixed, /^Tid <span class="tex">.*<\/span> og <span class="c-blue"><span class="tex">.* steg<\/span>$/);
  assert.deepEqual(formulas(mixed), ["\\Theta(n)", "n^2"]);
  const element = createElement("b", null, "x");
  assert.equal(lib.rt(element), element, "ready-made elements pass through");
});

test("value box: an array element keeps the array colour", () => {
  assert.equal(html(createElement(lib.VB, { role: "key" }, "A[i]")), '<span class="vb r-key"><span class="c-teal">A</span>[i]</span>');
  assert.equal(html(createElement(lib.VB, null, "7")), '<span class="vb r-plain">7</span>');
});

test("pseudocode: keywords, variables, comments and a local palette", () => {
  assert.equal(html(lib.colorPseudo("for j = 2 to n // ytre")),
    '<span class="pk">for</span><span> </span><span class="v-j">j</span><span> = 2 </span><span class="pk">to</span><span> </span><span class="v-n">n</span><span> </span><span class="pcom">// ytre</span>');
  assert.equal(html(lib.colorPseudo("x.key", undefined)), "<span>x.key</span>");
  assert.equal(html(lib.colorPseudo("while u or v", { u: "own" })),
    '<span class="pk">while</span><span> </span><span class="own">u</span><span> </span><span class="pk">or</span><span> v</span>');
});

test("formulas: block and inline, and colours written for MathJax", () => {
  assert.match(html(createElement(lib.TeX, { s: "x", block: true })), /^<span class="tex-block"><span class="katex-display">/);
  assert.match(html(createElement(lib.TeX, { s: "\\textcolor[rgb]{1,0,0}{x}" })), /color:#ff0000/);
  assert.match(html(createElement(lib.Latex, { latex: "x" })), /katex-display/);
  assert.doesNotMatch(html(createElement(lib.Latex, { latex: "x", display: false })), /katex-display/);
  assert.match(html(createElement(lib.TeX, { s: "\\frac{" })), /katex-error/, "invalid LaTeX is shown, not thrown");
});

test("every formula in the TMA4240 lessons is valid", async () => {
  const folder = "src/subjects/tma4240/lessons/";
  let checked = 0;
  const visit = (value, key) => {
    if (typeof value === "string") {
      const node = key === "latex" ? createElement(lib.Latex, { latex: value }) : createElement(lib.RichText, { code: true }, value);
      const markup = html(node);
      checked += formulas(markup).length;
      assert.ok(!markup.includes("katex-error"), value);
    } else if (Array.isArray(value)) value.forEach(item => visit(item, key));
    else if (value && typeof value === "object") Object.entries(value).forEach(([name, item]) => visit(item, name));
  };
  for (const name of readdirSync(folder).filter(file => file.endsWith(".ts"))) visit(await server.ssrLoadModule(`/${folder}${name}`), "");
  assert.ok(checked > 500, `only ${checked} formulas were checked`);
});
