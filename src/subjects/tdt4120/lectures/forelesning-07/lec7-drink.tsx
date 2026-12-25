// Forelesning 7: drinkproblemet (lysark 45–61). Intuisjonen for fraksjonell ryggsekk: fyll glasset med dyreste drikke først.
// Flaskene viser faktiske liter, og de tømmes etter hvert som glasset fylles. Glasset viser ledig plass og samlet verdi.
// Flaskene har rollene g1, g2 og g3 (samme som gjenstandene i fraksjonell ryggsekk) i flaske, glass, beregning og gul boks.
import { GreedyPlayer } from "../../bibliotek/gradighet/Avspiller";
import { chip, ON_FILL, roleFill, roleText } from "../../bibliotek/gradighet/farger";
import type { GreedyStep } from "../../bibliotek/gradighet/steg";

const LITER = 30; // 1 l er 30 px i figuren
const BUNN = 232; // y for bunnen av flaskene og glasset
const GLASS_L = 6;
// Prisene følger stjernene på lysark 47: flere stjerner gir både bedre kvalitet og høyere pris. X har én stjerne (2 kr/l),
// Y to (5 kr/l) og Z tre (8 kr/l). Størrelsene er valgt for at eksemplet skal gå opp: 6 l i glasset.
const FLASKER: { navn: Drikke; kap: number; pris: number; rolle: string; x: number }[] = [
  { navn: "X", kap: 3, pris: 2, rolle: "g1", x: 28 },
  { navn: "Y", kap: 4, pris: 5, rolle: "g2", x: 118 },
  { navn: "Z", kap: 5, pris: 8, rolle: "g3", x: 208 },
];
const GLASS_X = 330, GLASS_W = 150;

// Tilstanden i hvert steg: liter igjen i hver flaske (b), innholdet i glasset fra bunnen (g), ledig plass og verdi.
// hl: flasken som vurderes nå. bytte: markeringen for byttet. Hvert steg viser det som faktisk skjer.
type Drikke = "X" | "Y" | "Z";
type Tilstand = {
  b: Record<Drikke, number>; g: (readonly [navn: Drikke, liter: number])[]; ledig: number; verdi: number;
  hl?: Drikke; bytte?: boolean; final?: boolean; heading: string; answer?: string; text: string;
};
const S0 = { b: { X: 3, Y: 4, Z: 5 }, g: [], ledig: 6, verdi: 0 };
const STEG: Tilstand[] = [
  { ...S0, heading: "Glasset rommer {{rest:6}} l. Hvilken drikke gir mest verdi?", text: "[[g1:X]], [[g2:Y]] og [[g3:Z]] har ulik pris per liter." },
  { ...S0, heading: "Dyreste først: [[g3:Z]] ({{g3:8}} kr/l), [[g2:Y]] ({{g2:5}} kr/l), [[g1:X]] ({{g1:2}} kr/l)", text: "Vi fyller glasset med det som gir mest kroner per liter." },
  { ...S0, hl: "Z", heading: "Passer alt av [[g3:Z]]? {{g3:5}} l ≤ {{rest:6}} l", answer: "[[ok:Ja]]", text: "[[g3:Z]] er dyrest, så vi tar alt av den." },
  { b: { X: 3, Y: 4, Z: 0 }, g: [["Z", 5]], ledig: 1, verdi: 40, heading: "Hell alt av [[g3:Z]]: {{g3:5}} l · {{g3:8}} kr = {{verdi:40}} kr", text: "Ledig plass: {{rest:1}} l." },
  { b: { X: 3, Y: 4, Z: 0 }, g: [["Z", 5]], ledig: 1, verdi: 40, hl: "Y", heading: "Passer alt av [[g2:Y]]? {{g2:4}} l ≤ {{rest:1}} l", answer: "[[bad:Nei]]", text: "Vi tar bare {{rest:1}} l av [[g2:Y]]. Glasset blir fullt." },
  { b: { X: 3, Y: 3, Z: 0 }, g: [["Z", 5], ["Y", 1]], ledig: 0, verdi: 45, heading: "Hell 1 l av [[g2:Y]]: 1 · {{g2:5}} kr = 5 kr. Samlet: {{verdi:45}} kr", text: "Glasset er fullt. 3 l [[g2:Y]] står igjen i flasken." },
  { b: { X: 3, Y: 3, Z: 0 }, g: [["Z", 5], ["Y", 1]], ledig: 0, verdi: 45, bytte: true, heading: "Bytt 1 l [[g2:Y]] mot 1 l [[g1:X]]: verdien går ned", answer: "−{{g2:5}} kr + {{g1:2}} kr = [[bad:−3 kr]]", text: "Å ta mindre av det dyreste og mer av det billigste gir lavere verdi." },
  { b: { X: 3, Y: 3, Z: 0 }, g: [["Z", 5], ["Y", 1]], ledig: 0, verdi: 45, final: true, heading: "Størst mulig verdi: [[ok:45 kr]]", text: "Glasset er fullt av de dyreste litrene." },
];

