// Sorting and searching in the TDT4120 library: the results are right for any input, and the texts and the code belong together.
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
const { partition, PARTITION_CODE, RANDOMIZED_PARTITION_CODE } = await load("sortering/partition.ts");
const { partitionSteps, quicksortSteps } = await load("algoritmer/quicksort/steg.ts");
const { QUICKSORT_CODE } = await load("algoritmer/quicksort/pseudokode.ts");
const { QUICKSORT_EXAMPLES } = await load("algoritmer/quicksort/eksempler.ts");
const { RANDOMIZED_QUICKSORT_CODE } = await load("algoritmer/randomized-quicksort/pseudokode.ts");
const { RANDOMIZED_QUICKSORT_EXAMPLES } = await load("algoritmer/randomized-quicksort/eksempler.ts");
const { mergeSortSteps } = await load("algoritmer/merge-sort/steg.ts");
const { MERGE_SORT_CODE } = await load("algoritmer/merge-sort/pseudokode.ts");
const { searchSteps } = await load("algoritmer/binary-search/steg.ts");
const { BISECT_CODE } = await load("algoritmer/binary-search/pseudokode.ts");
const { randomizedSelectSteps } = await load("algoritmer/randomized-select/steg.ts");
const { RANDOMIZED_SELECT_CODE } = await load("algoritmer/randomized-select/pseudokode.ts");
const { countingSortSteps } = await load("algoritmer/counting-sort/steg.ts");
const { COUNTING_SORT_CODE } = await load("algoritmer/counting-sort/pseudokode.ts");
const { digitOf, radixSortSteps, sortByDigit, sortByDigitUnstable } = await load("algoritmer/radix-sort/steg.ts");
const { RADIX_SORT_CODE, UNSTABLE_CODE, WRONG_DIRECTION_CODE } = await load("algoritmer/radix-sort/pseudokode.ts");
const { bucketSortSteps } = await load("algoritmer/bucket-sort/steg.ts");
const { BUCKET_SORT_CODE } = await load("algoritmer/bucket-sort/pseudokode.ts");

