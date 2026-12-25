// Dynamic programming in the TDT4120 library: the answers are right for any input, and the texts and the code belong together.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

const server = await createServer({
  configFile: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/bibliotek/" + path);
const { callTree, EXAMPLE_PRICES } = await load("dynamisk-programmering/stavkapping.ts");
const { cutRodSteps } = await load("dynamisk-programmering/kuttrekursjon.ts");
const { EXAMPLE_X, EXAMPLE_Y } = await load("dynamisk-programmering/lcs.ts");
const { EXAMPLE_KNAPSACK } = await load("dynamisk-programmering/ryggsekk.ts");
const { stairCalls } = await load("dynamisk-programmering/trapp.ts");
const { CUT_ROD_CODE } = await load("algoritmer/cut-rod/pseudokode.ts");
const { MEMOIZED_CUT_ROD_CODE } = await load("algoritmer/memoized-cut-rod/pseudokode.ts");
const { BOTTOM_UP_CUT_ROD_CODE } = await load("algoritmer/bottom-up-cut-rod/pseudokode.ts");
const { bottomUpCutRodSteps } = await load("algoritmer/bottom-up-cut-rod/steg.ts");
const { PRINT_CUT_ROD_CODE } = await load("algoritmer/print-cut-rod-solution/pseudokode.ts");
const { printCutRodSteps } = await load("algoritmer/print-cut-rod-solution/steg.ts");
const { LCS_LENGTH_CODE } = await load("algoritmer/lcs-length/pseudokode.ts");
const { lcsLengthSteps } = await load("algoritmer/lcs-length/steg.ts");
const { PRINT_LCS_CODE } = await load("algoritmer/print-lcs/pseudokode.ts");
const { printLcsSteps } = await load("algoritmer/print-lcs/steg.ts");
const { KNAPSACK_CODE } = await load("algoritmer/knapsack/pseudokode.ts");
const { knapsackSteps } = await load("algoritmer/knapsack/steg.ts");
const { KNAPSACK_ITEMS_CODE } = await load("algoritmer/knapsack-items/pseudokode.ts");
const { knapsackItemsSteps } = await load("algoritmer/knapsack-items/steg.ts");

const last = steps => steps[steps.length - 1];
const sum = numbers => numbers.reduce((total, x) => total + x, 0);
/** The same input in every run. */
function numbers(seed) {
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return limit => Math.floor(next() * limit);
}
const samples = (count, seed, make) => { const next = numbers(seed); return Array.from({ length: count }, () => make(next)); };
const subsets = n => Array.from({ length: 2 ** n }, (_, bits) => Array.from({ length: n }, (_, i) => i).filter(i => bits >> i & 1));
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.filter(line => !line.hdr).map(line => String(line.n)));
  for (const step of steps) {
    if (step.line !== undefined) assert.ok(lines.has(step.line), `line ${step.line}`);
    assert.doesNotMatch([step.title ?? "", step.heading, step.text, ...step.vars.flat()].join(" "), /undefined|null|NaN|Infinity|\[object/);
  }
}

const rods = [EXAMPLE_PRICES, ...samples(40, 7, next => [0, ...Array.from({ length: 1 + next(6) }, () => 1 + next(20))])];
/** The best price, found by trying every way to cut the rod. */
const bestPrice = prices => Math.max(...subsets(prices.length - 2).map(cuts => {
  const ends = [0, ...cuts.map(cut => cut + 1), prices.length - 1];
  return sum(ends.slice(1).map((end, k) => prices[end - ends[k]]));
}));

test("all four rod-cutting algorithms find the best price", () => {
  for (const prices of rods) {
    const n = prices.length - 1, best = bestPrice(prices);
    const plain = cutRodSteps(prices, false), stored = cutRodSteps(prices, true), bottomUp = bottomUpCutRodSteps(prices), print = printCutRodSteps(prices);
    assertReadable(plain, CUT_ROD_CODE);
    assertReadable(stored, MEMOIZED_CUT_ROD_CODE);
    assertReadable(bottomUp, BOTTOM_UP_CUT_ROD_CODE);
    assertReadable(print, PRINT_CUT_ROD_CODE);
    assert.deepEqual([last(plain).value[0], last(stored).value[0], last(bottomUp).r[n]], [best, best, best]);
    assert.deepEqual([sum(last(print).pieces), sum(last(print).pieces.map(piece => prices[piece])), last(print).n], [n, best, 0]);
  }
});

test("Cut-Rod makes 2^n calls, and with a cache every length is worked out once", () => {
  for (const prices of rods) {
    const n = prices.length - 1, calls = callTree(n), stored = last(cutRodSteps(prices, true));
    assert.equal(calls.length, 2 ** n);
    assert.equal(Object.keys(last(cutRodSteps(prices, false)).value).length, 2 ** n);
    assert.deepEqual(Object.keys(stored.cache).map(Number), Array.from({ length: n }, (_, i) => i + 1));
    assert.ok(stored.looked.every(id => calls[id].kids.every(kid => stored.value[kid] === undefined)));
  }
});

test("LCS-Length finds the longest common subsequence, and PRINT-LCS prints one of that length", () => {
  const isSubsequence = (part, text) => { let k = 0; for (const x of text) if (x === part[k]) k++; return k === part.length; };
  const word = next => Array.from({ length: 1 + next(6) }, () => "ABCD"[next(4)]).join("");
  for (const [X, Y] of [[EXAMPLE_X, EXAMPLE_Y], ...samples(60, 11, next => [word(next), word(next)])]) {
    const best = Math.max(...subsets(X.length).map(chosen => chosen.map(i => X[i]).join("")).filter(part => isSubsequence(part, Y)).map(part => part.length));
    const length = lcsLengthSteps(X, Y), print = printLcsSteps(X, Y), { printed } = last(print);
    assertReadable(length, LCS_LENGTH_CODE);
    assertReadable(print, PRINT_LCS_CODE);
    assert.equal(last(length).table[X.length][Y.length], best);
    assert.equal(printed.length, best);
    assert.ok(isSubsequence(printed, X) && isSubsequence(printed, Y));
  }
  assert.equal(last(printLcsSteps(EXAMPLE_X, EXAMPLE_Y)).printed, "BCB");
});

test("Knapsack′ finds the best value, and HENT-UT finds items that give it", () => {
  const problems = samples(60, 13, next => ({ capacity: 1 + next(9), items: Array.from({ length: 1 + next(5) }, () => ({ weight: 1 + next(6), value: 1 + next(9) })) }));
  for (const problem of [EXAMPLE_KNAPSACK, ...problems]) {
    const { items, capacity } = problem, weight = chosen => sum(chosen.map(i => items[i].weight)), value = chosen => sum(chosen.map(i => items[i].value));
    const best = Math.max(...subsets(items.length).filter(chosen => weight(chosen) <= capacity).map(value));
    const fill = knapsackSteps(problem), trace = knapsackItemsSteps(problem), chosen = last(trace).chosen.map(item => item - 1);
    assertReadable(fill, KNAPSACK_CODE);
    assertReadable(trace, KNAPSACK_ITEMS_CODE);
    assert.equal(last(fill).table[items.length][capacity], best);
    assert.equal(value(chosen), best);
    assert.ok(weight(chosen) <= capacity);
  }
  assert.deepEqual(last(knapsackItemsSteps(EXAMPLE_KNAPSACK)).chosen, [2, 1]);
});

test("a cell in a table is only worked out from cells that have a value", () => {
  for (const steps of [lcsLengthSteps(EXAMPLE_X, EXAMPLE_Y), knapsackSteps(EXAMPLE_KNAPSACK)]) {
    for (const { table, arrows } of steps) for (const { to } of arrows) assert.notEqual(table[to.i][to.j], null);
    assert.ok(last(steps).table.every((row, i) => row.every((value, j) => value !== null || (i === 0 && j === 0))));
  }
});

test("the calls for the stairs are the recursion f(n) = f(n − 1) + f(n − 2)", () => {
  const f = [1, 1, 2, 3, 5, 8];
  for (const n of f.keys()) {
    const calls = stairCalls(n);
    assert.equal(calls.filter(call => call.kids.length === 0).length, f[n]);
    for (const call of calls) assert.deepEqual(call.kids.map(kid => calls[kid].n), call.n >= 2 ? [call.n - 1, call.n - 2] : []);
  }
});
