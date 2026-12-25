import type { ReactNode } from "react";
import { chip } from "../../sortering/brikkefarger";
import { Label } from "../../sortering/Brikker";
import type { RadixSortView } from "./steg";

const left = (k: number) => 120 + k * 150;

function NumberBox({ v, x, y, digit, tiedOn = false, final = false }: { v: number; x: number; y: number; digit?: number; tiedOn?: boolean; final?: boolean }) {
  const box = final ? chip("g") : chip("b");
  const s = String(v).padStart(3, "0");
  const w = 130, h = 56;
  // The digits: hundreds to the left, then tens and ones
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", transition: "left .45s ease, top .45s ease" }}>
      <div style={{ position: "absolute", left: -6, top: -6, width: w + 12, height: h + 12, boxSizing: "border-box", borderRadius: 14, border: tiedOn ? "2px dashed #0891b2" : "2px solid transparent" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, border: `3px solid ${box.border}`, background: box.background, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, boxSizing: "border-box" }}>
        {[0, 1, 2].map(t => {
          const dPos = 3 - t; // 3 is the hundreds, 1 the ones
          const act = digit === dPos;
          return (
            <span key={t} style={{ width: 34, height: 40, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, border: act ? "3px solid " + chip("i").border : "1px solid transparent", background: act ? chip("i").background : "transparent", color: act ? chip("i").color : "#57534e", fontWeight: 600, fontSize: 24, fontVariantNumeric: "tabular-nums" }}>{s[t]}</span>
          );
        })}
      </div>
    </div>
  );
}

export function RadixSortFigure({ view }: { view: RadixSortView }) {
  const { rowIn, rowOut, digit, ties } = view;
  const yIn = 52, yOut = 186;
  const lines: ReactNode[] = [];
  if (rowOut) {
    rowIn.forEach((v, k) => {
      const to = rowOut.indexOf(v);
      if (to < 0) return;
      const x1 = left(k) + 65, y1 = yIn + 56 + 14;
      const x2 = left(to) + 65, y2 = yOut - 14;
      lines.push(<line key={"l" + v} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ties.includes(v) ? "#0891b2" : "#94a3b8"} strokeWidth={ties.includes(v) ? 3 : 2} />);
    });
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 290 }}>
      <Label x={0} y={14} text={view.label} col="var(--fg)" fs={15} align="left" w={150} />
      <Label x={0} y={yIn + 14} text="Før" col="var(--muted)" fs={13} align="left" w={60} />
      {rowIn.map((v, k) => (
        <NumberBox key={"in" + v} v={v} x={left(k)} y={yIn} digit={digit} tiedOn={ties.includes(v)} />
      ))}
      {rowOut && (
        <svg width={700} height={290} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          {lines}
        </svg>
      )}
      {rowOut && <Label x={0} y={yOut + 14} text="Etter" col="var(--muted)" fs={13} align="left" w={60} />}
      {rowOut && rowOut.map((v, k) => (
        <NumberBox key={"out" + v} v={v} x={left(k)} y={yOut} digit={digit} final={view.isSorted} />
      ))}
    </div>
  );
}
