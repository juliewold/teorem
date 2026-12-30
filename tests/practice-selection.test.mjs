// Composite tasks must be chosen as whole units, in order. Single questions are chosen as before.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  groupQuestionsBySection,
  selectPracticeQuestionsByRules,
} from "../src/services/practice/practiceSelectionRules.ts";

const q = (id, sectionId) => ({
  id, subjectId: "tdt4109", topic: "Test", difficulty: "easy", type: "code", question: id, explanation: "x",
  ...(sectionId ? { sectionId } : {}),
});

const questions = [
  q("a1"), q("k1", "kino"), q("k2", "kino"), q("k3", "kino"), q("b1"), q("b2"), q("s1", "stasjon"), q("s2", "stasjon"),
];

const ids = (list) => list.map((question) => question.id);
const noStatuses = new Map();

test("questions with the same section form one group, in their original order", () => {
  const groups = groupQuestionsBySection(questions).map(ids);
  assert.deepEqual(groups, [["a1"], ["k1", "k2", "k3"], ["b1"], ["b2"], ["s1", "s2"]]);
});

test("a section is the same only within one subject", () => {
  const other = { ...q("k9", "kino"), subjectId: "tma4412" };
  const groups = groupQuestionsBySection([q("k1", "kino"), other]).map(ids);
  assert.deepEqual(groups, [["k1"], ["k9"]]);
});

test("random selection never splits a section and keeps its order, for any amount", () => {
  for (let run = 0; run < 300; run += 1) {
    for (const amount of [1, 2, 3, 4, 5, 6, 8]) {
      const chosen = ids(selectPracticeQuestionsByRules({ questions, amount, mode: "random", statuses: noStatuses }));
      assert.ok(chosen.length <= amount, `too many questions for amount ${amount}: ${chosen}`);

      for (const part of [["k1", "k2", "k3"], ["s1", "s2"]]) {
        const positions = part.map((id) => chosen.indexOf(id));
        const present = positions.filter((index) => index >= 0);
        assert.ok(present.length === 0 || present.length === part.length, `section split: ${chosen}`);
        if (present.length === part.length) {
          assert.deepEqual(positions, [...positions].sort((x, y) => x - y), `section out of order: ${chosen}`);
          assert.equal(positions[part.length - 1] - positions[0], part.length - 1, `section not together: ${chosen}`);
        }
      }
    }
  }
});

test("when every question is chosen, each section is complete and in order", () => {
  const chosen = ids(selectPracticeQuestionsByRules({ questions, amount: questions.length, mode: "recommended", statuses: noStatuses }));
  assert.equal(chosen.length, questions.length);
  assert.deepEqual(chosen.filter((id) => id.startsWith("k")), ["k1", "k2", "k3"]);
  assert.deepEqual(chosen.filter((id) => id.startsWith("s")), ["s1", "s2"]);
});

test("new mode only takes units with a question that has not been answered", () => {
  const statuses = new Map(questions.map((question) => [question.id, { status: "mastered" }]));
  statuses.set("b2", { status: "new" });
  const chosen = ids(selectPracticeQuestionsByRules({ questions, amount: 10, mode: "new", statuses }));
  assert.deepEqual(chosen, ["b2"]);
});

test("review mode takes a whole composite unit when one part needs review", () => {
  const statuses = new Map(questions.map((question) => [question.id, { status: "mastered" }]));
  statuses.set("k2", { status: "review" });
  const chosen = ids(selectPracticeQuestionsByRules({ questions, amount: 10, mode: "review", statuses }));
  assert.deepEqual(chosen, ["k1", "k2", "k3"]);
});

test("a composite unit larger than the amount is left out, not cut", () => {
  const chosen = ids(selectPracticeQuestionsByRules({ questions, amount: 2, mode: "random", statuses: noStatuses }));
  assert.ok(!(chosen.includes("k1") && !chosen.includes("k3")), `cut section: ${chosen}`);
});
