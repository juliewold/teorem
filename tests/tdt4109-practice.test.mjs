// The TDT4109 practice tasks are checked against real Python, so a wrong answer or a weak test cannot reach students.
// True, False or Error answers are checked by evaluating the expression. Fill-in answers are checked by running the
// completed code, and every wrong option must give another output. Code tasks must pass every test with their
// solution, and fail some tests with their starting code. The Python in use is python3, or TDT4109_PYTHON.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { tdt4109Questions, tdt4109Sections } from "../src/subjects/tdt4109/practice/index.ts";
import { subjectConfig } from "../src/services/subjects/subjectConfig.ts";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";
const har = spawnSync(PYTHON, ["-I", "-c", "import sys"], { encoding: "utf8" }).status === 0;
const harNumpy = har && spawnSync(PYTHON, ["-I", "-c", "import numpy"], { encoding: "utf8" }).status === 0;
// NumPy tasks are checked only where numpy is installed. Set TDT4109_PYTHON to a Python with numpy to run them.
const kreverNumpy = (q) => !q.code?.includes("numpy") || harNumpy;

/** Kjører et Python-skript med JSON inn på stdin, og returnerer JSON ut. */
function pythonJson(script, data) {
  const kjort = spawnSync(PYTHON, ["-I", "-c", script], { input: JSON.stringify(data), encoding: "utf8" });
  assert.equal(kjort.status, 0, kjort.stderr);
  return JSON.parse(kjort.stdout);
}

// Evaluates each expression after its setup code. Bool gives True or False, any exception gives Error.
const TFE_SCRIPT = `
import json, sys
spec = json.loads(sys.stdin.read())
out = []
for item in spec:
    ns = {}
    try:
        if item["code"]:
            exec(item["code"], ns)
        value = eval(item["expression"], ns)
        out.append("True" if value is True else "False" if value is False else "Annet: " + repr(value))
    except Exception:
        out.append("Error")
print(json.dumps(out))
`;

// Runs each complete program and returns what it printed, or the name of the error it raised.
const OUTPUT_SCRIPT = `
import contextlib, io, json, sys
programs = json.loads(sys.stdin.read())
out = []
for code in programs:
    buffer = io.StringIO()
    try:
        with contextlib.redirect_stdout(buffer):
            exec(code, {})
        out.append(buffer.getvalue().rstrip("\\n"))
    except Exception as error:
        out.append("Error: " + type(error).__name__)
print(json.dumps(out))
`;

// For each code task: how many tests pass with the solution, and how many with the starting code.
const CODE_SCRIPT = `
import json, sys
spec = json.loads(sys.stdin.read())
def passed(code):
    count = 0
    for test in spec["tester"]:
        ns = {}
        try:
            exec(code, ns)
            if eval(test["kall"], ns) == eval(test["forventet"], ns):
                count += 1
        except Exception:
            pass
    return count
print(json.dumps({"losning": passed(spec["losning"]), "startkode": passed(spec["startkode"])}))
`;

const groups = subjectConfig("tdt4109").practiceTopicGroups ?? [];
const topics = new Set(groups.flatMap(group => group.topics));

test("the practice tasks have unique ids, known topics and known types", () => {
  assert.ok(tdt4109Questions.length >= 20, "the pilot has lectures 1 to 3");
  const ids = new Set();
  for (const question of tdt4109Questions) {
    assert.equal(question.subjectId, "tdt4109", question.id);
    assert.ok(!ids.has(question.id), `${question.id} is used twice`);
    ids.add(question.id);
    assert.ok(topics.has(question.topic), `${question.id} has the topic «${question.topic}», which is not in the topic groups`);
    assert.ok(["easy", "medium", "hard"].includes(question.difficulty), question.id);
    assert.ok(question.explanation?.trim(), `${question.id} has no explanation`);
  }
});

test("every composite task refers to a section of the same course", () => {
  const sectionIds = new Set(tdt4109Sections.map(section => section.id));
  for (const question of tdt4109Questions.filter(q => q.sectionId !== undefined)) {
    assert.ok(sectionIds.has(question.sectionId), `${question.id} refers to the missing section ${question.sectionId}`);
  }
});

test("the types with fixed answers have a correct answer that is one of the options", () => {
  for (const question of tdt4109Questions) {
    if (question.type === "multiple-choice") {
      assert.ok(question.options.length >= 3, question.id);
      assert.equal(new Set(question.options).size, question.options.length, `${question.id} has repeated options`);
      assert.ok(question.options.includes(question.correctAnswer), `${question.id}: the correct answer is not an option`);
    }
    if (question.type === "number-answer") {
      assert.ok(Number.isFinite(question.correctAnswer), question.id);
    }
  }
});

