import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import katex from "katex";
import { runtimeCards } from "../src/components/flashcards/Tdt4120LearningAids/runtimeCards.ts";
import { theoryCards } from "../src/data/flashcards/tdt4120TheoryCards.ts";

import { activeTdt4120CardIds, isActiveFlashcard, runtimeStudyPlan } from "../src/data/flashcards/tdt4120StudyPlan.ts";

test("2026 practice excludes support cards without removing legacy IDs", () => {
  const legacy = new Set(runtimeCards.map(({ id }) => id));
  const support = runtimeStudyPlan.filter(([, lecture]) => lecture === "2a" || lecture === "2b");
  assert.equal(support.length, 27);
  for (const [id] of support) {
    assert.ok(legacy.has(id));
    assert.equal(isActiveFlashcard("tdt4120", id), false);
    assert.equal(isActiveFlashcard("tma4240", id), true);
  }
  assert.equal(new Set(activeTdt4120CardIds).size, 131 + theoryCards.length);
  for (const slug of ["partition-around", "heap-selection-sort", "all-pairs-bfs", "ford-fulkerson-rational", "subset-sum-table", "bst-height-search", "rooted-tree-children", "knapsack-reconstruct", "dfs-stack", "bfs-list-best"]) {
    const card = runtimeCards.find(card => card.slug === `runtime-${slug}`);
    assert.ok(card, slug);
    assert.equal(isActiveFlashcard("tdt4120", card.id), true, slug);
  }
  const theory = new Set(theoryCards.map(({ id }) => id));
  assert.ok(activeTdt4120CardIds.every(id => legacy.has(id) || theory.has(id)));
});

test("runtime learning content uses stable, unique card identities", () => {
  assert.equal(runtimeCards.length, 166);
  for (const field of ["id", "slug", "question"]) {
    assert.equal(new Set(runtimeCards.map((card) => card[field])).size, 166);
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

test("cards created in flashcard admin are available without a code change", () => {
  assert.equal(isActiveFlashcard("tdt4120", "00000000-0000-4000-8000-000000000001"), true);
});
