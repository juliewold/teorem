// Offline checks for choosing temaer and undertemaer on the flashcards page; no Supabase or network access.
import assert from "node:assert/strict";
import test from "node:test";

import { groupByExamTask, groupBySubtopic, selectedFlashcards, selectionUnitKey, setUnitsSelected } from "../src/services/study/flashcardSelection.ts";

const card = (id, topicId, subtopicId, subtopicName = "", subtopicOrder) => ({
  id, topicId, subtopicId, subtopicName, subtopicOrder, createdAt: "2026-12-20",
});

const cards = [
  card("a1", "t1", "s2", "Søketre", 2),
  card("a2", "t1", "s1", "Splitt og hersk", 1),
  card("a3", "t1", "s2", "Søketre", 2),
  card("b1", "t2", "s3", "Hashing", 1),
];

test("groups cards into subtopics in curriculum order", () => {
  const units = groupBySubtopic(cards.filter(({ topicId }) => topicId === "t1"));

  assert.deepEqual(units.map(({ subtopicName }) => subtopicName), ["Splitt og hersk", "Søketre"]);
  assert.deepEqual(units.map(({ cards: group }) => group.length), [1, 2]);
});

test("cards without a subtopic share one unit per tema", () => {
  const units = groupBySubtopic([card("x1", "t1", ""), card("x2", "t1", "")]);

  assert.equal(units.length, 1);
  assert.equal(units[0].key, selectionUnitKey({ topicId: "t1", subtopicId: "" }));
});

test("everything is selected until a unit is unticked", () => {
  assert.equal(selectedFlashcards(cards, new Set()).length, 4);
});

test("unticking a unit removes its cards and ticking it again restores them", () => {
  const excluded = setUnitsSelected(new Set(), [selectionUnitKey(cards[0])], false);

  assert.deepEqual(selectedFlashcards(cards, excluded).map(({ id }) => id), ["a2", "b1"]);

  const restored = setUnitsSelected(excluded, [selectionUnitKey(cards[0])], true);

  assert.equal(selectedFlashcards(cards, restored).length, 4);
});

test("selecting a whole tema touches every unit in it and no other", () => {
  const keys = groupBySubtopic(cards.filter(({ topicId }) => topicId === "t1")).map(({ key }) => key);
  const excluded = setUnitsSelected(new Set(), keys, false);

  assert.deepEqual(selectedFlashcards(cards, excluded).map(({ id }) => id), ["b1"]);
  assert.equal(setUnitsSelected(excluded, keys, true).size, 0);
});

test("does not change the set it is given", () => {
  const before = new Set(["t1::s1"]);

  setUnitsSelected(before, ["t2::s3"], false);

  assert.deepEqual([...before], ["t1::s1"]);
});

test("groups cards by exam task and leaves out cards without one", () => {
  const exam = (id, examTask) => ({ ...card(id, "t1", "s1"), examTask });
  const groups = groupByExamTask([exam("e1", "Oppgave 5b"), exam("e2", null), exam("e3", "Oppgave 2"), exam("e4", "Oppgave 5b")]);

  assert.deepEqual(groups.map(({ label }) => label), ["Oppgave 2", "Oppgave 5b"]);
  assert.deepEqual(groups[1].flashcards.map(({ id }) => id), ["e1", "e4"]);
});
