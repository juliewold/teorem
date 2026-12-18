import { test } from "node:test";
import assert from "node:assert/strict";

test("deliberate failure to verify the gate", () => {
  assert.equal(1, 2);
});
