// The rules for answering and grading a practice question. The page only calls these, so they are tested directly.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  EMPTY_ANSWER,
  describeCorrectAnswer,
  describeUserAnswer,
  isAnswerComplete,
  isAnswerCorrect,
  parseFillAnswer,
  serializeFillAnswer,
} from "../src/services/practice/practiceAnswerRules.ts";
import { PRACTICE_QUESTION_TYPES } from "../src/services/practice/practiceQuestionTypes.ts";

const base = { subjectId: "tdt4109", topic: "Test", difficulty: "easy" };
const tfe = { ...base, id: "tfe", type: "true-false-error", question: "Hva gir?", expression: "1 == 1", correctAnswer: "True", explanation: "x" };
const fill = {
  ...base, id: "fill", type: "fill-in", question: "Fyll", template: "x = {{a}}\n{{b}}", output: "", explanation: "x",
  blanks: [
    { key: "a", options: ["1", "2"], correctAnswer: "1" },
    { key: "b", options: ["print(x)", "print(2)"], correctAnswer: "print(x)" },
  ],
};
const code = { ...base, id: "code", type: "code", question: "Skriv", explanation: "x", kodeoppgave: { id: "k", tittel: "k", oppgave: "k", startkode: "", tester: [{ kall: "1", forventet: "1" }], hint: [], losning: "" } };
const number = { ...base, id: "num", type: "number-answer", question: "?", correctAnswer: 7, explanation: "x" };

test("a true, false or error question is right only when it matches", () => {
  assert.equal(isAnswerCorrect(tfe, { ...EMPTY_ANSWER, choice: "True" }), true);
  assert.equal(isAnswerCorrect(tfe, { ...EMPTY_ANSWER, choice: "False" }), false);
  assert.equal(isAnswerCorrect(tfe, { ...EMPTY_ANSWER, choice: "Error" }), false);
  assert.equal(isAnswerComplete(tfe, EMPTY_ANSWER), false);
  assert.equal(describeCorrectAnswer(tfe), "True");
});

test("a number answer is right only when it equals the correct number", () => {
  assert.equal(isAnswerCorrect(number, { ...EMPTY_ANSWER, number: "7" }), true);
  assert.equal(isAnswerCorrect(number, { ...EMPTY_ANSWER, number: "7.5" }), false);
  assert.equal(isAnswerCorrect(number, { ...EMPTY_ANSWER, number: "" }), false);
  assert.equal(isAnswerCorrect(number, { ...EMPTY_ANSWER, number: "abc" }), false);
  assert.equal(isAnswerComplete(number, { ...EMPTY_ANSWER, number: "  " }), false);
});

test("a fill-in answer is right only when every blank is right", () => {
  const rett = serializeFillAnswer({ a: "1", b: "print(x)" });
  assert.equal(isAnswerCorrect(fill, { ...EMPTY_ANSWER, fill: rett }), true);
  assert.equal(isAnswerCorrect(fill, { ...EMPTY_ANSWER, fill: serializeFillAnswer({ a: "2", b: "print(x)" }) }), false);
  assert.equal(isAnswerComplete(fill, { ...EMPTY_ANSWER, fill: serializeFillAnswer({ a: "1" }) }), false);
  assert.equal(describeUserAnswer(fill, { ...EMPTY_ANSWER, fill: serializeFillAnswer({ a: "2" }) }), "2 · ikke besvart");
  assert.equal(describeCorrectAnswer(fill), "1 · print(x)");
});

test("a code task is right when its last run passed every test", () => {
  assert.equal(isAnswerComplete(code, EMPTY_ANSWER), false, "a code task needs a run");
  assert.equal(isAnswerCorrect(code, { ...EMPTY_ANSWER, codeRun: { bestatt: 1, antall: 1 } }), true);
  assert.equal(isAnswerCorrect(code, { ...EMPTY_ANSWER, codeRun: { bestatt: 0, antall: 1 } }), false);
  assert.equal(isAnswerCorrect(code, { ...EMPTY_ANSWER, codeRun: { bestatt: 0, antall: 0 } }), false, "no tests is not a pass");
  assert.equal(describeUserAnswer(code, { ...EMPTY_ANSWER, codeRun: { bestatt: 2, antall: 3 } }), "2 av 3 tester bestått");
});

test("a fill-in answer survives a round trip, and broken JSON gives an empty answer", () => {
  assert.deepEqual(parseFillAnswer(serializeFillAnswer({ a: "1" })), { a: "1" });
  assert.deepEqual(parseFillAnswer("not json"), {});
  assert.deepEqual(parseFillAnswer("[1, 2]"), {});
  assert.deepEqual(parseFillAnswer('{"a": 1, "b": "2"}'), { b: "2" });
});

test("every question type can be stored, so its answers are not dropped when history loads", () => {
  for (const type of ["multiple-choice", "number-answer", "true-false-error", "fill-in", "code"]) {
    assert.ok(PRACTICE_QUESTION_TYPES.includes(type), type);
  }
});
