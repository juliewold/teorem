import { arrayText, exchange, indexAt, keyAt, newHeap, push, valueAt, withSwaps, type Heap, type HeapStep } from "../../trestrukturer/haug";
import { maxHeapify } from "../../trestrukturer/maxHeapify";
import { valueOf } from "../../visninger/brikkesteg";

export const PRIORITY_QUEUE_EXAMPLE = { keys: [9, 4, 7, 2, 1], newKey: 8 };

/** MAX-HEAP-INSERT into a max-heap with room for one more, and the MAX-HEAP-INCREASE-KEY it calls. */
export function insertSteps(keys: readonly number[], key: number) {
  const heap = newHeap(keys, keys.length + 1), steps: HeapStep[] = [], n = heap.capacity;
  const top = { at: { max: 1 } };
  push(steps, heap, { ...top, heading: `A = ${arrayText(heap, top)}`, text: `Prioritetskøen er en maks-heap. Toppen, ${valueAt(heap, 1, top)}, er det største elementet.`, vars: [["A.size", heap.size], ["n", n]] });
  push(steps, heap, { line: "I1", heading: `A.size == n?   ${heap.size} == ${n}`, answer: "Nei", text: "Det er plass til ett element til.", vars: [["A.size", heap.size], ["n", n]] });

  const element = heap.keys.length;
  heap.ids.push(element); heap.keys.push(-Infinity); heap.size++;
  const size = heap.size, last = { at: { x: size } }, newKey = valueOf("key", key);
  push(steps, heap, { line: "I3", ...last, heading: `A.size = ${size}`, text: `Heapen utvides med én plass nederst til høyre, på plass ${indexAt(heap, size, last)}.`, vars: [["A.size", size], ["n", n]] });
  push(steps, heap, { line: "I4", ...last, heading: `[[k:k]] = ${key}`, text: `Vi husker den nye verdien, ${newKey}, i [[k:k]].`, vars: [["k", key], ["n", n]] });
  push(steps, heap, { line: "I5", ...last, heading: `x.key = ${valueAt(heap, size, last)}`, text: `Den nye plassen settes først til ${valueAt(heap, size, last)}.`, vars: [["k", key]] });
  push(steps, heap, { line: "I6", ...last, heading: `A[${size}] = x`, text: "Noden [[x:x]] ligger nederst til høyre.", vars: [["k", key]] });
  push(steps, heap, { line: "I7", ...last, heading: `MAX-HEAP-INCREASE-KEY(A, x, ${key})`, text: `Nå øker vi verdien fra ${valueAt(heap, size, last)} til ${newKey}, og lar den stige opp.`, vars: [["key", key]] });
  push(steps, heap, { line: "K1", ...last, heading: `${newKey} < ${valueAt(heap, size, last)}?   Nei`, answer: "Nei", text: "Den nye nøkkelen er ikke mindre enn den gamle.", vars: [["key", key]] });
  heap.keys[element] = key;
  const i = increaseKey(heap, key, steps);

  const done = { at: { x: i }, fill: { [i]: "ok" } };
  push(steps, heap, { final: true, ...done, heading: `A = ${arrayText(heap, done)}`,
    text: `Heapen er ferdig etter innsettingen: ${valueAt(heap, i, done)} står på plass ${indexAt(heap, i, done)}, og heapegenskapen gjelder.`, vars: [["A.size", heap.size], ["n", n]] });
  return withSwaps(steps, heap);
}

