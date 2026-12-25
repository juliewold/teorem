// Forelesning 6, tema 5: 0-1 ryggsekk. Samme tre gjenstander og farger gjennom hele temaet:
// gjenstand 1 blå (vekt 2, verdi 3), gjenstand 2 lilla (vekt 3, verdi 4), gjenstand 3 grønn (vekt 4, verdi 5). W = 5.
// Oransje markerer den aktive cellen eller det aktive steget. Knapsack′ er lysark 246–258, og Knapsack(n, W) er appendiks E.
// HENT-UT er vår egen prosedyre. Pensum lagrer valgene underveis, som pilene i LCS, men gir ikke prosedyren et navn.
// Ryggsekkene er tegnet høyere enn de er brede. Høyden på en gjenstand er vekten gange ENHET_H, og den stables loddrett.
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { kopi6, merk6, Sim6, tomTabell6, type Pil6, type Pos6, type Step6, type Tabell6 } from "./lec6-felles";
import { VCOL6, GJENSTAND6, GJENSTAND_MK6, paaTone } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { SVG_STIL } from "../shared/felles-svg";

export const KW = [2, 3, 4];
export const KV = [3, 4, 5];
const KCAP = 5;
export const ENHET_H = 36; // piksler per enhet vekt: en gjenstand er høyden sin vekt gange dette

const n = KW.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "var(--theme-v-bad, #dc2626)";
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const tall = (t: number) => String(t).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// Sekkens mål. Innerrommet er kapasiteten i høyde. Under det ligger en lomme, som er en egen rom under et skille.
const TOPP_MARG = 14, LOMME = 40, SEKK_B = 132;
export const sekkH = (kap: number, enhet = ENHET_H) => TOPP_MARG + kap * enhet + LOMME;

// Pensumheftet, appendiks E: den rekursive formuleringen.
export const KN_REC_CODE: CodeLine[] = [
  "Knapsack(n, W)",
  "if n == 0",
  "  return 0",
  "x = Knapsack(n − 1, W)",
  "if w_n > W",
  "  return x",
  "else y = Knapsack(n − 1, W − w_n) + v_n",
  "return max(x, y)",
].map((t, k) => (k === 0 ? { hdr: true, t } : { n: k, t }));

