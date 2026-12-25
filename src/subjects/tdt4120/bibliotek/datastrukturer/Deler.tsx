// Delene figurene er satt sammen av. De er tegnet i faste piksler.
import type { CSSProperties, ReactNode } from "react";
import { ROLE_COLOURS, type Role } from "./farger";
import { BOX } from "./mal";
import type { Cell, CellKind } from "./steg";

const LOOKS: Record<CellKind, CSSProperties> = {
  plain: { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" },
  key: { border: "2px solid var(--v-key)", background: "var(--purple-soft)", color: "var(--v-key)" },
  out: { border: "2px solid var(--v-j)", background: "var(--orange-soft)", color: "var(--v-j)" },
  empty: { border: "2px dashed var(--muted)" },
};
const boxAt = (x: number, y: number): CSSProperties => ({
  position: "absolute", left: x, top: y, width: BOX, height: BOX, boxSizing: "border-box", borderRadius: 8,
  display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 18,
});
type Place = { x: number; y: number };

export function Box({ x, y, value, kind }: Place & Cell) {
  return <div style={{ ...boxAt(x, y), ...LOOKS[kind] }}>{value}</div>;
}
/** A place in the table that holds a list, not a value. The number is its index. */
export function IndexBox({ x, y, index }: Place & { index: number }) {
  return <div style={{ ...boxAt(x, y), border: "2px solid var(--muted)", color: "var(--muted)", fontSize: 14 }}>{index}</div>;
}
/** A dashed frame around the box that an index or a pointer is at. */
export function Frame({ x, y, role }: Place & { role: Role }) {
  return <div style={{ position: "absolute", left: x - 4, top: y - 4, width: BOX + 8, height: BOX + 8, boxSizing: "border-box", border: `2px dashed ${ROLE_COLOURS[role]}`, borderRadius: 10, pointerEvents: "none" }} />;
}
/** The name of a variable, as text in its colour. */
export function Tag({ x, y, role, children }: Place & { role?: Role; children: ReactNode }) {
  return <div style={{ position: "absolute", left: x, top: y, fontSize: 13, fontWeight: 600, color: role ? ROLE_COLOURS[role] : "var(--muted)", lineHeight: 1, whiteSpace: "nowrap" }}>{children}</div>;
}
/** The number of a place, beside or above its box. */
export function PlaceNumber({ children, ...style }: Pick<CSSProperties, "left" | "top" | "width" | "textAlign"> & { children: number }) {
  return <div style={{ position: "absolute", ...style, fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{children}</div>;
}

/** A line with an arrow head. Pointers to the previous node are dashed. */
export type ArrowPath = { d: string; dashed?: boolean };
/** `id` must be unique on the page, because the arrow head is found by it. */
export function Arrows({ width, height, id, paths }: { width: number; height: number; id: string; paths: readonly ArrowPath[] }) {
  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} aria-hidden="true">
      <defs>
        <marker id={id} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--fg)" />
        </marker>
      </defs>
      {paths.map(({ d, dashed }, k) => (
        <path key={k} d={d} fill="none" stroke="var(--fg)" strokeWidth="2.5" strokeDasharray={dashed ? "5 4" : undefined} markerEnd={`url(#${id})`} />
      ))}
    </svg>
  );
}
