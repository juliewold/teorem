// Forelesning 6: problemfigurene. De vises før algoritmene, slik at det er klart hva vi prøver å løse.
// Tallene er de samme som i simuleringene: stav 4 med priser 1, 5, 8, 9 (lysark 35), LCS for fotfeste og tresteg
// (lysark 146–147), og ryggsekk med tre gjenstander og kapasitet 5 (samme farger som i resten av tema 5).
import { GJENSTAND6 } from "./lec6-farger";
import { Sekk, KW, KV, ENHET_H } from "./lec6-ryggsekk";
import { SVG_STIL } from "../shared/felles-svg";
const SEKK_B = 132;

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

// Tre gjenstander, der høyden viser vekten. Gjenstand 1 og 2 ligger i ryggsekken: vekt 5 og verdi 7.
export function RyggsekkProblemFig() {
  const B = 324, sekkX = 470, sekkY = 90;
  const blokker = KW.map((w, k) => ({ k, w, v: KV[k], x: 20 + k * 130 }));
  return (
    <svg viewBox="0 0 700 392" width={700} height={392} style={SVG_STIL} role="img" aria-label="Tre gjenstander med vekt 2, 3 og 4 og verdi 3, 4 og 5. Ryggsekken har kapasitet 5, og gjenstand 1 og 2 ligger inni med vekt 5 og verdi 7.">
      <text x={0} y={24} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>Tre gjenstander, og en ryggsekk med kapasitet W = 5</text>
      <text x={0} y={46} style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>Høyden viser vekten. Navn, vekt og verdi står over hver gjenstand.</text>
      <line x1={10} y1={B} x2={420} y2={B} style={{ stroke: "var(--line)", strokeWidth: 1.5 }} />
      {blokker.map(b => {
        const h = b.w * ENHET_H, top = B - h, col = GJENSTAND6[b.k];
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
      <Sekk x={sekkX} y={sekkY} deler={[{ i: 1, w: KW[0], v: KV[0] }, { i: 2, w: KW[1], v: KV[1] }]} />
      <text x={sekkX + SEKK_B / 2} y={B + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: FG }}>{"verdi 3 + 4 = 7"}</text>
    </svg>
  );
}
