import type { CSSProperties } from "react";
import { FitFig } from "../../../../../components/lesson/StepPlayer/FitFig";
import { COLOUR, FILL } from "../../sortering/farger";
import type { SearchStep } from "./steg";

const CELL = 84, GAP = 14, ROW_TOP = 84, HEIGHT = 240, MAX_SCALE = 1.2;
const left = (position: number) => (position - 1) * (CELL + GAP);

/** The array on one row. Positions outside the search area are dimmed, and an arrow goes from v to the middle when they are compared. */
export function SearchFigure({ step, values, v }: { step: SearchStep; values: readonly number[]; v: number }) {
  const { p, q, r, found, line } = step;
  const width = left(values.length) + CELL;
  const isOpen = p <= r;
  const cell = (position: number): CSSProperties => {
    if (position === found) return { border: "4px solid var(--green)", background: "var(--green-soft)", color: "var(--green)" };
    if (position === q && !found) return { border: "4px solid " + COLOUR.q, background: FILL.q, color: COLOUR.q };
    if (position >= p && position <= r) return { border: "3px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" };
    return { border: "2px solid var(--line)", background: "transparent", color: "var(--muted)", opacity: 0.35 };
  };
  const isComparing = q !== null && (line === "3" || line === "5");
  const middle = q === null ? 0 : left(q) + CELL / 2;
  return (
    <div className="step-player-centered" style={{ maxWidth: width * MAX_SCALE }}>
      <FitFig w={width} h={HEIGHT} maxScale={MAX_SCALE}>
        <div style={{ position: "relative", width, height: HEIGHT }} aria-label="Binærsøk: én rad med tall">
          <svg width={width} height={HEIGHT} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            <defs>
              <marker id="bs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill={COLOUR.v} />
              </marker>
            </defs>
            {isComparing && <path d={`M 62 52 Q ${(62 + middle) / 2} 42 ${middle} ${ROW_TOP - 6}`} fill="none" stroke={COLOUR.v} strokeWidth="3" markerEnd="url(#bs-arr)" />}
          </svg>
          <div style={{ position: "absolute", left: 0, top: 0, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontWeight: 600, fontSize: 22, color: COLOUR.v }}>v</span>
            <span style={{ width: 62, height: 50, boxSizing: "border-box", border: "3px solid " + COLOUR.v, borderRadius: 10, background: FILL.v, color: COLOUR.v, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 24 }}>{v}</span>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>søkeverdi</span>
          </div>
          {/* The search area */}
          {isOpen && <div style={{ position: "absolute", left: left(p) - 4, top: ROW_TOP + CELL + 72, width: left(r) - left(p) + CELL + 8, height: 14, boxSizing: "border-box", borderLeft: "3px solid var(--muted)", borderRight: "3px solid var(--muted)", borderBottom: "3px solid var(--muted)", borderRadius: "0 0 10px 10px" }} />}
          {values.map((value, index) => (
            <div key={index} style={{ position: "absolute", left: left(index + 1), top: ROW_TOP, width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 30, transition: "all .35s ease", ...cell(index + 1) }}>{value}</div>
          ))}
          {values.map((_, index) => (
            <div key={index} style={{ position: "absolute", left: left(index + 1) + CELL / 2 - 16, top: ROW_TOP + CELL + 10, width: 32, height: 24, boxSizing: "border-box", borderRadius: 999, border: "2px solid var(--muted)", color: "var(--muted)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600 }}>{index + 1}</div>
          ))}
          {/* p, q and r under the positions */}
          {values.map((_, index) => {
            const position = index + 1;
            const names = [isOpen && position === p && "p", position === q && "q", isOpen && position === r && "r"].filter(name => name !== false);
            return names.length > 0 && (
              <div key={index} style={{ position: "absolute", left: Math.max(0, Math.min(width - 124, left(position) + CELL / 2 - 62)), width: 124, top: ROW_TOP + CELL + 38, display: "flex", justifyContent: "center", gap: 4 }}>
                {names.map(name => (
                  <span key={name} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 26, height: 26, padding: "0 6px", borderRadius: 7, border: "2px solid " + COLOUR[name], color: COLOUR[name], fontWeight: 600, fontSize: 16, background: "var(--surface)", boxSizing: "border-box" }}>{name}</span>
                ))}
              </div>
            );
          })}
        </div>
      </FitFig>
    </div>
  );
}
