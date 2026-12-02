// @ts-nocheck
// Forelesning 6: valgfigurene. Hver figur viser hva et valg betyr i selve problemet, før tabellen og rekurrensen.
// Stavkapping: staven, kuttet, bitprisene og sammenligningen av alle første kutt.
// Ryggsekk: sekken med gjenstandene, og tabellen K fylles rad for rad. Kandidatene står i tabellen.
// LCS: ett valg i hver celle, med X = abc og Y = acb. Tabellen og bokstavene står i samme figur.
// Fargene følger lec6-farger.tsx: i blå, j oransje, c lilla, t fuchsia (kandidat), r grønn (ferdig),
// p brun (pris), n skiferblå (rest eller ikke valgt), W kapasitet.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { KN_CODE, KN_DESC, KW, KV, KCAP } from "./lec6-ryggsekk";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "#dc2626";
const tint = (c, p = 22) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

// ---------- Stavkapping: alle første kutt ----------
const SP = [0, 1, 5, 8, 9];   // priser p[1..4]
const RS = [0, 1, 5, 8, 10];  // r[0..4], fra BOTTOM-UP-CUT-ROD
const STAV_STEG = [
  { i: null, fin: false, eq: "Staven er 4 cm. Hvor bør vi kutte først?", txt: "Vi prøver alle første kutt, fra 1 cm til 4 cm, og regner ut prisen for hvert.", vars: [["n", 4]] },
  { i: 1, fin: false, eq: "{{i:1}}: {{t:9}} = {{p:1}} + {{r:8}}", txt: "Kutt {{i:1}} cm gir {{p:1}} kr. Resten er verdt {{r:8}} kr. Totalt {{t:9}} kr.", vars: [["i", 1], ["t", 9]] },
  { i: 2, fin: false, eq: "{{i:2}}: {{t:10}} = {{p:5}} + {{r:5}}", txt: "Kutt {{i:2}} cm gir {{p:5}} kr. Resten er verdt {{r:5}} kr. Totalt {{t:10}} kr.", vars: [["i", 2], ["t", 10]] },
  { i: 3, fin: false, eq: "{{i:3}}: {{t:9}} = {{p:8}} + {{r:1}}", txt: "Kutt {{i:3}} cm gir {{p:8}} kr. Resten er verdt {{r:1}} kr. Totalt {{t:9}} kr.", vars: [["i", 3], ["t", 9]] },
  { i: 4, fin: false, eq: "{{i:4}}: {{t:9}} = {{p:9}} + {{r:0}}", txt: "Hele staven, {{i:4}} cm, gir {{p:9}} kr. Ingen rest. Totalt {{t:9}} kr.", vars: [["i", 4], ["t", 9]] },
  { i: 2, fin: true, eq: "Størst: {{r:10}} kr", txt: "Kutt {{i:2}} cm og {{i:2}} cm gir {{p:5}} + {{p:5}} = {{r:10}} kr. Ingen andre første kutt er bedre.", vars: [["n", 4], ["q", 10]] },
];