function Flaske({ f, b, hl, bytte }: { f: (typeof FLASKER)[number]; b: number; hl?: Drikke; bytte: boolean }) {
  const kap = f.kap * LITER, h = b * LITER, top = BUNN - kap;
  const c = chip(f.rolle);
  return (
    <g>
      <rect x={f.x} y={top} width={62} height={kap} rx={8} style={{ fill: "var(--surface)", stroke: c.border, strokeWidth: hl === f.navn ? 4 : 2.4 }} />
      {h > 0 && <rect x={f.x + 2} y={BUNN - h} width={58} height={h} rx={6} style={{ fill: roleFill(f.rolle), stroke: "none" }} />}
      {h >= 22 && <text x={f.x + 31} y={BUNN - h / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: ON_FILL }}>{b} l</text>}
      {h === 0 && <text x={f.x + 31} y={BUNN - 8} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>tom</text>}
      {bytte && <rect x={f.x + 2} y={BUNN - h} width={58} height={LITER} rx={6} style={{ fill: "none", stroke: c.border, strokeWidth: 2.5, strokeDasharray: "5 4" }} />}
      <text x={f.x + 31} y={BUNN + 22} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: roleText(f.rolle) }}>{f.navn}</text>
      <text x={f.x + 31} y={BUNN + 40} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: roleText(f.rolle) }}>{f.pris} kr/l</text>
      {hl === f.navn && <text x={f.x + 31} y={top - 8} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--fg)" }}>vurderes</text>}
    </g>
  );
}

export function SimDrink() {
  const steg = STEG.map((s): Tilstand & GreedyStep => ({
    ...s,
    vars: [
      ["ledig", s.ledig, "rest"],
      ["verdi", s.verdi, s.final ? "ok" : "verdi"],
    ],
  }));
  return (
    <GreedyPlayer title="Drinkproblemet: fyll glasset med dyreste først" steps={steg} figureWidth={520} figureHeight={290}
      meaning={{ ledig: "plass igjen i glasset (l)", verdi: "samlet kr så langt" }}
      figure={(st) => {
        let y = BUNN;
        return (
          <svg viewBox="0 0 520 290" width="520" height="290" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tre flasker med liter igjen, og et glass på 6 liter med det som er fylt">
            {FLASKER.map(f => <Flaske key={f.navn} f={f} b={st.b[f.navn]} hl={st.hl} bytte={!!st.bytte && f.navn === "X"} />)}
            <rect x={GLASS_X} y={BUNN - GLASS_L * LITER} width={GLASS_W} height={GLASS_L * LITER} rx={6} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 2.6 }} />
            {st.g.map(([r, l]) => {
              const f = FLASKER.find(flaske => flaske.navn === r);
              if (!f) return null;
              const h = l * LITER;
              y -= h;
              return (
                <g key={r}>
                  <rect x={GLASS_X + 3} y={y} width={GLASS_W - 6} height={h} style={{ fill: roleFill(f.rolle), stroke: "none" }} />
                  <text x={GLASS_X + GLASS_W / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: ON_FILL }}>{r}: {l} l · {l * f.pris} kr</text>
                </g>
              );
            })}
            {st.ledig > 0 && <g>
              <rect x={GLASS_X + 3} y={BUNN - GLASS_L * LITER + 3} width={GLASS_W - 6} height={st.ledig * LITER - 3} style={{ fill: "none", stroke: roleText("rest"), strokeWidth: 1.6, strokeDasharray: "5 4" }} />
              <text x={GLASS_X + GLASS_W / 2} y={BUNN - GLASS_L * LITER + st.ledig * LITER / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: roleText("rest") }}>ledig {st.ledig} l</text>
            </g>}
            {st.bytte && <rect x={GLASS_X + 3} y={BUNN - GLASS_L * LITER} width={GLASS_W - 6} height={LITER} style={{ fill: "none", stroke: chip("g2").border, strokeWidth: 2.5, strokeDasharray: "5 4" }} />}
            <text x={GLASS_X + GLASS_W / 2} y={BUNN + 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: "var(--muted)" }}>glass 6 l</text>
            <text x={GLASS_X + GLASS_W / 2} y={BUNN + 40} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: st.final ? roleText("ok") : roleText("verdi") }}>verdi {st.verdi} kr</text>
          </svg>
        );
      }} />
  );
}
