import { allDone, arrayText, keyAt, newHeap, push, valueAt, withSwaps, type HeapStep } from "../../trestrukturer/haug";
import { maxHeapify } from "../../trestrukturer/maxHeapify";

/** Only the root breaks the heap property in the first one. The second one is a heap from the start. */
export const MAX_HEAPIFY_EXAMPLES = { worst: [2, 9, 3, 6, 5], best: [9, 7, 6, 4, 5] };

/** MAX-HEAPIFY(A, 1). The two subtrees under the root must be heaps, and the root must have two children. */
export function maxHeapifySteps(keys: readonly number[]) {
  const heap = newHeap(keys), steps: HeapStep[] = [];
  const start = { at: { i: 1, l: 2, r: 3 } };
  const isSmallest = keyAt(heap, 1) < Math.min(keyAt(heap, 2), keyAt(heap, 3));
  push(steps, heap, { ...start, heading: `A = ${arrayText(heap, start)}`,
    text: isSmallest ? `[[i:i]] = 1 har ${valueAt(heap, 1, start)}, som er mindre enn barna ${valueAt(heap, 2, start)} og ${valueAt(heap, 3, start)}. Resten er allerede heaper.` : "Sjekk roten og barna.",
    vars: [["i", 1], ["A.size", heap.size]] });
  maxHeapify(heap, 1, steps);
  const fill = allDone(heap);
  push(steps, heap, { final: true, fill, heading: `A = ${arrayText(heap, { fill })}`,
    text: `Heapegenskapen gjelder nå overalt. Det største, ${valueAt(heap, 1, { fill })}, står på toppen.`, vars: [["A.size", heap.size]] });
  return withSwaps(steps, heap);
}
