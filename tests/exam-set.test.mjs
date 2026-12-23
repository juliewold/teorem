// Stored exam sets: points, fields, text and the code editor, and the script that loads a set. Run: npm test
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { backspaceEdit, gapNumber, newLineEdit, parseInline, scoreOf, splitTemplate, tabEdit } from "../src/components/exams/examSet/examSetModel.ts";
import { countAttemptTasks, groupAttemptTasks } from "../src/components/exams/examSimulation/examAttemptModel.ts";

const apply = (value, edit) => value.slice(0, edit.from) + edit.text + value.slice(edit.to);

test("fields with the same task are one task, and bank tasks stay on their own", () => {
  const groups = groupAttemptTasks([
    { key: "a1", label: "Oppgave 1", group: "a" }, { key: "a2", label: "Oppgave 1", group: "a" },
    { key: "b", label: "Oppgave 2", group: null }, { key: "c", label: "Oppgave 3" },
  ]);
  assert.deepEqual(groups.map(group => [group.key, group.tasks.length]), [["a", 2], ["b", 1], ["c", 1]]);
});

test("short and code answers count as answered only with text", () => {
  const view = (kind, answerText) => ({ kind, answerText, choiceKey: null, marked: false, isCorrect: null, selfAssessment: "unrated" });
  assert.equal(countAttemptTasks([view("short", " "), view("code", "x = 1"), view("code", null)]).answered, 1);
});

test("points are added without rounding errors, and code counts only when it is assessed", () => {
  const score = scoreOf([
    ...Array.from({ length: 3 }, () => ({ kind: "choice", points: 0.8, awarded: 0.8 })), { kind: "short", points: 0.4, awarded: null },
    { kind: "code", points: 5, awarded: 0 }, { kind: "code", points: 3, awarded: null },
  ]);
  assert.deepEqual(score, { auto: 2.4, autoMax: 2.8, code: 0, codeMax: 8, codeAssessed: 1, codeCount: 2 });
});

test("a template keeps its lines, and each field becomes one character", () => {
  const { code, fields } = splitTemplate("if {{a}} > 1:\n    return {{b-2}}");
  assert.deepEqual(fields, ["a", "b-2"]);
  assert.equal(code.split("\n").length, 2);
  assert.deepEqual([...code].filter(c => c >= "\ue000").map(gapNumber), [0, 1]);
});

test("text has code, emphasis and links to the app or https only", () => {
  assert.deepEqual(parseInline("Se `len(x)` og [7.8](/fag/tdt4109/forelesninger/f7/8).").map(part => part.kind), ["text", "code", "text", "link", "text"]);
  assert.deepEqual(parseInline("[x](javascript:alert)"), [{ kind: "text", text: "[x](javascript:alert)" }]);
});

test("Enter keeps the indent and adds one after a colon", () => {
  const value = "def f():\n    if x:";
  assert.equal(apply(value, newLineEdit(value, value.length, value.length)), `${value}\n        `);
  assert.equal(apply("    x = 1", newLineEdit("    x = 1", 9, 9)), "    x = 1\n    ");
});

test("Tab goes to the next stop, and moves marked lines in and out", () => {
  assert.equal(apply("ab", tabEdit("ab", 2, 2, false)), "ab  ");
  const value = "a\n\nb\nc";
  const edit = tabEdit(value, 0, 4, false);
  assert.equal(apply(value, edit), "    a\n\n    b\nc");
  assert.deepEqual([edit.start, edit.end], [4, 12]);
  assert.equal(apply("    a\n  b", tabEdit("    a\n  b", 0, 9, true)), "a\nb");
});

test("Backspace removes one indent, but only in the indent", () => {
  assert.equal(apply("        x", backspaceEdit("        x", 8, 8)), "    x");
  assert.equal(apply("      x", backspaceEdit("      x", 6, 6)), "    x");
  assert.equal(backspaceEdit("    x", 5, 5), null);
  assert.equal(backspaceEdit("a\n", 2, 2), null);
});

const exam = () => ({
  ref: "set:test", subjectId: "tdt9999", title: "Test", durationMinutes: 60, year: 2026, session: "Desember", origin: "teorem",
  sections: [],
  tasks: [{
    key: "t1", label: "Oppgave 1", title: "It's", content: { blocks: [
      { type: "gaps", template: "{{t1-a}} = {{t1-b}}", options: { "t1-a": ["x", "y"] } }, { type: "editor", field: "t1-c" },
    ] },
    solution: { read: [{ type: "text", text: "." }], steps: [{ title: ".", blocks: [] }], mistakes: [{ wrong: ".", why: "." }], links: [{ label: ".", href: "/fag/x" }] },
    fields: [
      { key: "t1-a", kind: "choice", points: 1, accepted: ["1"] }, { key: "t1-b", kind: "short", points: 1, accepted: ["i+1"] },
      { key: "t1-c", kind: "code", points: 2, criteria: [{ text: "Retur", points: 2 }] },
    ],
  }],
});

function run(set) {
  const folder = mkdtempSync(join(tmpdir(), "exam-set-"));
  try {
    writeFileSync(join(folder, "set.json"), JSON.stringify(set));
    return spawnSync("python3", ["scripts/exam-sets/exam_set_sql.py", join(folder, "set.json")], { encoding: "utf8" });
  } finally {
    rmSync(folder, { recursive: true });
  }
}

test("a valid set becomes SQL with escaped text", () => {
  const { status, stdout } = run(exam());
  assert.equal(status, 0);
  assert.match(stdout, /'It''s'/);
  assert.match(stdout, /'t1-a', 't1', 0, 'choice', 1, 2, ARRAY\['1'\]/);
});

test("a set with a wrong key, wrong points or a forgotten field is refused", () => {
  const cases = [
    [set => { set.tasks[0].fields[0].accepted = ["2"]; }, /not one of the options/],
    [set => { set.tasks[0].fields[2].points = 3; }, /do not add up/],
    [set => { set.tasks[0].fields.pop(); }, /differ/],
    [set => { set.tasks[0].solution.mistakes = []; }, /lacks mistakes/],
  ];
  for (const [change, message] of cases) {
    const set = exam();
    change(set);
    const { status, stdout, stderr } = run(set);
    assert.equal(status, 1);
    assert.equal(stdout, "");
    assert.match(stderr, message);
  }
});

test("the exam components cannot run Python", () => {
  for (const name of ["CodeEditor", "PythonCode", "Blocks", "SetQuestion"]) {
    assert.doesNotMatch(readFileSync(`src/components/exams/examSet/${name}.tsx`, "utf8"), /kjorProgram|pyodide|eval\(/);
  }
});
