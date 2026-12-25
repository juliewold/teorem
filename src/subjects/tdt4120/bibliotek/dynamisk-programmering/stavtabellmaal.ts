/** The measures of the tables r, p and s. `below` is where the drawing below them starts. */
export const ROD_TABLES = { width: 700, height: 390, left: 92, pitch: 112, size: 60, top: 44, second: 156, below: 282 };
export const columnX = (k: number) => ROD_TABLES.left + k * ROD_TABLES.pitch;
