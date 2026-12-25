// Forelesning 6, tema 5: figurene til 0-1 ryggsekk. Gjenstandene, tallene og fargene er de samme som i simuleringene:
// gjenstand 1 blå (vekt 2, verdi 3), gjenstand 2 lilla (vekt 3, verdi 4), gjenstand 3 grønn (vekt 4, verdi 5), og W = 5.
import { itemColour, tint, VARIABLE_COLOURS } from "../../bibliotek/dynamisk-programmering/farger";
import { ItemKnapsack } from "../../bibliotek/dynamisk-programmering/Gjenstandssekk";
import { EXAMPLE_KNAPSACK } from "../../bibliotek/dynamisk-programmering/ryggsekk";
import { TABLE } from "../../bibliotek/dynamisk-programmering/ryggsekktabellmaal";
import { KNAPSACK, knapsackHeight } from "../../bibliotek/visninger/ryggsekkmaal";
import { SVG_STIL } from "../shared/felles-svg";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "var(--theme-v-bad, #dc2626)";
const ENHET_H = KNAPSACK.unit;
const tall = (t: number) => String(t).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// Tre gjenstander, der høyden viser vekten. Gjenstand 1 og 2 ligger i ryggsekken: vekt 5 og verdi 7.
export function RyggsekkProblemFig() {
  const B = 324, sekkX = 470, sekkY = 90;
  const blokker = EXAMPLE_KNAPSACK.items.map(({ weight, value }, k) => ({ k, w: weight, v: value, x: 20 + k * 130 }));
  return (
    <svg viewBox="0 0 700 392" width={700} height={392} style={SVG_STIL} role="img" aria-label="Tre gjenstander med vekt 2, 3 og 4 og verdi 3, 4 og 5. Ryggsekken har kapasitet 5, og gjenstand 1 og 2 ligger inni med vekt 5 og verdi 7.">
      <text x={0} y={24} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>Tre gjenstander, og en ryggsekk med kapasitet W = 5</text>
      <text x={0} y={46} style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>Høyden viser vekten. Navn, vekt og verdi står over hver gjenstand.</text>
      <line x1={10} y1={B} x2={420} y2={B} style={{ stroke: "var(--line)", strokeWidth: 1.5 }} />
      {blokker.map(b => {
        const h = b.w * ENHET_H, top = B - h, col = itemColour(b.k + 1);
        return (
          <g key={b.k}>
            <rect x={b.x} y={top} width={110} height={h} rx={8} style={{ fill: tint(col, 18), stroke: col, strokeWidth: 2.8 }} />
            <text x={b.x + 55} y={top - 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: col }}>{`Gjenstand ${b.k + 1}`}</text>
            <text x={b.x + 55} y={top - 10} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: FG }}>{`vekt ${b.w}, verdi ${b.v}`}</text>
          </g>
        );
      })}
      <text x={280} y={352} style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{"Med 1 og 2: vekt 5 + 4 = 9"}</text>
      <text x={280} y={370} style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{"blir for tung, så 3 er ute."}</text>
      <ItemKnapsack x={sekkX} y={sekkY} items={[1, 2]} />
      <text x={sekkX + KNAPSACK.width / 2} y={B + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: FG }}>{"verdi 3 + 4 = 7"}</text>
    </svg>
  );
}

