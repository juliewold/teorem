// Greedy algorithms in the TDT4120 library: the answers are right for any input, and the texts and the code belong together.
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
const { EXAMPLE_FREQUENCIES, huffmanTree, wayTo } = await load("gradighet/huffmantre.ts");
const { ACTIVITY_SELECTOR_CODE } = await load("algoritmer/activity-selector/pseudokode.ts");
const { EXAMPLE_ACTIVITIES } = await load("algoritmer/activity-selector/eksempler.ts");
const { activitySelectorSteps } = await load("algoritmer/activity-selector/steg.ts");
const { fractionalKnapsackSteps } = await load("algoritmer/fractional-knapsack/steg.ts");
const { HUFFMAN_CODE } = await load("algoritmer/huffman/pseudokode.ts");
const { huffmanSteps } = await load("algoritmer/huffman/steg.ts");
const { DECODE_PFC_CODE } = await load("algoritmer/decode-pfc/pseudokode.ts");
const { decodeSteps } = await load("algoritmer/decode-pfc/steg.ts");

const last = steps => steps[steps.length - 1];
const sum = numbers => numbers.reduce((total, x) => total + x, 0);
/** The same input in every run. */
function numbers(seed) {
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return limit => Math.floor(next() * limit);
}
const samples = (count, seed, make) => { const next = numbers(seed); return Array.from({ length: count }, () => make(next)); };
/** Every line a step points at is in the code, no text has a value that is missing, and only the last step is final. */
function assertReadable(steps, code = []) {
  const lines = new Set(code.filter(line => !line.hdr).map(line => line.n));
  for (const step of steps) {
    for (const line of [step.line ?? [], (step.next ?? []).map(({ n }) => n)].flat()) assert.ok(lines.has(line), `line ${line}`);
    assert.doesNotMatch([step.heading, step.text, step.answer ?? "", step.formula ?? "", ...step.vars.flat(), ...(step.table ?? []).flat()].join(" "), /undefined|null|NaN|Infinity|\[object/);
  }
  assert.deepEqual(steps.map(step => Boolean(step.final)), steps.map((_, i) => i === steps.length - 1));
}

test("Greedy-Activity-Selector chooses as many activities as possible, and none of them overlap", () => {
  const many = samples(60, 17, next => Array.from({ length: 1 + next(8) }, () => { const start = next(12); return [start, start + 1 + next(6)]; }).sort((a, b) => a[1] - b[1]));
  for (const activities of [EXAMPLE_ACTIVITIES, ...many]) {
    const free = chosen => chosen.every(([start], k) => k === 0 || start >= chosen[k - 1][1]);
    const all = Array.from({ length: 2 ** activities.length }, (_, bits) => activities.filter((_, i) => bits >> i & 1));
    const steps = activitySelectorSteps(activities), chosen = last(steps).chosen.map(m => activities[m - 1]);
    assertReadable(steps, ACTIVITY_SELECTOR_CODE);
    assert.ok(free(chosen));
    assert.equal(chosen.length, Math.max(...all.filter(free).map(some => some.length)));
    assert.equal(last(steps).chosen.length + last(steps).rejected.length, activities.length);
  }
  assert.deepEqual(last(activitySelectorSteps(EXAMPLE_ACTIVITIES)).chosen, [1, 4, 8, 11]);
});

test("the fractional knapsack is filled with the highest value per kilo", () => {
  for (const { items, capacity } of samples(60, 19, next => ({ capacity: 1 + next(30), items: Array.from({ length: 1 + next(4) }, () => ({ value: 1 + next(40), weight: 1 + next(15) })) }))) {
    const steps = fractionalKnapsackSteps(items, capacity), { taken, value } = last(steps);
    // One kilo at a time, always the most valuable one that is left.
    const kilos = items.flatMap(item => Array(item.weight).fill(item.value / item.weight)).sort((a, b) => b - a);
    assertReadable(steps);
    assert.ok(taken.every((amount, i) => amount >= 0 && amount <= items[i].weight));
    assert.equal(sum(taken), Math.min(capacity, sum(items.map(item => item.weight))));
    assert.ok(Math.abs(value - sum(kilos.slice(0, capacity))) < 0.02);
  }
});

const alphabets = [EXAMPLE_FREQUENCIES, ...samples(60, 23, next => Object.fromEntries([..."ABCDEF"].slice(0, 2 + next(5)).map(name => [name, 1 + next(40)])))];
/** The lowest number of bits: the sum of the merges when every choice of two trees is tried. */
function lowestCost(weights) {
  if (weights.length === 1) return 0;
  return Math.min(...weights.flatMap((a, i) => weights.slice(i + 1).map((b, k) => a + b + lowestCost([...weights.filter((_, at) => at !== i && at !== i + 1 + k), a + b]))));
}

test("Huffman builds a prefix code with the lowest number of bits", () => {
  for (const frequencies of alphabets) {
    const tree = huffmanTree(frequencies), names = Object.keys(frequencies), codes = names.map(name => wayTo(tree, name).bits);
    const steps = huffmanSteps(tree), cost = sum(names.map((name, i) => frequencies[name] * codes[i].length));
    assertReadable(steps, HUFFMAN_CODE);
    assert.ok(codes.every((code, i) => codes.every((other, j) => i === j || !other.startsWith(code))));
    if (names.length <= 5) assert.equal(cost, lowestCost(Object.values(frequencies)));
    assert.ok(last(steps).heading.includes(`${cost} bit`));
    assert.equal(steps.filter(step => step.line === "9").length, names.length - 1);
    // Every leaf has its own place in the drawing.
    assert.deepEqual(names.map(name => tree.nodes[name].slot).sort(), names.map((_, i) => i));
  }
  assert.deepEqual(["A", "B", "C", "D"].map(name => wayTo(huffmanTree(EXAMPLE_FREQUENCIES), name).bits), ["010", "011", "00", "1"]);
});

test("Decode-PFC reads back what was coded", () => {
  const next = numbers(29);
  for (const frequencies of alphabets) {
    const tree = huffmanTree(frequencies), names = Object.keys(frequencies);
    const message = Array.from({ length: 1 + next(8) }, () => names[next(names.length)]).join("");
    const bits = [...message].map(name => wayTo(tree, name).bits).join(""), steps = decodeSteps(tree, bits);
    assertReadable(steps, DECODE_PFC_CODE);
    assert.deepEqual([last(steps).printed, last(steps).i], [message, bits.length]);
  }
  assert.equal(last(decodeSteps(huffmanTree(EXAMPLE_FREQUENCIES), "101000011")).printed, "DACB");
});
