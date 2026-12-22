import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import katex from "katex";

import { tdt4160Cards } from "../src/subjects/tdt4160/flashcards/tdt4160Cards.ts";
import { buildFlashcardFields, emptyForm } from "../src/hooks/admin/flashcardFormLogic.ts";
import { buildRenewalSql, cardId, MIGRATION_PATH } from "../scripts/tdt4160-flashcard-seed.mjs";

const TEMAER = [
  "Introduksjon og ytelse",
  "Instruksjonssett",
  "Enkeltsykelprosessor",
  "Flersykelprosessor",
  "Samlebåndsprosessorer",
  "Minnesystemet",
  "Parallelle datamaskiner",
];

const registrySource = await readFile("src/subjects/tdt4160/flashcards/tdt4160FigureRegistry.ts", "utf8");
const FIGURE_KEYS = new Set([...registrySource.matchAll(/"(t4160-[^"]+)":/g)].map(([, key]) => key));

test("every TDT4160 card has a unique slug and ID and belongs to a known tema", () => {
  const slugs = new Set(tdt4160Cards.map((card) => card.slug));
  assert.equal(slugs.size, tdt4160Cards.length, "duplicate slug");
  const ids = new Set(tdt4160Cards.map((card) => cardId(card.slug)));
  assert.equal(ids.size, tdt4160Cards.length, "duplicate ID");
  for (const card of tdt4160Cards) {
    assert.ok(TEMAER.includes(card.topic), `${card.slug}: unknown tema ${card.topic}`);
    assert.ok(card.subtopic.trim().length > 0, `${card.slug}: missing undertema`);
  }
});

test("multiple-choice cards have three different wrong answers that differ from the right one", () => {
  for (const card of tdt4160Cards.filter((item) => item.distractors)) {
    assert.equal(card.distractors.length, 3, card.slug);
    assert.equal(new Set([card.answer, ...card.distractors]).size, 4, `${card.slug}: duplicate choice`);
  }
});

test("math in questions, answers, explanations and choices is balanced and renders", () => {
  for (const card of tdt4160Cards) {
    for (const text of [card.question, card.answer, card.explanation ?? "", ...(card.distractors ?? [])]) {
      assert.equal(text.split("$").length % 2, 1, `${card.slug}: unbalanced $ in ${text}`);
      for (const [, math] of text.matchAll(/\$([^$]+)\$/g)) {
        katex.renderToString(math, { throwOnError: true });
      }
    }
  }
});

test("every figure key on a card exists in the figure registry", () => {
  const withFigure = tdt4160Cards.filter((card) => card.figureKey);
  assert.ok(withFigure.length > 0);
  for (const card of withFigure) {
    assert.ok(FIGURE_KEYS.has(card.figureKey), `${card.slug}: unknown figure ${card.figureKey}`);
  }
});

test("the registry has at least twenty figure keys", () => {
  assert.ok(FIGURE_KEYS.size >= 20, `only ${FIGURE_KEYS.size} keys found`);
});

test("the committed migration matches the card source", async () => {
  const committed = await readFile(MIGRATION_PATH, "utf8");
  assert.equal(committed, buildRenewalSql(), "run node scripts/tdt4160-flashcard-seed.mjs");
});

test("the renewal migration updates by slug, keeps IDs and stops before deleting cards with progress", async () => {
  const sql = await readFile(MIGRATION_PATH, "utf8");
  assert.match(sql, /UPDATE public\.flashcards f/, "existing cards are updated, not replaced");
  assert.match(sql, /f\.slug = c\.slug/, "cards are matched by slug, so IDs and progress are kept");
  assert.match(sql, /flashcard_progress/, "deletion must check for progress first");
  assert.match(sql, /RAISE EXCEPTION 'TDT4160 flashcard renewal: % progress rows/);
  assert.match(sql, /RAISE EXCEPTION 'TDT4160 flashcard renewal: % tema\/undertema missing/, "missing tema must stop the migration");
  assert.match(sql, /standard_conforming_strings = on/);
  assert.match(sql, new RegExp(`expected ${tdt4160Cards.length} cards`), "the final count must match the source");
});

test("the bank contains no calculation tasks", () => {
  for (const card of tdt4160Cards) {
    assert.doesNotMatch(card.question, /regn ut|beregn |utled/i, `${card.slug}: calculation or derivation`);
  }
});

test("the admin keeps the figure key when a card is saved", async () => {
  const fields = await buildFlashcardFields(
    { ...emptyForm(), subtopicId: "sub", question: "Spørsmål?", answer: "Svar.", figureKey: "t4160-logikk:mux" },
    async () => ({ path: "unused" }),
  );
  assert.equal(fields.figureKey, "t4160-logikk:mux");
  const none = await buildFlashcardFields({ ...emptyForm(), subtopicId: "sub", question: "q", answer: "a" }, async () => ({ path: "x" }));
  assert.equal(none.figureKey, null);
});
