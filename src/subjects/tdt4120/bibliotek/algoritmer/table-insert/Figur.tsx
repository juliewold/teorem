import { Arrows, Box, Tag } from "../../datastrukturer/Deler";
import type { TableInsertStep } from "./steg";

// Seks elementer per linje, så figuren får plass på 375 px uten vannrett rulling.
const PER_LINE = 6, PITCH = 44, COPY_Y = 150;
const cellX = (i: number) => 56 + (i % PER_LINE) * PITCH, cellY = (top: number, i: number) => top + Math.floor(i / PER_LINE) * PITCH;

/** T.table, and the new table A below it. The arrows show what is copied. */
export function TableInsertFigure({ step: { table, copy, copying }, width, height }: { step: TableInsertStep; width: number; height: number }) {
  return (
    <>
      {table && <Tag x={0} y={12} role="pointer">T.table</Tag>}
      {table?.map((cell, i) => <Box key={`table${i}`} x={cellX(i)} y={cellY(0, i)} {...cell} />)}
      {copy && <Tag x={0} y={COPY_Y + 12} role="A">A</Tag>}
      {copy?.map((cell, i) => <Box key={`copy${i}`} x={cellX(i)} y={cellY(COPY_Y, i)} {...cell} />)}
      <Arrows width={width} height={height} id="dy-arr" paths={copying && table ? table.map((_, i) => ({ d: `M ${cellX(i) + 20} ${cellY(0, i) + 42} L ${cellX(i) + 20} ${cellY(COPY_Y, i) - 5}` })) : []} />
    </>
  );
}
