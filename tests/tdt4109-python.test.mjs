// The small Python interpreter behind TDT4109 (src/subjects/tdt4109/lectures/shared/python.ts) decides every value, type,
// error and output the lectures show. These tests compare it with real Python, so the teaching cannot drift from it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { READY_LECTURES } from "../src/subjects/tdt4109/lectures/lectureIndex.ts";
import { fasit, INN, kjorProgram, minneFra, PythonFeil, regnUt, repr, UT } from "../src/subjects/tdt4109/lectures/shared/python.ts";

const RUNNER = `
import contextlib, io, json, sys, warnings
warnings.simplefilter("ignore")
jobs = json.load(sys.stdin)
def value(job):
    try:
        names = {}
        exec(job[1], names)
        v = eval(job[0], names)
        return [type(v).__name__, repr(v)]
    except Exception as e:
        return ["feil", type(e).__name__]
def program(job):
    source, answers = job
    out = io.StringIO()
    error = None
    def reply(prompt=""):
        answer = answers.pop(0)
        print(f"{prompt}{answer}")
        return answer
    with contextlib.redirect_stdout(out):
        try: exec(compile(source, "p", "exec"), {"input": reply})
        except Exception as e: error = type(e).__name__
    return [out.getvalue(), error]
json.dump({"values": [value(s) for s in jobs["values"]], "programs": [program(s) for s in jobs["programs"]]}, sys.stdout)
`;

