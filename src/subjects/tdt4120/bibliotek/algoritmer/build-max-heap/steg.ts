import { allDone, arrayText, indexAt, newHeap, push, withSwaps, type Heap, type HeapStep } from "../../trestrukturer/haug";
import { maxHeapify } from "../../trestrukturer/maxHeapify";

/** Runs BUILD-MAX-HEAP(A, n) on the heap and adds its steps. */
export function buildMaxHeap(heap: Heap, steps: HeapStep[]) {
  const n = heap.capacity, lastParent = Math.floor(n / 2);
  push(steps, heap, { line: "B1", heading: `A = ${arrayText(heap)}`, text: "Tabellen er ikke en heap ennå. Vi gjør om delene fra bunnen og opp.", vars: [["n", n], ["A.size", heap.size]] });
  for (let i = lastParent; i >= 1; i--) {
    const at = { i };
    push(steps, heap, { line: "B2", at, heading: i === lastParent ? `[[i:i]] = ⌊[[n:n]]/2⌋ = ${i}` : `[[i:i]] = ${i}`,
      text: `Vi går fra den siste forelderen mot roten. Nå er [[i:i]] på plass ${indexAt(heap, i, { at })}.`, vars: [["i", i], ["n", n]] });
    push(steps, heap, { line: "B3", at, heading: `MAX-HEAPIFY(A, [[i:${i}]])`, text: `Vi gjør delen under plass ${indexAt(heap, i, { at })} til en heap.`, vars: [["i", i]] });
    maxHeapify(heap, i, steps);
  }
}

export function buildMaxHeapSteps(keys: readonly number[]) {
  const heap = newHeap(keys), steps: HeapStep[] = [];
  buildMaxHeap(heap, steps);
  const fill = allDone(heap);
  push(steps, heap, { final: true, fill, heading: `A = ${arrayText(heap, { fill })}`,
    text: "Tabellen er nå en maks-heap. Hver forelder er minst like stor som barna sine.", vars: [["A.size", heap.size]] });
  return withSwaps(steps, heap);
}