function StavFig({ st }) {
  const i = st.i, fin = st.fin;
  const x0 = 60, u = 150, y = 132, h = 50;
  const alle = [1, 2, 3, 4];
  const vis = fin ? alle : alle.filter(k => i !== null && k <= i);
  const T = (k) => SP[k] + RS[4 - k];
  const bl = 352;
  return (
    <svg viewBox="0 0 680 380" width="680" height="380" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Stav på 4 cm: alle første kutt, prisen for hver bit, og totalen for hvert kutt">
      <ArrowDefs />
      <text x="20" y="22" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Stav på 4 cm: priser for hver bit</text>
      {alle.map(k => (
        <g key={"pt" + k}>
          <rect x={40 + (k - 1) * 160} y={34} width={140} height={32} rx={8} style={{ fill: SURF, stroke: VCOL6.p, strokeWidth: 2 }} />
          <text x={110 + (k - 1) * 160} y={56} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: FG }}>{k} cm = {SP[k]} kr</text>
        </g>
      ))}
      {i === null ? (
        <rect x={x0} y={y} width={4 * u} height={h} rx={6} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
      ) : (
        <g>
          <rect x={x0} y={y} width={i * u} height={h} rx={6} style={{ fill: tint(VCOL6.i, 24), stroke: VCOL6.i, strokeWidth: 2.4 }} />
          {i < 4 && <rect x={x0 + i * u} y={y} width={(4 - i) * u} height={h} rx={6} style={{ fill: tint(VCOL6.n, 16), stroke: VCOL6.n, strokeWidth: 2.4 }} />}
        </g>
      )}
      {[0, 1, 2, 3, 4].map(k => <text key={"tk" + k} x={x0 + k * u} y={y + h + 18} textAnchor="middle" style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>{k}</text>)}
      {i !== null && i < 4 && <line x1={x0 + i * u} y1={y - 14} x2={x0 + i * u} y2={y + h + 6} style={{ stroke: VCOL6.i, strokeWidth: 3, strokeDasharray: "6 4" }} />}
      {i !== null && i < 4 && <text x={x0 + i * u} y={y - 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.i }}>kutt etter {i} cm</text>}
      {i === 4 && <text x={x0 + 2 * u} y={y - 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.i }}>ingen kutt</text>}
      {i !== null && <text x={x0 + (i * u) / 2} y={y + 32} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.i }}>{i} cm</text>}
      {i !== null && i < 4 && <text x={x0 + i * u + ((4 - i) * u) / 2} y={y + 32} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.n }}>{4 - i} cm</text>}
      {i !== null && <text x={x0 + (i * u) / 2} y={y + h + 40} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.p }}>p[{i}] = {SP[i]} kr</text>}
      {i !== null && i < 4 && <text x={x0 + i * u + ((4 - i) * u) / 2} y={y + h + 40} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.r }}>r[{4 - i}] = {RS[4 - i]} kr</text>}
      {i === 4 && <text x={x0 + 3 * u} y={y + h + 40} textAnchor="middle" style={{ fontSize: 15, fontWeight: 700, fill: MUTED }}>ingen rest</text>}
      {i !== null && <text x="360" y={y + h + 70} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.t }}>t = {SP[i]} + {RS[4 - i]} = {T(i)} kr</text>}
      {vis.map(k => {
        const cx = 130 + (k - 1) * 150, top = bl - T(k) * 7;
        const best = fin && k === 2;
        return (
          <g key={"b" + k}>
            <rect x={cx - 40} y={top} width={80} height={bl - top} rx={6} style={{ fill: best ? tint(VCOL6.r, 30) : tint(VCOL6.t, 22), stroke: best ? VCOL6.r : VCOL6.t, strokeWidth: best ? 3 : 2 }} />
            <text x={cx} y={top - 8} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: best ? VCOL6.r : VCOL6.t }}>{T(k)}</text>
            <text x={cx} y={bl + 20} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: best ? VCOL6.r : FG }}>{best ? "i = " + k + ", størst" : "i = " + k}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function SimStavValg() {
  return (
    <Sim6 noCode steps={STAV_STEG} title="Stavkapping: alle første kutt" figW={680} figH={380} maxScale={1.15} minYellow={80}
      renderFigure={(st) => <StavFig st={st} />} />
  );
}

// ---------- Ryggsekk: gjenstander inn i sekken, og tabellen K rad for rad ----------
const ITEMS = [{ n: 1, w: KW[0], v: KV[0] }, { n: 2, w: KW[1], v: KV[1] }, { n: 3, w: KW[2], v: KV[2] }];
// K[i][j] for de tre gjenstandene, kapasitet 0–5 (samme tall som i simuleringen i lec6-ryggsekk.tsx).
const SEKK_K = [[0, 0, 0, 0, 0, 0], [0, 0, 3, 3, 3, 3], [0, 0, 3, 4, 4, 7], [0, 0, 3, 4, 5, 7]];

