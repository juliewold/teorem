// @ts-nocheck
// Forelesning 6, tema 2: statiske figurer for stavkapping. Prisene og verdiene er de samme som i simuleringene.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const GREEN = "#15803d";

// Prisene p[1…4] og verdiene r[0…4]. Dette er den samme tabellen som i simuleringene.
const P = [0, 1, 5, 8, 9];
const R = [0, 1, 5, 8, 10];

// De fire måtene å starte på. Den første biten er 1, 2, 3 eller 4 cm, og resten løses optimalt.
// Verdien er p[første bit] + r[resten]. For 4 cm uten kutt er verdien p[4].
const ALTERNATIV = [
  { navn: "første bit 1 cm", biter: [1, 3], verdi: P[1] + R[3], forklaring: `${P[1]} + r[3] = ${P[1]} + ${R[3]}` },
  { navn: "første bit 2 cm", biter: [2, 2], verdi: P[2] + R[2], forklaring: `${P[2]} + r[2] = ${P[2]} + ${R[2]}` },
  { navn: "første bit 3 cm", biter: [3, 1], verdi: P[3] + R[1], forklaring: `${P[3]} + r[1] = ${P[3]} + ${R[1]}` },
  { navn: "ingen kutt", biter: [4], verdi: P[4], forklaring: `p[4] = ${P[4]}` }
];
const BEST = Math.max(...ALTERNATIV.map(a => a.verdi));

// Fire alternativer under hverandre. Hver stav viser bitene, og prisen og totalen står på raden.
// Den beste er grønn. Figuren er HTML og ikke SVG, slik at teksten har vanlig størrelse på små skjermer.
export function KuttFig() {
  return (
    <div role="group" aria-label="Fire mulige første kutt av en stav på 4 cm, med pris og total verdi" style={{ display: "grid", gap: 12, fontSize: 17, lineHeight: 1.6, color: FG }}>
      <div>
        <div style={{ fontWeight: 800 }}>En stav på 4 cm. Vi kan kutte den på fire måter:</div>
        <div style={{ fontSize: 15, color: MUTED }}>{`Priser: p[1] = ${P[1]}, p[2] = ${P[2]}, p[3] = ${P[3]}, p[4] = ${P[4]}. Beste pris for resten: r[1] = ${R[1]}, r[2] = ${R[2]}, r[3] = ${R[3]}.`}</div>
      </div>
      {ALTERNATIV.map((a) => {
        const best = a.verdi === BEST;
        const col = best ? GREEN : FG;
        return (
          <div key={a.navn} style={{ border: `2px solid ${best ? GREEN : "#94a3b8"}`, borderRadius: 10, padding: "10px 14px", background: best ? "color-mix(in srgb, #15803d 10%, transparent)" : "transparent" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", color: col }}>
              <span style={{ fontWeight: 800 }}>{a.navn}</span>
              <span style={{ fontWeight: 900 }}>{`= ${a.verdi}${best ? " (beste)" : ""}`}</span>
            </div>
            <div style={{ display: "flex", gap: 4, margin: "8px 0", height: 40 }}>
              {a.biter.map((b, idx) => (
                <div key={idx} style={{ flex: b, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, border: `2px solid ${col}`, background: SURF, color: col, fontWeight: 800 }}>{`${b} cm`}</div>
              ))}
            </div>
            <div style={{ fontSize: 15, color: MUTED }}>{a.forklaring}</div>
          </div>
        );
      })}
      <div style={{ fontWeight: 700 }}>{`Største verdi er ${BEST}, med 2 + 2 cm. Totalen for staven er r[4] = ${R[4]}.`}</div>
    </div>
  );
}

// Delinstansgrafen for stav 4. Hver node er ett delproblem r[j]. En pil fra r[j] til r[j − i] betyr at
// r[j] bruker r[j − i] i rekurrensen med kuttet i. Det er en pil for hver kuttlengde i, også til r[0].
export function DelgrafStavFig() {
  // X skalerer vannrett, slik at figuren er smal nok til at tekstene forblir lesbare på mobil.
  const X = (x) => 60 + (x - 80) * 0.82;
  const pos = { 4: [X(350), 44], 3: [X(80), 150], 2: [X(230), 150], 1: [X(470), 150], 0: [X(350), 270] };
  const kanter = [[4, 3, 1], [4, 2, 2], [4, 1, 3], [4, 0, 4], [3, 2, 1], [3, 1, 2], [3, 0, 3], [2, 1, 1], [2, 0, 2], [1, 0, 1]];
  const rad = 22;
  const kant = (a, b, i) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    if (a === 3 && b === 1) {
      return <path key={"k" + a + b} d={`M${x1},${y1 - rad - 2} Q${(x1 + x2) / 2},${y1 - 96} ${x2},${y2 - rad - 6}`} style={{ fill: "none", stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />;
    }
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    return <line key={"k" + a + b} x1={x1 + (dx / L) * (rad + 2)} y1={y1 + (dy / L) * (rad + 2)} x2={x2 - (dx / L) * (rad + 8)} y2={y2 - (dy / L) * (rad + 8)} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />;
  };
  // Etikettene er flyttet vekk fra den buede pilen 3 → 1, slik at "kutt 2" for 4 → 2 og 3 → 1 ikke står oppå hverandre.
  const etikett = Object.fromEntries(Object.entries({ "4,3": [200, 84], "4,2": [300, 120], "4,1": [430, 86], "4,0": [330, 170], "3,2": [155, 140], "3,1": [275, 70], "3,0": [190, 228], "2,1": [350, 138], "2,0": [280, 228], "1,0": [420, 228] }).map(([k, [x, y]]) => [k, [X(x), y]]));
  return (
    <svg viewBox="0 0 440 300" width={440} height={300} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stav på 4 cm, med alle avhengigheter">
      <ArrowDefs />
      {kanter.map(([a, b, i]) => kant(a, b, i))}
      {kanter.map(([a, b, i]) => {
        const [x, y] = etikett[a + "," + b];
        return <text key={"e" + a + b} x={x} y={y} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.i }}>{`kutt ${i}`}</text>;
      })}
      {Object.keys(pos).map(k => {
        const [x, y] = pos[k];
        return (
          <g key={"n" + k}>
            <circle cx={x} cy={y} r={rad} style={{ fill: SURF, stroke: k === "0" ? VCOL6.n : FG, strokeWidth: 2.4 }} />
            <text x={x} y={y + 7} textAnchor="middle" style={{ fontSize: 18, fontWeight: 800, fill: FG }}>{`r[${k}]`}</text>
          </g>
        );
      })}
      <text x={20} y={22} style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>Grunntilfellet r[0] = 0 har ingen piler ut.</text>
    </svg>
  );
}
