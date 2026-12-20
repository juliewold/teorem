import assert from "node:assert/strict";
import test from "node:test";

import { percentCorrect, tallyAnswers, tallyRatings } from "../src/components/flashcards/FlashcardSummary/sessionTally.ts";

test("answers: right, wrong and unanswered are counted apart", () => {
  const graded = new Map([["a", true], ["b", false]]);
  assert.deepEqual(tallyAnswers(["a", "b", "c"], graded), { correct: 1, wrong: 1, unanswered: 1 });
});

test("answers: a card that was never checked is unanswered, not wrong", () => {
  assert.deepEqual(tallyAnswers(["a", "b"], new Map()), { correct: 0, wrong: 0, unanswered: 2 });
});

test("answers from cards outside the session are ignored", () => {
  const graded = new Map([["other", true]]);
  assert.deepEqual(tallyAnswers(["a"], graded), { correct: 0, wrong: 0, unanswered: 1 });
});

test("percent is taken over answered tasks, and is null when nothing was answered", () => {
  assert.equal(percentCorrect({ correct: 1, wrong: 1 }), 50);
  assert.equal(percentCorrect({ correct: 2, wrong: 1 }), 67);
  assert.equal(percentCorrect({ correct: 3, wrong: 0 }), 100);
  assert.equal(percentCorrect({ correct: 0, wrong: 0 }), null);
});

test("ratings: only cards rated in this session count, with their current level", () => {
  const levels = new Map([["a", "red"], ["b", "green"], ["c", "yellow"]]);
  const rated = new Set(["a", "b"]);
  const tally = tallyRatings(["a", "b", "c", "d"], rated, (id) => levels.get(id));
  assert.deepEqual(tally, { red: 1, yellow: 0, green: 1, unrated: 2 });
});

test("ratings: a rating that was cleared again counts as unrated", () => {
  const rated = new Set(["a"]);
  const tally = tallyRatings(["a"], rated, () => undefined);
  assert.deepEqual(tally, { red: 0, yellow: 0, green: 0, unrated: 1 });
});

test("ratings: a card with a rating from an earlier session is unrated here", () => {
  const tally = tallyRatings(["a"], new Set(), () => "green");
  assert.deepEqual(tally, { red: 0, yellow: 0, green: 0, unrated: 1 });
});
