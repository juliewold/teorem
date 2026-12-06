// @ts-nocheck
// Forelesning 6, tema 5: 0-1 ryggsekk. Samme tre gjenstander og farger gjennom hele temaet:
// gjenstand 1 blå (vekt 2, verdi 3), gjenstand 2 lilla (vekt 3, verdi 4), gjenstand 3 grønn (vekt 4, verdi 5). W = 5.
// Oransje markerer den aktive cellen eller det aktive steget. Knapsack′ er lysark 246–258, og Knapsack(n, W) er appendiks E.
// HENT-UT er vår egen prosedyre. Pensum lagrer valgene underveis, som pilene i LCS, men gir ikke prosedyren et navn.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6, GJENSTAND6, GJENSTAND_MK6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";

export const KW = [2, 3, 4];
export const KV = [3, 4, 5];
export const KCAP = 5;
export const ENHET = 60; // piksler per enhet vekt i ryggsekkfigurene

const n = KW.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "#dc2626";
const SVG_STIL = { display: "block", maxWidth: "100%", height: "auto", overflow: "visible" };
const tint = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const tall = (t) => String(t).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// Pensumheftet, appendiks E: den rekursive formuleringen.
export const KN_RECURSIVE_LINES = [
  "if n == 0",
  "  return 0",
  "x = Knapsack(n − 1, W)",
  "if w_n > W",
  "  return x",
  "else y = Knapsack(n − 1, W − w_n) + v_n",
  "return max(x, y)",
];

export const KN_CODE = [
  { hdr: true, t: "Knapsack′(n, W)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new array" },
  { n: "2", ln: 2, t: "for j = 0 to W" },
  { n: "3", ln: 3, t: "  K[0, j] = 0" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  for j = 0 to W" },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]" },
  { n: "7", ln: 7, t: "    if j < w_i" },
  { n: "8", ln: 8, t: "      K[i, j] = x" },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i" },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)" },
  { n: "11", ln: 11, t: "return K[n, W]" }
];

export const KN_TRACE_CODE = [
  { hdr: true, t: "HENT-UT(K, w, n, W)" },
  { n: "t1", ln: 1, t: "i = n, j = W" },
  { n: "t2", ln: 2, t: "while i > 0" },
  { n: "t3", ln: 3, t: "  if K[i, j] ≠ K[i − 1, j]" },
  { n: "t4", ln: 4, t: "    gjenstand i er med" },
  { n: "t5", ln: 5, t: "    j = j − w_i" },
  { n: "t6", ln: 6, t: "  i = i − 1" }
];

export const KN_DESC = {
  i: "gjenstanden vi vurderer",
  j: "kapasiteten vi har igjen",
  w: "vekten w_i",
  v: "verdien v_i",
  x: "verdi uten gjenstand i: K[i−1, j]",
  y: "verdi med gjenstand i: K[i−1, j−w] + v",
  K: "beste verdi med gjenstandene 1 til i og kapasitet j",
};

// Tabellen K: rader er i = 0…3 (de i første gjenstandene), kolonner er j = 0…5 (kapasitet).
const K = [];
for (let i = 0; i <= n; i++) K.push(new Array(KCAP + 1).fill(0));
for (let i = 1; i <= n; i++) for (let j = 0; j <= KCAP; j++) {
  const x = K[i - 1][j];
  K[i][j] = j < KW[i - 1] ? x : Math.max(x, K[i - 1][j - KW[i - 1]] + KV[i - 1]);
}
export const KN_K = K;
export const KN_W = KW;
export const KN_V = KV;
export const KN_CAP = KCAP;

// Geometri for tabellen. Pilene går mellom midtpunktene til cellene.
const SK = 52, PITCH = 64, LEFT = 150, TOP = 84, BREDDE = 700;
const kolX = (j) => LEFT + j * PITCH;
const radY = (i) => TOP + i * PITCH;
const sentrum = (i, j) => [kolX(j) + SK / 2, radY(i) + SK / 2];
const TAB_H = radY(n) + SK + 14;
const PACK_H = 128; // ekstra plass under tabellen for ryggsekken i HENT-UT

const gjenstander = (i) => (i === 1 ? "gjenstand 1" : `gjenstandene 1 til ${i}`);
const tittelFor = (cur) => !cur
  ? "Tabellen K fylles rad for rad"
  : cur.i === 0 ? `Rad 0: ingen gjenstander, kapasitet ${cur.j}`
  : `Celle K[${cur.i}, ${cur.j}]: ${gjenstander(cur.i)}, kapasitet ${cur.j}`;