const SEKK_STEG = [
  { rad: 0, cur: null, uten: null, med: null, sekk: [], ute: [], fin: false, line: 3, eq: "K[0, j] = 0 for alle j", txt: "Uten gjenstander er verdien 0, for alle kapasiteter. Det er den første raden i tabellen.", vars: [["W", KCAP]] },
  { rad: 1, cur: [1, 5], uten: [0, 5], med: [0, 3], sekk: [1], ute: [], fin: false, line: 10, eq: "[[K:K]]({{pi:1}},{{pj:5}}) = max({{x:0}}, {{y:3}}) = {{K:3}}", txt: "Gjenstand {{pi:1}} har vekt {{w:2}} og verdi {{v:3}}. Med den: {{y:3}} kr. Uten den: {{x:0}} kr. Vi tar den med.", vars: [["i", 1], ["j", 5], ["x", 0], ["y", 3]] },
  { rad: 2, cur: [2, 5], uten: [1, 5], med: [1, 2], sekk: [1, 2], ute: [], fin: false, line: 10, eq: "[[K:K]]({{pi:2}},{{pj:5}}) = max({{x:3}}, {{y:7}}) = {{K:7}}", txt: "Gjenstand {{pi:2}} har vekt {{w:3}} og verdi {{v:4}}. Med den: {{y:7}} kr. Vekten blir 5, akkurat full.", vars: [["i", 2], ["j", 5], ["x", 3], ["y", 7]] },
  { rad: 3, cur: [3, 5], uten: [2, 5], med: [2, 1], sekk: [1, 2], ute: [3], fin: false, line: 10, eq: "[[K:K]]({{pi:3}},{{pj:5}}) = max({{x:7}}, {{y:5}}) = {{K:7}}", txt: "Gjenstand {{pi:3}} har vekt {{w:4}} og verdi {{v:5}}. Med den: {{y:5}} kr. Uten den: {{x:7}} kr. Vi lar den ligge.", vars: [["i", 3], ["j", 5], ["x", 7], ["y", 5]] },
  { rad: 3, cur: [3, 5], uten: null, med: null, sekk: [1, 2], ute: [3], fin: true, line: 10, eq: "[[K:K]]({{pi:3}},{{pj:5}}) = {{K:7}}. Gjenstand {{pi:1}} og {{pi:2}} er med, {{pi:3}} er ikke.", txt: "Tabellen er ferdig. Svaret står nederst til høyre. Vi følger tabellen tilbake for å finne gjenstandene.", vars: [["K", 7], ["j", 5]] },
];