const ascending = values => [...values].sort((a, b) => a - b);
const last = steps => steps[steps.length - 1];
/** The same numbers in every run. */
function random(seed) {
  return () => (seed = (seed * 48271) % 2147483647) / 2147483647;
}
function shuffled(n, next) {
  const values = Array.from({ length: n }, (_, index) => index + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.map(line => line.n));
  for (const step of steps) {
    for (const line of [...(step.lines ?? [step.line]), ...(step.next ?? []).map(({ n }) => n)]) assert.ok(line === null || lines.has(line), `line ${line}`);
    assert.doesNotMatch([step.heading, step.text, step.note, ...step.vars.flat()].join(" "), /undefined|NaN|Infinity|\[object/);
  }
}

test("Partition: small ones to the left, large ones to the right, and the pivot between them", () => {
  const next = random(7);
  for (let round = 0; round < 200; round++) {
    const values = Array.from({ length: 2 + Math.floor(next() * 8) }, () => Math.floor(next() * 6));
    const A = [...values], p = 1 + Math.floor(next() * (A.length - 1)), r = A.length, x = A[r - 1];
    let q;
    for (const event of partition(A, p, r)) {
      if (event.kind === "compare") {
        assert.ok(A.slice(p - 1, event.i).every(value => value <= x));
        assert.ok(A.slice(event.i, event.j - 1).every(value => value > x));
      }
      if (event.kind === "placed") q = event.q;
    }
    assert.equal(A[q - 1], x);
    assert.ok(A.slice(p - 1, q - 1).every(value => value <= x) && A.slice(q, r).every(value => value > x));
    assert.deepEqual(A.slice(0, p - 1), values.slice(0, p - 1), "nothing before p is touched");
    assert.deepEqual(ascending(A), ascending(values));
  }
});

test("Quicksort and Randomized-Quicksort sort, and the worst case compares every pair", () => {
  const next = random(11);
  for (let round = 0; round < 60; round++) {
    const values = Array.from({ length: 2 + Math.floor(next() * 6) }, () => Math.floor(next() * 9));
    assert.deepEqual(last(quicksortSteps(values)).rows.result.cells.map(cell => cell.value), ascending(values));
  }
  for (const input of Object.values(QUICKSORT_EXAMPLES)) assertReadable(quicksortSteps(input), QUICKSORT_CODE);
  for (const { input, picks } of Object.values(RANDOMIZED_QUICKSORT_EXAMPLES)) {
    const steps = quicksortSteps(input, picks);
    assert.deepEqual(last(steps).rows.result.cells.map(cell => cell.value), ascending(input));
    assertReadable(steps, RANDOMIZED_QUICKSORT_CODE);
  }
  assertReadable(partitionSteps(QUICKSORT_EXAMPLES.average), PARTITION_CODE);
  assertReadable(partitionSteps(QUICKSORT_EXAMPLES.average, [3]), RANDOMIZED_PARTITION_CODE);
  const comparisons = steps => last(steps).counters[0][1], { worst, best } = QUICKSORT_EXAMPLES;
  assert.equal(comparisons(quicksortSteps(worst)), 10);
  assert.equal(comparisons(quicksortSteps(best)), 10, "seven elements in the best case cost as much as five in the worst");
});

test("Merge-Sort sorts, with equal values too", () => {
  const next = random(13);
  for (const n of [2, 4, 8]) for (let round = 0; round < 20; round++) {
    const values = Array.from({ length: n }, () => Math.floor(next() * 7));
    const { steps, tree } = mergeSortSteps(values);
    assert.deepEqual(last(steps).nodes[`merge-0-0`].cells.map(cell => cell.value), ascending(values));
    assert.equal(tree.nodes["merge-0-0"].row, 2 * Math.log2(n));
    assertReadable(steps, MERGE_SORT_CODE);
  }
});

test("Bisect finds every value, and gives nil for the ones that are not there", () => {
  for (const length of [1, 2, 7, 10]) {
    const A = Array.from({ length }, (_, index) => 2 * index + 1);
    for (let v = 0; v <= 2 * length; v++) {
      const steps = searchSteps(A, v), index = A.indexOf(v);
      assert.equal(last(steps).found, index < 0 ? null : index + 1);
      assert.equal(last(steps).line, index < 0 ? "8" : "4");
      assert.ok(last(steps).comparisons <= Math.floor(Math.log2(length)) + 1);
      assertReadable(steps, BISECT_CODE);
    }
  }
});

test("Randomized-Select gives the number with the right rank, whatever RANDOM picks", () => {
  const next = random(17);
  for (let round = 0; round < 60; round++) {
    const n = 1 + Math.floor(next() * 6), values = shuffled(n, next);
    for (let rank = 1; rank <= n; rank++) {
      // The picks have to be in A[p : r], which depends on the run, so each is drawn when it is needed.
      let p = 1, r = n, i = rank;
      const A = [...values], picks = [];
      while (p < r) {
        const pick = p + Math.floor(next() * (r - p + 1));
        picks.push(pick);
        [A[pick - 1], A[r - 1]] = [A[r - 1], A[pick - 1]];
        let q;
        for (const event of partition(A, p, r)) if (event.kind === "placed") q = event.q;
        const k = q - p + 1;
        if (i === k) break;
        if (i < k) r = q - 1;
        else { i -= k; p = q + 1; }
      }
      const steps = randomizedSelectSteps(values, rank, picks), { figure, final } = last(steps);
      assert.ok(final);
      assert.equal(figure.arr[figure.done - 1], rank);
      assertReadable(steps, RANDOMIZED_SELECT_CODE);
    }
  }
});

test("Counting-Sort sorts, and equal values keep their order", () => {
  const next = random(19);
  for (let round = 0; round < 40; round++) {
    const k = Math.floor(next() * 5), values = Array.from({ length: 1 + Math.floor(next() * 7) }, () => Math.floor(next() * (k + 1)));
    const steps = countingSortSteps(values, k), { B } = last(steps).figure;
    assert.deepEqual(B.map(({ v }) => v), ascending(values));
    B.forEach(({ v, mark }, index) => { if (B[index - 1]?.v === v) assert.equal(mark, B[index - 1].mark + "′"); });
    assertReadable(steps, COUNTING_SORT_CODE);
  }
});

test("Radix-Sort needs a stable sort and the least significant digit first", () => {
  const next = random(23);
  for (let round = 0; round < 40; round++) {
    const values = Array.from({ length: 8 }, () => Math.floor(next() * 1000));
    assert.deepEqual([1, 2, 3].reduce(sortByDigit, values), ascending(values));
  }
  assert.deepEqual(sortByDigit([31, 11, 21], 1), [31, 11, 21]);
  assert.deepEqual(sortByDigitUnstable([31, 11, 20], 1), [20, 11, 31]);
  assert.equal(digitOf(457, 3), 4);
  const results = { riktig: [329, 451, 457, 839], feil: [451, 457, 329, 839], ustabil: [329, 457, 451, 839] };
  const code = { riktig: RADIX_SORT_CODE, feil: WRONG_DIRECTION_CODE, ustabil: UNSTABLE_CODE };
  for (const [variant, result] of Object.entries(results)) {
    const steps = radixSortSteps(variant);
    assert.deepEqual(last(steps).figure.rowOut, result);
    assert.equal(last(steps).figure.isSorted, variant === "riktig");
    assertReadable(steps, code[variant]);
  }
});

test("Bucket-Sort sorts, also when every number is in the same bucket", () => {
  const next = random(29);
  const inputs = [[0.19, 0.18, 0.17, 0.16, 0.15], [0.5], [0, 0.99], ...Array.from({ length: 30 }, () => Array.from({ length: 6 }, () => Math.floor(next() * 100) / 100))];
  for (const values of inputs) {
    const steps = bucketSortSteps(values);
    assert.deepEqual(last(steps).figure.result, ascending(values));
    assertReadable(steps, BUCKET_SORT_CODE);
  }
});
