import type { ColourKey } from "./farger";

export type Variable = readonly [name: string, value: string | number];
/** One step in a simulation. `line` is the line of the pseudocode that runs. */
export type DynamicProgrammingStep = { line?: string; vars: readonly Variable[]; heading: string; text: string };

/** A table that is filled in. A cell is null until it has a value. */
export type Table = readonly (readonly (number | null)[])[];
export type Cell = { i: number; j: number };
/** From the cell that needs a value, to the cell it comes from. */
export type Arrow = { from: Cell; to: Cell; colour: ColourKey };
/** `cell` is the cell we are at. `sources` are the arrows to the cells that are marked, because their values are used now. */
export type TableStep = DynamicProgrammingStep & { table: Table; cell: Cell | null; arrows: readonly Arrow[]; sources?: readonly Arrow[] };

export const emptyTable = (rows: number, columns: number): (number | null)[][] => Array.from({ length: rows }, () => Array<number | null>(columns).fill(null));
export const copyTable = (table: Table) => table.map(row => [...row]);
