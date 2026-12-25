import { Box, Frame, PlaceNumber, Tag } from "../../datastrukturer/Deler";
import { BOX } from "../../datastrukturer/mal";
import type { QueueStep } from "./steg";

const TOP = 26, ROW = 62;
const cellX = (place: number) => 40 + (place - 1) * 56, rowY = (row: number) => TOP + row * ROW;

/** The table after every change, from the top. Only the last row is clear, and it has head and tail. */
export function QueueFigure({ step: { rows, head, tail, returned } }: { step: QueueStep }) {
  const now = rows.length - 1, y = rowY(now);
  return (
    <>
      {rows[0].map((_, i) => <PlaceNumber key={i} left={cellX(i + 1)} top={0} width={BOX} textAlign="center">{i + 1}</PlaceNumber>)}
      {rows.map((cells, r) => (
        <div key={r} style={{ position: "absolute", left: 0, top: 0, opacity: r === now ? 1 : 0.42 }}>
          {cells.map((cell, i) => <Box key={i} x={cellX(i + 1)} y={rowY(r)} {...cell} />)}
          {r === now && <Frame x={cellX(head)} y={y} role="pointer" />}
          {r === now && tail !== head && <Frame x={cellX(tail)} y={y} role="pointer" />}
          {r === now && (head === tail
            ? <Tag x={cellX(head) - 6} y={y + 46} role="pointer">head/tail</Tag>
            : <>
              <Tag x={cellX(head)} y={y + 46} role="pointer">head</Tag>
              <Tag x={cellX(tail)} y={y + 46} role="pointer">tail</Tag>
            </>)}
        </div>
      ))}
      {returned !== undefined && <Box x={cellX(rows[0].length + 1) + 12} y={y} value={returned} kind="out" />}
    </>
  );
}
