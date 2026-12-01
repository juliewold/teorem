// @ts-nocheck
// Forelesning 7: drinkproblemet (lysark 45–61). Intuisjonen for fraksjonell ryggsekk: fyll glasset med dyreste drikke først.
// Tallene er tre flasker og et glass på 6 l. Hver drikke har en pris per liter, og vi kan helle av en flaske delvis.
import * as React from "react";
import { Sim7 } from "./lec7-felles";
import { VCOL7 } from "./lec7-farger";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const LITER = 28; // 1 l er 28 px i figuren
const FLASKER = [
  { navn: "X", liter: 3, pris: 8, col: VCOL7.A },
  { navn: "Y", liter: 4, pris: 5, col: VCOL7.f },
  { navn: "Z", liter: 5, pris: 2, col: VCOL7.freq },
];
const GLASS_L = 6;

const STEG = [
  { eq: "Glasset rommer 6 l. Vi vil få mest mulig verdi i kr", txt: "Tre flasker, hver med en pris per liter. Vi kan helle av så mye vi vil fra en flaske.", vars: [["W", 6]], fyll: [], line: null },
  { eq: "Sorter etter pris per liter: X (8 kr), Y (5 kr), Z (2 kr)", txt: "Den grådige ideen: fyll med det dyreste først.", vars: [["v", "8 > 5 > 2"]], fyll: [], line: null },
  { eq: "Hell alt av X: 3 l · 8 kr = 24 kr", txt: "X er dyrest, og den får plass helt. Glasset er halvfullt.", vars: [["w", "3 l"], ["v", 24]], fyll: [["X", 3]], line: null },
  { eq: "Hell 3 l av Y: 3 l · 5 kr = 15 kr", txt: "Glasset er fullt. Resten av Y, 1 l, blir igjen i flasken.", vars: [["w", "3 l"], ["v", 15]], fyll: [["X", 3], ["Y", 3]], line: null },
  { eq: "Samlet verdi: 24 + 15 = 39 kr", txt: "Hver liter i glasset er så dyr som mulig. Det er grunnen til at grådigheten virker.", vars: [["v", 39]], fyll: [["X", 3], ["Y", 3]], line: null },
  { eq: "Motsatt valg: 1 l Y mot 1 l Z gir −5 + 2 = −3 kr", txt: "Å bytte en liter dyrere drikke mot en billigere gir mindre verdi. Det er bytteargumentet.", vars: [["v", -3]], fyll: [["X", 3], ["Y", 3]], line: null, bytte: true },
];

function Flaske({ f, x, y, aktiv }) {
  const h = f.liter * LITER;
  return (
    <g>
      <rect x={x} y={y - h} width={56} height={h} rx={8} style={{ fill: `color-mix(in srgb, ${f.col} 22%, transparent)`, stroke: f.col, strokeWidth: 2.4, strokeDasharray: aktiv ? undefined : undefined }} />
      <text x={x + 28} y={y - h / 2 + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 900, fill: FG }}>{f.navn}</text>
      <text x={x + 28} y={y + 22} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: f.col }}>{f.pris} kr/l</text>
    </g>
  );
}

export function SimDrink() {
  const steg = STEG.map(s => ({ ...s, vars: s.vars || [] }));
  return (
    <Sim7 title="Drinkproblemet: fyll glasset med dyreste først" noCode steps={steg} figW={520} figH={290} maxScale={1} minYellow={80}
      renderFigure={(st) => {
        const yBunn = 250;
        const glassX = 330, glassW = 150;
        const fyll = st.fyll || [];
        let y = yBunn;
        return (
          <svg viewBox="0 0 520 290" width="520" height="290" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tre flasker med drikke og et glass på 6 liter">
            {FLASKER.map((f, k) => <Flaske key={f.navn} f={f} x={24 + k * 84} y={yBunn} />)}
            <rect x={glassX} y={yBunn - GLASS_L * LITER} width={glassW} height={GLASS_L * LITER} rx={6} style={{ fill: SURF, stroke: FG, strokeWidth: 2.6 }} />
            {fyll.map(([navn, l], k) => {
              const f = FLASKER.find(x => x.navn === navn);
              const h = l * LITER;
              y -= h;
              return (
                <g key={navn}>
                  <rect x={glassX + 4} y={y} width={glassW - 8} height={h} style={{ fill: `color-mix(in srgb, ${f.col} 40%, transparent)` }} />
                  <text x={glassX + glassW / 2} y={y + h / 2 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 900, fill: FG }}>{navn}: {l} l</text>
                </g>
              );
            })}
            <text x={glassX + glassW / 2} y={yBunn + 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>glass 6 l</text>
          </svg>
        );
      }} />
  );
}
