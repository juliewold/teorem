import { chipStep, indexOf, valueOf, type ChipStep, type NewStep } from "../visninger/brikkesteg";

/** The element at each position, the key of each element, and how much is a heap. The elements from `sortedFrom` on are in their final place. */
export type Heap = { ids: number[]; keys: number[]; size: number; capacity: number; sortedFrom: number | null; swaps: number };
/** `at` is where the variables point, `fill` is the role of single positions, and `returned` is a key that has left the heap. */
type Marks = { at?: Record<string, number>; fill?: Record<number, string> };
export type HeapView = Omit<Heap, "swaps"> & Required<Marks> & { swap?: readonly [from: number, to: number]; returned?: number };
export type HeapStep = ChipStep<HeapView>;

export function newHeap(keys: readonly number[], capacity = keys.length): Heap {
  return { ids: keys.map((_, index) => index), keys: [...keys], size: keys.length, capacity, sortedFrom: null, swaps: 0 };
}
/** The key at position p, which counts from 1. */
export const keyAt = (heap: Heap, p: number) => heap.keys[heap.ids[p - 1]];
export const keyText = (key: number) => (key === -Infinity ? "−∞" : String(key));
export function exchange(heap: Heap, a: number, b: number) {
  [heap.ids[a - 1], heap.ids[b - 1]] = [heap.ids[b - 1], heap.ids[a - 1]];
  heap.swaps++;
}

type NewHeapStep = Omit<NewStep<HeapView>, "figure"> & Partial<Pick<HeapView, "at" | "fill" | "swap" | "returned">>;
/** Adds a step that shows the heap as it is now. */
export function push(steps: HeapStep[], { ids, keys, size, capacity, sortedFrom }: Heap, { at = {}, fill = {}, swap, returned, ...step }: NewHeapStep) {
  steps.push(chipStep({ ...step, figure: { ids: [...ids], keys: [...keys], size, capacity, sortedFrom, at, fill, swap, returned } }));
}
/** The counter shows the swaps in the whole simulation. */
export const withSwaps = (steps: HeapStep[], { swaps }: Heap): HeapStep[] => steps.map(step => ({ ...step, counters: [["Bytt", swaps]] }));
/** Every position in the heap is green. */
export const allDone = (heap: Heap) => Object.fromEntries(Array.from({ length: heap.size }, (_, index) => [index + 1, "ok"]));

/** The variables that are positions. The first one wins when several point to the same place. */
const INDEX_ORDER = ["m", "l", "r", "i", "y"];
type Place = Marks & Pick<Heap, "size" | "sortedFrom">;

/**
 * The role of the value at a position, for the figure and the text: first what happens to it, then the sorted part, a variable that is
 * a value, a variable that is a position, and last whether it is outside the heap.
 */
export function cellRole(p: number, place: Place) {
  const names = Object.entries(place.at ?? {}).filter(([, at]) => at === p).map(([name]) => name);
  return stateRole(p, place) ?? names.find(name => !INDEX_ORDER.includes(name)) ?? indexRole(p, names, place);
}
/** The role of the index under a position. It does not follow the variables that are values. */
export function pillRole(p: number, place: Place) {
  const names = Object.entries(place.at ?? {}).filter(([, at]) => at === p).map(([name]) => name);
  return stateRole(p, place) ?? indexRole(p, names, place);
}
const stateRole = (p: number, { fill, sortedFrom }: Place) => fill?.[p] ?? (sortedFrom !== null && p >= sortedFrom ? "ok" : undefined);
const indexRole = (p: number, names: readonly string[], { size }: Place) => INDEX_ORDER.find(name => names.includes(name)) ?? (p > size ? "dim" : "t");

/** A value and an index in the text, with the role they have in the figure. */
export const valueAt = (heap: Heap, p: number, marks: Marks = {}) => valueOf(cellRole(p, { ...heap, ...marks }), keyText(keyAt(heap, p)));
export const indexAt = (heap: Heap, p: number, marks: Marks) => indexOf(pillRole(p, { ...heap, ...marks }), p);
/** The whole heap as value boxes. */
export const arrayText = (heap: Heap, marks: Marks = {}) =>
  `⟨${Array.from({ length: heap.size }, (_, index) => valueAt(heap, index + 1, marks)).join(", ")}⟩`;
