// 0-1 ryggsekk: gjenstandene i eksemplet, og tabellen K, som Knapsack′ fyller og HENT-UT leser.
import type { TableStep } from "./steg";

export type Item = { weight: number; value: number };
export type KnapsackProblem = { items: readonly Item[]; capacity: number };
export const EXAMPLE_KNAPSACK: KnapsackProblem = {
  items: [{ weight: 2, value: 3 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }],
  capacity: 5,
};

/** K[i][j] is the best value with the first i items and capacity j. */
export function knapsackTable({ items, capacity }: KnapsackProblem) {
  const K = [Array<number>(capacity + 1).fill(0)];
  for (const { weight, value } of items) {
    const above = K[K.length - 1];
    K.push(above.map((x, j) => (j < weight ? x : Math.max(x, above[j - weight] + value))));
  }
  return K;
}

/** `chosen` are the items in the knapsack, by number. Knapsack′ does not have it. */
export type KnapsackStep = TableStep & { title: string; chosen?: readonly number[] };

/** What the variables mean, in the simulations. */
export const KNAPSACK_VARIABLES = {
  i: "gjenstanden vi vurderer",
  j: "kapasiteten vi har igjen",
  w: "vekten wᵢ",
  v: "verdien vᵢ",
  x: "verdi uten gjenstand i: K[i−1, j]",
  y: "verdi med gjenstand i: K[i−1, j−w] + v",
  K: "beste verdi med gjenstandene 1 til i og kapasitet j",
};
