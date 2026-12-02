// @ts-nocheck
// Forelesning 7: drinkproblemet (lysark 45–61). Intuisjonen for fraksjonell ryggsekk: fyll glasset med dyreste drikke først.
// Flaskene viser faktiske liter, og de tømmes etter hvert som glasset fylles. Glasset viser ledig plass og samlet verdi.
// Flaskene har rollene g1, g2 og g3 (samme som gjenstandene i fraksjonell ryggsekk) i flaske, glass, beregning og gul boks.
import * as React from "react";
import { Sim7 } from "./lec7-felles";
import { chip7, txt7, liq7, TEKST_MORK } from "./lec7-farger";

const LITER = 30; // 1 l er 30 px i figuren
const BUNN = 232; // y for bunnen av flaskene og glasset
const GLASS_L = 6;
const FLASKER = [
  { navn: "X", kap: 3, pris: 8, rolle: "g1", x: 28 },
  { navn: "Y", kap: 4, pris: 5, rolle: "g2", x: 118 },
  { navn: "Z", kap: 5, pris: 2, rolle: "g3", x: 208 },
];
const GLASS_X = 330, GLASS_W = 150;

// Tilstanden i hvert steg: liter igjen i hver flaske (b), innholdet i glasset fra bunnen (g), ledig plass og verdi.
// hl: flasken som vurderes nå. bytte: markeringen for byttet. Hvert steg viser det som faktisk skjer.
const S0 = { b: { X: 3, Y: 4, Z: 5 }, g: [], ledig: 6, verdi: 0 };
const STEG = [
  { ...S0, banner: "Glasset rommer {{rest:6}} l. Hvilken drikke gir mest verdi?", what: "[[g1:X]], [[g2:Y]] og [[g3:Z]] har ulik pris per liter." },
  { ...S0, banner: "Dyreste først: [[g1:X]] ({{g1:8}} kr), [[g2:Y]] ({{g2:5}} kr), [[g3:Z]] ({{g3:2}} kr)", what: "Vi fyller glasset med det som gir mest kroner per liter." },
  { ...S0, hl: "X", banner: "Passer alt av [[g1:X]]? {{g1:3}} l ≤ {{rest:6}} l", cond: "[[ok:Ja]]", what: "[[g1:X]] er dyrest, så vi tar alt av den." },
  { b: { X: 0, Y: 4, Z: 5 }, g: [["X", 3]], ledig: 3, verdi: 24, banner: "Hell alt av [[g1:X]]: {{g1:3}} l · {{g1:8}} kr = {{verdi:24}} kr", what: "Ledig plass: {{rest:3}} l." },
  { b: { X: 0, Y: 4, Z: 5 }, g: [["X", 3]], ledig: 3, verdi: 24, hl: "Y", banner: "Passer alt av [[g2:Y]]? {{g2:4}} l ≤ {{rest:3}} l", cond: "[[bad:Nei]]", what: "Vi tar bare {{rest:3}} l av [[g2:Y]]. Glasset blir fullt." },
  { b: { X: 0, Y: 1, Z: 5 }, g: [["X", 3], ["Y", 3]], ledig: 0, verdi: 39, banner: "Hell {{g2:3}} l av [[g2:Y]]: {{g2:3}} · {{g2:5}} kr = {{verdi:15}} kr. Samlet: {{verdi:39}} kr", what: "Glasset er fullt. [[g2:1 l Y]] står igjen i flasken." },
  { b: { X: 0, Y: 1, Z: 5 }, g: [["X", 3], ["Y", 3]], ledig: 0, verdi: 39, bytte: true, banner: "Bytt {{g2:1}} l [[g2:Y]] mot {{g3:1}} l [[g3:Z]]: verdien endrer seg", cond: "−{{g2:5}} kr + {{g3:2}} kr = [[bad:−3 kr]]", what: "[[g2:Y]] gir mer per liter enn [[g3:Z]], så byttet gir mindre verdi." },
  { b: { X: 0, Y: 1, Z: 5 }, g: [["X", 3], ["Y", 3]], ledig: 0, verdi: 39, final: true, banner: "Størst mulig verdi: [[ok:39 kr]]", what: "Glasset er fullt av de dyreste litrene." },
];

const navn = r => FLASKER.find(f => f.navn === r);

