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

// Stavkapping: stav 4 cm, og alle mulige første kutt med prisen for biten og resten.
export function StavValgFig() {
  const P = [0, 1, 5, 8, 9];
  const x0 = 170, unit = 120, rowH = 54, y0 = 104, bh = 38;
  return (
    <svg viewBox="0 0 680 350" width="680" height="350" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Stav på 4 cm med alle mulige første kutt og prisene for hver lengde">
      <text x="20" y="30" style={{ fontSize: 18, fontWeight: 800, fill: FG }}>Stav på 4 cm. Prisen for en bit:</text>
      {[1, 2, 3, 4].map(k => (
        <g key={"p" + k}>
          <text x={x0 + (k - 1) * unit + unit / 2} y={62} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{k} cm = {P[k]} kr</text>
        </g>
      ))}
      {[1, 2, 3, 4].map(i => {
        const y = y0 + (i - 1) * rowH;
        return (
          <g key={i}>
            <text x="20" y={y + 25} style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.i }}>i = {i}</text>
            <rect x={x0} y={y} width={i * unit} height={bh} rx={8} style={{ fill: `color-mix(in srgb, ${VCOL6.p} 26%, transparent)`, stroke: VCOL6.p, strokeWidth: 2.4 }} />
            <text x={x0 + (i * unit) / 2} y={y + 25} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{P[i]} kr</text>
            {i < 4 && (
              <g>
                <rect x={x0 + i * unit} y={y} width={(4 - i) * unit} height={bh} rx={8} style={{ fill: SURF, stroke: VCOL6.n, strokeWidth: 2.4, strokeDasharray: "7 5" }} />
                <text x={x0 + i * unit + ((4 - i) * unit) / 2} y={y + 25} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.n }}>rest {4 - i} cm</text>
              </g>
            )}
          </g>
        );
      })}
      <text x="20" y="330" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Vi prøver alle første kutt. Resten, n − i cm, må kuttes optimalt.</text>
    </svg>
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

// LCS: rutenettet har 10 plasser. Der et tegn ikke er med, står et «–». Tallene er de samme som i tabellen (lec6-lcs.tsx).
const LCS_X0 = 40, LCS_PITCH = 58, LCS_S = 46;
const colX = (c) => LCS_X0 + c * LCS_PITCH;

// En rad med tegn. Tegn i LCS er lilla, tegn som droppes er grå og stiplet.
function TegnRad({ ord, cols, markert = [], dimmet = [], y, opacity = 1 }) {
  return (
    <g style={{ opacity, transition: "opacity 0.3s" }}>
      {ord.split("").map((ch, k) => {
        const m = markert.includes(k), d = dimmet.includes(k), x = colX(cols[k]);
        return (
          <g key={k}>
            <rect x={x} y={y} width={LCS_S} height={LCS_S} rx={8} style={{ fill: m ? `color-mix(in srgb, ${VCOL6.c} 22%, transparent)` : SURF, stroke: m ? VCOL6.c : d ? "#94a3b8" : FG, strokeWidth: m ? 3 : 2, strokeDasharray: d ? "5 4" : undefined }} />
            <text x={x + LCS_S / 2} y={y + 30} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: m ? VCOL6.c : d ? MUTED : FG }}>{ch}</text>
          </g>
        );
      })}
    </g>
  );
}
const gapTekst = (cols, y, opacity = 1) => cols.map(c => <text key={"g" + y + c} x={colX(c) + LCS_S / 2} y={y + 30} textAnchor="middle" style={{ fontSize: 26, fontWeight: 800, fill: MUTED, opacity }}>–</text>);
const RAD = (n) => Array.from({ length: n }, (_, k) => k);

