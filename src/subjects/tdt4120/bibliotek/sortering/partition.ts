import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** PARTITION from the slides. The line names are unique, so Quicksort can show it together with its own lines. */
export const PARTITION_CODE: CodeLine[] = [
  { hdr: true, t: "PARTITION(A, p, r)" },
  { n: "P1", ln: 1, t: "x = A[r]", m: "Pivot x er siste element i segmentet." },
  { n: "P2", ln: 2, t: "i = p − 1", m: "i er grensen: alt til og med plass i er ≤ x. Ingen elementer ennå." },
  { n: "P3", ln: 3, t: "for j = p to r − 1", m: "j går gjennom alle elementene unntatt pivot." },
  { n: "P4", ln: 4, t: "  if A[j] ≤ x", m: "Er A[j] mindre enn eller lik pivot?" },
  { n: "P5", ln: 5, t: "    i = i + 1", m: "Den lille delen blir ett element større." },
  { n: "P6", ln: 6, t: "    exchange A[i] with A[j]", m: "Byt A[i] og A[j]: A[j] er ≤ x og kommer inn i den lille delen." },
  { n: "P7", ln: 7, t: "exchange A[i + 1] with A[r]", m: "Sett pivot mellom den lille og den store delen." },
  { n: "P8", ln: 8, t: "return i + 1", m: "Returner pivots endelige plass." },
];

/** RANDOMIZED-PARTITION and the PARTITION it calls. */
export const RANDOMIZED_PARTITION_CODE: CodeLine[] = [
  { hdr: true, t: "RANDOMIZED-PARTITION(A, p, r)" },
  { n: "RP1", ln: 1, t: "i = Random(p, r)", m: "Velg en tilfeldig indeks i mellom p og r." },
  { n: "RP2", ln: 2, t: "exchange A[r] and A[i]", m: "Flytt det valgte elementet bakerst, der pivot skal være." },
  { n: "RP3", ln: 3, t: "return Partition(A, p, r)", m: "Nå er pivot bakerst. Vanlig PARTITION gjør resten." },
  ...PARTITION_CODE,
];

/** Swaps two positions. Positions count from 1, as in the pseudocode. */
export function exchange(A: number[], a: number, b: number) {
  [A[a - 1], A[b - 1]] = [A[b - 1], A[a - 1]];
}

/** What has just happened. The pivot stands at r until it is placed. A[p : i] are the small ones, and A[i + 1 : j − 1] the large ones. */
export type PartitionEvent =
  | { kind: "start"; i: number }
  | { kind: "compare"; i: number; j: number; isSmall: boolean }
  /** A[j] is small, so i has grown. A[i] and A[j] are swapped next, unless i = j. */
  | { kind: "grow"; i: number; j: number }
  | { kind: "swapped"; i: number; j: number }
  /** The loop is done. The pivot moves to q next, unless it is there already. */
  | { kind: "compared"; q: number }
  | { kind: "placed"; q: number };

/** Runs PARTITION on A[p : r]. It changes A, and stops at every event so that the caller can show the array as it is then. */
export function* partition(A: number[], p: number, r: number): Generator<PartitionEvent, void> {
  const x = A[r - 1];
  let i = p - 1;
  yield { kind: "start", i };
  for (let j = p; j < r; j++) {
    const isSmall = A[j - 1] <= x;
    yield { kind: "compare", i, j, isSmall };
    if (!isSmall) continue;
    i++;
    yield { kind: "grow", i, j };
    if (i === j) continue;
    exchange(A, i, j);
    yield { kind: "swapped", i, j };
  }
  const q = i + 1;
  yield { kind: "compared", q };
  if (q !== r) exchange(A, q, r);
  yield { kind: "placed", q };
}
