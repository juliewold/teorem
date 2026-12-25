import { QUICKSORT_EXAMPLES } from "../quicksort/eksempler";

/** `picks` are the positions RANDOM gives, in order. In the worst case, it always picks the largest. */
export const RANDOMIZED_QUICKSORT_EXAMPLES = {
  expected: { input: QUICKSORT_EXAMPLES.average, picks: [3, 1] },
  worst: { input: QUICKSORT_EXAMPLES.worst, picks: [5, 4, 3, 2] },
};
