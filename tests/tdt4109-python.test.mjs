// The small Python interpreter behind TDT4109 (src/subjects/tdt4109/lectures/shared/python.ts) decides every value, type,
// error and output the lectures show. These tests compare it with real Python, so the teaching cannot drift from it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { READY_LECTURES } from "../src/subjects/tdt4109/lectures/lectureList.ts";
import { outlineTopics } from "../src/components/lecture/LectureDefinition/defineLecture.ts";
import { fasit, INN, kjorProgram, minneFra, PythonFeil, regnUt, repr, UT } from "../src/subjects/tdt4109/lectures/shared/python.ts";

// Lecture 8 uses NumPy. Those programs are compared when the Python in use has it: TDT4109_PYTHON=/path/to/python3 npm test
const PYTHON = process.env.TDT4109_PYTHON ?? "python3";
const usesNumpy = source => /\bnp\.|numpy/.test([source].flat().join(" "));

const RUNNER = `
import contextlib, io, json, os, sys, tempfile, urllib.parse, warnings
warnings.simplefilter("ignore")
jobs = json.load(sys.stdin)
try:
    import numpy as np
except ImportError:
    np = None

class requests_stub:
    """Stands in for requests. It answers from the lecture's own data and never uses the network."""
    pages = {}
    class exceptions:
        class RequestException(IOError): pass
        class HTTPError(RequestException): pass
        class ConnectionError(RequestException): pass
        class Timeout(RequestException): pass
    class Response:
        def __init__(self, url, answer):
            code, _, self.text = answer.partition(" ")
            self.url, self.status_code = url, int(code)
            self.ok = self.status_code < 400
        def __repr__(self): return f"<Response [{self.status_code}]>"
        def __bool__(self): return self.ok
        def json(self): return json.loads(self.text)
        def raise_for_status(self):
            if not self.ok: raise requests_stub.exceptions.HTTPError(self.status_code)
    def get(url, params=None, timeout=None):
        if params: url += ("&" if "?" in url else "?") + urllib.parse.urlencode({k: v for k, v in params.items() if v is not None})
        answer = requests_stub.pages.get(url)
        if answer is None and not any(p.startswith("/".join(url.split("/")[:3])) for p in requests_stub.pages): answer = "ConnectionError"
        if answer in ("ConnectionError", "Timeout"): raise getattr(requests_stub.exceptions, answer)("no answer")
        return requests_stub.Response(url, answer or '404 {"feil": "Finnes ikke"}')
sys.modules["requests"] = requests_stub
sys.modules["requests.exceptions"] = requests_stub.exceptions
os.chdir(tempfile.mkdtemp())
def shown(v):
    # A set has no fixed order, so both sides write it sorted.
    if isinstance(v, set) and v and len({type(x) for x in v}) == 1: return "{" + ", ".join(map(repr, sorted(v))) + "}"
    if isinstance(v, (list, tuple)) and any(isinstance(x, set) for x in v): return str([shown(x) for x in v])
    return repr(v)
def value(job):
    try:
        names = {"np": np, "json": json} if "np." in job[0] + job[1] or "json." in job[0] + job[1] else {}
        if np is None and names and "np." in job[0] + job[1]: return None
        exec(job[1], names)
        v = eval(job[0], names)
        return ["dtype" if np and isinstance(v, np.dtype) else type(v).__name__, shown(v)]
    except Exception as e:
        return ["feil", type(e).__name__]
def program(job):
    source, answers, files = job
    if np is None and "numpy" in source: return None
    requests_stub.pages = {n: c for n, c in files.items() if n.startswith("http")}
    for name, content in files.items():
        if name in requests_stub.pages: continue
        with open(name, "w", encoding="utf-8") as f: f.write(content)
    out = io.StringIO()
    error = None
    def reply(prompt=""):
        answer = answers.pop(0)
        print(f"{prompt}{answer}")
        return answer
    with contextlib.redirect_stdout(out):
        try: exec(compile(source, "p", "exec"), {"input": reply, "__name__": "p"})
        except Exception as e: error = type(e).__name__
    for name in os.listdir(): os.remove(name)
    return [out.getvalue(), error]
json.dump({"values": [value(s) for s in jobs["values"]], "programs": [program(s) for s in jobs["programs"]]}, sys.stdout)
`;

