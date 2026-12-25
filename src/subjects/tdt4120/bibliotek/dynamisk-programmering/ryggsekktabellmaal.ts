import { KNAPSACK, knapsackHeight } from "../visninger/ryggsekkmaal";
import { EXAMPLE_KNAPSACK } from "./ryggsekk";

export const TABLE = { width: 700, left: 130, top: 84, size: 46, pitch: 58 };
/** Where the knapsack is, to the right of the table. */
export const SACK = { x: 556, y: 90, middle: 556 + KNAPSACK.width / 2, bottom: 90 + knapsackHeight(EXAMPLE_KNAPSACK.capacity) };
export const TABLE_HEIGHT = TABLE.top + EXAMPLE_KNAPSACK.items.length * TABLE.pitch + TABLE.size + 14;
export const TABLE_AND_SACK_HEIGHT = SACK.bottom + 70;