export const KN_CODE: CodeLine[] = [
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

export const KN_TRACE_CODE: CodeLine[] = [
  { hdr: true, t: "HENT-UT(K, w, n, W)" },
  { n: "t1", ln: 1, t: "i = n, j = W" },
  { n: "t2", ln: 2, t: "while i > 0" },
  { n: "t3", ln: 3, t: "  if K[i, j] ≠ K[i − 1, j]" },
  { n: "t4", ln: 4, t: "    gjenstand i er med" },
  { n: "t5", ln: 5, t: "    j = j − w_i" },
  { n: "t6", ln: 6, t: "  i = i − 1" }
];

const KN_DESC = {
  i: "gjenstanden vi vurderer",
  j: "kapasiteten vi har igjen",
  w: "vekten wᵢ",
  v: "verdien vᵢ",
  x: "verdi uten gjenstand i: K[i−1, j]",
  y: "verdi med gjenstand i: K[i−1, j−w] + v",
  K: "beste verdi med gjenstandene 1 til i og kapasitet j",
};

// Tabellen K: rader er i = 0…3 (de i første gjenstandene), kolonner er j = 0…5 (kapasitet).
const K = Array.from({ length: n + 1 }, () => new Array<number>(KCAP + 1).fill(0));
for (let i = 1; i <= n; i++) for (let j = 0; j <= KCAP; j++) {
  const x = K[i - 1][j];
  K[i][j] = j < KW[i - 1] ? x : Math.max(x, K[i - 1][j - KW[i - 1]] + KV[i - 1]);
}

// Geometri for tabellen. Pilene går mellom midtpunktene til cellene, unntatt skrå piler, som går i gapet mellom radene.
const SK = 46, PITCH = 58, LEFT = 130, TOP = 84, BREDDE = 700;
const kolX = (j: number) => LEFT + j * PITCH;
const radY = (i: number) => TOP + i * PITCH;
const TAB_H = radY(n) + SK + 14;
const SEKK_X = 556, SEKK_Y = 90; // ryggsekken i HENT-UT, til høyre for tabellen
const HENT_H = SEKK_Y + sekkH(KCAP) + 70;

const gjenstander = (i: number) => (i === 1 ? "gjenstand 1" : `gjenstandene 1 til ${i}`);
const tittelFor = (cur: Pos6 | null) => !cur
  ? "Tabellen K fylles rad for rad"
  : cur.i === 0 ? `Rad 0: ingen gjenstander, kapasitet ${cur.j}`
  : `Celle K[${cur.i}, ${cur.j}]: ${gjenstander(cur.i)}, kapasitet ${cur.j}`;

const tomTabell = () => tomTabell6(n + 1, KCAP + 1, VCOL6.K);

// Ryggsekk, tegnet høyere enn bred: avrundet topp, bærehåndtak, skulderstropper og en frontlomme nederst.
// Gjenstandene stables loddrett fra bunnen, og høyden deres er vekten. Det ledige rommet er stiplet og viser
// hvor mye kapasitet som er igjen. Under sekken står hvor mye som er brukt.
// Valgfrie innstillinger brukes av forelesning 7. Uten dem tegnes sekken som i forelesning 6.
// enhet: piksler per enhet vekt. farge(i): farge for gjenstand i. etikett(d): to linjer i stykket.
// del: stykket er en brøkdel, og tegnes stripet. enhetTekst: enhet i teksten under sekken. id: unik prefiks for mønstre.
/** Et stykke i sekken: gjenstand i med vekt w. v er verdien, og av er hele vekten når stykket er en brøkdel (del). */
export type SekkDel = { i: number; w: number; v?: number; av?: number; del?: boolean };
type SekkProps = {
  x: number;
  y: number;
  kap?: number;
  deler: readonly SekkDel[];
  enhet?: number;
  farge?: (i: number) => string;
  tekstFarge?: (i: number) => string;
  etikett?: (d: SekkDel) => string[];
  enhetTekst?: string;
  id?: string;
};
export function Sekk({ x, y, kap = KCAP, deler, enhet = ENHET_H, farge = i => GJENSTAND6[i - 1], tekstFarge = farge, etikett = d => [`Gj. ${d.i}`, `w ${d.w} · v ${d.v}`], enhetTekst = "", id = "sk6" }: SekkProps) {
  const H = sekkH(kap, enhet);
  const B = y + H;
  const x1 = x + SEKK_B, cx = x + SEKK_B / 2;
  const brukt = deler.reduce((s, d) => s + d.w, 0);
  const fri = (kap - brukt) * enhet;
  let topp = B - LOMME;
  const stablet = deler.map(d => { const h = d.w * enhet; topp -= h; return { ...d, top: topp, h }; });
  return (
    <g>
      {deler.some(d => d.del) && (
        <defs>
          {deler.filter(d => d.del).map(d => {
            const col = farge(d.i);
            return (
              <pattern key={"m" + d.i} id={`${id}-h${d.i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="7" height="7" style={{ fill: tint(col, 22) }} />
                <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: col }} strokeWidth="3" />
              </pattern>
            );
          })}
        </defs>
      )}
      <rect x={x - 7} y={y + 34} width={10} height={H - 56} rx={5} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2 }} />
      <rect x={x1 - 3} y={y + 34} width={10} height={H - 56} rx={5} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2 }} />
      <path d={`M${x + 40},${y + 6} Q${cx},${y - 44} ${x1 - 40},${y + 6}`} style={{ fill: "none", stroke: VCOL6.W, strokeWidth: 4, strokeLinecap: "round" }} />
      <path d={`M${x},${B} L${x},${y + 36} Q${x},${y} ${x + 36},${y} L${x1 - 36},${y} Q${x1},${y} ${x1},${y + 36} L${x1},${B} Z`} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 3, strokeLinejoin: "round" }} />
      {fri > 0 && (
        <g>
          <rect x={x + 10} y={y + TOPP_MARG + 2} width={SEKK_B - 20} height={fri - 4} rx={7} style={{ fill: "none", stroke: "#94a3b8", strokeWidth: 2, strokeDasharray: "5 4" }} />
          <text x={cx} y={y + TOPP_MARG + fri / 2 + 5} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{`ledig ${kap - brukt}${enhetTekst}`}</text>
        </g>
      )}
      {stablet.map(d => {
        const col = farge(d.i);
        const [l1, l2] = etikett(d);
        return (
          <g key={"d" + d.i}>
            <rect x={x + 10} y={d.top + 2} width={SEKK_B - 20} height={d.h - 4} rx={7} style={{ fill: d.del ? `url(#${id}-h${d.i})` : tint(col, 22), stroke: col, strokeWidth: 2.4 }} />
            {d.del && <rect x={cx - 50} y={d.top + d.h / 2 - 24} width={100} height={50} rx={7} style={{ fill: SURF, stroke: col, strokeWidth: 1.2 }} />}
            <text x={cx} y={d.top + d.h / 2 - 2} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: paaTone(tekstFarge(d.i)) }}>{l1}</text>
            <text x={cx} y={d.top + d.h / 2 + 14} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: FG }}>{l2}</text>
          </g>
        );
      })}
      <line x1={x} y1={B - LOMME} x2={x1} y2={B - LOMME} style={{ stroke: VCOL6.W, strokeWidth: 2 }} />
      <rect x={x + 8} y={B - LOMME + 7} width={SEKK_B - 16} height={LOMME - 14} rx={8} style={{ fill: tint(VCOL6.W, 6), stroke: VCOL6.W, strokeWidth: 2 }} />
      <text x={cx} y={B + 20} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: FG }}>{`brukt ${brukt} av ${kap}${enhetTekst}`}</text>
      <text x={cx} y={B + 38} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: FG }}>{`igjen ${kap - brukt}${enhetTekst}`}</text>
    </g>
  );
}