/** Values are expressions, or [expression, "x = 5; y = 2"]. Programs are [source, answers to input()]. */
function python(values, programs) {
  values = values.map(v => (Array.isArray(v) ? [v[0], v[1] ?? ""] : [v, ""]));
  const run = spawnSync("python3", ["-I", "-c", RUNNER], { input: JSON.stringify({ values, programs }), encoding: "utf8" });
  if (run.error?.code === "ENOENT") return null;
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

function own(source, variables) {
  try {
    const { svar, feil } = regnUt(source, minneFra(variables));
    return feil ? ["feil", feil.navn] : [svar.type, repr(svar)];
  } catch (error) {
    if (error instanceof PythonFeil) return ["feil", error.feil.navn];
    throw error;
  }
}

// Each finished lecture: its programs, exam tables and every expression its pages show with an answer, which is
// uttrykk="…" (with med="…"), uttrykk={'…'} and rad("…", …).
const LECTURES = await Promise.all(READY_LECTURES.map(async ({ key }) => {
  const folder = new URL(`../src/subjects/tdt4109/lectures/forelesning-${key.slice(1).padStart(2, "0")}/`, import.meta.url);
  const { PROGRAM, SVAR = {}, EKSAMEN = {}, EKSTRA = [] } = await import(new URL("eksempler.ts", folder));
  const pages = readdirSync(folder).filter(name => name.endsWith(".tsx")).map(name => readFileSync(new URL(name, folder), "utf8"));
  const shown = pages.flatMap(page => [
    ...[...page.matchAll(/ uttrykk=(?:"([^"]+)"|\{'([^']+)'\})(?: med="([^"]+)")?/g)].map(m => [m[1] ?? m[2], m[3]]),
    ...[...page.matchAll(/\brad\(("(?:[^"\\]|\\.)*")/g)].map(m => [JSON.parse(m[1])]),
  ]);
  const tables = pages.flatMap(page => [...page.matchAll(/svar="(verdi|type)" uttrykk=\{EKSAMEN\.(\w+)\}(?: med="([^"]+)")? valg=\{(\[[^\]]+\])\}/g)])
    .map(([, svar, name, med, choices]) => ({ svar, name, med, choices: JSON.parse(choices) }));
  return { key, PROGRAM, SVAR, EKSAMEN, EKSTRA, shown, tables };
}));
const SHOWN = LECTURES.flatMap(lecture => lecture.shown);
const TASKS = LECTURES.flatMap(({ tables, EKSAMEN }) => tables.flatMap(({ name, med }) => EKSAMEN[name].map(u => [u.regn ?? u.vis, med])));

const VALUES = ["0", "7", "-3", "2.5", "3.0", "-0.5", "'ab'", "''", "'4'", "True", "False"];
const OPERATORS = ["+", "-", "*", "/", "//", "%", "**", "==", "!=", "<", "<=", ">", ">="];
const TEXTS = ["'12'", "' 7 '", "'-8'", "'6.85'", "'6,85'", "'1e3'", "'tolv'", "''", "6.85", "-2.9", "1e16", "0.00001", "123456789.5", "2e3", "0", "True"];
const FUNCTIONS = ["int", "float", "str", "bool"];

// Logic, comparison of text, indexing, f-strings and ready-made functions.
const WORDS = ["0", "1", "2.5", "'ab'", "'A'", "''", "'å'", "True", "False", "None"];
const LANGUAGE = [
  ...WORDS.flatMap(a => ["and", "or", "in", "not in", "==", "<"].flatMap(op => WORDS.map(b => `${a} ${op} ${b}`))),
  ...["12.3456", "0.5", "1234567.891", "-3.14159", "2.675", "7", "1500000", "'hei'", "True"]
    .flatMap(x => ["", ".2f", ".0f", "8.2f", "<8", ">8", "^9", "*^9", "08.2f", ",.2f", ".1%", ".3e", "d", "6", "+.1f"].map(f => `f"[{${x}:${f}}]"`)),
  "1 < 2 < 3", "1 < 3 < 2", "3 > 2 > 1 == 1", "not True or True", "not (True or True)", "True or 1/0", "False and 1/0", "False or 1/0", "1/0 or True",
  "not 3 == 3", "3 == not 3", "not not 5", "2 ** 2 == 4 and 7 % 2 == 1 or False", "5 if 2 > 1 else 1/0", "1/0 if 2 < 1 else 'x'",
  "'kode'[0]", "'kode'[-1]", "'kode'[4]", "'kode'[-5]", "'kode'[1.0]", "'kode'[len('kode') - 1]", "5[0]", "'a' < 'b' < 'c'", "'10' < '9'", "'Zebra' < 'ape'",
  "ord('a')", "chr(97)", "'Hei'.lower()", "'æØå'.upper()", "'a' == 97", "4 < '5'", "2 =< 3", "1 = 2", "1 != 2 != 1", "5 in 'a5'",
  "max(3, 7, 5)", "min(3, 2.0)", "max('a', 'b')", "len('hei du')", "len(5)", "round(1234, -2)", "f'{2 + 3}'", "f'{{x}}'", "f'{3 > 2}'", "f'{10 / 4}'",
];

// The last digit of a power of decimals depends on the platform's maths library, so it may differ by one rounding step.
const same = (source, [type, value], [realType, realValue]) => type === realType
  && (value === realValue || (type === "float" && source.includes("**") && Math.abs(value - realValue) <= Math.abs(realValue) * 2 ** -52));

test("expressions give the same value, type and error as Python", t => {
  const expressions = [
    ...VALUES.flatMap(a => OPERATORS.flatMap(op => VALUES.map(b => `(${a}) ${op} (${b})`))),
    ...TEXTS.flatMap(x => FUNCTIONS.flatMap(f => [`${f}(${x})`, ...FUNCTIONS.map(g => `${g}(${f}(${x}))`)])),
    ...["2.5", "3.5", "-2.5", "7.86", "2.675", "0.125", "4"].flatMap(x => [`round(${x})`, `round(${x}, 1)`, `round(${x}, 2)`, `abs(${x})`]),
    ...SHOWN,
    "2 ** 3 ** 2", "2 ** -1", "-2 ** 2", "2 * -3 ** 2", "12 / 2 * 3", "20 - 8 // 3 % 2", "1 + 2 == 3.0", "not_defined + 1",
    "3 x", "10 000", "5 / / 2", "2 > = 1", "(1 + 2", "1 + 2)", "'a", "1 +", "3 = 3",
    ...TASKS, ...LANGUAGE,
  ];
  const real = python(expressions, []);
  if (!real) return t.skip("python3 is not installed");
  const wrong = expressions.map((source, i) => [source, own(...[source].flat()), real.values[i]])
    // Complex numbers are outside the course, and the interpreter says so instead of showing an answer.
    .filter(([source, a, b]) => (b[0] === "complex" ? a[1] !== "Vises ikke" : !same([source].flat()[0], a, b)));
  assert.deepEqual(wrong, []);
});

test("every program in the lectures prints the same and stops with the same error as Python", t => {
  const programs = LECTURES.flatMap(({ key, PROGRAM, SVAR, EKSTRA }) => [
    ...Object.entries(PROGRAM).map(([name, source]) => ({ name: `${key} ${name}`, source, answers: SVAR[name] ?? [] })),
    ...EKSTRA.map(source => ({ name: `${key} extra`, source, answers: [] })),
  ]);
  const real = python([], programs.map(p => [p.source, p.answers]));
  if (!real) return t.skip("python3 is not installed");
  for (const [i, { name, source, answers }] of programs.entries()) {
    const { raa, feil } = kjorProgram(source, answers);
    assert.deepEqual([raa.replaceAll(INN, "").replaceAll(UT, ""), feil?.navn ?? null], real.programs[i], name);
  }
});

test("the expressions on the lecture pages are found", () => {
  for (const { key, shown, tables, EKSAMEN } of LECTURES) {
    assert.ok(shown.length > 10, `${key}: only ${shown.length} found`);
    assert.equal(tables.length, Object.keys(EKSAMEN).length, key);
  }
});

test("each step in a calculation keeps the value of the expression", () => {
  for (const [source, variables] of SHOWN) {
    const minne = minneFra(variables);
    if (own(source, variables)[0] === "feil") continue;
    const { steg, svar } = regnUt(source, minne);
    for (const { bits } of steg) {
      const line = bits.map(bit => bit.tekst).join("");
      assert.deepEqual(regnUt(line, minne).svar, svar, `${source}: ${line}`);
    }
  }
});

test("an exam table always has the right answer among its choices", () => {
  for (const { key, tables, EKSAMEN } of LECTURES) {
    for (const { svar, name, med, choices } of tables) {
      for (const u of EKSAMEN[name]) assert.ok(choices.includes(fasit(u.regn ?? u.vis, svar, med)), `${key} ${name}: ${u.vis}`);
    }
  }
});

test("every learning goal has a source and a theme, and every theme has a goal", async () => {
  const { LAERINGSMAL } = await import("../src/subjects/tdt4109/lectures/laeringsmal.ts");
  const { LECTURE_OUTLINES } = await import("../src/subjects/generated/lectureOutlines.ts");
  for (const { key } of LECTURES) {
    const themes = LECTURE_OUTLINES.tdt4109[key];
    for (const goal of LAERINGSMAL[key]) {
      assert.ok(goal.kilder.length > 0, goal.tekst);
      assert.ok(goal.temaer.length > 0 && goal.temaer.every(id => themes.some(theme => theme.id === id)), goal.tekst);
    }
    for (const theme of themes.filter(item => item.label)) {
      assert.ok(LAERINGSMAL[key].some(goal => goal.temaer.includes(theme.id)), theme.title);
    }
  }
});

test("the lecture module does not import from another subject", () => {
  const root = new URL("../src/subjects/tdt4109/", import.meta.url);
  assert.ok(existsSync(root));
  for (const file of readdirSync(root, { recursive: true }).filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(readFileSync(new URL(file, root), "utf8"), /from "[^"]*(tdt4120|tdt4160|tma\d+)/, file);
  }
});
