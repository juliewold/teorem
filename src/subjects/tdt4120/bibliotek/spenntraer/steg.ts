import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

export type Variable = readonly [name: string, value: string | number];
/** One step in a simulation. `why` is a note below the text, and `next` is the line a test jumps to. */
export type SpanningTreeStep = {
  line: readonly string[]; heading: string; text: string; why?: string; vars: readonly Variable[]; phase?: string; final?: boolean; next?: readonly NextLine[];
};

export const setText = (items: readonly string[]) => (items.length ? `{${items.join(", ")}}` : "∅");
export const edgeCount = (n: number) => `${n} kant${n === 1 ? "" : "er"}`;
/** «AB, BC og CD» */
export const listText = (items: readonly string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} og ${items[items.length - 1]}` : items.join(""));
