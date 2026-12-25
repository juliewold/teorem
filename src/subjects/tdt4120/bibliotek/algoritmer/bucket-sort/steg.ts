import { chipStep, indexOf, valueOf, type ChipStep, type ChipVariable, type NewStep } from "../../visninger/brikkesteg";

/** In the worst case, every number is in the same bucket, in reverse order. */
export const BUCKET_SORT_EXAMPLES = {
  average: [0.78, 0.17, 0.39, 0.26, 0.72],
  worst: [0.19, 0.18, 0.17, 0.16, 0.15],
};

/** `moving` is the number that is put in a bucket, and `sorting` is the bucket that is sorted. */
export type BucketSortView = {
  input: readonly number[]; inputDone: number[]; B: number[][];
  moving?: { i: number; v: number; b: number };
  sorting?: { b: number; key: number; list: number[]; moved?: number };
  result?: number[];
};
/** Runs Bucket-Sort on numbers in [0, 1), with as many buckets as numbers. */
export function bucketSortSteps(A: readonly number[]) {
  const n = A.length;
  const out: ChipStep<BucketSortView>[] = [];
  const B: number[][] = Array.from({ length: n }, () => []);
  const push = (o: NewStep<BucketSortView>) => out.push(chipStep(o));
  const f2 = (v: number) => v.toFixed(2);
  const snapB = () => B.map(b => b.slice());
  const vars = (extra: ChipVariable[] = []): ChipVariable[] => [["n", n, "n"], ...extra];
  push({
    line: "1", heading: `B[${indexOf("B", 0)} : ${indexOf("B", n - 1)}] = tomme lister`, text: `Vi lager ${valueOf("n", n)} bøtter, og hver dekker en del av intervallet [${valueOf("b", 0)}, ${valueOf("b", 1)}).`,
    vars: vars(), counters: [], figure: { input: A, inputDone: [], B: snapB() }
  });
  const inputDone: number[] = [];
  for (let i = 1; i <= n; i++) {
    const v = A[i - 1];
    const b = Math.floor(n * v);
    B[b].push(v);
    inputDone.push(i);
    push({
      line: "5", heading: `⌊${valueOf("n", n)} · A[${indexOf("i", i)}]⌋ = ⌊${valueOf("n", n)} · ${valueOf("i", f2(v))}⌋ = ⌊${valueOf("b", +(n * v).toFixed(2))}⌋ = ${indexOf("B", b)}`,
      text: `${valueOf("i", f2(v))} legges i bøtte ${indexOf("B", b)}.`,
      vars: vars([["i", i, "i"], ["A[i]", f2(v), "A"], ["bøtte", b, "B"]]), counters: [["Fordelt", i]],
      figure: { input: A, inputDone: inputDone.slice(), B: snapB(), moving: { i, v, b } }
    });
  }
  // Every bucket is sorted with Insertion-Sort
  for (let b = 0; b < n; b++) {
    const list = B[b];
    if (list.length < 2) continue;
    const arr = list.slice();
    for (let t = 1; t < arr.length; t++) {
      const key = arr[t];
      let s = t - 1;
      while (s >= 0 && arr[s] > key) {
        arr[s + 1] = arr[s];
        s--;
        push({
          line: "7", heading: `key = ${valueOf("key", f2(key))}:   ${valueOf("j", f2(arr[s + 2]))} > ${valueOf("key", f2(key))}, så ${valueOf("j", f2(arr[s + 2]))} flyttes til høyre`,
          text: `Bøtte ${indexOf("i", b)} sorteres. ${valueOf("key", f2(key))} skal stå foran ${valueOf("j", f2(arr[s + 2]))}.`,
          vars: vars([["i", b, "i"], ["key", f2(key), "key"]]), counters: [["Bøtte", b]],
          figure: { input: A, inputDone, B: snapB(), sorting: { b, key, list: arr.slice(), moved: s + 2 } }
        });
      }
      arr[s + 1] = key;
      B[b] = arr.slice();
      push({
        line: "7", heading: `key = ${valueOf("key", f2(key))} settes inn på plass ${indexOf("b", s + 2)} i bøtte ${indexOf("i", b)}`,
        text: `Bøtte ${indexOf("i", b)} er nå ⟨${arr.map(v => valueOf("b", f2(v))).join(", ")}⟩.`,
        vars: vars([["i", b, "i"], ["key", f2(key), "key"]]), counters: [["Bøtte", b]],
        figure: { input: A, inputDone, B: snapB(), sorting: { b, key, list: arr.slice() } }
      });
    }
  }
  // The buckets are put together
  const result: number[] = [];
  for (let b = 0; b < n; b++) {
    result.push(...B[b]);
    push({
      line: "8", heading: B[b].length ? `B[${indexOf("B", b)}] = ⟨${B[b].map(v => valueOf("b", f2(v))).join(", ")}⟩   legges til` : `B[${indexOf("B", b)}] er tom`,
      text: B[b].length ? `Vi legger til bøtte ${indexOf("B", b)} i resultatet.` : `Ingen verdier i bøtte ${indexOf("B", b)}.`,
      vars: vars([["bøtte", b, "B"]]), counters: [["Bøtter lest", b + 1]],
      figure: { input: A, inputDone, B: snapB(), result: result.slice() }
    });
  }
  push({
    line: "9", final: true, heading: `Resultat: ⟨${result.map(v => valueOf("g", f2(v))).join(", ")}⟩`,
    text: `Bøttene er lest ut i rekkefølge, og alle ${valueOf("b", n)} tallene er sortert.`,
    vars: vars(), counters: [],
    figure: { input: A, inputDone, B: snapB(), result: result.slice() }
  });
  return out;
}
