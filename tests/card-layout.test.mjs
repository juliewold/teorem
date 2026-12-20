import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const load = async (path) => {
  const source = await readFile(path, "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
};

const { usesCentredLayout, CENTRED_TEXT_LENGTH } = await load(
  "src/components/flashcards/FlashcardPractice/cardLayout.ts",
);

const shortCard = {
  question: "Hva er en instans av et problem?",
  answer: "En konkret input til problemet.",
  distractors: ["Alle mulige outputs.", "Kjøretiden.", "Pseudokoden."],
  questionImagePath: null,
  answerImagePath: null,
  figureKey: null,
};

test("short cards without figures are centred", () => {
  assert.equal(usesCentredLayout(shortCard), true);
});

test("a long question or answer uses the flowing layout", () => {
  const long = "x".repeat(CENTRED_TEXT_LENGTH + 1);
  assert.equal(usesCentredLayout({ ...shortCard, question: long }), false);
  assert.equal(usesCentredLayout({ ...shortCard, answer: long }), false);
});

test("a long option uses the flowing layout", () => {
  const long = "y".repeat(CENTRED_TEXT_LENGTH + 1);
  assert.equal(usesCentredLayout({ ...shortCard, distractors: [long] }), false);
});

test("code uses the flowing layout", () => {
  assert.equal(usesCentredLayout({ ...shortCard, answer: "```\nfor i in x:\n  pass\n```" }), false);
});

test("a figure on either side uses the flowing layout", () => {
  assert.equal(usesCentredLayout({ ...shortCard, questionImagePath: "figur.png" }), false);
  assert.equal(usesCentredLayout({ ...shortCard, answerImagePath: "figur.png" }), false);
  assert.equal(usesCentredLayout({ ...shortCard, figureKey: "normal" }), false);
});

