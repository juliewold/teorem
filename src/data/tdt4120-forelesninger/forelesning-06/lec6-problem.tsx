// @ts-nocheck
// Forelesning 6: problemfigurene. De vises før algoritmene, slik at det er klart hva vi prøver å løse.
// Tallene er de samme som i simuleringene: stav 4 med priser 1, 5, 8, 9 (lysark 35), LCS for fotfeste og tresteg
// (lysark 146–147), og ryggsekk med tre gjenstander og kapasitet 5 (samme farger som i resten av tema 5).
import * as React from "react";
import { VCOL6, GJENSTAND6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { Sekk, KW, KV, ENHET_H } from "./lec6-ryggsekk";
const SEKK_B = 132;

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "#dc2626";
const SVG_STIL = { display: "block", maxWidth: "100%", height: "auto", overflow: "visible" };
const tint = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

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

// Tre gjenstander, der høyden viser vekten. Gjenstand 1 og 2 ligger i ryggsekken: vekt 5 og verdi 7.
export function RyggsekkProblemFig() {
  const B = 324, sekkX = 470, sekkY = 90;
  const blokker = KW.map((w, k) => ({ k, w, v: KV[k], x: 20 + k * 130 }));
  return (
    <svg viewBox="0 0 700 392" width={700} height={392} style={SVG_STIL} role="img" aria-label="Tre gjenstander med vekt 2, 3 og 4 og verdi 3, 4 og 5. Ryggsekken har kapasitet 5, og gjenstand 1 og 2 ligger inni med vekt 5 og verdi 7.">
      <text x={0} y={24} style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Tre gjenstander, og en ryggsekk med kapasitet W = 5</text>
      <text x={0} y={46} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>Høyden viser vekten. Navn, vekt og verdi står over hver gjenstand.</text>
      <line x1={10} y1={B} x2={420} y2={B} style={{ stroke: "var(--line)", strokeWidth: 1.5 }} />
      {blokker.map(b => {
        const h = b.w * ENHET_H, top = B - h, col = GJENSTAND6[b.k];
        return (
          <g key={b.k}>
            <rect x={b.x} y={top} width={110} height={h} rx={8} style={{ fill: tint(col, 18), stroke: col, strokeWidth: 2.8 }} />
            <text x={b.x + 55} y={top - 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: col }}>{`Gjenstand ${b.k + 1}`}</text>
            <text x={b.x + 55} y={top - 10} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: FG }}>{`vekt ${b.w}, verdi ${b.v}`}</text>
          </g>
        );
      })}
      <text x={280} y={352} style={{ fontSize: 13, fontWeight: 700, fill: MUTED }}>{"Med 1 og 2: vekt 5 + 4 = 9"}</text>
      <text x={280} y={370} style={{ fontSize: 13, fontWeight: 700, fill: MUTED }}>{"blir for tung, så 3 er ute."}</text>
      <Sekk x={sekkX} y={sekkY} deler={[{ i: 1, w: KW[0], v: KV[0] }, { i: 2, w: KW[1], v: KV[1] }]} />
      <text x={sekkX + SEKK_B / 2} y={B + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: FG }}>{"verdi 3 + 4 = 7"}</text>
    </svg>
  );
}
