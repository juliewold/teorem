// @ts-nocheck
// Forelesning 6: problemfigurene. De vises før algoritmene, slik at det er klart hva vi prøver å løse.
// Tallene er de samme som i simuleringene: stav 4 med priser 1, 5, 8, 9 (lysark 35), LCS for fotfeste og tresteg
// (lysark 146–147), og ryggsekk med tre gjenstander og kapasitet 5.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { Sim6 } from "./lec6-felles";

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

// LCS: fotfeste og tresteg. Fem like tegn i samme rekkefølge (teste) gir lengde 5, og det er det lengste som finnes.
const LX = "fotfeste", LY = "tresteg";
// Kolonnene i justeringen: tegnindeks i X og Y (null der vi setter inn et «–»).
const ALIGN_X = [0, 1, 2, 3, 4, 5, 6, 7, null];
const ALIGN_Y = [null, null, 0, 1, 2, 3, 4, 5, 6];
const ALIGN_MATCH = [2, 4, 5, 6, 7];
const ALIGN_LINKS = [[2, 0], [4, 2], [5, 3], [6, 4], [7, 5]];
const LCS_STEG = [
  { mode: "ord", links: false, eq: "To ord: fotfeste og tresteg", txt: "Vi vil finne den lengste delsekvensen som er felles for begge ordene. Tegnene må stå i samme rekkefølge, men de trenger ikke ligge etter hverandre.", vars: [] },
  { mode: "ord", links: true, eq: "Like tegn: t, e, s, t, e", txt: "Linjene binder sammen like tegn i riktig rekkefølge. Det gir fem par.", vars: [] },
  { mode: "justert", links: false, eq: "Vi setter ordene opp under hverandre, med «–» der vi dropper et tegn", txt: "Grå tegn er ikke med i delsekvensen. Rekkefølgen er bevart.", vars: [] },
  { mode: "justert", links: false, fasit: true, eq: "LCS = teste, lengde 5", txt: "De markerte kolonnene gir delsekvensen. Ingen felles delsekvens er lengre.", vars: [] },
];
export function SimLCSProblem() {
  return (
    <Sim6 noCode steps={LCS_STEG} title="LCS: justering" figW={620} figH={240} maxScale={1.15} minYellow={80}
      renderFigure={(st) => <JusteringFig st={st} />} />
  );
}

function JusteringFig({ st }) {
  const x0 = 56, P = 46, S = 36;
  const yX = 52, yY = 170;
  const cx = (c) => x0 + c * P + S / 2;
  const med = st.mode === "justert";
  const markert = (c) => ALIGN_MATCH.includes(c);
  const boks = (x, y, ch, farge, dimmet) => (
    <g key={x + "-" + y + ch}>
      <rect x={x} y={y} width={S} height={S} rx={8} style={{ fill: farge ? `color-mix(in srgb, ${farge} 22%, transparent)` : SURF, stroke: farge || (dimmet ? "#94a3b8" : FG), strokeWidth: farge ? 3 : 2, strokeDasharray: dimmet ? "5 4" : undefined }} />
      <text x={x + S / 2} y={y + 25} textAnchor="middle" style={{ fontSize: 21, fontWeight: 800, fill: farge || (dimmet ? MUTED : FG) }}>{ch}</text>
    </g>
  );
  const gap = (x, y) => <text key={"g" + x + y} x={x + S / 2} y={y + 26} textAnchor="middle" style={{ fontSize: 24, fontWeight: 800, fill: MUTED }}>–</text>;
  const ordX = [...LX].map((ch, k) => k);
  const ordY = [...LY].map((ch, k) => k);
  return (
    <svg viewBox="0 0 620 240" width="620" height="240" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Justering av fotfeste og tresteg med like tegn i samme rekkefølge">
      {!med && <text x={x0} y={yX - 14} style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>X</text>}
      {!med && <text x={x0} y={yY - 14} style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>Y</text>}
      {!med && st.links && ALIGN_LINKS.map(([i, j], k) => (
        <line key={"l" + k} x1={x0 + i * P + S / 2} y1={yX + S} x2={x0 + j * P + S / 2} y2={yY} style={{ stroke: VCOL6.c, strokeWidth: 2.6 }} />
      ))}
      {!med && ordX.map(k => boks(x0 + k * P, yX, LX[k], st.links && ALIGN_LINKS.some(l => l[0] === k) ? VCOL6.c : null, false))}
      {!med && ordY.map(k => boks(x0 + k * P, yY, LY[k], st.links && ALIGN_LINKS.some(l => l[1] === k) ? VCOL6.c : null, false))}
      {med && ALIGN_X.map((k, c) => k === null ? gap(x0 + c * P, yX) : boks(x0 + c * P, yX, LX[k], markert(c) ? VCOL6.c : null, !markert(c)))}
      {med && ALIGN_Y.map((k, c) => k === null ? gap(x0 + c * P, yY) : boks(x0 + c * P, yY, LY[k], markert(c) ? VCOL6.c : null, !markert(c)))}
      {med && st.fasit && ALIGN_MATCH.map(c => <rect key={"r" + c} x={x0 + c * P - 5} y={yX - 12} width={S + 10} height={yY + S - yX + 24} rx={12} style={{ fill: "none", stroke: VCOL6.c, strokeWidth: 2, strokeDasharray: "6 5" }} />)}
      {med && <text x={x0} y={yX - 22} style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>X</text>}
      {med && <text x={x0} y={yY + 56} style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>Y</text>}
    </svg>
  );
}

