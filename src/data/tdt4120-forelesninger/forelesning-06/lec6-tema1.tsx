// @ts-nocheck
// Forelesning 6, tema 1: statiske figurer om delproblemer, optimal delstruktur og lengste enkle vei.
// Figurene er ikke simuleringer. Hver figur viser én påstand, og teksten på siden forklarer den.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { mk } from "./lec6-figurer";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const GREEN = "#15803d";
const RED = "#dc2626";

// Pilspisser i grønt og rødt, i tillegg til variabelfargene fra ArrowDefs.
function Pilspisser() {
  const spiss = (id, col) => (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: col }} />
    </marker>
  );
  return <defs>{spiss("ah6-gronn", GREEN)}{spiss("ah6-rod", RED)}</defs>;
}

// Node i en graf. Radius 20, med tallet i midten.
function Node({ x, y, t, col = FG }) {
  return (
    <g>
      <circle cx={x} cy={y} r={20} style={{ fill: SURF, stroke: col, strokeWidth: 2.6 }} />
      <text x={x} y={y + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 800, fill: col }}>{t}</text>
    </g>
  );
}

// Rett pil mellom to noder, trimmet på radiusen. Vekten står på midten.
function Kant({ a, b, w, col = "#64748b", tekstDx = 0, tekstDy = -10, tekstCol }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const x1 = a[0] + (dx / L) * 22, y1 = a[1] + (dy / L) * 22, x2 = b[0] - (dx / L) * 28, y2 = b[1] - (dy / L) * 28;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: col, strokeWidth: 2.8 }} markerEnd={col === GREEN ? "url(#ah6-gronn)" : col === RED ? "url(#ah6-rod)" : mk("grey")} />
      {w !== undefined && <text x={(a[0] + b[0]) / 2 + tekstDx} y={(a[1] + b[1]) / 2 + tekstDy} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: tekstCol || col }}>{w}</text>}
    </g>
  );
}

// Optimal delstruktur: den korteste veien fra 1 til 2 kan ikke bli bedre ved å bytte ut delveien.
// Den direkte kanten 1 → 2 koster 5. Veien 1 → 3 → 2 koster 1 + 1 = 2, så den er den optimale delløsningen.
export function ErstatningFig() {
  const p1 = [80, 150], p3 = [260, 60], p2 = [440, 150], p4 = [610, 150];
  return (
    <svg viewBox="0 0 700 280" width={700} height={280} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Korteste vei fra 1 til 4 og bytte av delvei">
      <Pilspisser />
      <Kant a={p1} b={p3} w={1} col={GREEN} tekstDy={-12} />
      <Kant a={p3} b={p2} w={1} col={GREEN} tekstDy={-12} />
      <Kant a={p2} b={p4} w={2} col={GREEN} tekstDy={-12} />
      <path d={`M${p1[0] + 10},${p1[1] + 20} Q${(p1[0] + p2[0]) / 2},${p1[1] + 110} ${p2[0] - 12},${p2[1] + 22}`} style={{ fill: "none", stroke: RED, strokeWidth: 2.4, strokeDasharray: "7 5" }} markerEnd="url(#ah6-rod)" />
      <text x={262} y={196} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: RED }}>direkte: 5</text>
      <Node x={p1[0]} y={p1[1]} t="1" />
      <Node x={p3[0]} y={p3[1]} t="3" />
      <Node x={p2[0]} y={p2[1]} t="2" />
      <Node x={p4[0]} y={p4[1]} t="4" />
      <text x={20} y={26} style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Den beste veien fra 1 til 2 er 1 → 3 → 2, med kost 2.</text>
      <text x={20} y={262} style={{ fontSize: 16, fontWeight: 700, fill: FG }}>Den direkte kanten 1 → 2 koster 5, så den er ikke optimal. Veien 1 → 3 → 2 → 4 blir da 4.</text>
    </svg>
  );
}

// Lengste enkle vei: en vei kan ikke besøke samme node to ganger. Delveiene kan bruke de samme nodene.
// Den lengste veien 1 → 2 går gjennom 3 og 4. Den lengste veien 2 → 4 går gjennom 1 og 3.
// Setter vi sammen 1 → 2 og 2 → 4, får vi en vei som besøker 3 og 4 to ganger.
export function LengsteVeiFig() {
  const n1 = [110, 70], n3 = [330, 70], n4 = [330, 230], n2 = [110, 230];
  return (
    <svg viewBox="0 0 700 320" width={700} height={320} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Graf med syklus, og lengste enkle vei fra 1 til 2 og fra 2 til 4">
      <Pilspisser />
      <Kant a={n1} b={n3} col="#64748b" />
      <Kant a={n3} b={n4} col="#64748b" />
      <Kant a={n4} b={n2} col="#64748b" />
      <Kant a={n2} b={n1} col="#64748b" />
      <Node x={n1[0]} y={n1[1]} t="1" />
      <Node x={n3[0]} y={n3[1]} t="3" />
      <Node x={n4[0]} y={n4[1]} t="4" />
      <Node x={n2[0]} y={n2[1]} t="2" />
      <text x={400} y={96} style={{ fontSize: 16, fontWeight: 800, fill: GREEN }}>1 → 3 → 4 → 2</text>
      <text x={400} y={122} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>lengste enkle vei fra 1 til 2</text>
      <text x={400} y={194} style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.i }}>2 → 1 → 3 → 4</text>
      <text x={400} y={220} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>lengste enkle vei fra 2 til 4</text>
      <text x={400} y={262} style={{ fontSize: 15, fontWeight: 800, fill: RED }}>Satt sammen etter hverandre:</text>
      <text x={400} y={284} style={{ fontSize: 15, fontWeight: 800, fill: RED }}>1 → 3 → 4 → 2 → 1 → 3 → 4</text>
      <text x={400} y={306} style={{ fontSize: 14, fontWeight: 700, fill: RED }}>Nodene 3 og 4 kommer to ganger.</text>
    </svg>
  );
}
