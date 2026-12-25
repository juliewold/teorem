// Dobbeltlenket liste: det figuren viser, for både innsetting, og søk og sletting.
import type { CellKind, DataStructureStep } from "./steg";

export type Bridge = { from: number; to: number; side: "above" | "below" };
/**
 * `rows` is the list after every change, and the last one is the list now. `head`, `x` and `y` are the indices of the nodes they point at.
 * `added` is a node that is not in the list yet, and `removed` one that is taken out. Both are to the right, at the index after the last node.
 * `bridges` are pointers that are set now, or go past a node.
 */
export type ListStep = DataStructureStep & {
  rows: readonly (readonly number[])[]; head?: number; x?: number; y?: number; marked?: { at: number; kind: CellKind };
  added?: number; removed?: number; bridges?: readonly Bridge[];
  /** The second node has no pointer back to the first one yet. */
  firstPrevMissing?: boolean;
};

/** The measures of the figure, in pixels. */
export const LIST = { width: 330, left: 66, pitch: 64, top: 30, row: 104 };
export const listHeight = (steps: readonly ListStep[]) => LIST.top + Math.max(...steps.map(step => step.rows.length)) * LIST.row + 10;