function Flaske({ f, b, hl, bytte }) {
  const kap = f.kap * LITER, h = b * LITER, top = BUNN - kap;
  const c = chip7(f.rolle);
  return (
    <g>
      <rect x={f.x} y={top} width={62} height={kap} rx={8} style={{ fill: "var(--surface)", stroke: c.border, strokeWidth: hl === f.navn ? 4 : 2.4 }} />
      {h > 0 && <rect x={f.x + 2} y={BUNN - h} width={58} height={h} rx={6} style={{ fill: liq7(f.rolle), stroke: "none" }} />}
      {h >= 22 && <text x={f.x + 31} y={BUNN - h / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 900, fill: TEKST_MORK }}>{b} l</text>}
      {h === 0 && <text x={f.x + 31} y={BUNN - 8} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: "var(--muted)" }}>tom</text>}
      {bytte && <rect x={f.x + 2} y={BUNN - h} width={58} height={LITER} rx={6} style={{ fill: "none", stroke: c.border, strokeWidth: 2.5, strokeDasharray: "5 4" }} />}
      <text x={f.x + 31} y={BUNN + 22} textAnchor="middle" style={{ fontSize: 16, fontWeight: 900, fill: txt7(f.rolle) }}>{f.navn}</text>
      <text x={f.x + 31} y={BUNN + 40} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: txt7(f.rolle) }}>{f.pris} kr/l</text>
      {hl === f.navn && <text x={f.x + 31} y={top - 8} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: "var(--fg)" }}>vurderes</text>}
    </g>
  );
}

export function SimDrink() {
  const steg = STEG.map(s => ({
    ...s,
    vars: [
      ["ledig", s.ledig, "rest"],
      ["verdi", s.verdi, s.final ? "ok" : "verdi"],
    ],
    line: null,
  }));
  return (
    <Sim7 title="Drinkproblemet: fyll glasset med dyreste først" noCode steps={steg} figW={520} figH={290} minYellow={96}
      desc={{ ledig: "plass igjen i glasset (l)", verdi: "samlet kr så langt" }}
      renderFigure={(st) => {
        let y = BUNN;
        const hl = st.hl || null;
        return (
          <svg viewBox="0 0 520 290" width="520" height="290" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tre flasker med liter igjen, og et glass på 6 liter med det som er fylt">
            {FLASKER.map(f => <Flaske key={f.navn} f={f} b={st.b[f.navn]} hl={hl} bytte={!!st.bytte && f.navn === "Z"} />)}
            <rect x={GLASS_X} y={BUNN - GLASS_L * LITER} width={GLASS_W} height={GLASS_L * LITER} rx={6} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 2.6 }} />
            {st.g.map(([r, l]) => {
              const f = navn(r);
              const h = l * LITER;
              y -= h;
              return (
                <g key={r}>
                  <rect x={GLASS_X + 3} y={y} width={GLASS_W - 6} height={h} style={{ fill: liq7(f.rolle), stroke: "none" }} />
                  <text x={GLASS_X + GLASS_W / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: TEKST_MORK }}>{r}: {l} l · {l * f.pris} kr</text>
                </g>
              );
            })}
            {st.ledig > 0 && <g>
              <rect x={GLASS_X + 3} y={BUNN - GLASS_L * LITER + 3} width={GLASS_W - 6} height={st.ledig * LITER - 3} style={{ fill: "none", stroke: txt7("rest"), strokeWidth: 1.6, strokeDasharray: "5 4" }} />
              <text x={GLASS_X + GLASS_W / 2} y={BUNN - GLASS_L * LITER + st.ledig * LITER / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: txt7("rest") }}>ledig {st.ledig} l</text>
            </g>}
            {st.bytte && <rect x={GLASS_X + 3} y={BUNN - GLASS_L * LITER} width={GLASS_W - 6} height={LITER} style={{ fill: "none", stroke: chip7("g2").border, strokeWidth: 2.5, strokeDasharray: "5 4" }} />}
            <text x={GLASS_X + GLASS_W / 2} y={BUNN + 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: "var(--muted)" }}>glass 6 l</text>
            <text x={GLASS_X + GLASS_W / 2} y={BUNN + 40} textAnchor="middle" data-chip="verdi" style={{ fontSize: 16, fontWeight: 900, fill: st.final ? txt7("ok") : txt7("verdi") }}>verdi {st.verdi} kr</text>
          </svg>
        );
      }} />
  );
}
