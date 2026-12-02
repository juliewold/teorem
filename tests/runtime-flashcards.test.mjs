import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import katex from "katex";
import { runtimeCards } from "../src/components/flashcards/Tdt4120LearningAids/runtimeCards.ts";

test("runtime learning content keeps the 157 existing card identities", () => {
  assert.equal(runtimeCards.length, 157);
  for (const field of ["id", "slug", "question"]) {
    assert.equal(new Set(runtimeCards.map((card) => card[field])).size, 157);
  }

  for (const card of runtimeCards) {
    const originalId = createHash("md5").update(`tdt4120:${card.slug}`).digest("hex");
    assert.equal(card.id.replaceAll("-", ""), originalId, card.slug);
  }
});

test("each runtime card has a worked example and valid math", () => {
  for (const card of runtimeCards) {
    assert.equal(card.steps.length, 2, card.slug);
    assert.ok(card.example && card.caption && card.work && card.steps.every(Boolean), card.slug);
    const fields = [card.question, card.answer, card.caption, ...card.steps, card.work];

    for (const field of fields) {
      for (const [, formula] of field.matchAll(/\$([^$]+)\$/g)) {
        assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true, strict: "error" }), card.slug);
      }
    }
  }
});