function tomTabell() {
  return Array.from({ length: n + 1 }, () => Array.from({ length: KCAP + 1 }, () => ({ val: "", state: "todo", color: VCOL6.K })));
}
function kopi(t) { return t.map(rad => rad.map(c => ({ ...c }))); }
function merk(t, cur) {
  if (cur) t[cur.i][cur.j] = { ...t[cur.i][cur.j], state: "cur", color: VCOL6.j };
  return t;
}

// Ryggsekk med vektskala: én enhet vekt er ENHET piksler. Gjenstandene ligger inni i den rekkefølgen de er valgt.
// Den ledige plassen er stiplet og viser gjenværende kapasitet.
export function Sekk({ x, y, kap = KCAP, deler = [], h = 56 }) {
  const bredde = kap * ENHET;
  let cx = x;
  const plassert = deler.map(d => { const gx = cx; cx += d.w * ENHET; return { ...d, gx }; });
  return (
    <g>
      <rect x={x + bredde / 2 - 28} y={y - 16} width={56} height={18} rx={9} style={{ fill: "none", stroke: VCOL6.W, strokeWidth: 3 }} />
      <rect x={x} y={y} width={bredde} height={h} rx={12} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2.6 }} />
      {plassert.map(d => {
        const col = GJENSTAND6[d.i - 1];
        const bw = d.w * ENHET;
        return (
          <g key={"d" + d.i}>
            <rect x={d.gx + 3} y={y + 3} width={bw - 6} height={h - 6} rx={8} style={{ fill: tint(col, 20), stroke: col, strokeWidth: 2.6 }} />
            <text x={d.gx + bw / 2} y={y + 24} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: col }}>{`Gj. ${d.i}`}</text>
            <text x={d.gx + bw / 2} y={y + 44} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: FG }}>{`w ${d.w} · v ${d.v}`}</text>
          </g>
        );
      })}
      {cx < x + bredde - 1 && (
        <g>
          <rect x={cx + 3} y={y + 3} width={x + bredde - cx - 6} height={h - 6} rx={8} style={{ fill: "none", stroke: "#94a3b8", strokeWidth: 2, strokeDasharray: "5 4" }} />
          <text x={(cx + x + bredde) / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>{`ledig ${kap - (cx - x) / ENHET}`}</text>
        </g>
      )}
    </g>
  );
}

