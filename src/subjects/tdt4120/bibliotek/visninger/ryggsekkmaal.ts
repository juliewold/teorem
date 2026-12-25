/** The measures of the knapsack. The height of an item is its weight times `unit`, and `pocket` is the pocket at the bottom. */
export const KNAPSACK = { width: 132, top: 14, pocket: 40, unit: 36 };
export const knapsackHeight = (capacity: number, unit = KNAPSACK.unit) => KNAPSACK.top + capacity * unit + KNAPSACK.pocket;