/** MAX-HEAP-INCREASE-KEY from line 3, for the last element. Gives the position it ends at. */
function increaseKey(heap: Heap, key: number, steps: HeapStep[]) {
  let i = heap.size;
  const last = { at: { x: i } }, found = { at: { i, x: i } };
  push(steps, heap, { line: "K3", ...last, heading: `x.key = ${key}`, text: `Vi setter ${valueAt(heap, i, last)} i [[x:x]], på plass ${indexAt(heap, i, last)}.`, vars: [["key", key]] });
  push(steps, heap, { line: "K4", ...found, heading: `[[i:i]] = ${i}`, text: `[[x:x]] står nå på plass ${indexAt(heap, i, found)}.`, vars: [["i", i], ["key", key]] });
  while (i > 1) {
    const parent = i >> 1, both = { at: { i, x: i, y: parent } };
    const isSmaller = keyAt(heap, parent) < keyAt(heap, i);
    push(steps, heap, { line: "K5", ...both, answer: isSmaller ? "Ja" : "Nei",
      heading: `A[${indexAt(heap, parent, both)}].key = ${valueAt(heap, parent, both)} < A[${indexAt(heap, i, both)}].key = ${valueAt(heap, i, both)}?   ${isSmaller ? "Ja" : "Nei"}`,
      text: isSmaller ? `Forelderen ${valueAt(heap, parent, both)} er mindre enn ${valueAt(heap, i, both)}, så de bytter plass.` : `Forelderen er større, så ${valueAt(heap, i, both)} er på riktig plass.`,
      vars: [["i", i], ["y", parent, undefined, true]] });
    if (!isSmaller) return i;
    const swap = { ...both, fill: { [i]: "bytt", [parent]: "bytt" } };
    push(steps, heap, { line: "K6", ...swap, swap: [i, parent], heading: `exchange A[${i}] with A[${parent}]`,
      text: `${valueAt(heap, i, swap)} stiger opp til plass ${indexAt(heap, parent, swap)}, og ${valueAt(heap, parent, swap)} synker ned til plass ${indexAt(heap, i, swap)}.`,
      vars: [["i", i], ["y", parent, undefined, true]] });
    exchange(heap, i, parent);
    i = parent;
    const next = { at: { i, x: i } };
    push(steps, heap, { line: "K7", ...next, heading: `[[i:i]] = ${i}`, text: `Vi fortsetter fra plass ${indexAt(heap, i, next)}.`, vars: [["i", i], ["key", key]] });
  }
  const root = { at: { i, x: i } };
  push(steps, heap, { line: "K5", ...root, heading: "[[i:i]] > 1?   Nei", answer: "Nei", text: `${valueAt(heap, 1, root)} er nådd roten, og stopper der.`, vars: [["i", i]] });
  return i;
}

/** MAX-HEAP-EXTRACT-MAX on the heap that insertSteps ends with. */
export function extractMaxSteps(keys: readonly number[]) {
  const heap = newHeap(keys), steps: HeapStep[] = [];
  const max = keyAt(heap, 1), top = { at: { max: 1 } };
  push(steps, heap, { ...top, heading: `A = ${arrayText(heap, top)}`, text: `Heapen etter innsettingen. Toppen er fortsatt ${valueAt(heap, 1, top)}, og den er det største.`, vars: [["A.size", heap.size], ["n", heap.capacity]] });
  push(steps, heap, { line: "X1", ...top, heading: `[[max:max]] = A[1] = ${valueAt(heap, 1, top)}`, text: `Det største, ${valueAt(heap, 1, top)}, står på toppen.`, vars: [["max", max]] });
  // The figure keeps the element that leaves at the end, so that it can be seen.
  const size = heap.size, out = { at: { max: size } };
  exchange(heap, 1, size);
  heap.swaps = 0;
  push(steps, heap, { line: "X2", ...out, heading: `A[1] = A[${size}] = ${keyAt(heap, 1)}`, text: `Det siste elementet, ${valueAt(heap, 1, out)}, flyttes til toppen. Det største, ${valueAt(heap, size, out)}, står nå bakerst.`, vars: [["max", max]] });
  heap.size--;
  push(steps, heap, { line: "X3", ...out, heading: `A.size = ${heap.size}`, text: `Heapen blir ett element mindre. Det hentede ${valueAt(heap, size, out)} er ikke lenger i heapen.`, vars: [["max", max], ["A.size", heap.size]] });
  push(steps, heap, { line: "X4", heading: "MAX-HEAPIFY(A, 1)", text: "Det nye elementet på toppen kan være for lite. Vi lar det synke ned.", vars: [["max", max]] });
  maxHeapify(heap, 1, steps);
  push(steps, heap, { line: "X5", final: true, returned: max, heading: `return ${valueOf("ok", max)}`, text: `${valueOf("ok", max)} er hentet ut og returnert. Heapen har nå ${heap.size} elementer.`, vars: [["max", max, "ok"]] });
  return withSwaps(steps, heap);
}
