// @ts-nocheck
// Forelesning 6, tema 2: statiske figurer for stavkapping. Prisene og verdiene er de samme som i simuleringene.
// Farger: brun (--v-p) er første bit og prisen p[i], grønn (--v-r) er resten og tabellen r, samme som i simuleringene.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// Prisene p[1…4] og verdiene r[0…4]. Dette er den samme tabellen som i simuleringene.
const P = [0, 1, 5, 8, 9];
const R = [0, 1, 5, 8, 10];

// De fire måtene å starte på. Første bit er 1, 2, 3 eller 4 cm, og resten løses optimalt.
const ALTERNATIV = [
  { i: 1, rest: 3, verdi: P[1] + R[3], tekst: `p[1] + r[3] = ${P[1]} + ${R[3]} = ${P[1] + R[3]}` },
  { i: 2, rest: 2, verdi: P[2] + R[2], tekst: `p[2] + r[2] = ${P[2]} + ${R[2]} = ${P[2] + R[2]}` },
  { i: 3, rest: 1, verdi: P[3] + R[1], tekst: `p[3] + r[1] = ${P[3]} + ${R[1]} = ${P[3] + R[1]}` },
  { i: 4, rest: 0, verdi: P[4], tekst: `p[4] = ${P[4]}` }
];
const BEST = Math.max(...ALTERNATIV.map(a => a.verdi));

// Alle fire måtene under hverandre. Brun er første bit, grønn er resten. Beregningen og totalen står ved siden av staven.
export function ProblemFig() {
  const X = 170, UNIT = 62, H = 34, RAD = 52, Y0 = 62;
  const COMP = X + 4 * UNIT + 22, TOT = 690, bredde = 700;
  return (
    <svg viewBox={`0 0 ${bredde} ${Y0 + RAD * 4 + 6}`} width={bredde} height={Y0 + RAD * 4 + 6} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Fire mulige første biter av en stav på 4 cm, med beregning og total pris. Beste er 2 cm først, med verdi 10.">
      <text x={X - 14} y={22} textAnchor="end" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.p }}>første bit</text>
      <text x={X + 4} y={22} style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.r }}>resten (kan kappes videre)</text>
      <text x={COMP} y={22} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>beregning</text>
      <text x={TOT} y={22} textAnchor="end" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>total</text>
      {ALTERNATIV.map((a, k) => {
        const y = Y0 + k * RAD;
        const best = a.verdi === BEST;
        const navn = a.i === 4 ? "ingen kutt" : `${a.i} cm først`;
        return (
          <g key={a.i}>
            {best && <rect x={4} y={y - 12} width={bredde - 8} height={H + 16} rx={10} style={{ fill: "none", stroke: VCOL6.r, strokeWidth: 2.6 }} />}
            <text x={X - 14} y={y + H / 2 + 6} textAnchor="end" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>{navn}</text>
            <rect x={X} y={y} width={a.i * UNIT} height={H} rx={6} style={{ fill: "color-mix(in srgb, var(--v-p) 26%, transparent)", stroke: VCOL6.p, strokeWidth: 2.2 }} />
            <text x={X + (a.i * UNIT) / 2} y={y + H / 2 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{`${a.i} cm`}</text>
            {a.rest > 0 && (
              <g>
                <rect x={X + a.i * UNIT} y={y} width={a.rest * UNIT} height={H} rx={6} style={{ fill: "color-mix(in srgb, var(--v-r) 26%, transparent)", stroke: VCOL6.r, strokeWidth: 2.2 }} />
                <text x={X + a.i * UNIT + (a.rest * UNIT) / 2} y={y + H / 2 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{`${a.rest} cm`}</text>
              </g>
            )}
            <text x={COMP} y={y + H / 2 + 6} style={{ fontSize: 17, fill: FG }}>{a.tekst}</text>
            <text x={TOT} y={y + H / 2 + 7} textAnchor="end" style={{ fontSize: 19, fontWeight: 900, fill: best ? VCOL6.r : FG }}>{String(a.verdi)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Delinstansgrafen for stav 4: alle ti kantene. Noden r[j] peker til r[j − i] når første bit er i cm.
// Nodene står på en rad, med r[4] lengst til venstre. Alle kantene går til høyre, og hver kant er en bue over radene,
// med høyde etter lengden. Da krysser ingen piler en node, og etikettene ligger på hver sin høyde.
export function DelgrafStavFig() {
  const posisjon = { 4: 0, 3: 1, 2: 2, 1: 3, 0: 4 };
  const xs = (k) => 50 + 90 * k;
  const Y = 190, rad = 24, top = Y - rad;
  // [fra, til, første bit]
  const kanter = [[4, 3, 1], [4, 2, 2], [4, 1, 3], [4, 0, 4], [3, 2, 1], [3, 1, 2], [3, 0, 3], [2, 1, 1], [2, 0, 2], [1, 0, 1]];
  const bue = ([a, b, i]) => {
    const span = posisjon[b] - posisjon[a];
    const x1 = xs(posisjon[a]) + 10;
    // Piler inn til samme node får ulike endepunkter, slik at pilspissene ikke ligger oppå hverandre.
    const x2 = xs(posisjon[b]) - 9 + 6 * (span - 1);
    const rx = (x2 - x1) / 2, ry = 36 * span;
    const xm = (x1 + x2) / 2, ym = top - ry;
    return (
      <g key={"k" + a + b}>
        <path d={`M${x1},${top} A${rx},${ry} 0 0 1 ${x2},${top}`} style={{ fill: "none", stroke: "#64748b", strokeWidth: 2 }} markerEnd={mk("grey")} />
        <rect x={xm - 27} y={ym - 11} width={54} height={22} rx={6} style={{ fill: SURF, stroke: "none" }} />
        <text x={xm} y={ym + 5} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.p }}>{`kutt ${i}`}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 460 200" width={460} height={200} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stav på 4 cm, med alle ti avhengighetene">
      <ArrowDefs />
      {kanter.map(bue)}
      {[4, 3, 2, 1, 0].map(k => (
        <g key={"n" + k}>
          <circle cx={xs(posisjon[k])} cy={Y} r={rad} style={{ fill: SURF, stroke: k === 0 ? VCOL6.r : FG, strokeWidth: 2.4 }} />
          <text x={xs(posisjon[k])} y={Y + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>{`r[${k}]`}</text>
        </g>
      ))}
    </svg>
  );
}
