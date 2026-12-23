// The small Python interpreter behind TDT4109 (src/subjects/tdt4109/lectures/shared/python.ts) decides every value, type,
// error and output the lectures show. These tests compare it with real Python, so the teaching cannot drift from it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { EKSAMEN, PROGRAM } from "../src/subjects/tdt4109/lectures/forelesning-01/eksempler.ts";
import { fasit, kjorProgram, PythonFeil, regnUt, repr } from "../src/subjects/tdt4109/lectures/shared/python.ts";

const RUNNER = `
import contextlib, io, json, sys, warnings
warnings.simplefilter("ignore")
jobs = json.load(sys.stdin)
def value(source):
    try:
        v = eval(source)
        return [type(v).__name__, repr(v)]
    except Exception as e:
        return ["feil", type(e).__name__]
def program(source):
    out = io.StringIO()
    error = None
    with contextlib.redirect_stdout(out):
        try: exec(compile(source, "p", "exec"), {})
        except Exception as e: error = type(e).__name__
    return [out.getvalue(), error]
json.dump({"values": [value(s) for s in jobs["values"]], "programs": [program(s) for s in jobs["programs"]]}, sys.stdout)
`;

function python(values, programs) {
  const run = spawnSync("python3", ["-I", "-c", RUNNER], { input: JSON.stringify({ values, programs }), encoding: "utf8" });
  if (run.error?.code === "ENOENT") return null;
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

function own(source) {
  try {
    const { svar, feil } = regnUt(source);
    return feil ? ["feil", feil.navn] : [svar.type, repr(svar)];
  } catch (error) {
    if (error instanceof PythonFeil) return ["feil", error.feil.navn];
    throw error;
  }
}

// Every expression the lecture pages show with an answer: uttrykk="…", uttrykk={'…'} and rad("…", …).
const PAGES = new URL("../src/subjects/tdt4109/lectures/forelesning-01/", import.meta.url);
const SHOWN = readdirSync(PAGES).filter(name => name.endsWith(".tsx")).flatMap(name => {
  const page = readFileSync(new URL(name, PAGES), "utf8");
  return [
    ...[...page.matchAll(/uttrykk="([^"]+)"/g), ...page.matchAll(/uttrykk=\{'([^']+)'\}/g)].map(match => match[1]),
    ...[...page.matchAll(/\brad\(("(?:[^"\\]|\\.)*")/g)].map(match => JSON.parse(match[1])),
  ];
});

const VALUES = ["0", "7", "-3", "2.5", "3.0", "-0.5", "'ab'", "''", "'4'", "True", "False"];
const OPERATORS = ["+", "-", "*", "/", "//", "%", "**", "==", "!=", "<", "<=", ">", ">="];
const TEXTS = ["'12'", "' 7 '", "'-8'", "'6.85'", "'6,85'", "'1e3'", "'tolv'", "''", "6.85", "-2.9", "1e16", "0.00001", "123456789.5", "2e3", "0", "True"];
const FUNCTIONS = ["int", "float", "str", "bool"];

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
    ...Object.values(EKSAMEN).flat().filter(u => u.regn).map(u => u.regn), ...EKSAMEN.uttrykk.map(u => u.vis),
  ];
  const real = python(expressions, []);
  if (!real) return t.skip("python3 is not installed");
  const wrong = expressions.map((source, i) => [source, own(source), real.values[i]])
    // Complex numbers are outside the course, and the interpreter says so instead of showing an answer.
    .filter(([source, a, b]) => (b[0] === "complex" ? a[1] !== "Vises ikke" : !same(source, a, b)));
  assert.deepEqual(wrong, []);
});

test("every program in lecture 1 prints the same and stops with the same error as Python", t => {
  const programs = Object.values(PROGRAM);
  const real = python([], programs);
  if (!real) return t.skip("python3 is not installed");
  for (const [i, source] of programs.entries()) {
    const { utskrift, feil } = kjorProgram(source);
    assert.deepEqual([utskrift.map(line => `${line}\n`).join(""), feil?.navn ?? null], real.programs[i], source);
  }
});

test("the expressions on the lecture pages are found", () => {
  assert.ok(SHOWN.length > 50, `only ${SHOWN.length} found`);
});

test("each step in a calculation keeps the value of the expression", () => {
  for (const source of SHOWN) {
    const { steg, svar } = regnUt(source);
    if (!svar) continue;
    for (const { bits } of steg) {
      const line = bits.map(bit => bit.tekst).join("");
      const rest = regnUt(line);
      assert.deepEqual(rest.svar, svar, `${source}: ${line}`);
    }
  }
});

test("an exam table always has the right answer among its choices", () => {
  const source = readFileSync(new URL("../src/subjects/tdt4109/lectures/forelesning-01/eksamen.tsx", import.meta.url), "utf8");
  const tables = [...source.matchAll(/svar="(verdi|type)" uttrykk=\{EKSAMEN\.(\w+)\} valg=\{(\[[^\]]+\])\}/g)];
  assert.equal(tables.length, Object.keys(EKSAMEN).length);
  for (const [, svar, name, choices] of tables) {
    for (const u of EKSAMEN[name]) assert.ok(JSON.parse(choices).includes(fasit(u.regn ?? u.vis, svar)), `${name}: ${u.vis}`);
  }
});

test("every learning goal in lecture 1 has a source and a theme, and every theme has a goal", async () => {
  const { LAERINGSMAL } = await import("../src/subjects/tdt4109/lectures/laeringsmal.ts");
  const { LECTURE_OUTLINES } = await import("../src/subjects/generated/lectureOutlines.ts");
  const themes = LECTURE_OUTLINES.tdt4109.f1;
  for (const goal of LAERINGSMAL.f1) {
    assert.ok(goal.kilder.length > 0, goal.tekst);
    assert.ok(goal.temaer.length > 0 && goal.temaer.every(id => themes.some(theme => theme.id === id)), goal.tekst);
  }
  for (const theme of themes.filter(item => item.label)) {
    assert.ok(LAERINGSMAL.f1.some(goal => goal.temaer.includes(theme.id)), theme.title);
  }
});

test("the lecture module does not import from another subject", () => {
  const root = new URL("../src/subjects/tdt4109/", import.meta.url);
  assert.ok(existsSync(root));
  for (const file of readdirSync(root, { recursive: true }).filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(readFileSync(new URL(file, root), "utf8"), /from "[^"]*(tdt4120|tdt4160|tma\d+)/, file);
  }
});
