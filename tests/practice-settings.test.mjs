import assert from "node:assert/strict";
import test from "node:test";

import { defaultPracticeSettings, loadPracticeSettings, savePracticeSettings } from "../src/services/study/practiceSettings.ts";

const memory = (initial = null) => {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { value = next; } };
};

test("starts with every card in random order", () => {
  assert.deepEqual(loadPracticeSettings(memory()), defaultPracticeSettings);
  assert.equal(defaultPracticeSettings.length, "all");
  assert.equal(defaultPracticeSettings.order, "random");
});

test("remembers the last choices", () => {
  const storage = memory();
  const chosen = { category: "theory", mode: "choice", length: 30, order: "curriculum" };
  savePracticeSettings(chosen, storage);
  assert.deepEqual(loadPracticeSettings(storage), chosen);
});

test("falls back to defaults for unknown or broken stored values", () => {
  assert.deepEqual(loadPracticeSettings(memory('{"length":15,"order":"practice","mode":"flip"}')),
    { ...defaultPracticeSettings, mode: "flip" });
  assert.deepEqual(loadPracticeSettings(memory("not json")), defaultPracticeSettings);
  assert.deepEqual(loadPracticeSettings({ getItem: () => { throw new Error("blocked"); } }), defaultPracticeSettings);
});