// Pilene går fra cellen som trenger verdien, til cellen den hentes fra. Diagonale piler går i gapet mellom radene,
// så de ikke går gjennom andre celler.
function pilTegning(a: Pil6, k: number) {
  const x1 = kolX(a.c1) + SK / 2, y1 = radY(a.r1);
  const x2 = kolX(a.c2) + SK / 2, y2 = radY(a.r2) + SK + 3;
  const stil = { stroke: a.color, strokeWidth: 3, fill: "none" };
  if (a.c1 === a.c2) return <line key={"p" + k} x1={x1} y1={y1 - 2} x2={x2} y2={y2} style={stil} markerEnd={mk(a.mk)} />;
  const yg = radY(a.r1) - 6;
  return <path key={"p" + k} d={`M${x1},${y1} L${x1},${yg} L${x2},${yg} L${x2},${y2}`} style={stil} markerEnd={mk(a.mk)} />;
}

// Figuren for K-tabellen. Den aktive cellen er oransje, og cellene den bruker er merket med farge.
// Med ryggsekk = true vises også ryggsekken til høyre for tabellen, med gjenstandene som er valgt så langt.
type KnapSteg = Step6 & { tab: Tabell6; cur: Pos6 | null; tittel: string; pil: Pil6[]; valgt?: number[]; verdi?: number };
function KnapTabell({ st, ryggsekk = false }: { st: KnapSteg; ryggsekk?: boolean }) {
  const cur = st.cur;
  const H = ryggsekk ? HENT_H : TAB_H;
  return (
    <svg viewBox={`0 0 ${BREDDE} ${H}`} width={BREDDE} height={H} style={SVG_STIL} role="img" aria-label={st.tittel}>
      <ArrowDefs />
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>{st.tittel}</text>
      <text x={0} y={radY(0) - 14} style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>kapasitet j</text>
      {Array.from({ length: KCAP + 1 }, (_, j) => (
        <text key={"j" + j} x={kolX(j) + SK / 2} y={radY(0) - 14} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: cur && cur.j === j ? VCOL6.j : FG }}>{j}</text>
      ))}
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={"r" + i}>
          <text x={0} y={radY(i) + 22} style={{ fontSize: 15, fontWeight: 600, fill: i === 0 ? MUTED : GJENSTAND6[i - 1] }}>{i === 0 ? "Ingen gjenstand" : `Gjenstand ${i}`}</text>
          <text x={0} y={radY(i) + 40} style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{i === 0 ? "verdi 0" : `vekt ${KW[i - 1]}, verdi ${KV[i - 1]}`}</text>
        </g>
      ))}
      {st.tab.map((rad, i) => rad.map((c, j) => {
        const x = kolX(j), y = radY(i);
        const todo = c.state === "todo", akt = c.state === "cur", src = c.state === "src";
        const farge = c.color;
        const stroke = akt ? VCOL6.j : src ? farge : todo ? "#94a3b8" : FG;
        const fill = akt ? tint("var(--v-j)", 22) : src ? tint(farge, 18) : todo ? "transparent" : SURF;
        return (
          <g key={"c" + i + "-" + j}>
            <rect x={x} y={y} width={SK} height={SK} rx={8} style={{ fill, stroke, strokeWidth: akt || src ? 3.4 : 2.2, strokeDasharray: todo ? "5 4" : undefined }} />
            <text x={x + SK / 2} y={y + SK / 2 + 8} textAnchor="middle" style={{ fontSize: 21, fontWeight: 600, fill: todo ? "#94a3b8" : akt ? paaTone(VCOL6.j) : src ? paaTone(farge) : FG }}>{todo ? "" : String(c.val)}</text>
          </g>
        );
      }))}
      {st.pil.map((a, k) => pilTegning(a, k))}
      {cur && (
        <g>
          <line x1={kolX(KCAP) + SK + 20} y1={radY(cur.i) + SK / 2} x2={kolX(KCAP) + SK + 5} y2={radY(cur.i) + SK / 2} style={{ stroke: VCOL6.j, strokeWidth: 2.4 }} markerEnd={mk("j")} />
          <rect x={kolX(KCAP) + SK + 20} y={radY(cur.i) + SK / 2 - 11} width={56} height={22} rx={11} style={{ fill: paaTone(VCOL6.j) }} />
          <text x={kolX(KCAP) + SK + 48} y={radY(cur.i) + SK / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--surface)" }}>{`i = ${cur.i}`}</text>
        </g>
      )}
      {ryggsekk && (
        <g>
          <text x={SEKK_X} y={SEKK_Y - 36} style={{ fontSize: 14, fontWeight: 600, fill: FG }}>Ryggsekken</text>
          <Sekk x={SEKK_X} y={SEKK_Y} deler={(st.valgt ?? []).map(i => ({ i, w: KW[i - 1], v: KV[i - 1] }))} />
          <text x={SEKK_X + SEKK_B / 2} y={SEKK_Y + sekkH(KCAP) + 58} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: VCOL6.K }}>{`verdi ${st.verdi}`}</text>
        </g>
      )}
    </svg>
  );
}

