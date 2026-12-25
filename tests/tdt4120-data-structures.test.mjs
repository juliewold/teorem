// Data structures in the TDT4120 library: the runs are right for any input, and the texts and the code belong together.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

const server = await createServer({
  configFile: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/bibliotek/algoritmer/" + path);
const { STACK_CODE } = await load("stack/pseudokode.ts");
const { stackSteps } = await load("stack/steg.ts");
const { QUEUE_CODE } = await load("queue/pseudokode.ts");
const { queueSteps } = await load("queue/steg.ts");
const { LIST_INSERT_CODE } = await load("list-insert/pseudokode.ts");
const { listInsertSteps } = await load("list-insert/steg.ts");
const { LIST_DELETE_CODE } = await load("list-delete/pseudokode.ts");
const { listDeleteSteps } = await load("list-delete/steg.ts");
const { CHAINED_HASH_CODE } = await load("chained-hash/pseudokode.ts");
const { chainedHashSteps } = await load("chained-hash/steg.ts");
const { TABLE_INSERT_CODE } = await load("table-insert/pseudokode.ts");
const { tableInsertSteps } = await load("table-insert/steg.ts");

const last = steps => steps[steps.length - 1];
const values = cells => cells.map(cell => cell.value);
const counter = (step, name) => step.counters.find(([key]) => key === name)[1];
/** The same input in every run. */
function numbers(seed) {
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return limit => Math.floor(next() * limit);
}
const samples = (count, seed, make) => { const next = numbers(seed); return Array.from({ length: count }, () => make(next)); };
const distinct = (next, count) => { const keys = new Set(); while (keys.size < count) keys.add(1 + next(40)); return [...keys]; };
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.filter(line => !line.hdr).map(line => line.n));
  for (const step of steps) {
    for (const line of [step.line ?? [], (step.next ?? []).map(({ n }) => n)].flat()) assert.ok(lines.has(line), `line ${line}`);
    assert.doesNotMatch([step.heading, step.text, ...step.vars.map(([, value]) => value ?? "–"), ...step.counters.flat()].join(" "), /undefined|null|NaN|\[object/);
  }
}

test("the stack takes out the last number first, and says overflow when it is full", () => {
  for (const { size, wanted } of samples(60, 11, next => ({ size: 1 + next(4), wanted: Array.from({ length: 1 + next(10) }, () => next(3) ? 1 + next(40) : "pop") }))) {
    const model = [], returned = [], operations = [];
    let overflows = 0;
    for (const operation of wanted) {
      if (operation === "pop" && !model.length) continue;
      operations.push(operation);
      if (operation === "pop") returned.push(model.pop());
      else if (model.length === size) overflows++;
      else model.push(operation);
    }
    const steps = stackSteps(size, operations), end = last(steps);
    assertReadable(steps, STACK_CODE);
    assert.equal(end.top, model.length);
    assert.deepEqual(values(end.cells), Array.from({ length: size }, (_, i) => model[i] ?? null));
    assert.deepEqual(steps.filter(step => step.line === "PO4").map(step => step.x.value), returned);
    assert.equal(steps.filter(step => step.line === "PU2").length, overflows);
  }
});

test("the queue takes out the first number first, also when it goes past the last place", () => {
  for (const wanted of samples(60, 13, next => Array.from({ length: 1 + next(14) }, () => next(5) > 1 ? 1 + next(40) : "dequeue"))) {
    const model = [], returned = [], operations = [];
    for (const operation of wanted) {
      if (operation === "dequeue" ? !model.length : model.length === 4) continue;
      operations.push(operation);
      if (operation === "dequeue") returned.push(model.shift()); else model.push(operation);
    }
    const steps = queueSteps(operations), end = last(steps), now = values(last(end.rows));
    assertReadable(steps, QUEUE_CODE);
    assert.deepEqual(model.map((_, i) => now[(end.head - 1 + i) % 4]), model);
    assert.equal(now.filter(value => value !== null).length, model.length);
    assert.equal((end.head - 1 + model.length) % 4, end.tail - 1);
    assert.deepEqual(steps.filter(step => step.returned !== undefined).map(step => step.returned), returned);
  }
});

test("LIST-INSERT puts the node after y, and LIST-DELETE takes out only the node that was found", () => {
  for (const { keys, at, x } of samples(60, 17, next => { const [x, ...keys] = distinct(next, 2 + next(4)); return { x, keys, at: next(keys.length) }; })) {
    const list = keys.toReversed(), steps = listInsertSteps(keys, x, list[at]);
    assertReadable(steps, LIST_INSERT_CODE);
    assert.deepEqual(last(last(steps).rows), [...list.slice(0, at + 1), x, ...list.slice(at + 1)]);

    const removed = listDeleteSteps(keys, keys[at]);
    assertReadable(removed, LIST_DELETE_CODE);
    assert.deepEqual(last(last(removed).rows), keys.filter(key => key !== keys[at]));
    assert.equal(counter(last(removed), "Sammenligninger"), at + 1);

    const missing = listDeleteSteps(keys, x);
    assertReadable(missing, LIST_DELETE_CODE);
    assert.deepEqual(missing.at(-1).rows, [keys]);
    assert.equal(missing.at(-1).heading, "return NIL");
  }
});

test("the hash table has every key first in the chain of its bucket", () => {
  for (const { m, keys, other } of samples(60, 19, next => { const [other, ...keys] = distinct(next, 2 + next(6)); return { m: 1 + next(6), keys, other }; })) {
    const chains = Array.from({ length: m }, (_, b) => keys.filter(key => key % m === b).reverse());
    for (const wanted of [keys[0], other]) {
      const steps = chainedHashSteps(m, keys, wanted), end = last(steps), chain = chains[wanted % m];
      assertReadable(steps, CHAINED_HASH_CODE);
      assert.deepEqual(end.chains.map(values), chains);
      assert.equal(counter(end, "Kollisjoner"), keys.length - chains.filter(some => some.length).length);
      assert.equal(counter(end, "Sammenligninger"), chain.includes(wanted) ? chain.indexOf(wanted) + 1 : chain.length);
    }
  }
});

test("TABLE-INSERT doubles a full table, and copies fewer than two elements for each insertion", () => {
  for (let n = 1; n <= 20; n++) {
    const inserted = Array.from({ length: n }, (_, i) => 10 * (i + 1)), steps = tableInsertSteps(inserted), end = last(steps), size = 2 ** Math.ceil(Math.log2(n));
    assertReadable(steps, TABLE_INSERT_CODE);
    assert.deepEqual(values(end.table), Array.from({ length: size }, (_, i) => inserted[i] ?? null));
    assert.equal(end.copy, undefined);
    assert.equal(counter(end, "Kopieringer totalt"), size - 1);
    assert.ok(size - 1 < 2 * n);
  }
});