// Figuren for K-tabellen. Den aktive cellen er oransje, og cellene den bruker er merket med farge.
// Med ryggsekk = true vises også ryggsekken under tabellen, med gjenstandene som er valgt så langt.
function KnapTabell({ st, ryggsekk = false }) {
  const cur = st.cur;
  const H = TAB_H + (ryggsekk ? PACK_H : 0);
  return (
    <svg viewBox={`0 0 ${BREDDE} ${H}`} width={BREDDE} height={H} style={SVG_STIL} role="img" aria-label={st.tittel}>
      <ArrowDefs />
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{st.tittel}</text>
      <text x={0} y={radY(0) - 14} style={{ fontSize: 14, fontWeight: 700, fill: MUTED }}>kapasitet j</text>
      {Array.from({ length: KCAP + 1 }, (_, j) => (
        <text key={"j" + j} x={kolX(j) + SK / 2} y={radY(0) - 14} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: cur && cur.j === j ? VCOL6.j : FG }}>{j}</text>
      ))}
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={"r" + i}>
          <text x={0} y={radY(i) + 24} style={{ fontSize: 15, fontWeight: 800, fill: i === 0 ? MUTED : GJENSTAND6[i - 1] }}>{i === 0 ? "Ingen gjenstand" : `Gjenstand ${i}`}</text>
          <text x={0} y={radY(i) + 42} style={{ fontSize: 13, fontWeight: 700, fill: MUTED }}>{i === 0 ? "verdi 0" : `vekt ${KW[i - 1]}, verdi ${KV[i - 1]}`}</text>
        </g>
      ))}
      {st.tab.map((rad, i) => rad.map((c, j) => {
        const x = kolX(j), y = radY(i);
        const todo = c.state === "todo", akt = c.state === "cur", src = c.state === "src";
        const farge = c.color || VCOL6.K;
        const stroke = akt ? VCOL6.j : src ? farge : todo ? "#94a3b8" : FG;
        const fill = akt ? tint("var(--v-j)", 22) : src ? tint(farge, 18) : todo ? "transparent" : SURF;
        return (
          <g key={"c" + i + "-" + j}>
            <rect x={x} y={y} width={SK} height={SK} rx={8} style={{ fill, stroke, strokeWidth: akt || src ? 3.4 : 2.2, strokeDasharray: todo ? "5 4" : undefined }} />
            <text x={x + SK / 2} y={y + SK / 2 + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: todo ? "#94a3b8" : akt ? VCOL6.j : src ? farge : FG }}>{todo ? "" : String(c.val)}</text>
          </g>
        );
      }))}
      {(st.pil || []).map((a, k) => {
        const [x1, y1] = sentrum(a.r1, a.c1), [x2, y2] = sentrum(a.r2, a.c2);
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
        const sx = x1 + (dx / L) * (SK / 2 + 2), sy = y1 + (dy / L) * (SK / 2 + 2);
        const ex = x2 - (dx / L) * (SK / 2 + 3), ey = y2 - (dy / L) * (SK / 2 + 3);
        return <line key={"p" + k} x1={sx} y1={sy} x2={ex} y2={ey} style={{ stroke: a.color, strokeWidth: 3 }} markerEnd={mk(a.mk)} />;
      })}
      {cur && (
        <g>
          <line x1={kolX(KCAP) + SK + 22} y1={radY(cur.i) + SK / 2} x2={kolX(KCAP) + SK + 6} y2={radY(cur.i) + SK / 2} style={{ stroke: VCOL6.j, strokeWidth: 2.4 }} markerEnd={mk("j")} />
          <rect x={kolX(KCAP) + SK + 22} y={radY(cur.i) + SK / 2 - 11} width={56} height={22} rx={11} style={{ fill: VCOL6.j }} />
          <text x={kolX(KCAP) + SK + 50} y={radY(cur.i) + SK / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: "#ffffff" }}>{`i = ${cur.i}`}</text>
        </g>
      )}
      {ryggsekk && (
        <g>
          <text x={0} y={TAB_H + 22} style={{ fontSize: 15, fontWeight: 800, fill: FG }}>Ryggsekken så langt</text>
          <Sekk x={LEFT} y={TAB_H + 40} deler={(st.valgt || []).map(i => ({ i, w: KW[i - 1], v: KV[i - 1] }))} />
          <text x={LEFT} y={TAB_H + 124} style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.K }}>{`Vekt ${st.vekt} av ${KCAP}, verdi ${st.verdi}`}</text>
        </g>
      )}
    </svg>
  );
}

