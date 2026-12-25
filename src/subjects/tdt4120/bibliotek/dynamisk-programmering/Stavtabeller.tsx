import type { ReactNode } from "react";
import { LENGTH_COLOURS, onTint, tint, VARIABLE_COLOURS } from "./farger";
import { columnX, ROD_TABLES } from "./stavtabellmaal";

const { width, height, size, top, second } = ROD_TABLES;

/** One value. A cell without a colour is empty. `current` is the cell we are at, `marked` has a value that is used now, and `tinted` has a tint in every step. */
export type RodCell = { text: string | number; colour?: string; current?: boolean; marked?: boolean; tinted?: boolean };
function Cell({ x, y, text, colour, current, marked, tinted }: RodCell & { x: number; y: number }) {
  const strong = current || marked, line = current ? VARIABLE_COLOURS.j : colour ?? "#94a3b8", filled = strong || (tinted && colour);
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx={10} style={{ fill: filled ? tint(line, strong ? 24 : 22) : colour ? "var(--surface)" : "transparent", stroke: line, strokeWidth: strong ? 3.4 : 2.2, strokeDasharray: colour || strong ? undefined : "5 4" }} />
      <text x={x + size / 2} y={y + size / 2 + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 600, fill: filled ? onTint(line) : colour ?? "var(--muted)" }}>{text}</text>
    </g>
  );
}

type RodTablesProps = {
  /** The prices r[0], r[1] and so on. r[current] is being worked out, and r[source] is used. */
  r: readonly (number | null)[]; current?: number | null; source?: number;
  /** The table below: the prices p, or the first pieces s. */
  name: "p" | "s"; cells: readonly RodCell[];
  /** The drawing below the tables. */
  children: ReactNode;
};
/** The table r, and p or s below it. Each length has its own colour. */
export function RodTables({ r, current, source, name, cells, children }: RodTablesProps) {
  const label = (text: string, y: number) => <text x={78} y={y + size / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 600, fill: "var(--fg)" }}>{text}</text>;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabellene r og s for bottom-up og utskrift">
      {label("r", top)}
      {label(name, second)}
      {r.map((price, k) => (
        <g key={k}>
          <Cell x={columnX(k)} y={top} text={price ?? (k === current ? "?" : "")} colour={price === null ? undefined : LENGTH_COLOURS[k]} current={k === current} marked={k === source} />
          <circle cx={columnX(k) + size / 2} cy={top + size + 20} r={12} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x={columnX(k) + size / 2} y={top + size + 25} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--fg)" }}>{k}</text>
        </g>
      ))}
      {cells.map((cell, k) => <Cell key={k} x={columnX(k)} y={second} {...cell} />)}
      {children}
    </svg>
  );
}
