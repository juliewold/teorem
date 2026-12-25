// The table in the slides for (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3).
/** One row per number: a digit for each variable, and one for each clause. `sel` marks the numbers that are chosen. */
export const SUBSET_ROWS: { n: string; v: number[]; sel?: boolean }[] = [
  { n: "x1", v: [1, 0, 0, 1, 0, 0, 1], sel: true },
  { n: "¬x1", v: [1, 0, 0, 0, 1, 1, 0] },
  { n: "x2", v: [0, 1, 0, 0, 0, 0, 1] },
  { n: "¬x2", v: [0, 1, 0, 1, 1, 1, 0], sel: true },
  { n: "x3", v: [0, 0, 1, 0, 0, 1, 1], sel: true },
  { n: "¬x3", v: [0, 0, 1, 1, 1, 0, 0] },
  { n: "slakk (4): 1", v: [0, 0, 0, 1, 0, 0, 0] },
  { n: "slakk (4): 2", v: [0, 0, 0, 2, 0, 0, 0], sel: true },
  { n: "slakk (5): 1", v: [0, 0, 0, 0, 1, 0, 0], sel: true },
  { n: "slakk (5): 2", v: [0, 0, 0, 0, 2, 0, 0], sel: true },
  { n: "slakk (6): 1", v: [0, 0, 0, 0, 0, 1, 0] },
  { n: "slakk (6): 2", v: [0, 0, 0, 0, 0, 2, 0], sel: true },
  { n: "slakk (7): 1", v: [0, 0, 0, 0, 0, 0, 1] },
  { n: "slakk (7): 2", v: [0, 0, 0, 0, 0, 0, 2], sel: true }
];
/** The sum we look for. */
export const SUBSET_TARGET = [1, 1, 1, 4, 4, 4, 4];
