import { Knapsack } from "../visninger/Ryggsekk";
import { chip, itemRole, roleText } from "./farger";

/** What is taken of an item, and how much there is of it, in kg. */
export type TakenItem = { item: number; taken: number; weight: number };

/** A knapsack where an item can be divided. A part of an item is striped. */
export function DivisibleKnapsack({ items, ...place }: { items: readonly TakenItem[]; x: number; y: number; capacity: number; unit?: number; id: string }) {
  return (
    <Knapsack {...place} suffix=" kg" pieces={items.map(({ item, taken, weight }) => ({
      item, weight: taken, part: taken < weight,
      label: [`Gj. ${item}`, taken < weight ? `${taken} av ${weight} kg` : `${taken} kg`],
      colour: chip(itemRole(item)).border, textColour: roleText(itemRole(item)),
    }))} />
  );
}
