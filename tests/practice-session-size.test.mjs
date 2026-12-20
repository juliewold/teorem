// Offline checks that the count shown before a practice session matches the session; no Supabase or network access.
import assert from "node:assert/strict";
import test from "node:test";

import { practiceSessionSize } from "../src/services/study/practiceSessionSize.ts";

const card = (id, slug, answer = "theory") => ({
  id, slug, question: "Spørsmål", answer, multipleChoice: false, distractors: [],
});
const runtime = (id, slug) => card(id, `runtime-${slug}`, "$\\Theta(n \\lg n)$");

const cards = [
  runtime("d1", "dijkstra-binary"),
  runtime("d2", "dijkstra-binary-reachable"),
  runtime("d3", "dijkstra-fibonacci"),
  runtime("p1", "prim-binary"),
  card("t1", "theory-one"),
  card("t2", "theory-two"),
];

test("plain subjects count cards, and the length caps the session", () => {
  assert.deepEqual(practiceSessionSize(cards, { drill: false, category: "mixed", length: "all" }), { items: 6, selectedCards: 6 });
  assert.deepEqual(practiceSessionSize(cards, { drill: false, category: "mixed", length: 10 }), { items: 6, selectedCards: 6 });
  assert.deepEqual(practiceSessionSize(cards, { drill: false, category: "mixed", length: 4 }), { items: 4, selectedCards: 6 });
});

test("drill subjects count units, not cards, and the length caps the units", () => {
  // Three dijkstra cards form one unit and the prim card is a second one, next to the two theory cards.
  assert.deepEqual(practiceSessionSize(cards, { drill: true, category: "mixed", length: "all" }), { items: 4, selectedCards: 6 });
  assert.deepEqual(practiceSessionSize(cards, { drill: true, category: "mixed", length: 2 }), { items: 2, selectedCards: 6 });
  assert.deepEqual(practiceSessionSize(cards, { drill: true, category: "runtime", length: "all" }), { items: 2, selectedCards: 6 });
});

test("an empty selection gives an empty session", () => {
  assert.deepEqual(practiceSessionSize([], { drill: true, category: "mixed", length: 20 }), { items: 0, selectedCards: 0 });
});
