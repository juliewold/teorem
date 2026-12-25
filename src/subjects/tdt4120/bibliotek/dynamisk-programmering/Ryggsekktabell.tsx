import { arrowHead, itemColour, onTint, VARIABLE_COLOURS } from "./farger";
import { ItemKnapsack } from "./Gjenstandssekk";
import { ArrowHeads } from "./Piler";
import { EXAMPLE_KNAPSACK, type KnapsackStep } from "./ryggsekk";
import { SACK, TABLE, TABLE_AND_SACK_HEIGHT, TABLE_HEIGHT } from "./ryggsekktabellmaal";
import type { Arrow } from "./steg";
import { TableCell } from "./Tabellcelle";

const { items, capacity } = EXAMPLE_KNAPSACK;
const { width, left, top, size, pitch } = TABLE;
const columnX = (j: number) => left + j * pitch, rowY = (i: number) => top + i * pitch;

/** An arrow to another column runs in the gap between the rows, so it does not cross other cells. */
function TableArrow({ from, to, colour }: Arrow) {
  const x1 = columnX(from.j) + size / 2, y1 = rowY(from.i), x2 = columnX(to.j) + size / 2, y2 = rowY(to.i) + size + 3;
  const style = { stroke: VARIABLE_COLOURS[colour], strokeWidth: 3, fill: "none" };
  if (from.j === to.j) return <line x1={x1} y1={y1 - 2} x2={x2} y2={y2} style={style} markerEnd={arrowHead(colour)} />;
  return <path d={`M${x1},${y1} L${x1},${y1 - 6} L${x2},${y1 - 6} L${x2},${y2}`} style={style} markerEnd={arrowHead(colour)} />;
}

/** The table K for the example. When the step has chosen items, the knapsack is beside it. */
export function KnapsackTable({ step }: { step: KnapsackStep }) {
  const { title, cell, chosen } = step, height = chosen ? TABLE_AND_SACK_HEIGHT : TABLE_HEIGHT, right = columnX(capacity) + size;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label={title}>
      <ArrowHeads />
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>{title}</text>
      <text x={0} y={top - 14} style={{ fontSize: 14, fontWeight: 600, fill: "var(--muted)" }}>kapasitet j</text>
      {step.table[0].map((_, j) => (
        <text key={j} x={columnX(j) + size / 2} y={top - 14} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: cell?.j === j ? VARIABLE_COLOURS.j : "var(--fg)" }}>{j}</text>
      ))}
      {[null, ...items].map((item, i) => (
        <g key={i}>
          <text x={0} y={rowY(i) + 22} style={{ fontSize: 15, fontWeight: 600, fill: item ? itemColour(i) : "var(--muted)" }}>{item ? `Gjenstand ${i}` : "Ingen gjenstand"}</text>
          <text x={0} y={rowY(i) + 40} style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>{item ? `vekt ${item.weight}, verdi ${item.value}` : "verdi 0"}</text>
        </g>
      ))}
      {step.table.map((row, i) => row.map((_, j) => <TableCell key={`${i}-${j}`} step={step} i={i} j={j} x={columnX(j)} y={rowY(i)} size={size} fontSize={21} />))}
      {step.arrows.map((arrow, k) => <TableArrow key={k} {...arrow} />)}
      {cell && (
        <g>
          <line x1={right + 20} y1={rowY(cell.i) + size / 2} x2={right + 5} y2={rowY(cell.i) + size / 2} style={{ stroke: VARIABLE_COLOURS.j, strokeWidth: 2.4 }} markerEnd={arrowHead("j")} />
          <rect x={right + 20} y={rowY(cell.i) + size / 2 - 11} width={56} height={22} rx={11} style={{ fill: onTint(VARIABLE_COLOURS.j) }} />
          <text x={right + 48} y={rowY(cell.i) + size / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--surface)" }}>{`i = ${cell.i}`}</text>
        </g>
      )}
      {chosen && (
        <g>
          <text x={SACK.x} y={SACK.y - 36} style={{ fontSize: 14, fontWeight: 600, fill: "var(--fg)" }}>Ryggsekken</text>
          <ItemKnapsack x={SACK.x} y={SACK.y} items={chosen} />
          <text x={SACK.middle} y={SACK.bottom + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: VARIABLE_COLOURS.K }}>{`verdi ${chosen.reduce((sum, item) => sum + items[item - 1].value, 0)}`}</text>
        </g>
      )}
    </svg>
  );
}
