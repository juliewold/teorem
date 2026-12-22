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

const { orderFlashcardsForPractice } = await load("src/services/study/flashcardPracticeOrder.ts");
const { runtimeStudyPlan } = await import("../src/subjects/tdt4120/flashcards/tdt4120StudyPlan.ts");
const { runtimeCards } = await load("src/subjects/tdt4120/flashcards/tdt4120RuntimeCards.ts");
const cards = runtimeStudyPlan.map(([id], rank) => ({ id, rank }));
const rank = (card) => card.rank;

test("all 166 study-plan entries identify distinct cards and cover all lectures", () => {
  assert.equal(cards.length, 166);
  assert.equal(new Set(cards.map(({ id }) => id)).size, 166);
  assert.equal(new Set(runtimeStudyPlan.map(([, lecture]) => lecture)).size, 15);
  const lectures = new Map(runtimeCards.map(({ id, lecture }) => [id, lecture]));
  for (const [id, lecture] of runtimeStudyPlan) assert.equal(lectures.get(id), lecture);
});

test("each order obeys each length and removes duplicate IDs", () => {
  for (const order of ["practice", "random", "curriculum"]) {
    for (const length of [10, 20, 30, "all"]) {
      const session = orderFlashcardsForPractice([...cards, cards[0]], new Map(), length, order, rank);
      assert.equal(session.length, length === "all" ? 166 : length);
      assert.equal(new Set(session.map(({ id }) => id)).size, session.length);
      if (order === "curriculum") assert.deepEqual(session, cards.slice(0, session.length));
    }
  }
  assert.deepEqual(orderFlashcardsForPractice(cards.slice(0, 2).reverse(), new Map(), 10, "curriculum", rank), cards.slice(0, 2));
});

test("most practice orders red, unrated, yellow, then green", () => {
  const progress = new Map([
    [cards[0].id, { level: "green" }],
    [cards[1].id, { level: "yellow" }],
    [cards[3].id, { level: "red" }],
  ]);
  const session = orderFlashcardsForPractice(cards.slice(0, 4), progress, "all", "practice", rank);
  assert.deepEqual(session.map(rank), [3, 2, 1, 0]);
});
