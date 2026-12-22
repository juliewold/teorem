import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import katex from "katex";

import { runtimeCards } from "../src/subjects/tdt4120/flashcards/tdt4120RuntimeCards.ts";
import { theoryCards } from "../src/subjects/tdt4120/flashcards/tdt4120TheoryCards.ts";
import { isRuntimeDrillCard } from "../src/services/study/flashcardDrill.ts";

test("theory cards have unique IDs, four different choices and valid math", () => {
  const ids = new Set([...runtimeCards, ...theoryCards].map(({ id }) => id));
  assert.equal(ids.size, runtimeCards.length + theoryCards.length);
  for (const card of theoryCards) {
    assert.equal(new Set([card.answer, ...card.distractors]).size, 4, card.slug);
    assert.ok(!["2a", "2b"].includes(card.lecture), card.slug);
    assert.equal(isRuntimeDrillCard({ ...card, multipleChoice: true, distractors: [...card.distractors] }), false);
    for (const text of [card.question, card.answer, card.explanation, ...card.distractors]) {
      assert.equal(text.split("$").length % 2, 1, `${card.slug}: ${text}`);
      for (const [, math] of text.matchAll(/\$([^$]+)\$/g)) katex.renderToString(math, { throwOnError: true });
    }
  }
});

test("the seed migration holds every theory card and only inserts", async () => {
  const sql = await readFile("database/history/migrations/20261208_tdt4120_theory_flashcards.sql", "utf8");
  for (const { id } of theoryCards) assert.ok(sql.includes(id), id);
  assert.ok(sql.includes("ON CONFLICT DO NOTHING"));
  assert.doesNotMatch(sql, /^\s*(UPDATE|DELETE|DROP|ALTER|TRUNCATE)\b/m);
});