function SekkFig({ st }) {
  const rad = st.rad;
  const lx = 92, px = 52, cw = 44, ty = 92, rp = 50, ch = 40;
  const cellX = (j) => lx + j * px;
  const rowY = (r) => ty + r * rp;
  const sx = 420, su = 44, sy = 84, sh = 52;
  const eq = (a, p) => !!a && a[0] === p[0] && a[1] === p[1];
  const sekk = st.sekk;
  const vekt = sekk.reduce((a, n) => a + ITEMS[n - 1].w, 0);
  const verdi = sekk.reduce((a, n) => a + ITEMS[n - 1].v, 0);
  let off = 0;
  const blokker = sekk.map(n => {
    const it = ITEMS[n - 1];
    const x = sx + off * su;
    off += it.w;
    return (
      <g key={"b" + n}>
        <rect x={x} y={sy} width={it.w * su} height={sh} rx={6} style={{ fill: tint(VCOL6.t, 26), stroke: VCOL6.t, strokeWidth: 2.2 }} />
        <text x={x + (it.w * su) / 2} y={sy + 32} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: FG }}>gj. {n}</text>
      </g>
    );
  });
  return (
    <svg viewBox="0 0 680 320" width="680" height="320" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabellen K for ryggsekken, rad for rad, og sekken med kapasitet 5 og gjenstandene som er med">
      <text x={lx} y={44} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>kapasitet j →</text>
      {[0, 1, 2, 3, 4, 5].map(j => <text key={"h" + j} x={cellX(j) + cw / 2} y={ty - 12} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>{j}</text>)}
      {[0, 1, 2, 3].map(r => (
        <text key={"r" + r} x={28} y={rowY(r) + 26} style={{ fontSize: 15, fontWeight: 800, fill: r === rad ? VCOL6.i : MUTED }}>i = {r}</text>
      ))}
      {[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(j => {
        const known = r <= rad;
        const cur = eq(st.cur, [r, j]);
        const u = eq(st.uten, [r, j]);
        const m = eq(st.med, [r, j]);
        const hit = st.fin && r === 3 && j === 5;
        const stroke = cur ? VCOL6.j : u ? VCOL6.n : m ? VCOL6.t : hit ? VCOL6.r : known ? FG : "#94a3b8";
        const sw = cur || u || m || hit ? 3 : 1.6;
        return (
          <g key={"c" + r + "-" + j}>
            <rect x={cellX(j)} y={rowY(r)} width={cw} height={ch} rx={8} style={{ fill: hit ? tint(VCOL6.r, 26) : known ? SURF : "transparent", stroke, strokeWidth: sw, strokeDasharray: known ? undefined : "5 4" }} />
            {known && <text x={cellX(j) + cw / 2} y={rowY(r) + 27} textAnchor="middle" style={{ fontSize: 18, fontWeight: 800, fill: hit ? VCOL6.r : FG }}>{SEKK_K[r][j]}</text>}
          </g>
        );
      }))}
      <text x={sx} y={sy - 12} style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.W }}>Sekken, kapasitet {KCAP}</text>
      <rect x={sx} y={sy} width={KCAP * su} height={sh} rx={8} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2.6 }} />
      {blokker}
      {[0, 1, 2, 3, 4, 5].map(t => <text key={"st" + t} x={sx + t * su} y={sy + sh + 16} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: MUTED }}>{t}</text>)}
      <text x={sx} y={sy + sh + 40} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>vekt {vekt}, verdi {verdi}</text>
      {ITEMS.map((it, k) => {
        const x = sx + k * 84, y = 206;
        const inne = sekk.includes(it.n);
        const ute = st.ute.includes(it.n);
        const aktiv = rad === it.n;
        const stroke = inne ? VCOL6.t : ute ? NEI : aktiv ? VCOL6.i : "#94a3b8";
        return (
          <g key={"it" + it.n}>
            <rect x={x} y={y} width={76} height={66} rx={10} style={{ fill: SURF, stroke, strokeWidth: inne || ute || aktiv ? 2.8 : 1.8, strokeDasharray: inne || aktiv ? undefined : "5 4" }} />
            <text x={x + 8} y={y + 20} style={{ fontSize: 14, fontWeight: 800, fill: FG }}>gj. {it.n}</text>
            <text x={x + 8} y={y + 39} style={{ fontSize: 13, fontWeight: 700, fill: FG }}>vekt {it.w}</text>
            <text x={x + 8} y={y + 57} style={{ fontSize: 13, fontWeight: 700, fill: FG }}>verdi {it.v}</text>
            {ute && <text x={x + 38} y={y + 88} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: NEI }}>ikke med</text>}
          </g>
        );
      })}
    </svg>
  );
}

export function SimKnapsackValg() {
  return (
    <Sim6 steps={SEKK_STEG} code={KN_CODE} title="KNAPSACK′: valg for én gjenstand" renderFigure={(st) => <SekkFig st={st} />}
      figW={680} figH={320} maxScale={1.15} minYellow={96} desc={KN_DESC} />
  );
}

// ---------- LCS: ett valg i hver celle, X = abc, Y = acb ----------
const LX = "abc", LY = "acb";
const LC = [[0, 0, 0, 0], [0, 1, 1, 1], [0, 1, 1, 2], [0, 1, 2, 2]];
const LCS_STEG = [
  { cell: [1, 1], like: true, src: [[0, 0]], pick: [0], eq: "{{X:a}} = {{Y:a}}: [[c:c]]({{pi:1}},{{pj:1}}) = {{c:0}} + 1 = {{c:1}}", txt: "Like tegn. Vi legger til 1 til svaret for de tomme prefiksene.", vars: [["i", 1], ["j", 1], ["c", 1]] },
  { cell: [2, 1], like: false, src: [[1, 1], [2, 0]], pick: [0], eq: "{{X:b}} ≠ {{Y:a}}: [[c:c]] = max({{c:1}}, {{c:0}}) = {{c:1}}", txt: "Ulike tegn. Vi dropper b eller a. Over er 1, og det er størst.", vars: [["i", 2], ["j", 1], ["c", 1]] },
  { cell: [2, 3], like: true, src: [[1, 2]], pick: [0], eq: "{{X:b}} = {{Y:b}}: [[c:c]]({{pi:2}},{{pj:3}}) = {{c:1}} + 1 = {{c:2}}", txt: "Like tegn. Prefiksene a og ac har felles «a», så vi legger til b.", vars: [["i", 2], ["j", 3], ["c", 2]] },
  { cell: [3, 3], like: false, src: [[2, 3], [3, 2]], pick: [0, 1], eq: "{{X:c}} ≠ {{Y:b}}: [[c:c]] = max({{c:2}}, {{c:2}}) = {{c:2}}", txt: "Ulike tegn, og begge valgene gir 2. Da er svaret 2.", vars: [["i", 3], ["j", 3], ["c", 2]] },
];

