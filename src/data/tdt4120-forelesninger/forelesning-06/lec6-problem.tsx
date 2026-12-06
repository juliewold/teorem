// @ts-nocheck
// Forelesning 6: problemfigurene. De vises før algoritmene, slik at det er klart hva vi prøver å løse.
// Tallene er de samme som i simuleringene: stav 4 med priser 1, 5, 8, 9 (lysark 35), LCS for fotfeste og tresteg
// (lysark 146–147), og ryggsekk med tre gjenstander og kapasitet 5.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";


const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "#dc2626";

// Pil mellom to sirkler, trimmet på radiusen. Brukes i grafene under.
function Kant({ a, b, R = 22, col = "#64748b", dashed = false, marker = "grey" }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  return (
    <line x1={a[0] + (dx / L) * (R + 2)} y1={a[1] + (dy / L) * (R + 2)} x2={b[0] - (dx / L) * (R + 8)} y2={b[1] - (dy / L) * (R + 8)}
      style={{ stroke: col, strokeWidth: 2.4, strokeDasharray: dashed ? "6 5" : undefined }} markerEnd={mk(marker)} />
  );
}

// Dynamisk programmering krever at avhengighetene ikke går i sirkel.
export function AvhengighetFig() {
  const kjede = [[50, 110], [120, 110], [190, 110], [260, 110]];
  const tri = { 1: [500, 100], 2: [570, 200], 3: [430, 200] };
  return (
    <svg viewBox="0 0 680 290" width="680" height="290" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Avhengighetsgraf som ender i grunntilfelle, og en sykel uten start">
      <ArrowDefs />
      <defs>
        <marker id="ah6-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: NEI }} />
        </marker>
      </defs>
      <text x="20" y="30" style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.r }}>Kjede: ender i et grunntilfelle</text>
      {[3, 2, 1].map(k => <Kant key={"k" + k} a={kjede[k]} b={kjede[k - 1]} col={VCOL6.r} />)}
      {kjede.map(([x, y], k) => (
        <g key={"n" + k}>
          <circle cx={x} cy={y} r={22} style={{ fill: SURF, stroke: k === 0 ? VCOL6.r : FG, strokeWidth: k === 0 ? 3.4 : 2.4 }} />
          <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: FG }}>{k}</text>
        </g>
      ))}
      <text x="50" y="160" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.r }}>grunntilfelle</text>
      <text x="350" y="30" style={{ fontSize: 17, fontWeight: 800, fill: NEI }}>Sykel: ingen sted å starte</text>
      {[[1, 2], [2, 3], [3, 1]].map(([a, b], k) => <Kant key={"s" + k} a={tri[a]} b={tri[b]} col={NEI} marker="red" />)}
      {Object.keys(tri).map(k => (
        <g key={"t" + k}>
          <circle cx={tri[k][0]} cy={tri[k][1]} r={22} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
          <text x={tri[k][0]} y={tri[k][1] + 8} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: FG }}>{k}</text>
        </g>
      ))}
      <text x="20" y="250" style={{ fontSize: 16, fontWeight: 700, fill: FG }}>Hver pil peker fra en delinstans til den den bruker.</text>
      <text x="20" y="276" style={{ fontSize: 16, fontWeight: 700, fill: FG }}>Vi kan ikke regne ut noe i en sykel, og rekursjonen stopper aldri.</text>
    </svg>
  );
}


const GJENSTANDER = [{ n: 1, w: 2, v: 3 }, { n: 2, w: 3, v: 4 }, { n: 3, w: 4, v: 5 }];
const KAP = 5;
const VALG = [
  { navn: "ingen", ids: [], w: 0, v: 0 },
  { navn: "1", ids: [1], w: 2, v: 3 },
  { navn: "2", ids: [2], w: 3, v: 4 },
  { navn: "3", ids: [3], w: 4, v: 5 },
  { navn: "1, 2", ids: [1, 2], w: 5, v: 7 },
  { navn: "1, 3", ids: [1, 3], w: 6, v: 8 },
  { navn: "2, 3", ids: [2, 3], w: 7, v: 9 },
  { navn: "1, 2, 3", ids: [1, 2, 3], w: 9, v: 12 }
];

export function RyggsekkProblemFig() {
  const u = 100, x0 = 90, yBag = 142;
  const tabY = 246, rad = 22;
  return (
    <svg viewBox="0 0 680 462" width="680" height="462" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Ryggsekkproblemet med tre gjenstander og kapasitet 5, og alle valg">
      {GJENSTANDER.map((g, k) => {
        const x = 40 + k * 210;
        return (
          <g key={g.n}>
            <rect x={x} y={20} width={180} height={84} rx={12} style={{ fill: SURF, stroke: FG, strokeWidth: 2.2 }} />
            <text x={x + 14} y={48} style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.i }}>Gjenstand {g.n}</text>
            <text x={x + 14} y={74} style={{ fontSize: 16, fontWeight: 700, fill: FG }}>vekt {g.w}</text>
            <text x={x + 14} y={96} style={{ fontSize: 16, fontWeight: 700, fill: FG }}>verdi {g.v}</text>
          </g>
        );
      })}
      <text x={x0} y={130} style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.W }}>Ryggsekken har kapasitet 5</text>
      <rect x={x0} y={yBag} width={KAP * u} height={44} rx={10} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2.6 }} />
      {[1, 2, 3, 4].map(t => <line key={t} x1={x0 + t * u} y1={yBag} x2={x0 + t * u} y2={yBag + 44} style={{ stroke: VCOL6.W, strokeWidth: 1.4, opacity: 0.6 }} />)}
      {[0, 1, 2, 3, 4, 5].map(t => <text key={"t" + t} x={x0 + t * u} y={yBag + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>{t}</text>)}
      <text x="20" y={tabY - 14} style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Alle valg. Hvilke gir størst verdi uten å bli for tunge?</text>
      {["Valg", "Vekt", "Verdi", "Gyldig?"].map((h, k) => (
        <text key={h} x={[40, 200, 330, 470][k]} y={tabY + 12} style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>{h}</text>
      ))}
      {VALG.map((r, k) => {
        const y = tabY + 40 + k * rad;
        const gyldig = r.w <= KAP;
        const beste = r.navn === "1, 2";
        return (
          <g key={r.navn}>
            {beste && <rect x="30" y={y - 17} width="620" height={rad} rx="6" style={{ fill: `color-mix(in srgb, ${VCOL6.r} 18%, transparent)` }} />}
            <text x="40" y={y} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{r.navn}</text>
            <text x="200" y={y} style={{ fontSize: 16, fontWeight: 700, fill: FG }}>{r.w}</text>
            <text x="330" y={y} style={{ fontSize: 16, fontWeight: 700, fill: FG }}>{r.v}</text>
            <text x="470" y={y} style={{ fontSize: 16, fontWeight: 800, fill: gyldig ? VCOL6.r : NEI }}>{gyldig ? (beste ? "ja, best" : "ja") : "nei, for tung"}</text>
          </g>
        );
      })}
    </svg>
  );
}
