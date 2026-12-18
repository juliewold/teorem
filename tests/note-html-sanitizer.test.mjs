import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import createDOMPurify from "dompurify";
import { JSDOM } from "jsdom";
import ts from "typescript";

const policyUrl = new URL("../src/components/notes/noteHtmlPolicy.ts", import.meta.url);

async function loadPolicy() {
  const source = await readFile(policyUrl, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mod = new vm.SourceTextModule(outputText);
  await mod.link(() => {});
  await mod.evaluate();
  return mod.namespace;
}

const { NOTE_HTML_PURIFY_CONFIG } = await loadPolicy();
const purify = createDOMPurify(new JSDOM("").window);
const clean = (html) => purify.sanitize(html, NOTE_HTML_PURIFY_CONFIG);
// Stored note HTML is parsed and re-serialised by the browser before sanitising
// (see PrivateNoteHtml), so fixtures are normalised the same way.
const dom = new JSDOM("");
const normal = (html) => {
  const template = dom.window.document.createElement("template");
  template.innerHTML = html;
  return template.innerHTML;
};

test("removes script elements and inline event handlers", () => {
  const out = clean('<p onclick="alert(1)">hei</p><script>alert(2)</script><img src="x" onerror="alert(3)">');
  assert.equal(out.includes("<script"), false);
  assert.equal(/onclick|onerror/i.test(out), false);
  assert.match(out, /<p>hei<\/p>/);
});

test("removes javascript: URLs from links and images", () => {
  const out = clean('<a href="javascript:alert(1)">klikk</a><img src="javascript:alert(2)">');
  assert.equal(/javascript:/i.test(out), false);
  assert.match(out, /klikk/);
});

test("removes iframe, object, embed and form elements", () => {
  const out = clean('<iframe src="https://example.invalid"></iframe><object data="x"></object><embed src="x"><form action="x"><input></form>');
  for (const tag of ["iframe", "object", "embed", "form"]) assert.equal(out.includes(`<${tag}`), false, tag);
});

test("keeps the markup the note editor writes", () => {
  const legitimate = [
    '<h2>Overskrift</h2>',
    '<p style="text-align: center">Midtstilt <strong>fet</strong> og <em>kursiv</em></p>',
    '<ul><li>punkt</li></ul><ol><li>nummer</li></ol>',
    '<pre><code class="language-python">print(1)</code></pre>',
    '<blockquote><p>sitat</p></blockquote>',
    '<div class="note-callout" data-callout-type="warning"><div class="note-callout-body"><p>obs</p></div></div>',
    '<span data-type="inline-math" data-latex="x^2">x^2</span>',
    '<span data-concept-id="c1" data-formula-concept-id="f1" class="concept-link">begrep</span>',
    '<span data-exam-kind="error" data-exam-explanation="forklaring">merknad</span>',
    '<table><tbody><tr><th colspan="2">A</th></tr><tr><td data-colwidth="120">B</td><td>C</td></tr></tbody></table>',
    '<img src="data:image/png;base64,iVBORw0KGgo=" alt="figur">',
    '<img data-storage-source="https://example.invalid/storage/v1/object/private/x.png" alt="lagret">',
  ];
  for (const html of legitimate) assert.equal(clean(normal(html)), normal(html), html);
});

test("keeps KaTeX markup and inline SVG used by figures", () => {
  const katex = '<span class="katex"><span class="katex-mathml"><math><semantics><mrow><mi>x</mi></mrow></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="mord mathnormal">x</span></span></span></span>';
  assert.equal(clean(normal(katex)), normal(katex));
  const svg = '<svg viewBox="0 0 10 10" width="10" height="10"><path d="M0 0L10 10" stroke="#000"/></svg>';
  assert.equal(clean(normal(svg)), normal(svg));
});

test("leaves real KaTeX output unchanged", async () => {
  const { default: katex } = await import("katex");
  for (const latex of ["\\frac{a}{b} + \\sqrt{x^2+1}", "\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}", "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}"]) {
    for (const displayMode of [false, true]) {
      const html = katex.renderToString(latex, { displayMode, throwOnError: false });
      assert.equal(clean(normal(html)), normal(html), latex);
    }
  }
});
