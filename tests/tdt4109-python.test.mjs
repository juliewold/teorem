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

// Lists, tuples, ranges, slices and comprehensions.
const COLLECTIONS = ["[]", "[3, 1, 2]", "['b', 'a']", "(1, 2, 3)", "(5,)", "'kode'", "range(4)", "7", "None"];
const SEQUENCES = ["[10, 20, 30, 40, 50]", "'python'", "(1, 2, 3)"];
const SLICES = ["1:3", ":2", "2:", ":", "::2", "1::2", "::-1", "4:1:-1", "-2:", ":-1", "-3:-1", "5:2", "2:100", "9:", "-100:2", "::-2", ":1:-1", "1:4:2", "::0", "'a':"];
const LISTS = [
  ...COLLECTIONS.flatMap(a => ["len", "sum", "min", "max", "sorted", "list", "tuple", "bool", "str", "type"].map(f => `${f}(${a})`)),
  ...COLLECTIONS.filter(a => a !== "range(4)").flatMap(a => ["+", "*", "==", "!=", "<", "in"].flatMap(op => COLLECTIONS.filter(b => b !== "range(4)").map(b => `${a} ${op} ${b}`))),
  ...SEQUENCES.flatMap(s => [...SLICES, "0", "-1", "9", "-9", "1.0", "'a'"].map(i => `${s}[${i}]`)),
  ...["5", "2, 6", "0, 10, 3", "10, 0, -3", "5, 0", "0, 5, -1", "0", "-3, 3", "1, 10, 0", "2.0", "'3'"].flatMap(a => [`list(range(${a}))`, `range(${a})`, `len(range(${a}))`]),
  ...["append(4)", "append([4, 5])", "extend([4, 5])", "extend('ab')", "extend(4)", "insert(1, 9)", "insert(99, 9)", "insert(-1, 9)", "pop()", "pop(0)", "pop(-2)", "pop(8)", "remove(2)", "remove(8)", "index(2)", "index(8)",
    "count(3)", "sort()", "sort(reverse=True)", "reverse()", "copy()", "clear()", "upper()", "append()", "append(1, 2)"].map(m => `[3, 1, 2, 3].${m}`),
  "'kode'.append('r')", "(1, 2).append(3)", "(1, 2, 1).count(1)", "(1, 2).index(2)", "None.append(1)", "[].pop()", "sorted([3, 1, 2], reverse=True)", "sorted([1, 'a'])", "sorted('kake')",
  "[[1, 2], [3, 4]][1][0]", "[[1, 2], [3, 4]][-1]", "len([[1, 2], [3, 4]])", "[1, 2, [3, 4]][2][1]", "['ab', 'cd'][1][0]", "[(1, 'a'), (2, 'b')][1][1]", "(1)", "(1,)", "()", "1, 2",
  "[x * 2 for x in range(5)]", "[x for x in [3, -1, 4, -5] if x > 0]", "[len(o) for o in ['a', 'bcd']]", "[a + b for a, b in [(1, 2), (3, 4)]]", "sum([x ** 2 for x in range(4)])", "[1 for x in 5]", "[y for x in range(2)]", "[x if x > 1 else 0 for x in range(4)]",
  "list(enumerate(['a', 'b']))", "list('Hei')", "list(5)", "sum(['a', 'b'])", "sum([0.1] * 10)", "sum([1, 2.5])", "sum([0.1, 0.2, 0.3])", "max([])", "min([4])", "[1, 2", "[1 2]", "[1, 2)", "[1, 2][0", "[]  + [1]", "[0] * 3", "3 * ['a']", "[1.0] == [1]",
  "2 in [1, 2]", "'2' in [1, 2]", "[1] in [[1], 2]", "'a' not in ['a']", "[1, 2] == (1, 2)", "None is None", "5 is not None", "type(5) == int", "type('a') == int", "type([]) == list", "not []", "f'{[1, 2]}'", "f'{(1, 2)[0]}'", "[1, 2][True]", "len([1, 2]) - 1", "[4, 5, 6][len([1, 2])]", "[1, 2, 3][0:2][1]", "'abc'[1:][0]", "[1] < [1, 2]", "[2] < [1, 5]",
];

