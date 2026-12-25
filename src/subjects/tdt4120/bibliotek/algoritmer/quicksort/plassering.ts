import type { QuicksortStep, Row } from "./steg";

/** The width of the tree. Wider rows make the figure wider. */
export const WIDTH = 440;
export const CELL = 56;
const SPACING = 76, TOP = 40;
// At least 140: the frame of a row goes about 94 px down, and the pointers of the next row start 42 px above it.
const ROW_HEIGHT = 140;

/** The middle of the row, and of the cell at a position in A. */
const rowX = (row: Row) => WIDTH / 2 + row.centre * WIDTH / 2;
export const cellX = (row: Row, position: number) => rowX(row) + (position - row.start - (row.cells.length - 1) / 2) * SPACING;
export const rowY = (row: Row) => TOP + row.level * ROW_HEIGHT;

/** The room the tree needs in its largest step, so that the scale and the height are the same in every step. */
export function treeSize(steps: readonly QuicksortStep[]) {
  const all = steps.flatMap(({ rows, marks, focus }) => Object.values(rows).map(row => {
    // i = p − 1 is drawn to the left of the row.
    const outside = row.id === focus && marks.some(({ position }) => position < row.start) ? 28 : 0;
    return { row, half: Math.abs(rowX(row) - WIDTH / 2) + ((row.cells.length - 1) * SPACING + CELL) / 2 + 8 + outside };
  }));
  return {
    width: Math.max(WIDTH, 2 * Math.max(...all.map(({ half }) => half))),
    height: Math.max(...all.map(({ row }) => rowY(row))) + CELL + 84,
  };
}
