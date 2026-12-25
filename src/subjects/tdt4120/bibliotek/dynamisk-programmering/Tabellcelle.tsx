import type { ReactNode } from "react";
import { onTint, tint, VARIABLE_COLOURS } from "./farger";
import type { TableStep } from "./steg";

type TableCellProps = { step: TableStep; i: number; j: number; x: number; y: number; size: number; fontSize: number; children?: ReactNode };
/** One cell of the table. The cell we are at is orange, and a cell whose value is used has the colour of its arrow. */
export function TableCell({ step, i, j, x, y, size, fontSize, children }: TableCellProps) {
  const value = step.table[i][j], current = step.cell?.i === i && step.cell.j === j;
  const source = step.sources?.find(({ to }) => to.i === i && to.j === j);
  const mark = current ? VARIABLE_COLOURS.j : source && VARIABLE_COLOURS[source.colour], empty = value === null && !current;
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx={8} style={{ fill: mark ? tint(mark, current ? 22 : 18) : empty ? "transparent" : "var(--surface)", stroke: mark ?? (empty ? "#94a3b8" : "var(--fg)"), strokeWidth: mark ? 3.4 : 2.2, strokeDasharray: empty ? "5 4" : undefined }} />
      <text x={x + size / 2} y={y + size / 2 + 8} textAnchor="middle" style={{ fontSize, fontWeight: 600, fill: mark ? onTint(mark) : empty ? "#94a3b8" : "var(--fg)" }}>{value}</text>
      {children}
    </g>
  );
}