/** Small programs with loops, mutation and scope. Each prints its own result. */
const STATEMENTS = [
  "a = [1, 2]\nb = a\nb.append(3)\nprint(a, b)", "a = [1, 2]\nb = a\nb = b + [3]\nprint(a, b)", "a = [1, 2]\nb = a\nb += [3]\nprint(a, b)", "a = [1]\na += 'xy'\nprint(a)", "a = [1]\na += 5", "a = (1, 2)\nb = a\nb += (3,)\nprint(a, b)",
  "a = [1, 2, 3, 4]\na[1:3] = [9]\nprint(a)\na[::2] = [7, 8]\nprint(a)\na[5:] = [1, 2]\na[1:1] = [0, 0]\nprint(a)\na[::2] = [1]", "a = [1, 2, 3, 4]\ndel a[1]\ndel a[-2:]\nprint(a)\ndel a[4]", "a = 5\ndel a\nprint(a)", "del a",
  "a = (1, 2)\na[0] = 5", "s = 'hei'\ns[0] = 'H'", "a = [1]\na[1] = 5", "x, y = 1, 2\nx, y = y, x\nprint(x, y)", "x, y = 1", "x, y = 1, 2, 3", "x, y = [1]", "a = [1, 2, 3]\na[0], a[2] = a[2], a[0]\nprint(a)", "a = [[0] * 2] * 2\na[0][0] = 1\nprint(a)", "a = [1, [2]]\nb = a.copy()\nb[1].append(3)\nb[0] = 9\nprint(a, b)",
  "a = [1, 1, 2, 1]\nfor x in a:\n    if x == 1:\n        a.remove(x)\nprint(a)", "a = [1, 2, 3]\nfor i in range(len(a)):\n    if a[i] == 2:\n        a.pop(i)", "for i in range(3):\n    i = i * 10\n    print(i, end=' ')\nprint(i)", "for i in 5:\n    print(i)", "for a, b in [(1, 2), (3, 4)]:\n    print(a * b)", "for a, b in [1]:\n    print(a)",
  "for i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    print(i)\nprint('slutt', i)", "i = 0\nwhile True:\n    i += 1\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)\n    if i == 2:\n        break", "for i in range(0):\n    print(i)\nprint(i)", "while x < 3:\n    x += 1", "x += 1",
  "n = 0\ndef f():\n    global n\n    n += 1\n    return n\nf()\nprint(f(), n)", "n = 0\ndef f():\n    n += 1\nf()", "n = 0\ndef f():\n    print(n)\n    n = 1\nf()", "def f():\n    global k\n    k = 5\nf()\nprint(k)", "n = [1]\ndef f():\n    n.append(2)\nf()\nprint(n)", "n = [1]\ndef f():\n    n = [2]\nf()\nprint(n)", "def f(x):\n    x.append(1)\n    x = [5]\n    x.append(6)\n    return x\na = [0]\nprint(f(a), a)",
  "def f(a, b=2, c=3):\n    return a, b, c\nprint(f(1), f(1, 5), f(1, c=7), f(c=1, a=2))", "def f(a, b=2):\n    return a\nf()", "def f(a, b=2):\n    return a\nf(1, 2, 3)", "def f(a, b=2):\n    return a\nf(1, a=2)", "def f(a, b=2):\n    return a\nf(1, d=2)", "def f(a=1, b):\n    return a", "def f(a, l=[]):\n    l.append(a)\n    return l\nf(1)\nprint(f(2))",
  "def f():\n    for i in range(5):\n        if i == 2:\n            return i\nprint(f())", "def f():\n    for i in range(5):\n        return i\nprint(f())", "def f():\n    pass\na, b = f()", "a = [\n    [1, 2],\n    [3, 4],\n]\nfor rad in a:\n    for x in rad:\n        print(x, end='')\n    print()", "a = [1, 2\nprint(a)", "for i in range(3)\n    print(i)", "for i in range(2):\nprint(i)", "for i, x in enumerate('ab'):\n    print(i, x)", "a = [3, 1]\nb = a.sort()\nprint(a, b)\nb.append(1)", "a, b = 5, [1]\na *= 2\nb[0] += 4\nprint(a, b)", "x = 1,\nprint(x)", "a = []\na[0] = 1", "a = 'x'\na += 1",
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
    ...TASKS, ...LANGUAGE, ...LISTS,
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
  programs.push(...STATEMENTS.map(source => ({ name: source, source, answers: [] })));
  const real = python([], programs.map(p => [p.source, p.answers]));
  if (!real) return t.skip("python3 is not installed");
  for (const [i, { name, source, answers }] of programs.entries()) {
    const { raa, feil } = kjorProgram(source, answers);
    assert.deepEqual([raa.replaceAll(INN, "").replaceAll(UT, ""), feil?.navn ?? null], real.programs[i], name);
  }
});

test("the expressions on the lecture pages are found", () => {
  for (const { key, shown, tables, PROGRAM, EKSAMEN } of LECTURES) {
    // Lecture 5 is about functions, so it shows programs instead of single expressions.
    assert.ok(shown.length > 10 || (key === "f5" && Object.keys(PROGRAM).length > 40), `${key}: only ${shown.length} found`);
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
