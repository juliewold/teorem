import type { CSSProperties } from "react";
import { FitFig } from "../../../../../components/lesson/StepPlayer/FitFig";
import { ROLE, ROLE_FILL } from "./farger";
import { CELL, cellX, rowY, WIDTH } from "./plassering";
import type { Band, CellRole, QuicksortStep, Row } from "./steg";

const BANDS: Record<Band, { fill: string; border: string; label: string; line: "solid" | "dashed" }> = {
  small: { fill: "rgba(37,99,235,0.07)", border: ROLE.i, label: "≤ x", line: "solid" },
  big: { fill: "rgba(124,58,237,0.07)", border: ROLE.big, label: "> x", line: "solid" },
  unseen: { fill: "transparent", border: ROLE.other, label: "ikke sett", line: "dashed" },
};

function cellStyle(role: CellRole | null): CSSProperties {
  return {
    position: "absolute", width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 20,
    ...(role
      ? { background: ROLE_FILL[role], border: `3px solid ${ROLE[role]}`, color: ROLE[role] }
      : { background: "var(--surface)", border: "2px solid var(--line)", color: "var(--fg)" }),
  };
}

/** An arrow under the row for each value that moves in a swap. */
function Moves({ row, moves }: { row: Row; moves: QuicksortStep["moves"] }) {
  return moves.map(({ from, to, value, role }) => {
    const top = rowY(row) + CELL + 40, isRight = from < to, side = isRight ? -1 : 1;
    const x1 = cellX(row, from) + side * 6, x2 = cellX(row, to) + side * 6, y = top + (isRight ? 8 : 25);
    // Each label is on its own side of the middle, so that the two do not overlap.
    const middle = (x1 + x2) / 2 + side * 15, colour = ROLE[role];
    return (
      <g key={role}>
        <path d={`M ${x1} ${top} V ${y} H ${x2} V ${top + 4}`} fill="none" style={{ stroke: colour }} strokeWidth="2.5" markerEnd={`url(#qs-m-${role})`} />
        <rect x={middle - 11} y={y - 8} width="22" height="16" rx="3" style={{ fill: "var(--surface)", stroke: colour }} strokeWidth="2" />
        <text x={middle} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: colour }}>{value}</text>
      </g>
    );
  });
}

function Frame({ row, band }: { row: Row; band: Band }) {
  const range = row.bands[band];
  if (!range) return null;
  const left = cellX(row, range[0]) - CELL / 2 - 6, right = cellX(row, range[1]) + CELL / 2 + 6, top = rowY(row);
  const { fill, border, label, line } = BANDS[band];
  return (
    <>
      <div style={{ position: "absolute", left, top: top - 14, width: right - left, height: CELL + 52, boxSizing: "border-box", borderRadius: 12, background: fill, border: `2px ${line} ${border}` }} />
      <div style={{ position: "absolute", top: top + CELL + 18, lineHeight: "16px", ...(band === "unseen" ? { left: right - 66, width: 58, textAlign: "right" } : { left: left + 8 }), fontSize: 10.5, fontWeight: 600, color: border, whiteSpace: "nowrap" }}>{label}</div>
    </>
  );
}

/** The pointers over the cells. Two pointers at the same cell stand side by side. */
function Pointers({ row, marks }: { row: Row; marks: QuicksortStep["marks"] }) {
  const top = rowY(row);
  return marks.map(({ name, position }) => {
    const here = marks.filter(mark => mark.position === position);
    // i = p − 1 is to the left of the row, in the middle of the cells.
    const isOutside = position < row.start;
    const x = isOutside
      ? cellX(row, row.start) - CELL / 2 - 22
      : cellX(row, position) + (here.findIndex(mark => mark.name === name) - (here.length - 1) / 2) * 28;
    return (
      <div key={name}>
        <div style={{ position: "absolute", left: x - 13, top: isOutside ? top + CELL / 2 - 10 : top - 42, width: 26, height: 20, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${ROLE[name]}`, background: ROLE_FILL[name] ?? "var(--surface)", color: ROLE[name], fontWeight: 600, fontSize: 13, lineHeight: "16px", textAlign: "center" }}>{name}</div>
        {!isOutside && <div style={{ position: "absolute", left: x - 1, top: top - 22, width: 2, height: 20, background: ROLE[name] }} />}
      </div>
    );
  });
}

/** The tree: the input at the top, a row for every subarray that is partitioned, and the result at the bottom. Earlier rows are dimmed. */
export function QuicksortFigure({ step, width, height }: { step: QuicksortStep; width: number; height: number }) {
  const rows = Object.values(step.rows);
  const opacity = ({ id, kind }: Row) => {
    if (step.focus) return step.active.includes(id) ? 1 : 0.42;
    return kind === "result" || rows.length === 1 ? 1 : 0.55;
  };
  return (
    <FitFig w={width} h={height} maxScale={1}>
      <div aria-label="Quicksort: kalltre med inputrader, partisjonsrader og resultat" style={{ position: "relative", left: (width - WIDTH) / 2, width: WIDTH, height }}>
        <svg width={WIDTH} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            {["i", "j", "x", "big", "other"].map(role => (
              <marker key={role} id={"qs-m-" + role} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" style={{ fill: ROLE[role] }} />
              </marker>
            ))}
          </defs>
          {step.focus && <Moves row={step.rows[step.focus]} moves={step.moves} />}
        </svg>
        {rows.map(row => {
          const top = rowY(row), left = cellX(row, row.start) - CELL / 2;
          return (
            <div key={row.id} style={{ position: "absolute", left: 0, top: 0, width: WIDTH, height, opacity: opacity(row), pointerEvents: "none" }}>
              {(["small", "big", "unseen"] as const).map(band => <Frame key={band} row={row} band={band} />)}
              {row.cells.map((_, index) => (
                <div key={index} style={{ position: "absolute", left: cellX(row, row.start + index) - 14, top: top + CELL + 2, width: 28, height: 15, boxSizing: "border-box", borderRadius: 999, border: "1px solid var(--muted)", background: "var(--surface)", color: "var(--muted)", fontSize: 11, fontWeight: 600, lineHeight: "13px", textAlign: "center" }}>{row.start + index}</div>
              ))}
              {row.cells.map(({ value, role }, index) => <div key={index} style={{ ...cellStyle(role), left: cellX(row, row.start + index) - CELL / 2, top }}>{value}</div>)}
              {row.id === step.focus && <Pointers row={row} marks={step.marks} />}
              {row.kind === "result" && <div style={{ position: "absolute", left: 0, ...(left >= 52 ? { top: top + CELL / 2 - 8 } : { top: top + CELL + 22, width: WIDTH, textAlign: "center" }), fontSize: 12, fontWeight: 600, color: "var(--green)" }}>resultat</div>}
            </div>
          );
        })}
      </div>
    </FitFig>
  );
}