// Knapsack′: hvert steg er en linje i pseudokoden. Den aktive cellen er oransje, og x og y er merket.
function byggFyll() {
  const steg = [];
  const tab = tomTabell();
  const add = (line, eq, txt, opts = {}) => steg.push({ line: String(line), eq, txt, tab: merk(kopi(tab), opts.cur), cur: opts.cur || null, tittel: tittelFor(opts.cur), pil: opts.pil || [], vars: opts.vars || [] });
  add(1, "Tabellen K er tom. Rad i gjelder gjenstandene 1 til i, og kolonne j er kapasiteten.", "Vi fyller den rad for rad, fra rad 0 og nedover.");
  add(2, "for j = 0 til 5", "Rad 0: uten gjenstander er verdien 0 for alle kapasiteter.");
  for (let j = 0; j <= KCAP; j++) {
    tab[0][j] = { val: 0, state: "done", color: VCOL6.K };
    add(3, `K[0, ${j}] = 0`, "Ingen gjenstander gir verdi 0.", { cur: { i: 0, j }, vars: [["j", j]] });
  }
  add(4, "for i = 1 til 3", "Så fyller vi rad for rad. Hver rad legger til én gjenstand.");
  for (let i = 1; i <= n; i++) {
    const w = KW[i - 1], v = KV[i - 1], col = GJENSTAND6[i - 1], mkNavn = GJENSTAND_MK6[i - 1];
    add(5, `i = ${i}: gjenstand ${i} har vekt ${w} og verdi ${v}`, `Vi går gjennom kapasitetene j = 0 til 5 i rad ${i}.`, { vars: [["i", i], ["w", w], ["v", v]] });
    for (let j = 0; j <= KCAP; j++) {
      const cur = { i, j };
      const vars = [["i", i], ["j", j], ["w", w], ["v", v]];
      const x = K[i - 1][j];
      const tung = j < w;
      const pilX = [{ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.n, mk: "n" }];
      const tx = kopi(tab);
      tx[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
      steg.push({ line: "6", eq: `x = K[${i - 1}, ${j}] = ${x}`, txt: `Uten gjenstand ${i} er beste verdi ${x}. Den står i raden over.`, tab: merk(tx, cur), cur, tittel: tittelFor(cur), pil: pilX, vars: [...vars, ["x", x]] });
      steg.push({ line: "7", eq: `j < w_i: ${j} < ${w} er ${tung ? "sant" : "usant"}`, txt: tung ? `Gjenstand ${i} er tyngre enn kapasiteten ${j}, så den får ikke plass.` : `Gjenstand ${i} får plass, så vi regner ut verdien med den.`, tab: merk(tx, cur), cur, tittel: tittelFor(cur), pil: pilX, vars: [...vars, ["x", x]] });
      if (tung) {
        tab[i][j] = { val: x, state: "done", color: VCOL6.K };
        add(8, `K[${i}, ${j}] = x = ${x}`, `Gjenstand ${i} får ikke plass, så K[${i}, ${j}] er lik raden over.`, { cur, pil: pilX, vars: [...vars, ["x", x]] });
      } else {
        const y = K[i - 1][j - w] + v;
        const ty = kopi(tab);
        ty[i - 1][j - w] = { ...tab[i - 1][j - w], state: "src", color: col };
        ty[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
        const pilY = [{ r1: i, c1: j, r2: i - 1, c2: j - w, color: col, mk: mkNavn }];
        const alle = [...pilX, ...pilY];
        steg.push({ line: "9", eq: `y = K[${i - 1}, ${j - w}] + ${v} = ${K[i - 1][j - w]} + ${v} = ${y}`, txt: `Med gjenstand ${i} er kapasiteten igjen ${j} − ${w} = ${j - w}. Der er verdien ${K[i - 1][j - w]}, og vi legger til ${v}.`, tab: merk(ty, cur), cur, tittel: tittelFor(cur), pil: alle, vars: [...vars, ["x", x], ["y", y]] });
        const best = Math.max(x, y);
        tab[i][j] = { val: best, state: "done", color: VCOL6.K };
        const tekst = y > x ? `${y} er større enn ${x}, så vi tar med gjenstand ${i}.` : `${x} er minst like stor som ${y}, så vi lar gjenstand ${i} ligge.`;
        add(10, `K[${i}, ${j}] = max(${x}, ${y}) = ${best}`, tekst, { cur, pil: alle, vars: [...vars, ["x", x], ["y", y]] });
      }
    }
  }
  add(11, `K[${n}, ${KCAP}] = ${K[n][KCAP]}`, `Største verdi med alle gjenstandene og kapasitet ${KCAP} er ${K[n][KCAP]}. Neste steg finner hvilke gjenstander som gir den.`, { cur: { i: n, j: KCAP }, vars: [["K", K[n][KCAP]]] });
  return steg;
}

// HENT-UT: start nederst til høyre. Er verdien lik raden over, lar vi gjenstanden ligge. Ellers tar vi den med.
// Ryggsekken under tabellen fylles etter hvert, og viser gjenværende kapasitet og verdi.
function byggHent() {
  const steg = [];
  const tab = tomTabell();
  for (let i = 0; i <= n; i++) for (let j = 0; j <= KCAP; j++) tab[i][j] = { val: K[i][j], state: "done", color: VCOL6.K };
  const pilene = [];
  const valgt = [];
  let vekt = 0, verdi = 0;
  const push = (line, eq, txt, cur, vars, { tabell = null, ekstraPil = [], tittel = null } = {}) => steg.push({
    line: String(line), eq, txt,
    tab: merk(tabell ? tabell : kopi(tab), cur), cur,
    tittel: tittel || (cur ? `Hent ut: celle K[${cur.i}, ${cur.j}], kapasitet ${cur.j}` : "Hent ut gjenstandene"),
    pil: [...pilene, ...ekstraPil], vars: vars || [], valgt: [...valgt], vekt, verdi
  });
  let i = n, j = KCAP;
  push("t1", `i = ${i}, j = ${j}`, `Vi starter nederst til høyre: alle gjenstandene og kapasitet ${KCAP}.`, { i, j }, [["i", i], ["j", j]]);
  while (i > 0) {
    push("t2", `i = ${i} > 0`, `Vi ser på gjenstand ${i}.`, { i, j }, [["i", i], ["j", j]]);
    const lik = K[i][j] === K[i - 1][j];
    const t3 = kopi(tab);
    t3[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
    push("t3", `K[${i}, ${j}] = ${K[i][j]}, K[${i - 1}, ${j}] = ${K[i - 1][j]}: ${lik ? "like" : "ulike"}`,
      lik ? `Samme verdi uten gjenstand ${i}. Vi lar den ligge og går til raden over.` : `Verdien endres, så gjenstand ${i} må være med.`,
      { i, j }, [["i", i], ["j", j]], { tabell: t3, ekstraPil: [{ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.n, mk: "n" }] });
    if (!lik) {
      valgt.push(i); vekt += KW[i - 1]; verdi += KV[i - 1];
      pilene.push({ r1: i, c1: j, r2: i - 1, c2: j - KW[i - 1], color: GJENSTAND6[i - 1], mk: GJENSTAND_MK6[i - 1] });
      push("t4", `gjenstand ${i} er med (vekt ${KW[i - 1]}, verdi ${KV[i - 1]})`, `Vi legger den i ryggsekken. Nå er vekten ${vekt} og verdien ${verdi}.`, { i, j }, [["i", i], ["j", j]]);
      const forrige = j;
      j = j - KW[i - 1];
      push("t5", `j = ${forrige} − ${KW[i - 1]} = ${j}`, `Kapasiteten som er igjen, er ${j}.`, { i: i - 1, j }, [["j", j]]);
    }
    i = i - 1;
    push("t6", `i = ${i}`, i > 0 ? "Vi går til raden over." : "Ingen gjenstander igjen å vurdere.", { i, j }, [["i", i]]);
  }
  const brukte = valgt.slice().sort((a, b) => a - b);
  steg.push({
    line: "t2", eq: `ferdig: gjenstand ${brukte.join(" og ")}`,
    txt: `Vekt ${vekt} av ${KCAP} og verdi ${verdi}. Det er K[${n}, ${KCAP}] = ${K[n][KCAP]}.`,
    tab: kopi(tab), cur: null, tittel: "Ferdig: de valgte gjenstandene", pil: [...pilene], vars: [], valgt: [...valgt], vekt, verdi
  });
  return steg;
}

// Ta med eller ikke: gjenstand 2 i kapasitet 5, og en tung gjenstand 3 i kapasitet 3.
export function TaEllerLaFig() {
  const H = 420;
  return (
    <svg viewBox={`0 0 ${BREDDE} ${H}`} width={BREDDE} height={H} style={SVG_STIL} role="img" aria-label="Gjenstand 2 med vekt 3 og verdi 4 i kapasitet 5. Utelat gir 3, tatt med gir 4 + 3 = 7, og den største velges. Gjenstand 3 med vekt 4 er for tung i kapasitet 3.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>Gjenstand 2 (vekt 3, verdi 4) i kapasitet 5</text>
      <text x={0} y={62} style={{ fontSize: 16, fontWeight: 800, fill: MUTED }}>Utelat gjenstand 2</text>
      <Sekk x={20} y={96} deler={[{ i: 1, w: 2, v: 3 }]} />
      <text x={20} y={184} style={{ fontSize: 15, fontWeight: 800, fill: FG }}>{"Verdi 3, altså K[1, 5] = 3"}</text>
      <text x={370} y={62} style={{ fontSize: 16, fontWeight: 800, fill: GJENSTAND6[1] }}>Ta med gjenstand 2</text>
      <Sekk x={370} y={96} deler={[{ i: 2, w: 3, v: 4 }, { i: 1, w: 2, v: 3 }]} />
      <text x={370} y={184} style={{ fontSize: 15, fontWeight: 800, fill: FG }}>{"4 + K[1, 2] = 4 + 3 = 7"}</text>
      <text x={350} y={236} textAnchor="middle" style={{ fontSize: 18, fontWeight: 800, fill: VCOL6.j }}>{"max(3, 7) = 7, så K[2, 5] = 7"}</text>
      <line x1={0} y1={262} x2={BREDDE} y2={262} style={{ stroke: "var(--line)", strokeWidth: 1.5 }} />
      <text x={0} y={292} style={{ fontSize: 16, fontWeight: 800, fill: NEI }}>{"For tung: gjenstand 3 (vekt 4) i kapasitet 3"}</text>
      <Sekk x={20} y={316} kap={3} deler={[]} />
      <rect x={260} y={316} width={4 * ENHET} height={56} rx={12} style={{ fill: tint(GJENSTAND6[2], 20), stroke: GJENSTAND6[2], strokeWidth: 2.6, strokeDasharray: "6 4" }} />
      <text x={260 + 2 * ENHET} y={349} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: GJENSTAND6[2] }}>{"Gj. 3 · w 4 · v 5"}</text>
      <text x={260} y={392} style={{ fontSize: 15, fontWeight: 800, fill: NEI }}>{"4 > 3: får ikke plass"}</text>
      <text x={20} y={412} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{"Derfor K[3, 3] = K[2, 3] = 4"}</text>
    </svg>
  );
}

// Grådig etter verdi per vekt, med W = 4 og de samme gjenstandene. Den grådige tar gjenstand 1, og da passer ingen andre.
export function RyggsekkGradigFig() {
  return (
    <svg viewBox="0 0 700 200" width={700} height={200} style={SVG_STIL} role="img" aria-label="Med kapasitet 4 gir grådig etter verdi per vekt verdi 3, mens gjenstand 3 alene gir 5.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>Samme gjenstander, men kapasitet W = 4</text>
      <text x={0} y={62} style={{ fontSize: 16, fontWeight: 800, fill: MUTED }}>Grådig etter verdi per vekt: 3</text>
      <Sekk x={20} y={80} kap={4} deler={[{ i: 1, w: 2, v: 3 }]} />
      <text x={20} y={170} style={{ fontSize: 15, fontWeight: 700, fill: FG }}>{"Gj. 1 tas først. Gj. 2 og 3 får ikke plass."}</text>
      <text x={380} y={62} style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.r }}>Best: 5</text>
      <Sekk x={380} y={80} kap={4} deler={[{ i: 3, w: 4, v: 5 }]} />
      <text x={380} y={170} style={{ fontSize: 15, fontWeight: 700, fill: FG }}>{"Gj. 3 alene gir 5."}</text>
    </svg>
  );
}

