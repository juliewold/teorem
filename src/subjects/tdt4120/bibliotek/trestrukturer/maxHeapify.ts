import { exchange, indexAt, keyAt, push, valueAt, type Heap, type HeapStep } from "./haug";

/**
 * Runs MAX-HEAPIFY(A, i) on the heap and adds its steps. The subtrees under i must be heaps. Lines that belong together are one step.
 * Max-Heapify, Build-Max-Heap, Heapsort and Max-Heap-Extract-Max all run this one.
 */
export function maxHeapify(heap: Heap, i: number, steps: HeapStep[]) {
  const l = 2 * i, r = 2 * i + 1;
  const hasL = l <= heap.size, hasR = r <= heap.size;
  const base = { at: { i, ...(hasL ? { l } : {}), ...(hasR ? { r } : {}) } };

  // Lines 1 and 2: the children.
  push(steps, heap, { line: ["1", "2"], at: base.at,
    heading: `[[l:l]] = 2 · [[i:i]] = ${l},   [[r:r]] = 2 · [[i:i]] + 1 = ${r}`,
    text: (hasL ? `Venstre barn ligger på plass ${indexAt(heap, l, base)}, med verdien ${valueAt(heap, l, base)}. ` : `Plass ${indexAt(heap, l, base)} er utenfor heapen. `) + (hasR ? `Høyre barn ligger på plass ${indexAt(heap, r, base)}, med verdien ${valueAt(heap, r, base)}.` : `Plass ${indexAt(heap, r, base)} er utenfor heapen (A.size er ${heap.size}).`),
    vars: [["i", i], ["l", l], ["r", r]] });

  // Lines 3 to 5: the left child or the parent.
  let m = i;
  if (hasL && keyAt(heap, l) > keyAt(heap, i)) {
    m = l;
    const o = { at: { i, l, m } };
    push(steps, heap, { line: ["3", "4"], at: o.at,
      heading: `A[${indexAt(heap, l, o)}] = ${valueAt(heap, l, o)} > A[${indexAt(heap, i, o)}] = ${valueAt(heap, i, o)}?   Ja`, answer: "Ja",
      text: `Venstre barn er større, så [[m:m]] = [[l:l]] = ${indexAt(heap, m, o)}.`, vars: [["i", i], ["l", l], ["m", m]] });
  } else {
    const o = { at: { i, ...(hasL ? { l } : {}), m: i } };
    push(steps, heap, { line: ["3", "5"], at: o.at,
      heading: hasL ? `A[${indexAt(heap, l, o)}] = ${valueAt(heap, l, o)} > A[${indexAt(heap, i, o)}] = ${valueAt(heap, i, o)}?   Nei` : `${l} ≤ A.size?   Nei`, answer: "Nei",
      text: `Ingen venstre barn er større enn ${valueAt(heap, i, o)}, så [[m:m]] = [[i:i]] = ${indexAt(heap, i, o)}.`, vars: [["i", i], ["l", l], ["m", i]] });
  }

  // Lines 6 and 7: the right child or m.
  const prev = m;
  if (hasR && keyAt(heap, r) > keyAt(heap, prev)) {
    m = r;
    const o = { at: { i, ...(hasL ? { l } : {}), m, r } };
    push(steps, heap, { line: ["6", "7"], at: o.at,
      heading: `A[${indexAt(heap, r, o)}] = ${valueAt(heap, r, o)} > A[${indexAt(heap, prev, o)}] = ${valueAt(heap, prev, o)}?   Ja`, answer: "Ja",
      text: `Høyre barn er større, så [[m:m]] = [[r:r]] = ${indexAt(heap, m, o)}.`, vars: [["i", i], ["m", m], ["r", r]] });
  } else {
    const o = { at: { i, ...(hasL ? { l } : {}), m, ...(hasR ? { r } : {}) } };
    push(steps, heap, { line: ["6"], at: o.at,
      heading: hasR ? `A[${indexAt(heap, r, o)}] = ${valueAt(heap, r, o)} > A[${indexAt(heap, m, o)}] = ${valueAt(heap, m, o)}?   Nei` : `${r} ≤ A.size?   Nei`, answer: "Nei",
      text: hasR ? `${valueAt(heap, r, o)} er ikke større enn ${valueAt(heap, m, o)}, så [[m:m]] står på plass ${indexAt(heap, m, o)}.` : `Plass ${indexAt(heap, r, o)} er utenfor heapen.`,
      vars: [["i", i], ["m", m], ["r", r]] });
  }

  // Lines 8 to 10.
  if (m !== i) {
    const sw = { at: { i, m }, fill: { [i]: "bytt", [m]: "bytt" } };
    push(steps, heap, { line: ["8", "9"], at: sw.at, fill: sw.fill,
      heading: `m ≠ i?  ${m} ≠ ${i}: Ja.  exchange A[${i}] with A[${m}]`, answer: "Ja",
      text: `[[m:m]] ≠ [[i:i]], så ${valueAt(heap, i, sw)} og ${valueAt(heap, m, sw)} bytter plass.`, vars: [["i", i], ["m", m]], swap: [i, m] });
    exchange(heap, i, m);
    const after = { at: { i: m }, fill: { [m]: "bytt" } };
    push(steps, heap, { line: ["10"], at: after.at, fill: after.fill,
      heading: `MAX-HEAPIFY(A, ${m})`, text: `${valueAt(heap, m, after)} står nå på plass ${indexAt(heap, m, after)}. Vi fortsetter nedover fra plass ${indexAt(heap, m, after)}.`, vars: [["i", m]] });
    maxHeapify(heap, m, steps);
  } else {
    const done = { at: { i }, fill: { [i]: "ok" } };
    push(steps, heap, { line: ["8"], at: done.at, fill: done.fill,
      heading: `m ≠ i?   ${m} ≠ ${i}: Nei`, answer: "Nei",
      text: `Forelderen ${valueAt(heap, i, done)} er størst, så heapegenskapen holder. MAX-HEAPIFY er ferdig.`, vars: [["i", i], ["m", m]] });
  }
}