// Ta med eller ikke: gjenstand 2 i kapasitet 5, og den tunge gjenstand 3 i kapasitet 3.
export function TaEllerLaFig() {
  const H = 462, yS = 100;
  const grønn = itemColour(3);
  const tungX = KNAPSACK.width + 470 + 14;
  return (
    <svg viewBox={`0 0 ${TABLE.width} ${H}`} width={TABLE.width} height={H} style={SVG_STIL} role="img" aria-label="Gjenstand 2 med vekt 3 og verdi 4 i kapasitet 5. Utelat gir 3, tatt med gir 4 + 3 = 7, og den største velges. Gjenstand 3 med vekt 4 er for tung i kapasitet 3.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Gjenstand 2 (vekt 3, verdi 4) i kapasitet 5</text>
      <text x={10} y={58} style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>Utelat gjenstand 2</text>
      <ItemKnapsack x={10} y={yS} items={[1]} />
      <text x={10} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"Verdi 3 = K[1, 5]"}</text>
      <text x={240} y={58} style={{ fontSize: 15, fontWeight: 600, fill: itemColour(2) }}>Ta med gjenstand 2</text>
      <ItemKnapsack x={240} y={yS} items={[2, 1]} />
      <text x={240} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"4 + K[1, 2] = 4 + 3 = 7"}</text>
      <text x={470} y={58} style={{ fontSize: 15, fontWeight: 600, fill: NEI }}>For tung: gjenstand 3</text>
      <ItemKnapsack x={470} y={yS} capacity={3} items={[]} />
      <rect x={tungX} y={yS + knapsackHeight(3) - 4 * ENHET_H} width={80} height={4 * ENHET_H} rx={10} style={{ fill: tint(grønn, 20), stroke: grønn, strokeWidth: 2.6, strokeDasharray: "6 4" }} />
      <text x={tungX + 40} y={yS + knapsackHeight(3) - 4 * ENHET_H + 40} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: grønn }}>Gj. 3</text>
      <text x={tungX + 40} y={yS + knapsackHeight(3) - 4 * ENHET_H + 58} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: FG }}>{"w 4 · v 5"}</text>
      <text x={tungX + 40} y={yS + knapsackHeight(3) + 20} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: NEI }}>{"4 > 3"}</text>
      <text x={470} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"K[3, 3] = K[2, 3] = 4"}</text>
      <text x={350} y={440} textAnchor="middle" style={{ fontSize: 18, fontWeight: 600, fill: VARIABLE_COLOURS.j }}>{"max(3, 7) = 7, så K[2, 5] = 7"}</text>
    </svg>
  );
}

// Grådig etter verdi per vekt, med W = 4 og de samme gjenstandene. Den grådige tar gjenstand 1, og da passer ingen andre.
export function RyggsekkGradigFig() {
  const H = 372, yS = 100;
  return (
    <svg viewBox={`0 0 700 ${H}`} width={700} height={H} style={SVG_STIL} role="img" aria-label="Med kapasitet 4 gir grådig etter verdi per vekt verdi 3, mens gjenstand 3 alene gir 5.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Samme gjenstander, men kapasitet W = 4</text>
      <text x={20} y={58} style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>Grådig etter verdi per vekt: verdi 3</text>
      <ItemKnapsack x={20} y={yS} capacity={4} items={[1]} />
      <text x={20} y={370} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"Gj. 1 tas først. Gj. 2 og 3 får ikke plass."}</text>
      <text x={380} y={58} style={{ fontSize: 15, fontWeight: 600, fill: VARIABLE_COLOURS.r }}>Best: verdi 5</text>
      <ItemKnapsack x={380} y={yS} capacity={4} items={[3]} />
      <text x={380} y={370} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"Gj. 3 alene gir 5."}</text>
    </svg>
  );
}

// Pseudopolynomisk tid: W får én bit til, og tabellen dobles. Med m bit er W = 2^m − 1, og n = 3 gjenstander gir 3 · (W + 1) celler.
export function RyggsekkBitsFig() {
  const rader = [3, 6, 10, 20];
  const H = 300;
  return (
    <svg viewBox={`0 0 700 ${H}`} width={700} height={H} style={SVG_STIL} role="img" aria-label="Med m bit er W = 2^m − 1, og tabellen har 3 · (W + 1) celler. Antall celler dobles for hver ekstra bit.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Største W med m bit, og antall celler i tabellen</text>
      {rader.map((m, k) => {
        const y0 = 48 + k * 64;
        const bw = m > 10 ? 16 : 26;
        const W = 2 ** m - 1;
        return (
          <g key={m}>
            <text x={0} y={y0 + 17} style={{ fontSize: 15, fontWeight: 600, fill: VARIABLE_COLOURS.W }}>{`m = ${m} bit`}</text>
            {Array.from({ length: m }, (_, b) => (
              <g key={b}>
                <rect x={110 + b * (bw + 2)} y={y0} width={bw} height={24} rx={5} style={{ fill: SURF, stroke: VARIABLE_COLOURS.W, strokeWidth: 1.8 }} />
                <text x={110 + b * (bw + 2) + bw / 2} y={y0 + 17} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: VARIABLE_COLOURS.W }}>1</text>
              </g>
            ))}
            <text x={110} y={y0 + 46} style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{`W = ${tall(W)}, tabellen har 3 · (W + 1) = ${tall(3 * (W + 1))} celler`}</text>
          </g>
        );
      })}
    </svg>
  );
}