// Steg for steg: fotfeste og tresteg, fra to ord til alignment der LCS-tegnene står i samme kolonner.
const LCS_TREFF = [[2, 0], [4, 2], [5, 3], [6, 4], [7, 5]];
export function SimLCSProblem() {
  const Xi = LCS_TREFF.map(t => t[0]), Yi = LCS_TREFF.map(t => t[1]);
  const steg = [
    { s: 0, eq: "To ord: X = fotfeste og Y = tresteg", txt: "Vi vil finne den lengste delsekvensen som finnes i begge ordene. Tegnene må stå i samme rekkefølge." },
    { s: 1, eq: "Felles tegn: t, e, s, t, e", txt: "Linjene binder sammen like tegn i samme rekkefølge. Det gir fem par." },
    { s: 2, eq: "X: fotf–este–", txt: "Vi skriver ordene over hverandre og setter «–» der vi dropper et tegn. Grå tegn er ikke med." },
    { s: 3, eq: "Y: ––t–resteg", txt: "Nederst er også Y med «–» der vi dropper et tegn. De like tegnene står i samme kolonner." },
    { s: 4, eq: "LCS = teste: fem kolonner med like tegn", txt: "De markerte kolonnene gir delsekvensen «teste», lengde 5. Det er svaret i tabellen nederst i hjørnet." },
  ].map(x => ({ ...x, vars: [] }));
  return (
    <Sim6 noCode steps={steg} title="LCS: alignment" figW={620} figH={220} maxScale={1.15} minYellow={80}
      renderFigure={(st) => {
        const s = st.s;
        const yTop = 44, yBunn = 146;
        const xCols = s < 2 ? RAD(8) : [0, 1, 2, 3, 5, 6, 7, 8];
        const yCols = s < 3 ? RAD(7) : [2, 4, 5, 6, 7, 8, 9];
        const xMarkert = s >= 1 ? Xi : [];
        const xDimmet = s >= 2 ? [1, 3] : [];
        const yMarkert = s >= 1 ? Yi : [];
        const yDimmet = s >= 3 ? [1, 6] : [];
        return (
          <svg viewBox="0 0 620 220" width="620" height="220" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Alignment av fotfeste og tresteg, der LCS-tegnene er teste">
            {s === 1 && Xi.map((i, k) => <line key={"l" + k} x1={colX(i) + LCS_S / 2} y1={yTop + LCS_S} x2={colX(Yi[k]) + LCS_S / 2} y2={yBunn} style={{ stroke: VCOL6.c, strokeWidth: 2.6 }} />)}
            {s === 4 && [2, 5, 6, 7, 8].map(c => <rect key={"b" + c} x={colX(c) - 5} y={yTop - 12} width={LCS_S + 10} height={yBunn + LCS_S - yTop + 24} rx={12} style={{ fill: "none", stroke: VCOL6.c, strokeWidth: 2, strokeDasharray: "6 5" }} />)}
            <TegnRad ord={X_ORD} cols={xCols} markert={xMarkert} dimmet={xDimmet} y={yTop} />
            {s >= 2 && gapTekst([4, 9], yTop)}
            <TegnRad ord={Y_ORD} cols={yCols} markert={yMarkert} dimmet={yDimmet} y={yBunn} opacity={s === 2 ? 0 : 1} />
            {s >= 3 && gapTekst([0, 1, 3], yBunn)}
          </svg>
        );
      }} />
  );
}
const X_ORD = "fotfeste";
const Y_ORD = "tresteg";

