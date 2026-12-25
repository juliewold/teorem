// Heaps and search trees in the TDT4120 library: the results are right for any input, and the texts and the code belong together.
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
const { keyAt, newHeap } = await load("trestrukturer/haug.ts");
const { maxHeapify } = await load("trestrukturer/maxHeapify.ts");
const { descend, edgesOf, layoutOf, searchTree } = await load("trestrukturer/soketre.ts");
const { MAX_HEAPIFY_CODE } = await load("algoritmer/max-heapify/pseudokode.ts");
const { MAX_HEAPIFY_EXAMPLES, maxHeapifySteps } = await load("algoritmer/max-heapify/steg.ts");
const { BUILD_MAX_HEAP_CODE } = await load("algoritmer/build-max-heap/pseudokode.ts");
const { buildMaxHeapSteps } = await load("algoritmer/build-max-heap/steg.ts");
const { HEAPSORT_CODE } = await load("algoritmer/heapsort/pseudokode.ts");
const { HEAPSORT_EXAMPLES, heapsortSteps } = await load("algoritmer/heapsort/steg.ts");
const { EXTRACT_MAX_CODE, INSERT_CODE } = await load("algoritmer/heap-priority-queue/pseudokode.ts");
const { extractMaxSteps, insertSteps } = await load("algoritmer/heap-priority-queue/steg.ts");
const { TREE_INSERT_CODE } = await load("algoritmer/tree-insert/pseudokode.ts");
const { treeInsertSteps } = await load("algoritmer/tree-insert/steg.ts");
const { ITERATIVE_TREE_SEARCH_CODE } = await load("algoritmer/tree-search/pseudokode.ts");
const { treeSearchSteps } = await load("algoritmer/tree-search/steg.ts");
const { INORDER_CODE } = await load("algoritmer/inorder-tree-walk/pseudokode.ts");
const { inorderSteps } = await load("algoritmer/inorder-tree-walk/steg.ts");
const { TREE_MINIMUM_CODE, TREE_SUCCESSOR_CODE } = await load("algoritmer/tree-neighbours/pseudokode.ts");
const { treeMinimumSteps, treeSuccessorSteps } = await load("algoritmer/tree-neighbours/steg.ts");