test("multiple-choice and number answers that ask for printed output match what the code prints", { skip: !har && "python3 is not available" }, () => {
  const items = tdt4109Questions.filter(q => (q.type === "multiple-choice" || q.type === "number-answer") && q.code?.includes("print(") && /Hva skrives ut\?|Hvilket tall skrives ut\?|Hva er verdien til/.test(q.question) && kreverNumpy(q));
  assert.ok(items.length >= 5, "the bank has several tasks that ask for the output of code");
  const utskrift = pythonJson(OUTPUT_SCRIPT, items.map(q => q.code));
  items.forEach((question, i) => {
    assert.equal(utskrift[i], String(question.correctAnswer), `${question.id}: the code prints ${utskrift[i]}`);
    if (question.type === "multiple-choice") {
      assert.ok(question.options.includes(utskrift[i]), `${question.id}: the printed output is not one of the options`);
    }
  });
});

test("True, False or Error answers match what Python gives", { skip: !har && "python3 is not available" }, () => {
  const items = tdt4109Questions.filter(q => q.type === "true-false-error");
  assert.ok(items.length >= 10, "the pilot has several True, False or Error tasks");
  const svar = pythonJson(TFE_SCRIPT, items.map(q => ({ code: q.code ?? "", expression: q.expression })));
  items.forEach((question, i) => {
    assert.equal(svar[i], question.correctAnswer, `${question.id}: Python gives ${svar[i]}`);
  });
});

test("fill-in answers print the stated output, and every wrong option prints something else", { skip: !har && "python3 is not available" }, () => {
  const oppgaver = tdt4109Questions.filter(q => q.type === "fill-in");
  assert.ok(oppgaver.length >= 3, "the pilot has several fill-in tasks");
  // One list of programs for each task: the right answers first, then one program per wrong option, all else right.
  const programmer = [];
  const plan = [];
  for (const question of oppgaver) {
    const complete = (valg) => question.template.replace(/\{\{(\w+)\}\}/g, (_, key) => valg[key]);
    const rette = Object.fromEntries(question.blanks.map(blank => [blank.key, blank.correctAnswer]));
    plan.push({ question, start: programmer.length });
    programmer.push(complete(rette));
    for (const blank of question.blanks) {
      for (const option of blank.options.filter(o => o !== blank.correctAnswer)) {
        programmer.push(complete({ ...rette, [blank.key]: option }));
      }
    }
  }
  const utskrift = pythonJson(OUTPUT_SCRIPT, programmer);
  for (const { question, start } of plan) {
    assert.equal(utskrift[start], question.output, `${question.id}: the complete code prints ${utskrift[start]}`);
    const count = question.blanks.reduce((sum, blank) => sum + blank.options.length - 1, 0);
    for (let i = 1; i <= count; i++) {
      assert.notEqual(utskrift[start + i], question.output, `${question.id}: a wrong option prints the same as the right one`);
    }
  }
});

test("code tasks pass every test with their solution, and fail some with the starting code", { skip: !har && "python3 is not available" }, () => {
  const oppgaver = tdt4109Questions.filter(q => q.type === "code");
  assert.ok(oppgaver.length >= 4, "the pilot has several code tasks");
  for (const question of oppgaver) {
    const kode = question.kodeoppgave;
    const resultat = pythonJson(CODE_SCRIPT, kode);
    assert.equal(resultat.losning, kode.tester.length, `${question.id}: the solution passes ${resultat.losning} of ${kode.tester.length} tests`);
    assert.ok(resultat.startkode < kode.tester.length, `${question.id}: the starting code passes every test, so the tests are too weak`);
    assert.ok(kode.hint.length >= 1, `${question.id} needs a hint`);
  }
});

test("each composite task's solution contains the shared code of its section", () => {
  for (const question of tdt4109Questions.filter(q => q.type === "code" && q.sectionId)) {
    const section = tdt4109Sections.find(s => s.id === question.sectionId);
    assert.ok(section.code, `${question.id}: the section has no shared code`);
    assert.ok(question.kodeoppgave.losning.startsWith(section.code), `${question.id}: the solution does not start with the shared code`);
    assert.ok(question.kodeoppgave.startkode.startsWith(section.code), `${question.id}: the starting code does not start with the shared code`);
  }
});

test("NumPy tasks match what numpy prints", { skip: !harNumpy && "numpy is not installed for TDT4109_PYTHON" }, () => {
  const items = tdt4109Questions.filter(q => q.code?.includes("numpy") && q.code?.includes("print("));
  assert.ok(items.length >= 8, "the bank has several NumPy tasks that ask for output");
  const utskrift = pythonJson(OUTPUT_SCRIPT, items.map(q => q.code));
  items.forEach((question, i) => {
    assert.equal(utskrift[i], String(question.correctAnswer), `${question.id}: the code prints ${utskrift[i]}`);
    if (question.type === "multiple-choice") {
      assert.ok(question.options.includes(utskrift[i]), `${question.id}: the printed output is not one of the options`);
    }
  });
});