function LcsFig({ st }) {
  const [ci, cj] = st.cell;
  const lx = 120, ty = 84, cw = 50, px = 62;
  const cellX = (j) => lx + j * px;
  const rowY = (i) => ty + i * px;
  const kjent = (i, j) => i === 0 || j === 0 || i < ci || (i === ci && j <= cj);
  const cx = (i, j) => [cellX(j) + cw / 2, rowY(i) + cw / 2];
  const kilder = st.src.map((s, k) => {
    const [x1, y1] = cx(s[0], s[1]);
    const [x2, y2] = cx(ci, cj);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const valgt = st.pick.includes(k);
    return { k, x1: x1 + (dx / L) * 28, y1: y1 + (dy / L) * 28, x2: x2 - (dx / L) * 30, y2: y2 - (dy / L) * 30, valgt };
  });
  const bokstav = (ord, p, farge, ring) => (
    <g>
      <rect x={p[0]} y={p[1]} width={36} height={36} rx={8} style={{ fill: farge ? tint(farge, 22) : SURF, stroke: farge || MUTED, strokeWidth: farge ? 3 : 1.6 }} />
      <text x={p[0] + 18} y={p[1] + 25} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: farge ? farge : FG }}>{ord}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 420 330" width="420" height="330" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="LCS: ett valg i cellen (i, j), med bokstavene i X og Y og tabellen c">
      <ArrowDefs />
      <text x={lx - 40} y={40} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>Y →</text>
      <text x={20} y={ty - 6} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>X ↓</text>
      {[1, 2, 3].map(j => (
        <g key={"yh" + j}>{bokstav(LY[j - 1], [cellX(j) + cw / 2 - 18, ty - 46], j === cj ? (st.like ? VCOL6.c : VCOL6.j) : null, null)}</g>
      ))}
      {[1, 2, 3].map(i => (
        <g key={"xh" + i}>{bokstav(LX[i - 1], [lx - 60, rowY(i) + cw / 2 - 18], i === ci ? (st.like ? VCOL6.c : VCOL6.i) : null, null)}</g>
      ))}
      {[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => {
        const k = kjent(i, j);
        const cur = i === ci && j === cj;
        const isSrc = st.src.some(p => p[0] === i && p[1] === j);
        const stroke = cur ? VCOL6.j : isSrc ? (st.like ? VCOL6.c : VCOL6.n) : k ? FG : "#94a3b8";
        return (
          <g key={"c" + i + "-" + j}>
            <rect x={cellX(j)} y={rowY(i)} width={cw} height={cw} rx={8} style={{ fill: cur ? tint(VCOL6.j, 18) : k ? SURF : "transparent", stroke, strokeWidth: cur || isSrc ? 3 : 1.6, strokeDasharray: k ? undefined : "5 4" }} />
            {k && <text x={cellX(j) + cw / 2} y={rowY(i) + 32} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: VCOL6.c }}>{LC[i][j]}</text>}
          </g>
        );
      }))}
      {kilder.map(q => (
        <line key={"a" + q.k} x1={q.x1} y1={q.y1} x2={q.x2} y2={q.y2} markerEnd={mk("grey")}
          style={{ stroke: q.valgt ? VCOL6.c : "#94a3b8", strokeWidth: q.valgt ? 3 : 2, strokeDasharray: q.valgt ? undefined : "6 4" }} />
      ))}
    </svg>
  );
}

export function SimLCSValg() {
  return (
    <Sim6 noCode steps={LCS_STEG} title="LCS: valget i en celle" figW={420} figH={330} maxScale={1.15} minYellow={80}
      renderFigure={(st) => <LcsFig st={st} />} />
  );
}
