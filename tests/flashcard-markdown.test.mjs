import assert from "node:assert/strict";
import test from "node:test";

import {
  hasListSyntax,
  parseBlocks,
  parseInline,
  protectMath,
  splitPlaceholders,
} from "../src/components/common/RichText/richTextParser.ts";

// Renders the parsed tree to a comparable string: **x** -> <b>x</b>, *x* -> <i>x</i>.
const show = (nodes, math) =>
  nodes
    .map((node) => {
      if (node.type === "text") return node.value.replace(/\uE000(\d+)\uE001/g, (_, index) => math[Number(index)]);
      const tag = node.type === "strong" ? "b" : "i";
      return `<${tag}>${show(node.children, math)}</${tag}>`;
    })
    .join("");

const inline = (text) => {
  const { text: protectedText, math } = protectMath(text);
  return show(parseInline(protectedText), math);
};

test("bold and italic use standard Markdown markers", () => {
  assert.equal(inline("Dette er **viktig** og *kursiv*."), "Dette er <b>viktig</b> og <i>kursiv</i>.");
  assert.equal(inline("__fet__ og _kursiv_"), "<b>fet</b> og <i>kursiv</i>");
  assert.equal(inline("***tre***"), "***tre***");
});

test("bold can contain italic and the other way round", () => {
  assert.equal(inline("**a *b* c**"), "<b>a <i>b</i> c</b>");
  assert.equal(inline("*a **b** c*"), "<i>a <b>b</b> c</i>");
});

test("markers without a word boundary stay literal", () => {
  assert.equal(inline("n * m * k"), "n * m * k");
  assert.equal(inline("O(n*log n) og m*k"), "O(n*log n) og m*k");
  assert.equal(inline("snake_case_navn"), "snake_case_navn");
  assert.equal(inline("** tomt **"), "** tomt **");
});

test("unclosed markers are kept as written", () => {
  assert.equal(inline("**åpen"), "**åpen");
  assert.equal(inline("en *åpen"), "en *åpen");
});

test("formulas are never read as Markdown", () => {
  assert.equal(inline("Verdi $a*b*c$ her"), "Verdi $a*b*c$ her");
  assert.equal(inline("**$x_1*x_2$**"), "<b>$x_1*x_2$</b>");
  assert.equal(inline("$$\na_1 * b_1 * c\n$$"), "$$\na_1 * b_1 * c\n$$");
});

test("formula placeholders keep their order for rendering", () => {
  const { text, math } = protectMath("Først $x$, så **$y$** til slutt $$z$$.");
  assert.deepEqual(math, ["$x$", "$y$", "$$z$$"]);
  const parts = splitPlaceholders(text);
  assert.deepEqual(
    parts.filter((part) => part.kind === "math").map((part) => part.index),
    [0, 1, 2],
  );
});

test("lists are detected, ordered and unordered", () => {
  const blocks = parseBlocks(protectMath("Intro\n- første\n- andre\n\n1. steg én\n2. steg to").text);
  assert.deepEqual(blocks, [
    { type: "paragraph", text: "Intro" },
    { type: "list", ordered: false, start: 1, items: ["første", "andre"] },
    { type: "list", ordered: true, start: 1, items: ["steg én", "steg to"] },
  ]);
});

test("ordered lists keep their first number", () => {
  const [block] = parseBlocks("3. tredje\n4. fjerde");
  assert.equal(block.type, "list");
  assert.equal(block.start, 3);
});

test("a single star or dash without a space is not a list", () => {
  assert.equal(hasListSyntax("*kursiv* tekst"), false);
  assert.equal(hasListSyntax("-1 er et tall"), false);
  assert.equal(hasListSyntax("- punkt"), true);
});

test("a formula that spans lines does not start a list", () => {
  const source = "$$\n- x\n$$";
  assert.equal(hasListSyntax(source), false);
  assert.deepEqual(parseBlocks(protectMath(source).text).map((block) => block.type), ["paragraph"]);
});

test("plain text without Markdown keeps its line structure", () => {
  const blocks = parseBlocks("Steg 1\nSteg 2\n\nSteg 3");
  assert.deepEqual(blocks, [
    { type: "paragraph", text: "Steg 1\nSteg 2" },
    { type: "paragraph", text: "Steg 3" },
  ]);
});
