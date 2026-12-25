import { Knapsack } from "../visninger/Ryggsekk";
import { itemColour } from "./farger";
import { EXAMPLE_KNAPSACK } from "./ryggsekk";

/** The knapsack with items from the example, given by their numbers from the bottom and up. */
export function ItemKnapsack({ x, y, items, capacity = EXAMPLE_KNAPSACK.capacity }: { x: number; y: number; items: readonly number[]; capacity?: number }) {
  return (
    <Knapsack x={x} y={y} capacity={capacity} pieces={items.map(item => {
      const { weight, value } = EXAMPLE_KNAPSACK.items[item - 1];
      return { item, weight, label: [`Gj. ${item}`, `w ${weight} · v ${value}`], colour: itemColour(item) };
    })} />
  );
}