// Valget i rekurrensen, steg for steg. Like siste tegn: legg til 1. Ulike: ta beste av å droppe ett av dem.
// Tallene er fra tabellen: c(5, 6) = 3 for marmo og dameko, c(7, 7) = 4, c(8, 6) = 5 og c(8, 7) = 5.
const VALG_LCS = [
  { s: 0, ord: ["abc", "bc"], eq: "Siste tegn: c og c. De er like", txt: "Da tar vi med c i delsekvensen, og løser resten: ab og b.", val: "" },
  { s: 1, ord: ["abc", "bc"], eq: "c(3, 2) = c(2, 1) + 1 = 1 + 1 = 2", txt: "Vi legger til 1. LCS av ab og b er «b», på 1 tegn.", val: "c(3, 2) = 2" },
  { s: 2, ord: ["abc", "acb"], eq: "Siste tegn: c og b. De er ulike", txt: "Begge kan ikke være med. Vi prøver å droppe ett av dem, og tar det beste.", val: "" },
  { s: 3, ord: ["abc", "acb"], eq: "Dropp c i X: c(2, 3) = 2", txt: "LCS av ab og acb er «ab», på 2 tegn.", val: "c(2, 3) = 2" },
  { s: 4, ord: ["abc", "acb"], eq: "Dropp b i Y: c(3, 2) = 2", txt: "LCS av abc og ac er «ac», på 2 tegn.", val: "c(3, 2) = 2" },
  { s: 5, ord: ["abc", "acb"], eq: "c(3, 3) = max(2, 2) = 2", txt: "Vi tar det beste: 2. Hver celle i tabellen er ett slikt valg.", val: "c(3, 3) = 2" },
];
export function SimLCSValg() {
  return (
    <Sim6 noCode steps={VALG_LCS.map(x => ({ ...x, vars: [] }))} title="LCS: valget i en celle" figW={420} figH={180} maxScale={1.15} minYellow={80}
      renderFigure={(st) => {
        const s = st.s;
        const [A, B] = st.ord;
        const aCols = RAD(A.length), bCols = RAD(B.length);
        const xSiste = A.length - 1, ySiste = B.length - 1;
        // Marmor-eksemplet: siste r er like. Fotfeste-eksemplet: e og g er ulike, og vi dropper e i X eller g i Y.
        const like = s <= 1;
        const xDim = s === 3 ? [xSiste] : [];
        const yDim = s === 4 ? [ySiste] : [];
        const markX = like || s === 2 ? [xSiste] : [];
        const markY = like || s === 2 ? [ySiste] : [];
        const yTop = 26, yBunn = 96;
        return (
          <svg viewBox="0 0 420 180" width="420" height="180" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Valget i rekurrensen for LCS">
            <TegnRad ord={A} cols={aCols} markert={markX} dimmet={xDim} y={yTop} />
            <TegnRad ord={B} cols={bCols} markert={markY} dimmet={yDim} y={yBunn} />
            <text x="40" y="166" style={{ fontSize: 20, fontWeight: 800, fill: VCOL6.c }}>{st.val || " "}</text>
          </svg>
        );
      }} />
  );
}

// Ryggsekk: tre gjenstander, og alle mulige valg. Det beste valget er ikke alltid gyldig.
const GJENSTANDER = [{ n: 1, w: 2, v: 3 }, { n: 2, w: 3, v: 4 }, { n: 3, w: 4, v: 5 }];
const KAP = 5;
const VALG = [
  { navn: "ingen", ids: [], w: 0, v: 0 },
  { navn: "1, 2", ids: [1, 2], w: 5, v: 7 },
  { navn: "3", ids: [3], w: 4, v: 5 },
  { navn: "1, 3", ids: [1, 3], w: 6, v: 8 },
  { navn: "2, 3", ids: [2, 3], w: 7, v: 9 }
];
export function RyggsekkProblemFig() {
  const u = 100, x0 = 90, yBag = 142;
  const tabY = 246, rad = 26;
  return (
    <svg viewBox="0 0 680 414" width="680" height="414" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Ryggsekkproblemet med tre gjenstander og kapasitet 5, og alle valg">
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
      <text x="20" y={tabY - 14} style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Velg gjenstander med total vekt ≤ 5. Hva er største verdi?</text>
      {["Valg", "Vekt", "Verdi", "Gyldig?"].map((h, k) => (
        <text key={h} x={[40, 200, 330, 470][k]} y={tabY + 12} style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>{h}</text>
      ))}
      {VALG.map((r, k) => {
        const y = tabY + 42 + k * rad;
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
