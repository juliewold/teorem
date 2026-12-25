/** What a step does. The names follow the lines of the pseudocode. */
type InsertionSortAction = "start" | "next-i" | "lift-key" | "set-j" | "test" | "shift" | "decrease-j" | "insert-key" | "done";

/** The state after one line has run. Positions count from 1, as in the pseudocode. */
export type InsertionSortStep = {
  action: InsertionSortAction;
  line: string | null;
  /** The array as it is drawn. The hole that key leaves behind is null. */
  cells: (number | null)[];
  /** Which element each cell holds, by its position in the input. Equal values stay apart, so each one can be followed. */
  ids: (number | null)[];
  key: number | null;
  i: number | null;
  j: number | null;
  /** A[1 : sorted] is sorted. */
  sorted: number;
  /** The position that is compared or moved in this step. */
  active: number | null;
  /** The position key was just inserted at. */
  inserted: number | null;
  /** The last move, for as long as the array looks the way it did after it. */
  move: { from: number; to: number } | null;
  /** The result of the test in line 4. */
  isTrue: boolean | null;
  comparisons: number;
  whileTests: number;
  moves: number;
};

/** The array from the lecture. */
export const INSERTION_SORT_EXAMPLE = [3, 1, 4, 2];

/** Runs Insertion-Sort and records every step. Only facts: the texts are in forklaring.ts and the drawing in Figur.tsx. */
export function runInsertionSort(values: readonly number[]): InsertionSortStep[] {
  const n = values.length;
  const cells: (number | null)[] = [...values];
  const ids: (number | null)[] = values.map((_, index) => index);
  const steps: InsertionSortStep[] = [];
  const state = { key: null as number | null, i: null as number | null, j: null as number | null, sorted: 1,
    move: null as InsertionSortStep["move"], comparisons: 0, whileTests: 0, moves: 0 };
  const record = (action: InsertionSortAction, line: string | null, extra?: Partial<InsertionSortStep>) =>
    steps.push({ action, line, active: null, inserted: null, isTrue: null, ...state, cells: [...cells], ids: [...ids], ...extra });

  record("start", null);
  for (let i = 2; i <= n; i++) {
    Object.assign(state, { i, j: null, sorted: i - 1 });
    record("next-i", "1");

    const key = cells[i - 1] as number;
    const keyId = ids[i - 1];
    cells[i - 1] = ids[i - 1] = null;
    Object.assign(state, { key, move: null });
    record("lift-key", "2");

    let j = i - 1;
    state.j = j;
    record("set-j", "3");

    for (;;) {
      state.whileTests++; // Also counts the test that stops the loop at j = 0.
      if (j > 0) state.comparisons++; // A[j] is only read when j > 0.
      const isTrue = j > 0 && (cells[j - 1] as number) > key;
      record("test", "4", { active: j > 0 ? j : null, isTrue });
      if (!isTrue) break;

      cells[j] = cells[j - 1];
      ids[j] = ids[j - 1];
      cells[j - 1] = ids[j - 1] = null;
      state.moves++;
      state.move = { from: j, to: j + 1 };
      record("shift", "5", { active: j + 1 });

      state.j = --j;
      record("decrease-j", "6");
    }

    cells[j] = key;
    ids[j] = keyId;
    Object.assign(state, { key: null, sorted: i, move: null });
    record("insert-key", "7", { inserted: j + 1 });
  }
  Object.assign(state, { i: null, j: null, sorted: n });
  record("done", null);
  return steps;
}