const last = steps => steps[steps.length - 1];
const ascending = values => [...values].sort((a, b) => a - b);
/** The keys by position. */
const keysOf = ({ ids, keys }) => ids.map(id => keys[id]);
const isMaxHeap = (keys, size = keys.length) => keys.slice(0, size).every((key, index) => index === 0 || keys[Math.floor((index + 1) / 2) - 1] >= key);
/** The same numbers in every run. Some keys are equal. */
function samples(count) {
  let seed = 7;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => Array.from({ length: 3 + Math.floor(next() * 9) }, () => 1 + Math.floor(next() * 20)));
}
const different = keys => [...new Set(keys)];
/** Every line a step points at is in the code, and no text has a value that is missing. */
function assertReadable(steps, code) {
  const lines = new Set(code.map(line => line.n));
  for (const step of steps) {
    for (const line of [step.line, ...step.next.map(({ n }) => n)].flat()) assert.ok(line === null || lines.has(line), `line ${line}`);
    assert.doesNotMatch(step.heading + step.text, /undefined|null|NaN|Infinity|\[object/);
  }
}

test("Max-Heapify makes a heap when the subtrees are heaps, and stops at once when nothing is wrong", () => {
  for (const keys of samples(200)) {
    const heap = newHeap(keysOf(last(buildMaxHeapSteps(keys)).figure));
    heap.keys[heap.ids[0]] = 0;
    maxHeapify(heap, 1, []);
    assert.ok(isMaxHeap(keysOf(heap)), String(keys));
  }
  const { worst, best } = MAX_HEAPIFY_EXAMPLES;
  assert.deepEqual(last(maxHeapifySteps(worst)).counters, [["Bytt", 2]]);
  assert.deepEqual(last(maxHeapifySteps(best)).counters, [["Bytt", 0]]);
  for (const keys of [worst, best]) assertReadable(maxHeapifySteps(keys), MAX_HEAPIFY_CODE);
});

test("Build-Max-Heap makes a heap, and Heapsort sorts any array", () => {
  for (const keys of samples(200)) {
    const built = buildMaxHeapSteps(keys), sorted = heapsortSteps(keys);
    assert.ok(isMaxHeap(keysOf(last(built).figure)), String(keys));
    assert.deepEqual(ascending(keysOf(last(built).figure)), ascending(keys));
    assert.deepEqual(keysOf(last(sorted).figure), ascending(keys));
    assertReadable(built, [...BUILD_MAX_HEAP_CODE, ...MAX_HEAPIFY_CODE]);
    assertReadable(sorted, [...HEAPSORT_CODE, ...MAX_HEAPIFY_CODE]);
  }
});

test("the best case for Heapsort is equal keys: Max-Heapify never swaps", () => {
  const swapsInHeap = heapsortSteps(HEAPSORT_EXAMPLES.best).filter(({ line, figure }) => figure.swap && line.includes("9"));
  assert.equal(swapsInHeap.length, 0);
});

test("the priority queue is a heap after an insertion, and gives out the largest key", () => {
  for (const [first, ...rest] of samples(200)) {
    const heap = keysOf(last(buildMaxHeapSteps(rest)).figure);
    const inserted = insertSteps(heap, first), after = keysOf(last(inserted).figure);
    assert.ok(isMaxHeap(after));
    assert.deepEqual(ascending(after), ascending([first, ...rest]));
    assertReadable(inserted, INSERT_CODE);

    const extracted = extractMaxSteps(after), { figure } = last(extracted);
    assert.equal(figure.returned, Math.max(first, ...rest));
    assert.equal(figure.size, rest.length);
    assert.ok(isMaxHeap(keysOf(figure), figure.size));
    assertReadable(extracted, [...EXTRACT_MAX_CODE, ...MAX_HEAPIFY_CODE]);
  }
});

test("keyAt counts from 1", () => assert.equal(keyAt(newHeap([9, 4]), 2), 4));

/** The keys from left to right in the tree. */
function inorder({ root, nodes }) {
  const walk = key => (key === null ? [] : [...walk(nodes[key].left), key, ...walk(nodes[key].right)]);
  return walk(root);
}

test("Tree-Insert gives a search tree, and its figure is drawn in sorted order", () => {
  for (const sample of samples(200)) {
    const keys = different(sample), tree = searchTree(keys), { places, height } = layoutOf(tree);
    assert.deepEqual(inorder(tree), ascending(keys));
    assert.equal(edgesOf(tree).length, keys.length - 1);
    for (const [parent, child] of edgesOf(tree)) {
      assert.equal(tree.nodes[child].parent, parent);
      assert.equal(places[child].depth, places[parent].depth + 1);
    }
    assert.equal(height, Math.max(...keys.map(key => [...descend(tree, key)].findIndex(({ node }) => node === key))));
    const steps = treeInsertSteps(keys);
    assert.deepEqual(last(steps).figure.tree, tree);
    assert.deepEqual(ascending(last(steps).figure.present), ascending(keys));
    assertReadable(steps, TREE_INSERT_CODE);
  }
});

test("Tree-Search finds exactly the keys in the tree, and looks at one node per level", () => {
  for (const sample of samples(100)) {
    const keys = different(sample), tree = searchTree(keys), { height } = layoutOf(tree);
    for (let key = 0; key <= 21; key++) {
      const steps = treeSearchSteps(tree, key), { result, path } = last(steps).figure;
      assert.deepEqual(result, keys.includes(key) ? [key] : undefined);
      assert.ok(path.length <= height + 1);
      assertReadable(steps, ITERATIVE_TREE_SEARCH_CODE);
    }
  }
});

test("the walk prints the keys in order, and Tree-Minimum and Tree-Successor agree with it", () => {
  const walk = inorderSteps(), { printed } = last(walk).figure;
  assert.deepEqual(printed, [1, 2, 3, 4, 5, 6, 7]);
  assertReadable(walk, INORDER_CODE);
  for (const [root, minimum] of [[4, 1], [6, 5], [7, 7]]) {
    assert.equal(last(treeMinimumSteps(root)).figure.result, minimum);
    assertReadable(treeMinimumSteps(root), TREE_MINIMUM_CODE);
  }
  // The nodes without a right subtree, apart from the last one, which has no successor.
  for (const key of [1, 3, 5]) {
    assert.equal(last(treeSuccessorSteps(key)).figure.result, printed[printed.indexOf(key) + 1]);
    assertReadable(treeSuccessorSteps(key), TREE_SUCCESSOR_CODE);
  }
  assert.throws(() => treeSuccessorSteps(7), /no successor/);
});
