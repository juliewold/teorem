import { test } from "node:test";
import assert from "node:assert/strict";
import { forklarFeil } from "../src/components/code-exercise/feilforklaring.ts";

test("NameError names the missing variable in Norwegian", () => {
  assert.match(forklarFeil("NameError", "name 'tall' is not defined"), /Navnet «tall» finnes ikke/);
});

test("common Python errors get a Norwegian explanation", () => {
  assert.match(forklarFeil("IndexError", "list index out of range"), /plass som ikke finnes/);
  assert.match(forklarFeil("SyntaxError", "invalid syntax"), /Python forstår ikke skrivemåten/);
  assert.match(forklarFeil("RecursionError", "maximum recursion depth exceeded"), /kaller seg selv/);
});

test("unknown error types get a general explanation", () => {
  assert.match(forklarFeil("SomeNewError", "x"), /Python ga en feil/);
});
