import assert from "node:assert/strict";
import test from "node:test";

import { runtimeCards } from "../src/subjects/tdt4120/flashcards/tdt4120RuntimeCards.ts";
import { activeTdt4120CardIds } from "../src/subjects/tdt4120/flashcards/tdt4120StudyPlan.ts";
import { buildDrillUnits, cardsOfUnit, choicesFor, drillStepsOf, unitsToRepeat } from "../src/services/study/flashcardDrill.ts";
import { gradeRuntimeAnswer } from "../src/services/study/runtimeAnswerGrading.ts";

const active = new Set(activeTdt4120CardIds);
const cards = runtimeCards
  .filter(({ id }) => active.has(id))
  .map((card) => ({ ...card, multipleChoice: false, distractors: [] }));
const rank = new Map(cards.map((card, index) => [card.id, index]));
const build = (overrides = {}) => buildDrillUnits(cards, {
  category: "mixed", order: "random", length: "all", progress: new Map(),
  curriculumRank: (card) => rank.get(card.id), ...overrides,
});
const group = (key) => build({ category: "runtime" }).find((unit) => unit.key === key);

test("keeps all running times for one algorithm in one unit", () => {
  assert.deepEqual(group("insertion").items.map(({ label }) => label), ["Beste tilfelle", "Gjennomsnitt", "Verste tilfelle"]);
  assert.deepEqual(group("quicksort").items.map(({ label }) => label), ["Beste tilfelle", "Gjennomsnitt", "Verste tilfelle"]);
  assert.deepEqual(group("randomized-quicksort").items.map(({ label }) => label), ["Forventet", "Verste tilfelle"]);
  assert.equal(group("merge-sort").items.length, 1);
  assert.equal(group("dijkstra").items.length, 4);
  assert.equal(group("insertion").title, "Insertion-Sort");
});

test("no card is lost or duplicated, and labels are unique within a group", () => {
  const units = build();
  const ids = units.flatMap((unit) => cardsOfUnit(unit).map(({ id }) => id));
  assert.equal(ids.length, cards.length);
  assert.equal(new Set(ids).size, cards.length);
  for (const unit of units) {
    if (unit.kind !== "runtime") continue;
    assert.equal(new Set(unit.items.map(({ label }) => label)).size, unit.items.length, unit.key);
  }
});

test("categories separate running times from theory", () => {
  assert.ok(build({ category: "runtime" }).every((unit) => unit.kind === "runtime"));
  const theory = build({ category: "theory" });
  assert.equal(theory.length, 4);
  assert.ok(theory.every((unit) => unit.kind === "theory"));
});

test("length and progress order apply to whole groups", () => {
  assert.equal(build({ length: 10 }).length, 10);
  const worst = cards.find(({ slug }) => slug === "runtime-quicksort-worst");
  const [first] = build({ order: "practice", progress: new Map([[worst.id, { level: "red" }]]) });
  assert.equal(first.key, "quicksort");
  assert.equal(first.items.length, 3);
});

test("generated choices hold exactly one correct running time", () => {
  for (const unit of build({ category: "runtime" })) {
    for (const card of cardsOfUnit(unit)) {
      const choices = choicesFor(card);
      assert.equal(new Set(choices).size, 4, card.slug);
      assert.equal(choices.filter((choice) => gradeRuntimeAnswer(choice, card.answer).correct).length, 1, card.slug);
    }
  }
});

test("the older theory cards without saved choices still get four choices", () => {
  const older = runtimeCards.filter((card) => active.has(card.id) && !/\\(Theta|Omega)|\$O\(/.test(card.answer));
  assert.equal(older.length, 4);
  for (const card of older) {
    assert.equal(new Set(choicesFor({ ...card, multipleChoice: false, distractors: [] })).size, 4, card.slug);
  }
});

test("repeats wrong answers regardless of the mastery level", () => {
  const units = ["a", "b", "c", "d"].map((id) => ({ kind: "theory", key: id, card: { id } }));
  const levels = { a: "green", b: "red", c: "yellow", d: "red" };
  const repeat = unitsToRepeat(
    units,
    new Map([["a", false], ["b", true]]),
    new Set(["b", "c"]),
    (id) => levels[id],
  );

  // a was answered wrong but known well, b was right but rated red, c was only flipped and rated
  // unsure, and d keeps an older red rating without being touched in this session.
  assert.deepEqual(repeat.map((unit) => unit.key), ["a", "c"]);
});

test("each running time is one step, in its unit's order, and no card is lost", () => {
  const units = build();
  const steps = drillStepsOf(units);
  const expected = units.flatMap(cardsOfUnit).map((card) => card.id);
  assert.deepEqual(steps.map((step) => step.item.card.id), expected);
  assert.equal(new Set(steps.map((step) => step.key)).size, steps.length);
});

test("a grouped algorithm numbers its running times within the group", () => {
  const steps = drillStepsOf(build({ category: "runtime" })).filter((step) => step.unit.key === "insertion");
  assert.deepEqual(steps.map((step) => step.position), [1, 2, 3]);
  assert.ok(steps.every((step) => step.size === 3));
  assert.equal(new Set(steps.map((step) => step.unitIndex)).size, 1);
});

test("a theory card is one step of size one, and steps keep their unit index", () => {
  const steps = drillStepsOf(build({ category: "theory" }));
  assert.ok(steps.every((step) => step.unit.kind === "theory" && step.size === 1 && step.position === 1));
  assert.deepEqual(steps.map((step) => step.unitIndex), steps.map((_, index) => index));
});