// Pseudopolynomisk tid: W får én bit til, og tabellen dobles. Med m bit er W = 2^m − 1, og n = 3 gjenstander gir 3 · (W + 1) celler.
export function RyggsekkBitsFig() {
  const rader = [3, 6, 10, 20];
  const H = 300;
  return (
    <svg viewBox={`0 0 700 ${H}`} width={700} height={H} style={SVG_STIL} role="img" aria-label="Med m bit er W = 2^m − 1, og tabellen har 3 · (W + 1) celler. Antall celler dobles for hver ekstra bit.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 800, fill: FG }}>Største W med m bit, og antall celler i tabellen</text>
      {rader.map((m, k) => {
        const y0 = 48 + k * 64;
        const bw = m > 10 ? 16 : 26;
        const W = 2 ** m - 1;
        return (
          <g key={m}>
            <text x={0} y={y0 + 17} style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.W }}>{`m = ${m} bit`}</text>
            {Array.from({ length: m }, (_, b) => (
              <g key={b}>
                <rect x={110 + b * (bw + 2)} y={y0} width={bw} height={24} rx={5} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 1.8 }} />
                <text x={110 + b * (bw + 2) + bw / 2} y={y0 + 17} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: VCOL6.W }}>1</text>
              </g>
            ))}
            <text x={110} y={y0 + 46} style={{ fontSize: 13, fontWeight: 700, fill: MUTED }}>{`W = ${tall(W)}, tabellen har 3 · (W + 1) = ${tall(3 * (W + 1))} celler`}</text>
          </g>
        );
      })}
    </svg>
  );
}

const STEG_FYLL = byggFyll();
const STEG_HENT = byggHent();

export function SimKnapsackFill() {
  return (
    <Sim6 steps={STEG_FYLL} code={KN_CODE} title="Knapsack′" desc={KN_DESC} figW={BREDDE} figH={TAB_H} maxScale={1}
      renderFigure={(st) => <KnapTabell st={st} />} />
  );
}

export function SimKnapsackTrace() {
  return (
    <Sim6 steps={STEG_HENT} code={KN_TRACE_CODE} title="HENT-UT" desc={KN_DESC} figW={BREDDE} figH={TAB_H + PACK_H} maxScale={1}
      renderFigure={(st) => <KnapTabell st={st} ryggsekk />} />
  );
}
