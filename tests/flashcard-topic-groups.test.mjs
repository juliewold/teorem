// Offline checks for the temaer shown in the flashcards overview and settings; no Supabase or network access.
import assert from "node:assert/strict";
import test from "node:test";

import { groupFlashcardsByTopic } from "../src/services/study/flashcardTopicGroups.ts";

const topics = [
  { id: "t1", name: "Første" },
  { id: "t2", name: "Andre" },
  { id: "t3", name: "Tredje" },
];
const card = (id, topicId) => ({ id, topicId });

test("keeps every tema, empty ones included, when empty temaer are not hidden", () => {
  const groups = groupFlashcardsByTopic(topics, [card("a", "t1"), card("b", "t1")], false);

  assert.deepEqual(groups.map(({ key, title }) => [key, title]), [["t1", "Første"], ["t2", "Andre"], ["t3", "Tredje"]]);
  assert.deepEqual(groups[0].cards.map(({ id }) => id), ["a", "b"]);
  assert.equal(groups[1].cards.length, 0);
});

test("hides empty temaer and gives cards without a known tema their own group", () => {
  const groups = groupFlashcardsByTopic(topics, [card("a", "t2"), card("b", "ukjent")], true);

  assert.deepEqual(groups.map(({ key }) => key), ["t2", "without-topic"]);
  assert.deepEqual(groups[1].cards.map(({ id }) => id), ["b"]);
});