// Knapsack′: hvert steg er en linje i pseudokoden. Den aktive cellen er oransje, og x og y er merket.
function byggFyll() {
  const steg: KnapSteg[] = [];
  const tab = tomTabell();
  const add = (line: number, eq: string, txt: string, { cur = null, pil = [], vars = [] }: Partial<KnapSteg> = {}) => steg.push({ line, eq, txt, tab: merk6(kopi6(tab), cur), cur, tittel: tittelFor(cur), pil, vars });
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
      const vars: KnapSteg["vars"] = [["i", i], ["j", j], ["w", w], ["v", v]];
      const x = K[i - 1][j];
      const tung = j < w;
      const pilX = [{ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.n, mk: "n" }];
      const tx = kopi6(tab);
      tx[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
      steg.push({ line: "6", eq: `x = K[${i - 1}, ${j}] = ${x}`, txt: `Uten gjenstand ${i} er beste verdi ${x}. Den står i raden over.`, tab: merk6(tx, cur), cur, tittel: tittelFor(cur), pil: pilX, vars: [...vars, ["x", x]] });
      steg.push({ line: "7", eq: `j < wᵢ: ${j} < ${w} er ${tung ? "sant" : "usant"}`, txt: tung ? `Gjenstand ${i} er tyngre enn kapasiteten ${j}, så den får ikke plass.` : `Gjenstand ${i} får plass, så vi regner ut verdien med den.`, tab: merk6(tx, cur), cur, tittel: tittelFor(cur), pil: pilX, vars: [...vars, ["x", x]] });
      if (tung) {
        tab[i][j] = { val: x, state: "done", color: VCOL6.K };
        add(8, `K[${i}, ${j}] = x = ${x}`, `Gjenstand ${i} får ikke plass, så K[${i}, ${j}] er lik raden over.`, { cur, pil: pilX, vars: [...vars, ["x", x]] });
      } else {
        const y = K[i - 1][j - w] + v;
        const ty = kopi6(tab);
        ty[i - 1][j - w] = { ...tab[i - 1][j - w], state: "src", color: col };
        ty[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
        const pilY = [{ r1: i, c1: j, r2: i - 1, c2: j - w, color: col, mk: mkNavn }];
        const alle = [...pilX, ...pilY];
        steg.push({ line: "9", eq: `y = K[${i - 1}, ${j - w}] + ${v} = ${K[i - 1][j - w]} + ${v} = ${y}`, txt: `Med gjenstand ${i} er kapasiteten igjen ${j} − ${w} = ${j - w}. Der er verdien ${K[i - 1][j - w]}, og vi legger til ${v}.`, tab: merk6(ty, cur), cur, tittel: tittelFor(cur), pil: alle, vars: [...vars, ["x", x], ["y", y]] });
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
// Ryggsekken til høyre fylles etter hvert, og viser gjenværende kapasitet og verdi.
function byggHent() {
  const steg: KnapSteg[] = [];
  const tab = tomTabell();
  for (let i = 0; i <= n; i++) for (let j = 0; j <= KCAP; j++) tab[i][j] = { val: K[i][j], state: "done", color: VCOL6.K };
  const pilene: Pil6[] = [];
  const valgt: number[] = [];
  let vekt = 0, verdi = 0;
  const push = (line: string, eq: string, txt: string, cur: Pos6, vars: KnapSteg["vars"], tabell = kopi6(tab), ekstraPil: Pil6[] = []) => steg.push({
    line, eq, txt, tab: merk6(tabell, cur), cur,
    tittel: `Hent ut: celle K[${cur.i}, ${cur.j}], kapasitet ${cur.j}`,
    pil: [...pilene, ...ekstraPil], vars, valgt: [...valgt], verdi
  });
  let i = n, j = KCAP;
  push("t1", `i = ${i}, j = ${j}`, `Vi starter nederst til høyre: alle gjenstandene og kapasitet ${KCAP}.`, { i, j }, [["i", i], ["j", j]]);
  while (i > 0) {
    push("t2", `i = ${i} > 0`, `Vi ser på gjenstand ${i}.`, { i, j }, [["i", i], ["j", j]]);
    const lik = K[i][j] === K[i - 1][j];
    const t3 = kopi6(tab);
    t3[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
    push("t3", `K[${i}, ${j}] = ${K[i][j]}, K[${i - 1}, ${j}] = ${K[i - 1][j]}: ${lik ? "like" : "ulike"}`,
      lik ? `Samme verdi uten gjenstand ${i}. Vi lar den ligge og går til raden over.` : `Verdien endres, så gjenstand ${i} må være med.`,
      { i, j }, [["i", i], ["j", j]], t3, [{ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.n, mk: "n" }]);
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
    tab: kopi6(tab), cur: null, tittel: "Ferdig: de valgte gjenstandene", pil: [...pilene], vars: [], valgt: [...valgt], verdi
  });
  return steg;
}

// Ta med eller ikke: gjenstand 2 i kapasitet 5, og den tunge gjenstand 3 i kapasitet 3.
export function TaEllerLaFig() {
  const H = 462, yS = 100;
  const grønn = GJENSTAND6[2];
  const tungX = SEKK_B + 470 + 14;
  return (
    <svg viewBox={`0 0 ${BREDDE} ${H}`} width={BREDDE} height={H} style={SVG_STIL} role="img" aria-label="Gjenstand 2 med vekt 3 og verdi 4 i kapasitet 5. Utelat gir 3, tatt med gir 4 + 3 = 7, og den største velges. Gjenstand 3 med vekt 4 er for tung i kapasitet 3.">
      <text x={0} y={24} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Gjenstand 2 (vekt 3, verdi 4) i kapasitet 5</text>
      <text x={10} y={58} style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>Utelat gjenstand 2</text>
      <Sekk x={10} y={yS} deler={[{ i: 1, w: 2, v: 3 }]} />
      <text x={10} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"Verdi 3 = K[1, 5]"}</text>
      <text x={240} y={58} style={{ fontSize: 15, fontWeight: 600, fill: GJENSTAND6[1] }}>Ta med gjenstand 2</text>
      <Sekk x={240} y={yS} deler={[{ i: 2, w: 3, v: 4 }, { i: 1, w: 2, v: 3 }]} />
      <text x={240} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"4 + K[1, 2] = 4 + 3 = 7"}</text>
      <text x={470} y={58} style={{ fontSize: 15, fontWeight: 600, fill: NEI }}>For tung: gjenstand 3</text>
      <Sekk x={470} y={yS} kap={3} deler={[]} />
      <rect x={tungX} y={yS + sekkH(3) - 4 * ENHET_H} width={80} height={4 * ENHET_H} rx={10} style={{ fill: tint(grønn, 20), stroke: grønn, strokeWidth: 2.6, strokeDasharray: "6 4" }} />
      <text x={tungX + 40} y={yS + sekkH(3) - 4 * ENHET_H + 40} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: grønn }}>Gj. 3</text>
      <text x={tungX + 40} y={yS + sekkH(3) - 4 * ENHET_H + 58} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: FG }}>{"w 4 · v 5"}</text>
      <text x={tungX + 40} y={yS + sekkH(3) + 20} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: NEI }}>{"4 > 3"}</text>
      <text x={470} y={404} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"K[3, 3] = K[2, 3] = 4"}</text>
      <text x={350} y={440} textAnchor="middle" style={{ fontSize: 18, fontWeight: 600, fill: VCOL6.j }}>{"max(3, 7) = 7, så K[2, 5] = 7"}</text>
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
      <Sekk x={20} y={yS} kap={4} deler={[{ i: 1, w: 2, v: 3 }]} />
      <text x={20} y={370} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{"Gj. 1 tas først. Gj. 2 og 3 får ikke plass."}</text>
      <text x={380} y={58} style={{ fontSize: 15, fontWeight: 600, fill: VCOL6.r }}>Best: verdi 5</text>
      <Sekk x={380} y={yS} kap={4} deler={[{ i: 3, w: 4, v: 5 }]} />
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
            <text x={0} y={y0 + 17} style={{ fontSize: 15, fontWeight: 600, fill: VCOL6.W }}>{`m = ${m} bit`}</text>
            {Array.from({ length: m }, (_, b) => (
              <g key={b}>
                <rect x={110 + b * (bw + 2)} y={y0} width={bw} height={24} rx={5} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 1.8 }} />
                <text x={110 + b * (bw + 2) + bw / 2} y={y0 + 17} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: VCOL6.W }}>1</text>
              </g>
            ))}
            <text x={110} y={y0 + 46} style={{ fontSize: 13, fontWeight: 600, fill: MUTED }}>{`W = ${tall(W)}, tabellen har 3 · (W + 1) = ${tall(3 * (W + 1))} celler`}</text>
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
    <Sim6 steps={STEG_FYLL} code={KN_CODE} title="Knapsack: fyll tabellen rad for rad" codeTitle="Knapsack′" desc={KN_DESC} figW={BREDDE} figH={TAB_H}
      renderFigure={(st) => <KnapTabell st={st} />} />
  );
}

export function SimKnapsackTrace() {
  return (
    <Sim6 steps={STEG_HENT} code={KN_TRACE_CODE} title="Hent ut gjenstandene: gå bakover i tabellen" codeTitle="HENT-UT" desc={KN_DESC} figW={BREDDE} figH={HENT_H}
      renderFigure={(st) => <KnapTabell st={st} ryggsekk />} />
  );
}
