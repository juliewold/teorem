import { arrowHead, onTint, tint, VARIABLE_COLOURS } from "./farger";
import type { LcsArrow, LcsStep } from "./lcs";
import { ArrowHeads } from "./Piler";
import type { Cell } from "./steg";
import { TableCell } from "./Tabellcelle";

const SIZE = 50, PITCH = 72, LEFT = 150, TOP = 150, WIDTH = 650;
const columnX = (j: number) => LEFT + j * PITCH, rowY = (i: number) => TOP + i * PITCH;
const middle = ({ i, j }: Cell) => [columnX(j) + SIZE / 2, rowY(i) + SIZE / 2];
const prefix = (n: number, text: string) => (n === 0 ? "∅" : `«${text.slice(0, n)}»`);

type LcsProps = { X: string; Y: string; step: LcsStep; b: readonly (readonly (LcsArrow | null)[])[] };

function Character({ text, x, y, height, fontSize, baseline, colour, used, current }: { text: string; x: number; y: number; height: number; fontSize: number; baseline: number; colour: string; used: boolean; current: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={SIZE} height={height} rx={6} style={{ fill: used ? tint(colour, 18) : "transparent", stroke: current ? VARIABLE_COLOURS.j : used ? colour : "#94a3b8", strokeWidth: current ? 3 : 2 }} />
      <text x={x + SIZE / 2} y={baseline} textAnchor="middle" style={{ fontSize, fontWeight: 600, fill: used ? onTint(colour) : "var(--muted)" }}>{text}</text>
    </g>
  );
}
function IndexPill({ x, y, baseline, text }: { x: number; y: number; baseline: number; text: string }) {
  return (
    <>
      <rect x={x - 30} y={y} width={60} height={22} rx={11} style={{ fill: onTint(VARIABLE_COLOURS.j) }} />
      <text x={x} y={baseline} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--surface)" }}>{text}</text>
    </>
  );
}

/** The table c with the arrows b in the corners. Row 0 and column 0 are the empty prefixes. The prefixes of the cell we are at are marked. */
export function LcsTable({ X, Y, step, b }: LcsProps) {
  const { cell, arrows, printed } = step, height = rowY(X.length) + SIZE + 12, right = columnX(Y.length) + SIZE;
  const title = cell ? `Celle (${cell.i}, ${cell.j}): lengden av LCS for ${prefix(cell.i, X)} og ${prefix(cell.j, Y)}`
    : printed !== undefined ? "Følg pilene b fra nederst til høyre" : "Tabellen c fylles rad for rad";
  return (
    <div>
      <svg viewBox={`0 0 ${WIDTH} ${height}`} width={WIDTH} height={height} style={{ display: "block", overflow: "visible", maxWidth: "100%", height: "auto" }} role="img" aria-label={title}>
        <ArrowHeads />
        <text x={0} y={20} style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>{title}</text>
        {cell && cell.j > 0 && <text x={columnX(1)} y={52} style={{ fontSize: 14, fontWeight: 600, fill: VARIABLE_COLOURS.Y }}>{`Y[1..${cell.j}]`}</text>}
        {cell && cell.i > 0 && <text x={4} y={(rowY(1) + rowY(cell.i) + SIZE) / 2 + 5} style={{ fontSize: 14, fontWeight: 600, fill: VARIABLE_COLOURS.X }}>{`X[1..${cell.i}]`}</text>}
        {[...Y].map((y, k) => <Character key={"y" + k} text={y} x={columnX(k + 1)} y={66} height={30} fontSize={19} baseline={87} colour={VARIABLE_COLOURS.Y} used={cell !== null && k < cell.j} current={cell?.j === k + 1} />)}
        {[...X].map((x, k) => <Character key={"x" + k} text={x} x={82} y={rowY(k + 1)} height={SIZE} fontSize={20} baseline={rowY(k + 1) + SIZE / 2 + 7} colour={VARIABLE_COLOURS.X} used={cell !== null && k < cell.i} current={cell?.i === k + 1} />)}
        {step.table.map((row, i) => row.map((value, j) => (
          <TableCell key={`${i}-${j}`} step={step} i={i} j={j} x={columnX(j)} y={rowY(i)} size={SIZE} fontSize={22}>
            {value !== null && b[i][j] && <text x={columnX(j) + SIZE - 4} y={rowY(i) + 12} textAnchor="end" style={{ fontSize: 13, fontWeight: 600, fill: onTint(VARIABLE_COLOURS.b) }}>{b[i][j]}</text>}
          </TableCell>
        )))}
        {arrows.map(({ from, to, colour }, k) => {
          const [x1, y1] = middle(from), [x2, y2] = middle(to), length = Math.hypot(x2 - x1, y2 - y1), dx = (x2 - x1) / length, dy = (y2 - y1) / length;
          return <line key={k} x1={x1 + dx * (SIZE / 2 + 2)} y1={y1 + dy * (SIZE / 2 + 2)} x2={x2 - dx * (SIZE / 2 + 3)} y2={y2 - dy * (SIZE / 2 + 3)} style={{ stroke: VARIABLE_COLOURS[colour], strokeWidth: 3 }} markerEnd={arrowHead(colour)} />;
        })}
        {cell && (
          <g>
            <line x1={columnX(cell.j) + SIZE / 2} y1={cell.j > 0 ? 114 : 138} x2={columnX(cell.j) + SIZE / 2} y2={cell.j > 0 ? 98 : 148} style={{ stroke: VARIABLE_COLOURS.j, strokeWidth: 2.4 }} markerEnd={arrowHead("j")} />
            <IndexPill x={columnX(cell.j) + SIZE / 2} y={114} baseline={129} text={`j = ${cell.j}`} />
            <line x1={right + 20} y1={rowY(cell.i) + SIZE / 2} x2={right + 4} y2={rowY(cell.i) + SIZE / 2} style={{ stroke: VARIABLE_COLOURS.j, strokeWidth: 2.4 }} markerEnd={arrowHead("j")} />
            <IndexPill x={right + 50} y={rowY(cell.i) + SIZE / 2 - 11} baseline={rowY(cell.i) + SIZE / 2 + 5} text={`i = ${cell.i}`} />
          </g>
        )}
      </svg>
      {printed !== undefined && (
        <div style={{ marginTop: 12, fontSize: 17, fontWeight: 600, color: "var(--fg)" }}>
          Utskrift så langt: <span style={{ fontFamily: "var(--mono, monospace)", color: VARIABLE_COLOURS.j, letterSpacing: "0.08em" }}>{printed || "ingenting ennå"}</span>
        </div>
      )}
    </div>
  );
}