// Ryggsekk: tre gjenstander, og alle mulige valg. Det beste valget er ikke alltid gyldig.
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

// Optimal delstruktur (lysark 25–31): korteste vei 1 → 4 settes sammen av korteste delveier 1 → 2 og 2 → 4.
// Den lengste enkle veien fra 1 til 2 og fra 2 til 4 bruker begge 3 og 4, og kan ikke settes sammen.
const OD_NODER = { 1: [200, 60], 2: [460, 60], 3: [200, 220], 4: [460, 220] };
const OD_KANTER = [[1, 2], [1, 3], [2, 4], [3, 4]];
const OD_STEG = [
  { s: 0, eq: "Korteste vei fra 1 til 4", txt: "Alle kanter er like lange. Vi teller antall kanter.", hi: [] },
  { s: 1, eq: "Vi velger å gå innom 2: 1 → 2 → 4", txt: "Da må vi finne korteste vei fra 1 til 2, og korteste vei fra 2 til 4.", hi: [[1, 2, "j"], [2, 4, "j"]] },
  { s: 2, eq: "Delproblemene: 1 → 2 har 1 kant, 2 → 4 har 1 kant", txt: "Hver delløsning er den korteste veien, så den er optimal.", hi: [[1, 2, "i"], [2, 4, "i"]] },
  { s: 3, eq: "1 → 4 via 2: 1 + 1 = 2 kanter", txt: "Optimal delstruktur: den beste løsningen bygges av de beste delløsningene. Veien via 3 er like lang.", hi: [[1, 2, "j"], [2, 4, "j"]] },
  { s: 4, eq: "Lengste enkle vei 1 → 2: 1 → 3 → 4 → 2 (3 kanter)", txt: "Den bruker 3 og 4.", hi: [[1, 3, "i"], [3, 4, "i"], [4, 2, "i"]] },
  { s: 5, eq: "Lengste enkle vei 2 → 4: 2 → 1 → 3 → 4 (3 kanter)", txt: "Også denne bruker 3 og 4.", hi: [[2, 1, "i"], [1, 3, "i"], [3, 4, "i"]] },
  { s: 6, eq: "Fungerer ikke: 1 → 2 og 2 → 4 bruker 3 og 4 to ganger", txt: "En lengste enkel vei kan ikke settes sammen av lengste delveier. Derfor finnes ingen optimal delstruktur her.", hi: [[1, 3, "x"], [3, 4, "x"]] },
];
export function SimOptDel() {
  return (
    <Sim6 noCode steps={OD_STEG.map(x => ({ ...x, vars: [] }))} title="Optimal delstruktur" figW={680} figH={290} maxScale={1.15} minYellow={96}
      renderFigure={(st) => {
        const farge = { j: VCOL6.j, i: VCOL6.i, x: NEI };
        const hi = st.hi || [];
        const finnes = (a, b) => hi.find(([p, q]) => (p === a && q === b) || (p === b && q === a));
        return (
          <svg viewBox="0 0 680 290" width="680" height="290" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Korteste vei 1 til 4 med optimal delstruktur, og lengste vei som ikke kan settes sammen">
            <ArrowDefs />
            {OD_KANTER.map(([a, b], k) => {
              const [x1, y1] = OD_NODER[a], [x2, y2] = OD_NODER[b];
              const h = finnes(a, b);
              return <line key={"k" + k} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: h ? farge[h[2]] : "#94a3b8", strokeWidth: h ? 7 : 2.4, strokeLinecap: "round", strokeDasharray: h ? undefined : "8 6" }} />;
            })}
            {Object.keys(OD_NODER).map(k => {
              const [x, y] = OD_NODER[k];
              return (
                <g key={k}>
                  <circle cx={x} cy={y} r={26} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
                  <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: FG }}>{k}</text>
                </g>
              );
            })}
            {st.s === 0 && <text x="330" y="276" textAnchor="middle" style={{ fontSize: 16, fontWeight: 700, fill: MUTED }}>1 → 4</text>}
          </svg>
        );
      }} />
  );
}