/** Values are expressions, or [expression, "x = 5; y = 2"]. Programs are [source, answers to input(), files]. The answer is null when NumPy is missing. */
function python(values, programs) {
  values = values.map(v => (Array.isArray(v) ? [v[0], v[1] ?? ""] : [v, ""]));
  const run = spawnSync(PYTHON, ["-I", "-c", RUNNER], { input: JSON.stringify({ values, programs }), encoding: "utf8" });
  if (run.error?.code === "ENOENT") return null;
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

function own(source, variables) {
  try {
    const { svar, feil } = regnUt(source, minneFra(variables));
    return feil ? ["feil", feil.navn] : [svar.np && svar.type !== "bool" ? `${svar.type}64` : svar.type, repr(svar)];
  } catch (error) {
    if (error instanceof PythonFeil) return ["feil", error.feil.navn];
    throw error;
  }
}

// Each finished lecture: its programs, exam tables and every expression its pages show with an answer, which is
// uttrykk="…" (with med="…"), uttrykk={'…'} and rad("…", …).
async function readPages(key, name) {
  const folder = new URL(`../src/subjects/tdt4109/lectures/${name}/`, import.meta.url);
  const { PROGRAM, SVAR = {}, FILER = {}, EKSAMEN = {}, EKSTRA = [] } = await import(new URL("eksempler.ts", folder));
  const pages = readdirSync(folder).filter(file => file.endsWith(".tsx")).map(file => readFileSync(new URL(file, folder), "utf8"));
  const shown = pages.flatMap(page => [
    ...[...page.matchAll(/ uttrykk=(?:"([^"]+)"|\{'([^']+)'\})(?: med="([^"]+)")?/g)].map(m => [m[1] ?? m[2], m[3]]),
    ...[...page.matchAll(/\brad\(("(?:[^"\\]|\\.)*")/g)].map(m => [JSON.parse(m[1])]),
  ]);
  const tables = pages.flatMap(page => [...page.matchAll(/svar="(verdi|type)" uttrykk=\{EKSAMEN\.(\w+)\}(?: med="([^"]+)")? valg=\{(\[.*?\])\} \/>/g)])
    .map(([, svar, table, med, choices]) => ({ svar, name: table, med, choices: JSON.parse(choices) }));
  return { key, PROGRAM, SVAR, FILER, EKSAMEN, EKSTRA, pages, shown, tables };
}
const LECTURES = await Promise.all(READY_LECTURES.map(({ key }) => readPages(key, `forelesning-${key.slice(1).padStart(2, "0")}`)));
// The course summary (Pensumoppsummering) shows code and answers in the same way.
const SUMMARY = await readPages("pensum", "pensum");
const SHOWN = [...LECTURES, SUMMARY].flatMap(lecture => lecture.shown);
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

// Text methods, dictionaries, sets and JSON.
const STRINGS = ["'Hei på deg'", "'  luft \\n'", "'a--b-c'", "''", "'ABC'", "'abc12'", "'12'", "'xxhei!x'", "'a b  c'", "'linje 1\\nlinje 2\\n'"];
const TEXT_CALLS = ["upper()", "lower()", "capitalize()", "title()", "strip()", "lstrip()", "rstrip()", "strip('x!')", "lstrip('x')", "rstrip('x!')", "isdigit()", "isalpha()", "isalnum()", "isupper()", "islower()", "isspace()",
  "count('a')", "count('-')", "count('')", "find('a')", "find('zz')", "find('-', 2)", "rfind('-')", "index('a')", "replace('a', 'o')", "replace('-', '')", "replace('-', '+', 1)", "replace('', '.')", "split()", "split('-')", "split('-', 1)", "split(' ')", "split('')",
  "splitlines()", "center(14)", "center(13, '*')", "ljust(12, '.')", "rjust(12)", "startswith('a')", "endswith('')", "append('a')", "join(['1', '2'])", "join('xyz')", "join([1, 2])", "keys()", "add(1)", "find(1)", "split(1)"];
const DICT = "d = {'a': 1, 'b': [2, 3], 4: None}";
const BRACES = [
  ...STRINGS.flatMap(s => TEXT_CALLS.map(call => `${s}.${call}`)),
  "'a\\tb'", "r'a\\nb'", "len(r'a\\nb')", "'\\u00f8'", "['a\\tb']",
  "{}", "{'a': 1, 'b': 2, 'a': 3}", "{1: 'x', 1.0: 'y'}", "{(1, 2): 'a'}[(1, 2)]", "{(1, 2): 'a'}[1, 2]", "{[1]: 2}", "{'a': [1, {'b': 5}]}['a'][1]['b']", "{'a': 1}['b']", "{'a': 1}[0]", "{'a' 1}", "{'a': 1", "{'a': 1 'b': 2}", "{1, 2, 2}", "{3, 1, 2}", "{[1], 2}", "{(1, 2)}", "{1, 2}[0]", "{'b', 'a'}",
  "dict()", "set()", "set('hallo')", "set([1, 2, 1])", "set(5)", "list({'a': 1, 'b': 2})", "sorted({'b': 1, 'a': 2})", "dict([(1, 2), (3, 4)])", "dict.fromkeys(['a', 'b'], 0)", "dict.fromkeys('ab')", "type({})", "type({1})", "type({}) == dict", "len({1: 2})", "len({1, 1})", "bool({})", "bool({0})", "str({'a': 1})", "sum({1: 5, 2: 6})", "max({'a': 3, 'b': 1})",
  ...["d['a']", "d['c']", "d['b'][0]", "d[4]", "d.get('a')", "d.get('c')", "d.get('c', 0)", "d.get('b', 0)[1]", "d.keys()", "d.values()", "d.items()", "list(d.items())", "d.pop('a')", "d.pop('c')", "d.pop('c', 7)", "d.copy()", "d.clear()", "d.update({'a': 9})", "'a' in d", "1 in d", "1 in d.values()", "[1] in d", "d == {'b': [2, 3], 4: None, 'a': 1}", "d['a'] + d['b'][1]", "d.append(1)", "d + d", "d.a", "d[0:1]", "list(d)[0]", "len(d)", "d.get([1])", "f\"{d['a']} og {d['b'][0]}\"", "max(d.values())", "[n for n in d]", "[v for n, v in d.items() if n != 'a']"].map(u => [u, DICT]),
  ...["|", "&", "-", "^", "<=", "<", ">", ">=", "==", "!=", "+"].flatMap(op => ["{1, 2} {op} {2, 3}", "{1} {op} {1, 2}", "{1, 2} {op} {1, 2}", "{1} {op} [1]"].map(u => u.replace("{op}", op))),
  ...["union({5})", "intersection([1, 9])", "difference({1})", "symmetric_difference({1, 7})", "issubset({1, 2, 3, 4})", "issuperset([1])", "add(4)", "add(1)", "add([1])", "remove(1)", "remove(9)", "discard(9)", "update([5, 6])", "copy()", "clear()", "append(3)", "get(1)"].map(m => `{1, 2, 3}.${m}`),
  "{1, 2} | {3} & {3, 4}", "{1, 2, 3} - {1} | {9}", "1 in {1, 2}", "[1] in {1, 2}", "sorted({3, 1} | {2})", "{1, 2} == {2, 1}",
  "json.dumps({'a': 1, 'b': [True, None, 2.0]})", "json.dumps({'navn': 'Bjørg'})", "json.dumps({'navn': 'Bjørg'}, ensure_ascii=False)", "json.dumps({'a': [1, 2], 'b': {}}, indent=2)", "json.dumps([], indent=4)", "json.dumps((1, 2))", "json.dumps({1: 'a', True: 'b', None: 0, 2.5: 1})", "json.dumps({(1, 2): 3})", "json.dumps({1, 2})", "json.dumps('hei \"du\"\\n')", "json.dumps(5)",
  "json.loads('{\"a\": [1, 2.0, true, null]}')", "json.loads('[1, 2')", "json.loads(\"{'a': 1}\")", "json.loads('')", "json.loads('[1, 2,]')", "json.loads('{\"a\" 1}')", "json.loads('True')", "json.loads('5 6')", "json.loads('\"tekst\"')", "json.loads('-2.5e3')", "json.loads(5)", "json.loads(json.dumps({1: 2}))", "json.loads('{\"a\": \"\\\\u00f8\"}')",
];

// NumPy arrays with one and two dimensions.
const ARRAY = "a = np.array([3, 1, 2])";
const GRID = "m = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])";
const ARRAYS = [
  "np.array([1, 2.5])", "np.array([1, 'a'])", "np.array([True, False])", "np.array([[1, 2], [30, 4]])", "np.array([[1, 2], [3]])", "np.array([])", "np.array(1, 2)", "np.array([1, 2.5, 10])", "np.array([[0.5, 10], [1 / 3, -2]])", "np.array([1.7, 2], dtype=int)", "np.array(range(3))", "np.array((1, 2))", "type(np.array([1]))", "np.array(['a', 'bcd'])", "np.array([1, 2]).dtype", "np.array([0.5]).dtype",
  "np.arange(5)", "np.arange(2, 5)", "np.arange(0, 1, 0.25)", "np.arange(5, 0, -2)", "np.arange(0, 1, 0.1)", "np.linspace(0, 1, 5)", "np.linspace(0, 10, 4)", "np.linspace(0, 1, 5.0)", "np.zeros(3)", "np.zeros((2, 3))", "np.ones((2, 2), dtype=int)", "np.zeros(2, 3)", "np.pi", "np.sqrt(16)", "np.sqrt([1, 4])", "np.append(np.array([1, 2]), 3)", "np.append([1], [2.5, 3])", "np.array([1, 2, 3]).append(4)",
  ...["a + 1", "a * 2", "a / 2", "a ** 2", "a // 2", "a % 2", "-1 * a", "a + a", "a * a", "a + [10, 20, 30]", "a + [1, 2]", "a - 0.5", "2 ** a", "a > 1", "a == 2", "a[a > 1]", "np.sum(a > 1)", "sum(a)", "np.sum(a)", "np.max(a)", "min(a)", "a.mean()", "np.prod(a)", "a[0]", "a[-1]", "a[3]", "a[0:2]", "a[::-1]", "a[1:1]", "a[0, 1]", "a['x']", "a[0] + 1", "a[0] / 2", "type(a[0])", "a[0] == 3", "list(a)", "a.tolist()", "tuple(a)", "sorted(a)", "len(a)", "a.shape", "a.ndim", "a.size", "1 in a", "bool(a)", "str(a)", "[x * 2 for x in a]", "a.sum()", "np.abs(a - 2)", "abs(a - 2)", "round(a[0] / 7, 2)", "int(a[0])", "float(a[0])", "f'{a[0]:.1f}'", "a.reshape(3, 1)", "a.reshape(2, 2)", "a.copy()", "a.T", "a.append(4)", "[1, 2, 3] * a", "np.sqrt(a)", "np.sin(a)", "a[0] if a[0] > 1 else 0", "np.array([a[0], 5])", "a[1.0]"].map(u => [u, ARRAY]),
  ...["m", "m[0]", "m[1][2]", "m[1, 2]", "m[:, 1]", "m[1, :]", "m[:, 0:1]", "m[0:2, 1:3]", "m[1:]", "m[-1, -1]", "m[3]", "m[0, 3]", "m[0, 1, 2]", "m[::2, ::2]", "m[:, ::-1]", "m.shape", "m.shape[0]", "len(m)", "len(m[0])", "m.size", "m.ndim", "m.T", "m * 2", "m + m", "m + [10, 20, 30]", "m + m[:, 0:1]", "m + np.array([1, 2])", "m / 2", "m > 4", "m[m > 7]", "np.sum(m)", "sum(m)", "sum(m[0])", "np.max(m[:, 1])", "m.tolist()", "list(m)", "tuple(m)[0]", "tuple(m)[0, 1]", "tuple(m)[0][1]", "m.reshape(9)", "m.reshape((1, 9))", "m.reshape(4, 2)", "m.reshape(-1)", "str(m)", "m.flatten()", "5 in m", "m[1:3, 0]", "sorted(m[:, 0], reverse=True)"].map(u => [u, GRID]),
  ["l[0, 1]", "l = [[1, 2], [3, 4]]"], ["l[:, 1]", "l = [[1, 2], [3, 4]]"], ["l - 1", "l = [1, 2]"], ["l.shape", "l = [1, 2]"],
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
  "d = {}\nd['a'] = 1\nd['b'] = 2\nd['a'] += 5\ndel d['b']\nprint(d)\ndel d['x']", "d = {'a': {'b': 1}}\nd['a']['c'] = [1]\nd['a']['c'].append(2)\nprint(d, len(d['a']))", "d = {}\nd['x'] += 1", "d = {'a': 1}\ne = d\nf = d.copy()\ne['b'] = 2\nprint(d, e, f)", "d = {'a': 1, 'b': 2}\nfor n in d:\n    print(n, d[n])\nfor n, v in d.items():\n    print(n, v)\nfor v in d.values():\n    print(v)",
  "d = {'a': 1, 'b': 2}\nfor n in d:\n    d.pop(n)", "d = {'a': 1}\nfor n in d.keys():\n    d['x'] = 1", "d = {'a': 1, 'b': 2}\nfor n in list(d):\n    if d[n] == 1:\n        del d[n]\nprint(d)", "d = {'a': 1}\nfor n in d:\n    d[n] = 5\nprint(d)", "s = {1, 2}\nfor x in s:\n    s.add(x + 2)", "s = set()\ns.add(3)\ns.add(3)\nt = s\nt.add(1)\nprint(s, len(s), s.remove(3), s)", "s = {1}\ns |= {2}\nprint(s)", "s = {1}\ns[0] = 2",
  "import json\nwith open('a.json', 'w') as f:\n    json.dump({'a': [1, 2]}, f, indent=2)\nwith open('a.json') as f:\n    tekst = f.read()\nprint(tekst)\nwith open('a.json') as f:\n    d = json.load(f)\nprint(d['a'][1])\njson.load(f)", "import json\nwith open('b.json') as f:\n    print(json.load(f))", "import json\njson.dump({}, 'a.json')", "import json\njson.load('a.json')", "json.dumps(5)", "import json\nd = json.loads('{\"1\": 2}')\nfor k in d:\n    print(k * 2)",
  "import copy\na = [1, [2]]\nb = copy.deepcopy(a)\nc = a.copy()\na[1].append(3)\nprint(a, b, c)", "from copy import deepcopy\na = [[1]]\nb = deepcopy(a)\nb[0][0] = 2\nprint(a, b)",
  "import numpy as np\na = np.array([1, 2, 3])\nb = a\nc = a.copy()\nd = a[0:2]\nd[0] = 9\nb += 1\na[2] = 7.9\nprint(a, b, c, d)", "import numpy as np\nm = np.zeros((3, 3))\nm[1] = 5\nm[:, 0] = [1, 2, 3]\nm[1:, 1:] = 0.5\nm[0, 2] += 2\nprint(m)\nm[0] = [1, 2]", "import numpy as np\na = np.arange(6)\nb = a.reshape(2, 3)\nb[0, 0] = 9\nprint(a)\nprint(b)", "import numpy as np\nm = np.array([[1, 2], [3, 4]])\nfor rad in m:\n    rad[0] = 0\n    print(rad, sum(rad))\nprint(m)\nm[0], m[1] = m[1], m[0]\nprint(m)", "import numpy as np\na = np.array([1, 2])\nif a == 1:\n    print('ja')", "import numpy as np\na = np.array([1, 2])\ndel a[0]", "import numpy as np\na = np.array([1, 2])\na[0] = 'x'", "import numpy as np\nm = np.array([[1, 2], [3, 4]])\nk = m[:, 0].copy()\nm[:, 0] = m[:, 1]\nm[:, 1] = k\nprint(m)\nm *= 2\nprint(m.T)", "np.array([1])",
  "def f():\n    for i in range(5):\n        if i == 2:\n            return i\nprint(f())", "def f():\n    for i in range(5):\n        return i\nprint(f())", "def f():\n    pass\na, b = f()", "a = [\n    [1, 2],\n    [3, 4],\n]\nfor rad in a:\n    for x in rad:\n        print(x, end='')\n    print()", "a = [1, 2\nprint(a)", "for i in range(3)\n    print(i)", "for i in range(2):\nprint(i)", "for i, x in enumerate('ab'):\n    print(i, x)", "a = [3, 1]\nb = a.sort()\nprint(a, b)\nb.append(1)", "a, b = 5, [1]\na *= 2\nb[0] += 4\nprint(a, b)", "x = 1,\nprint(x)", "a = []\na[0] = 1", "a = 'x'\na += 1",
];

/** Exceptions, reading files line by line, functions as values and recursion. */
const FILE = "with open('t.txt', 'w') as f:\n    f.write('a;1\\nb;x\\n\\nc;3')\n";
const LATER = [
  "try:\n    x = int('a')\n    print('nei')\nexcept ValueError:\n    print('fanget')\nprint('videre')", "try:\n    x = 5\nexcept ValueError:\n    print('fanget')\nelse:\n    print('ellers', x)\nfinally:\n    print('til slutt')", "try:\n    1 / 0\nexcept ValueError:\n    print('a')\nfinally:\n    print('b')\nprint('c')", "try:\n    [1][5]\nexcept (ValueError, IndexError) as e:\n    print(e)\nprint(e)", "try:\n    {}['a']\nexcept Exception as e:\n    print(e)", "try:\n    int('x')\nexcept Exception:\n    print('1')\nexcept ValueError:\n    print('2')", "try:\n    x + 1\nexcept:\n    print('alt')", "try:\n    print(1 / 0)\nexcept ZeroDivisionError as e:\n    print(e)",
  "def f(x):\n    try:\n        return 10 / x\n    except ZeroDivisionError:\n        return None\n    finally:\n        print('ferdig')\nprint(f(2), f(0))", "def f():\n    try:\n        return 1\n    finally:\n        return 2\nprint(f())", "for x in ['1', 'a', '3']:\n    try:\n        print(int(x))\n    except ValueError:\n        continue\n    print('ok')", "while True:\n    try:\n        x = int('5')\n        break\n    except ValueError:\n        pass\nprint(x)", "try:\n    try:\n        int('a')\n    except TypeError:\n        print('indre')\nexcept ValueError:\n    print('ytre')", "try:\n    int('a')\nexcept ValueError:\n    [][0]", "try:\n    json.loads('[')\nexcept NameError as e:\n    print(e)",
  "import json\ntry:\n    json.loads('[')\nexcept ValueError:\n    print('v')", "import json\ntry:\n    json.loads('[')\nexcept json.JSONDecodeError:\n    print('j')", "try:\n    print('a')\nprint('b')", "except ValueError:\n    pass", "try:\n    pass\nexcept ValueError\n    pass",
  "def f(x):\n    if x < 0:\n        raise ValueError('negativ')\n    return x\nprint(f(1))\ntry:\n    f(-1)\nexcept ValueError as e:\n    print('feil:', e)\nf(-2)", "raise RuntimeError", "raise RuntimeError('stopp')", "raise 'tekst'", "raise Exception('x')", "def f(n):\n    return f(n + 1)\ntry:\n    f(0)\nexcept RecursionError:\n    print('for dypt')\nf(0)",
  FILE + "with open('t.txt') as f:\n    for linje in f:\n        print(repr(linje) if False else linje.strip())", FILE + "with open('t.txt') as f:\n    print(f.readlines())\n    print(f.readlines(), [f.read()])", FILE + "with open('t.txt') as f:\n    a = f.readline()\n    b = f.readline()\n    print([a, b])\n    for linje in f:\n        print([linje])\n    print([f.readline()])", FILE + "with open('t.txt') as f:\n    print([x.strip().split(';') for x in f])", FILE + "with open('t.txt', 'a') as f:\n    f.write('ny')\n    f.writelines(['1', '2\\n'])\nwith open('t.txt') as f:\n    print(f.read())", FILE + "with open('t.txt', 'w') as f:\n    pass\nwith open('t.txt') as f:\n    print([f.read()], list(f))", FILE + "f = open('t.txt', encoding='utf-8')\nprint(len(f.read()))\nf.close()\nf.read()", FILE + "with open('t.txt') as f:\n    f.write('x')", FILE + "with open('t.txt', 'w') as f:\n    f.read()", "open('mangler.txt')", "try:\n    open('mangler.txt')\nexcept FileNotFoundError:\n    print('borte')", "with open('n.txt', 'a') as f:\n    print(f.write('abc'))\n    f.write(5)", "open('n.txt', 'w').writelines([1])",
  "def dobbel(x):\n    return 2 * x\nf = dobbel\nprint(f(4), dobbel(f(1)))\ndef bruk(g, x):\n    return g(g(x))\nprint(bruk(dobbel, 3), bruk(lambda x: x + 1, 3), bruk(str, 5), bruk(len, 'ab'))", "f = lambda a, b: a * b\nprint(f(3, 4))\nf(1)", "k = 3\nf = lambda x: x * k\nk = 10\nprint(f(2))", "x = 5\nx(2)", "def f():\n    return 1\nf = 2\nprint(f)\nf()", "def f(g):\n    return g + 1\nf(len)", "print(sorted(['bbb', 'a', 'cc'], key=len), sorted([3, -5, 1], key=abs, reverse=True), max(['a', 'bbb'], key=len), min([(1, 5), (2, 3)], key=lambda p: p[1]))", "a = [('x', 2), ('y', 1), ('z', 2)]\na.sort(key=lambda p: p[1], reverse=True)\nprint(a)", "def siste(t):\n    return t[-1]\nd = {'a': 3, 'b': 1}\nprint(sorted(['ab', 'ca'], key=siste), sorted(d, key=lambda k: d[k]), max(d, key=d.get) if False else max(d, key=lambda k: d[k]))", "def a(x):\n    return x + 1\ndef b(x):\n    return x * 2\nfor f in [a, b]:\n    print(f(5))", "import math\nf = math.sqrt\nprint(f(16), [g(4) for g in [math.sqrt, float]])", "def f(x):\n    return x\nprint(f == f, type(f), type(len))",
  "def fak(n):\n    if n <= 1:\n        return 1\n    return n * fak(n - 1)\nprint(fak(5), fak(0), fak(20))", "def s(l):\n    if len(l) == 0:\n        return 0\n    return l[0] + s(l[1:])\nprint(s([4, 5, 6]), s([]))", "def s(l):\n    t = 0\n    for x in l:\n        if isinstance(x, list):\n            t += s(x)\n        else:\n            t += x\n    return t\nprint(s([1, [2, [3, 4]], 5]))", "def f(x: int, y: str = 'a') -> str:\n    return y * x\nprint(f(3))", "isinstance(5, 5)",
  "import requests\ntry:\n    requests.get('https://ukjent.example/')\nexcept ConnectionError:\n    print('innebygd')\nexcept requests.exceptions.RequestException:\n    print('requests')", "import requests\nrequests.get('https://ukjent.example/')", "requests.get('https://ukjent.example/')",
];
const LATER_VALUES = ["isinstance([1], list)", "isinstance((1,), list)", "isinstance(True, int)", "isinstance(5, (str, int))", "isinstance('a', float)", "sorted([3, 1], key=None)", "max([1, 2], key=5)", "type(ValueError('a'))"];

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
    ...TASKS, ...LANGUAGE, ...LISTS, ...BRACES, ...ARRAYS, ...LATER_VALUES,
  ];
  const real = python(expressions, []);
  if (!real) return t.skip("python3 is not installed");
  const wrong = expressions.map((source, i) => [source, own(...[source].flat()), real.values[i]])
    // Complex numbers are outside the course, and the interpreter says so instead of showing an answer.
    .filter(([source, a, b]) => b && (b[0] === "complex" ? a[1] !== "Vises ikke" : !same([source].flat()[0], a, b)));
  assert.deepEqual(wrong, []);
});

test("every program in the lectures prints the same and stops with the same error as Python", t => {
  const programs = [...LECTURES, SUMMARY].flatMap(({ key, PROGRAM, SVAR, FILER, EKSTRA }) => [
    ...Object.entries(PROGRAM).map(([name, source]) => ({ name: `${key} ${name}`, source, answers: SVAR[name] ?? [], files: FILER[name] })),
    ...EKSTRA.map(source => ({ name: `${key} extra`, source, answers: [] })),
  ]);
  programs.push(...[...STATEMENTS, ...LATER].map(source => ({ name: source, source, answers: [] })));
  const real = python([], programs.map(p => [p.source, p.answers, p.files ?? {}]));
  if (!real) return t.skip("python3 is not installed");
  for (const [i, { name, source, answers, files }] of programs.entries()) {
    if (!real.programs[i]) continue;
    const { raa, feil } = kjorProgram(source, answers, files);
    assert.deepEqual([raa.replaceAll(INN, "").replaceAll(UT, ""), feil?.navn ?? null], real.programs[i], name);
  }
});

test("the numbers behind every plot can be calculated", async () => {
  // Plots live in whichever lecture teaches them, so every lecture folder that exports PLOTT is checked.
  const lectureDir = new URL("../src/subjects/tdt4109/lectures/", import.meta.url);
  const folders = readdirSync(lectureDir).filter(folder => /^forelesning-\d+$/.test(folder));
  const plots = {};
  for (const folder of folders) {
    const module = await import(new URL(`${folder}/eksempler.ts`, lectureDir));
    if (module.PLOTT) Object.assign(plots, module.PLOTT);
  }
  assert.ok(Object.keys(plots).length > 0, "no plots found in any lecture");
  for (const [name, source] of Object.entries(plots)) {
    if (source.includes("random")) continue;
    // The same lines that Plott leaves out before it reads the series.
    const numbers = source.split("\n").filter(line => !/matplotlib|^\s*(plt|ax|fig)\b/.test(line)).join("\n");
    assert.equal(kjorProgram(numbers).feil, undefined, name);
  }
});

test("the expressions on the lecture pages are found", () => {
  for (const { key, shown, tables, PROGRAM, EKSAMEN, pages } of LECTURES) {
    // Lectures teach mostly with programs and tracing, so a lecture is not required to show many single expressions.
    // It must still show at least one answered expression, exam table or program with its output, so an empty page is caught.
    const programsShown = pages.flatMap(page => [...page.matchAll(/PROGRAM\.\w+/g)]).length;
    assert.ok(shown.length + tables.length + programsShown >= 1, `${key}: no answered expression, exam table or program on the pages`);
    assert.equal(tables.length, Object.keys(EKSAMEN).length, key);
  }
});

test("each step in a calculation keeps the value of the expression", () => {
  for (const [source, variables] of SHOWN) {
    const minne = minneFra(variables);
    if (own(source, variables)[0] === "feil") continue;
    const { steg, svar } = regnUt(source, minne);
    // An array is shown as array([1, 2]), which is not code you can run.
    if (usesNumpy([source, variables ?? ""])) continue;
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

// The learning goals of a lecture are in its own folder: laeringsmal.ts exports one list of goals.
async function goalsOf(key) {
  const folder = `forelesning-${key.slice(1).padStart(2, "0")}`;
  return Object.values(await import(new URL(`../src/subjects/tdt4109/lectures/${folder}/laeringsmal.ts`, import.meta.url)))[0];
}

test("every learning goal has a source and a theme, and every theme has a goal", async () => {
  for (const { key, topics } of READY_LECTURES) {
    const goals = await goalsOf(key);
    for (const goal of goals) {
      assert.ok(goal.kilder.length > 0, goal.tekst);
      assert.ok(goal.temaer.length > 0 && goal.temaer.every(id => topics.some(theme => theme.id === id)), goal.tekst);
    }
    for (const theme of topics.filter(item => item.label)) {
      assert.ok(goals.some(goal => goal.temaer.includes(theme.id)), theme.title);
    }
  }
});

test("the course summary covers every lecture and links to themes that exist", async () => {
  const numbers = SUMMARY.pages.flatMap(page => [
    ...[...page.matchAll(/temaer=\{(\[.*?\])\}/g)].flatMap(m => JSON.parse(m[1])),
    ...[...page.matchAll(/<Tema nr="([^"]+)"/g)].map(m => m[1]),
  ]);
  for (const number of numbers) {
    const [lecture, label] = number.split(".");
    assert.ok(outlineTopics(READY_LECTURES.find(item => item.key === `f${lecture}`).topics).some(theme => theme.label === label), number);
  }
  for (const { key } of LECTURES) assert.ok(numbers.some(number => `f${number.split(".")[0]}` === key), key);
  // Every program is shown, so an unused one is noticed.
  const text = SUMMARY.pages.join("\n");
  for (const name of Object.keys(SUMMARY.PROGRAM)) assert.match(text, new RegExp(`navn="${name}"|PROGRAM\\.${name}\\b`), name);
});

test("the lecture module does not import from another subject", () => {
  const root = new URL("../src/subjects/tdt4109/", import.meta.url);
  assert.ok(existsSync(root));
  for (const file of readdirSync(root, { recursive: true }).filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(readFileSync(new URL(file, root), "utf8"), /from "[^"]*(tdt4120|tdt4160|tma\d+)/, file);
  }
});
