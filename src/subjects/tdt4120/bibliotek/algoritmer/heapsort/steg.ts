import { arrayText, exchange, indexAt, keyAt, newHeap, push, valueAt, type HeapStep } from "../../trestrukturer/haug";
import { maxHeapify } from "../../trestrukturer/maxHeapify";
import { buildMaxHeap } from "../build-max-heap/steg";

/** The first one is the heap that the Build-Max-Heap simulation ends with. With equal keys, Max-Heapify never swaps. */
export const HEAPSORT_EXAMPLES = { average: [14, 7, 3, 1, 4], best: [4, 4, 4, 4, 4] };

/** Runs HEAPSORT(A, n). The steps start when Build-Max-Heap is done, since it has its own simulation. */
export function heapsortSteps(keys: readonly number[]) {
  const heap = newHeap(keys), steps: HeapStep[] = [], n = keys.length;
  buildMaxHeap(heap, []);
  const start = { at: { max: 1 } };
  push(steps, heap, { line: "H1", ...start, heading: `A = ${arrayText(heap, start)}`,
    text: `Tabellen er en maks-heap, slik BUILD-MAX-HEAP lagde den. Det største, ${valueAt(heap, 1, start)}, står på toppen.`, vars: [["A.size", heap.size]] });
  for (let i = n; i >= 2; i--) {
    const max = keyAt(heap, 1);
    const swap = { at: { max: 1, i }, fill: { 1: "bytt", [i]: "bytt" } };
    push(steps, heap, { line: ["2", "3"], ...swap, swap: [1, i], heading: `[[i:i]] = ${i}.   exchange A[1] with A[${i}]`,
      text: `${valueAt(heap, 1, swap)} flyttes til plass ${indexAt(heap, i, swap)}, og ${valueAt(heap, i, swap)} flyttes til toppen.`,
      vars: [["i", i], ["max", max], ["A.size", heap.size]] });
    exchange(heap, 1, i);
    heap.size--;
    heap.sortedFrom = i;
    const sorted = { at: { i }, fill: { [i]: "ok" } };
    push(steps, heap, { line: "4", ...sorted, heading: `A.size = ${i} − 1 = ${heap.size}`,
      text: `Plass ${indexAt(heap, i, sorted)} er ferdig sortert, og er utenfor heapen. Heapen er nå plass 1 til ${heap.size}.`, vars: [["i", i], ["A.size", heap.size]] });
    maxHeapify(heap, 1, steps);
  }
  heap.sortedFrom = 1;
  push(steps, heap, { final: true, heading: `A = ${arrayText(heap)}`,
    text: `Hele tabellen er sortert stigende. Det største, ${valueAt(heap, n)}, står bakerst.`, vars: [["A.size", heap.size]] });
  return steps;
}
