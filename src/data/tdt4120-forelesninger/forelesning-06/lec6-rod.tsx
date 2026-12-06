// @ts-nocheck
// Forelesning 6, tema 2: stavkapping med én stav på 4 cm og priser p[1…4] = 1, 5, 8, 9 (CLRS 4. utg. figur 14.1, de fire første).
// Simuleringene:
//  1. CUT-ROD: vanlig rekursjon, med lysarkets delte linjer 5 og 6 (q′ og q = max(q, q′)).
//  2. MEMOIZED-CUT-ROD: CLRS-pseudokode med tabellen r. Lagrede svar slås opp.
//  3. BOTTOM-UP-CUT-ROD: tabellen r fylles ut fra lengde 1 til 4, med pristabellen synlig.
//  4. EXTENDED-BOTTOM-UP-CUT-ROD og PRINT-CUT-ROD-SOLUTION: tabellen s lagrer første bit, og kuttene hentes ut.
// Pseudokoden er CLRS 14.1, bortsett fra CUT-ROD, som følger foreleserens delte linjer.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk, Cell, Pill } from "./lec6-figurer";

export const P = [0, 1, 5, 8, 9];
export const N = 4;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const OVERLAPP = "#dc2626";

// ---------- Pseudokode (n-feltet er markeringen i simuleringen, ln-feltet er linjenummeret) ----------
export const REC_CODE = [
  { hdr: true, t: "CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n == 0" },
  { n: "2", ln: 2, t: "  return 0" },
  { n: "3", ln: 3, t: "q = −∞" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  q′ = p[i] + CUT-ROD(p, n − i)" },
  { n: "6", ln: 6, t: "  q = max(q, q′)" },
  { n: "7", ln: 7, t: "return q" }
];
export const MEMO_CODE = [
  { hdr: true, t: "MEMOIZED-CUT-ROD(p, n)" },
  { n: "w1", ln: 1, t: "let r[0 : n] be a new array" },
  { n: "w2", ln: 2, t: "for i = 0 to n" },
  { n: "w3", ln: 3, t: "  r[i] = −∞" },
  { n: "w4", ln: 4, t: "return MEMOIZED-CUT-ROD-AUX(p, n, r)" },
  { hdr: true, t: "MEMOIZED-CUT-ROD-AUX(p, n, r)" },
  { n: "1", ln: 1, t: "if r[n] ≥ 0" },
  { n: "2", ln: 2, t: "  return r[n]" },
  { n: "3", ln: 3, t: "if n == 0" },
  { n: "4", ln: 4, t: "  q = 0" },
  { n: "5", ln: 5, t: "else q = −∞" },
  { n: "6", ln: 6, t: "for i = 1 to n" },
  { n: "7", ln: 7, t: "  q = max(q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r))" },
  { n: "8", ln: 8, t: "r[n] = q" },
  { n: "9", ln: 9, t: "return q" }
];
export const BU_CODE = [
  { hdr: true, t: "BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] be a new array" },
  { n: "2", ln: 2, t: "r[0] = 0" },
  { n: "3", ln: 3, t: "for j = 1 to n" },
  { n: "4", ln: 4, t: "  q = −∞" },
  { n: "5", ln: 5, t: "  for i = 1 to j" },
  { n: "6", ln: 6, t: "    q = max(q, p[i] + r[j − i])" },
  { n: "7", ln: 7, t: "  r[j] = q" },
  { n: "8", ln: 8, t: "return r[n]" }
];
export const EXTENDED_CODE = [
  { hdr: true, t: "EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] and s[1 : n] be new arrays" },
  { n: "2", ln: 2, t: "r[0] = 0" },
  { n: "3", ln: 3, t: "for j = 1 to n" },
  { n: "4", ln: 4, t: "  q = −∞" },
  { n: "5", ln: 5, t: "  for i = 1 to j" },
  { n: "6", ln: 6, t: "    if q < p[i] + r[j − i]" },
  { n: "7", ln: 7, t: "      q = p[i] + r[j − i]" },
  { n: "8", ln: 8, t: "      s[j] = i" },
  { n: "9", ln: 9, t: "  r[j] = q" },
  { n: "10", ln: 10, t: "return r and s" }
];
export const PRINT_CODE = [
  { hdr: true, t: "PRINT-CUT-ROD-SOLUTION(p, n)" },
  { n: "p1", ln: 1, t: "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "p2", ln: 2, t: "while n > 0" },
  { n: "p3", ln: 3, t: "  print s[n]" },
  { n: "p4", ln: 4, t: "  n = n − s[n]" }
];
export const EXT_PRINT_CODE = [...EXTENDED_CODE, ...PRINT_CODE];

export const DESC = {
  n: "staven vi har igjen (cm)",
  i: "lengden på biten vi vurderer å kutte av først",
  t: "kandidat q′: p[i] + verdien av resten",
  q: "beste verdi så langt",
  r: "tabellen r: beste pris for hver lengde (−∞ = ikke regnet ut)",
  s: "s[j]: første bit i en beste løsning for j cm",
  j: "lengden vi regner ut nå"
};

// ---------- Kalltreet for CUT-ROD(4): ett barn per kuttlengde i = 1…n, i rekkefølge ----------
function byggFullTre() {
  const nodes = [];
  const build = (n, depth, parent, kutt) => {
    const id = nodes.length;
    nodes.push({ id, n, depth, parent, kutt, kids: [] });
    if (parent !== null) nodes[parent].kids.push(id);
    for (let i = 1; i <= n; i++) build(n - i, depth + 1, id, i);
    return id;
  };
  build(N, 0, null, null);
  const leaves = nodes.filter(x => x.kids.length === 0).length;
  let leaf = 0;
  const place = (id) => {
    const nd = nodes[id];
    if (nd.kids.length === 0) { nd.x = 36 + leaf * (628 / Math.max(1, leaves - 1)); leaf++; }
    else { nd.kids.forEach(place); nd.x = nd.kids.reduce((a, k) => a + nodes[k].x, 0) / nd.kids.length; }
    nd.y = 40 + nd.depth * 72;
  };
  place(0);
  return nodes;
}
const TREE = byggFullTre();

// Kjør algoritmen og lag ett steg per linje som utføres. Hvert steg har en kopi av treet, variablene og tabellen r.
function kjorKalltre(memo) {
  const steps = [];
  const rArr = Array(N + 1).fill(null); // −∞ er null
  const val = {};
  const called = new Set();
  const hits = new Set();
  const skip = new Set();
  let active = null;
  let calls = 0;
  const arr = () => "[" + rArr.map(x => (x === null ? "–" : String(x))).join(", ") + "]";
  const fmt = (x) => (x === -Infinity || x === null ? "−∞" : String(x));
  const snap = (line, vars, eq, txt) => {
    steps.push({ line: String(line), vars, eq, txt, active, val: { ...val }, called: [...called], hits: [...hits], skip: [...skip], calls });
  };
  const skipSub = (v) => { TREE[v].kids.forEach(k => { skip.add(k); skipSub(k); }); };
  const besok = (v) => { calls++; called.add(v); skip.delete(v); active = v; };

  // Vanlig rekursjon: alle kall gjøres, også for lengder som er regnet ut før.
  const rek = (v, forelder) => {
    const nd = TREE[v];
    const n = nd.n;
    besok(v);
    snap("1", [["n", n]], `CUT-ROD kalles med n = ${n}`, "Ingen cache: svaret regnes ut på nytt hver gang kallet skjer.");
    if (n === 0) {
      val[v] = 0;
      snap("2", [["n", 0]], "return 0", "Grunntilfellet: en stav på 0 cm er verdt 0.");
      active = forelder;
      return 0;
    }
    snap("3", [["n", n], ["q", "−∞"]], "q = −∞", "Vi har ingen kandidat ennå.");
    let q = -Infinity;
    for (let i = 1; i <= n; i++) {
      snap("4", [["n", n], ["i", i], ["q", fmt(q)]], `i = ${i}`, `Vi prøver å kutte av en bit på ${i} cm først. Resten er ${n - i} cm.`);
      const r = rek(nd.kids[i - 1], v);
      active = v;
      const t = P[i] + r;
      snap("5", [["n", n], ["i", i], ["t", t]], `q′ = p[${i}] + CUT-ROD(p, ${n - i}) = ${P[i]} + ${r} = ${t}`, `Kandidaten for kutt ${i} cm er ${t}.`);
      if (t > q) q = t;
      snap("6", [["n", n], ["i", i], ["q", q]], `q = max(q, q′) = ${q}`, `Beste så langt er ${q}.`);
    }
    val[v] = q;
    snap("7", [["n", n], ["q", q]], `return ${q}`, `Beste verdi for en stav på ${n} cm er ${q}.`);
    active = forelder;
    return q;
  };

  // Memoisering (CLRS): svaret for hver lengde lagres i r. Et kall med lagret svar returnerer med en gang.
  const memo1 = (v, forelder) => {
    const nd = TREE[v];
    const n = nd.n;
    besok(v);
    if (rArr[n] !== null) {
      hits.add(v);
      val[v] = rArr[n];
      snap("1", [["n", n], ["r", arr()]], `r[${n}] ≥ 0: ja, r[${n}] = ${rArr[n]}`, "Svaret er lagret, så vi slår det opp i stedet for å regne det på nytt.");
      snap("2", [["n", n], ["r", arr()]], `return r[${n}] = ${rArr[n]}`, "Kallene under denne noden blir ikke gjort.");
      skipSub(v);
      active = forelder;
      return rArr[n];
    }
    snap("1", [["n", n], ["r", arr()]], `r[${n}] ≥ 0: nei`, `r[${n}] er −∞, så svaret er ikke lagret. Vi regner det ut.`);
    let q;
    if (n === 0) {
      snap("3", [["n", 0]], "if n == 0: ja", "Grunntilfellet.");
      q = 0;
      snap("4", [["n", 0], ["q", 0]], "q = 0", "En stav på 0 cm er verdt 0.");
    } else {
      snap("3", [["n", n]], "if n == 0: nei", "Vi kan kutte staven.");
      q = -Infinity;
      snap("5", [["n", n], ["q", "−∞"]], "else q = −∞", "Vi har ingen kandidat ennå.");
      for (let i = 1; i <= n; i++) {
        snap("6", [["n", n], ["i", i], ["q", fmt(q)], ["r", arr()]], `i = ${i}`, `Vi prøver å kutte av en bit på ${i} cm først. Resten er ${n - i} cm.`);
        const r = memo1(nd.kids[i - 1], v);
        active = v;
        const t = P[i] + r;
        if (t > q) q = t;
        snap("7", [["n", n], ["i", i], ["t", t], ["q", q]], `q = max(q, p[${i}] + ${r}) = ${q}`, `Kuttet med bit ${i} cm gir ${P[i]} + ${r} = ${t}. Beste så langt er ${q}.`);
      }
    }
    rArr[n] = q;
    val[v] = q;
    snap("8", [["n", n], ["r", arr()]], `r[${n}] = ${q}`, "Vi lagrer svaret, så neste kall for samme lengde kan slå det opp.");
    snap("9", [["n", n], ["q", q]], `return ${q}`, `Beste verdi for en stav på ${n} cm er ${q}.`);
    active = forelder;
    return q;
  };

  if (memo) {
    snap("w1", [["n", N], ["r", arr()]], "let r[0 : n] be a new array", "Cachen er en tabell med én plass for hver lengde. −∞ betyr at verdien ikke er regnet ut ennå.");
    snap("w2", [["n", N], ["r", arr()]], "for i = 0 to n", "Løkken går gjennom alle plassene i r.");
    snap("w3", [["n", N], ["r", arr()]], "r[i] = −∞", "Hver plass får verdien −∞. Ingen svar er lagret ennå.");
    snap("w4", [["n", N], ["r", arr()]], `return MEMOIZED-CUT-ROD-AUX(p, ${N}, r)`, `Hjelpeprosedyren kalles med n = ${N}.`);
    memo1(0, null);
  } else {
    rek(0, null);
  }
  return steps;
}

// Tegn kalltreet. Kall som ikke er gjort ennå er svake. Treff er stiplet. Ferdige kall viser verdien.
function Tre({ st, width = 700, height = 340 }) {
  const nodeR = 15;
  const stil = (v) => {
    if (st.skip.includes(v)) return { op: 0.2, col: MUTED };
    if (st.hits.includes(v)) return { op: 1, col: VCOL6.q, dash: true };
    if (st.active === v) return { op: 1, col: VCOL6.j };
    if (st.called.includes(v)) return { op: 1, col: VCOL6.n };
    return { op: 0.25, col: MUTED };
  };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Kalltreet for stavkapping">
      <ArrowDefs />
      {TREE.map(nd => nd.parent === null ? null : (
        <g key={"e" + nd.id}>
          <line x1={TREE[nd.parent].x} y1={TREE[nd.parent].y + nodeR} x2={nd.x} y2={nd.y - nodeR} style={{ stroke: st.called.includes(nd.id) ? VCOL6.n : "#94a3b8", strokeWidth: 1.8, opacity: stil(nd.id).op }} />
          <text x={(TREE[nd.parent].x + nd.x) / 2 + 7} y={(TREE[nd.parent].y + nd.y) / 2} style={{ fontSize: 13, fontWeight: 800, fill: MUTED, opacity: stil(nd.id).op }}>{nd.kutt}</text>
        </g>
      ))}
      {TREE.map(nd => {
        const s = stil(nd.id);
        const v = st.val[nd.id];
        return (
          <g key={"n" + nd.id} style={{ opacity: s.op }}>
            <circle cx={nd.x} cy={nd.y} r={nodeR} style={{ fill: st.active === nd.id ? "color-mix(in srgb, var(--v-j) 22%, transparent)" : SURF, stroke: s.col, strokeWidth: st.active === nd.id ? 3.4 : 2.2, strokeDasharray: s.dash ? "5 4" : undefined }} />
            <text x={nd.x} y={nd.y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: FG }}>{nd.n}</text>
            {v !== undefined && st.called.includes(nd.id) && <text x={nd.x + 20} y={nd.y - 10} style={{ fontSize: 13, fontWeight: 800, fill: VCOL6.r }}>{v}</text>}
          </g>
        );
      })}
      {st.hits.map(v => <text key={"h" + v} x={TREE[v].x} y={TREE[v].y + 34} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: VCOL6.q }}>slå opp</text>)}
    </svg>
  );
}

const STEPS_REC = kjorKalltre(false);
const STEPS_MEMO = kjorKalltre(true);

export function SimRodRecursion({ fixed = false }: { fixed?: boolean } = {}) {
  return (
    <Sim6 steps={STEPS_REC} code={REC_CODE} title="CUT-ROD" desc={DESC} figW={700} figH={340}
      renderFigure={(st) => <Tre st={st} />} />
  );
}

export function SimRodMemo({ fixed = false }: { fixed?: boolean } = {}) {
  return (
    <Sim6 steps={STEPS_MEMO} code={MEMO_CODE} title="MEMOIZED-CUT-ROD" desc={DESC} figW={700} figH={340}
      renderFigure={(st) => <Tre st={st} />} />
  );
}

// Én komponent for begge: knappene bytter mellom vanlig rekursjon og memoisering.
const KNAPP = { minHeight: 34, padding: "4px 12px", fontSize: 15, fontWeight: 800, borderRadius: 999, border: "2px solid var(--line)", background: "var(--surface)", color: FG, cursor: "pointer" };
export function SimRodRekMemo() {
  const [modus, setModus] = React.useState("rek");
  return (
    <div>
      <div role="group" aria-label="Velg algoritme" style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "6px 0 2px" }}>
        <button type="button" aria-pressed={modus === "rek"} onClick={() => setModus("rek")} style={{ ...KNAPP, borderColor: modus === "rek" ? VCOL6.n : "var(--line)" }}>Vanlig rekursjon</button>
        <button type="button" aria-pressed={modus === "memo"} onClick={() => setModus("memo")} style={{ ...KNAPP, borderColor: modus === "memo" ? VCOL6.q : "var(--line)" }}>Memoisering</button>
      </div>
      {modus === "rek"
        ? <Sim6 key="rek" steps={STEPS_REC} code={REC_CODE} title="CUT-ROD" desc={DESC} figW={700} figH={340} renderFigure={(st) => <Tre st={st} />} />
        : <Sim6 key="memo" steps={STEPS_MEMO} code={MEMO_CODE} title="MEMOIZED-CUT-ROD" desc={DESC} figW={700} figH={340} renderFigure={(st) => <Tre st={st} />} />}
    </div>
  );
}

// ---------- Statisk sammenligning: samme kalltre, med og uten memoisering ----------
// Posisjonene settes av dybden og av rekkefølgen på bladene. Bare kall som faktisk gjøres, tegnes.
function plasserTre(inkl, w, h) {
  const bladene = [...inkl].filter(id => !TREE[id].kids.some(k => inkl.has(k))).sort((a, b) => a - b);
  const pos = {};
  const place = (id) => {
    const barn = TREE[id].kids.filter(k => inkl.has(k));
    if (barn.length === 0) pos[id] = { x: 22 + bladene.indexOf(id) * ((w - 44) / Math.max(1, bladene.length - 1)) };
    else { barn.forEach(place); pos[id] = { x: barn.reduce((a, k) => a + pos[k].x, 0) / barn.length }; }
    pos[id].y = 24 + TREE[id].depth * ((h - 48) / N);
  };
  place(0);
  return pos;
}

function MiniTre({ inkl, w = 360, h = 230, farge, stiplet = new Set(), aria }) {
  const pos = plasserTre(inkl, w, h);
  const ids = [...inkl];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label={aria}>
      {ids.filter(id => TREE[id].parent !== null && inkl.has(TREE[id].parent)).map(id => (
        <line key={"e" + id} x1={pos[TREE[id].parent].x} y1={pos[TREE[id].parent].y + 13} x2={pos[id].x} y2={pos[id].y - 13} style={{ stroke: "#94a3b8", strokeWidth: 1.6 }} />
      ))}
      {ids.map(id => {
        const c = farge(id);
        return (
          <g key={"n" + id}>
            <circle cx={pos[id].x} cy={pos[id].y} r={13} style={{ fill: SURF, stroke: c.col, strokeWidth: 2.2, strokeDasharray: stiplet.has(id) ? "4 3" : undefined }} />
            <text x={pos[id].x} y={pos[id].y + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: c.col }}>{TREE[id].n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Vanlig rekursjon: lengder som kommer igjen (overlappende delinstanser) er røde.
// Memoisering: kallene som regner ut svaret er blå, og gjenbruk av lagret svar er stiplet rødt.
export function RekMemoFig() {
  const telling = {};
  TREE.forEach(nd => { telling[nd.n] = (telling[nd.n] || 0) + 1; });
  const sist = STEPS_MEMO[STEPS_MEMO.length - 1];
  const gjort = new Set(sist.called);
  const treff = new Set(sist.hits);
  const nyeBeregninger = [...gjort].filter(id => !treff.has(id)).length;
  const alle = new Set(TREE.map(nd => nd.id));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, margin: "8px 0" }}>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={alle} aria="Vanlig rekursjon: kalltreet for stav på 4 cm" farge={(id) => ({ col: telling[TREE[id].n] > 1 ? OVERLAPP : VCOL6.n })} />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Vanlig rekursjon:</b> {TREE.length} kall. Røde lengder regnes ut flere ganger.</figcaption>
      </figure>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={gjort} stiplet={treff} aria="Memoisering: kalltreet for stav på 4 cm med lagrede svar" farge={(id) => ({ col: treff.has(id) ? OVERLAPP : VCOL6.n })} />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Memoisering:</b> {nyeBeregninger} nye beregninger. De stiplete, røde kallene slår opp et lagret svar.</figcaption>
      </figure>
    </div>
  );
}

// ---------- Tabellrader for r og s ----------
// En rad med celler og indekser over. Pilene går fra cellene som er brukt til cellen som beregnes.
const X0 = 96, PITCH = 92, SZ = 58;
const xOf = (k) => X0 + k * PITCH;
function Rad({ y, navn, verdier, states, pilKilder = [], farge = VCOL6.r }) {
  return (
    <g>
      <text x={X0 - 22} y={y + SZ / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 800, fill: farge }}>{navn}</text>
      {verdier.map((v, k) => (
        <Cell key={navn + k} x={xOf(k)} y={y} s={SZ} val={v} state={states[k]} color={farge} />
      ))}
      {pilKilder.map(([fra, til], k) => {
        const x1 = xOf(fra) + SZ / 2, x2 = xOf(til) + SZ / 2, y0 = y + SZ + 4;
        const dep = 10 + Math.abs(til - fra) * 6;
        return <path key={navn + "p" + k} d={`M${x1},${y0} Q${(x1 + x2) / 2},${y0 + dep * 2} ${x2},${y0}`} style={{ fill: "none", stroke: VCOL6.i, strokeWidth: 2.6 }} markerEnd={mk("i")} />;
      })}
    </g>
  );
}
function Indekser({ y }) {
  return Array.from({ length: N + 1 }, (_, k) => <Pill key={"ix" + k} x={xOf(k) + SZ / 2} y={y - 20} text={String(k)} color={FG} />);
}

// Bottom-up: pristabellen og r-tabellen står synlige hele tiden.
// Hvert steg viser cellen som beregnes (j), prisen som prøves (p[i]), den tidligere verdien som brukes (r[j − i]), og q.
function byggBU() {
  const steps = [];
  const r = [0];
  const done = [true];
  const add = (line, eq, txt, j, i, q, vars) => steps.push({ line: String(line), eq, txt, r: [...r], done: [...done], j, i, q, vars });
  add(1, "let r[0 : n] be a new array", "Tabellen r får plass for lengde 0 til n. Plassene fylles ut ett steg om gangen.", 0, null, null, [["n", N]]);
  add(2, "r[0] = 0", "En stav på 0 cm er verdt 0. Grunntilfellet står først.", 0, null, null, [["j", 0]]);
  for (let j = 1; j <= N; j++) {
    add(4, `q = −∞, lengde ${j}`, `Vi regner ut r[${j}]. Kandidatene er p[i] + r[${j} − i] for i = 1 til ${j}.`, j, null, -Infinity, [["j", j], ["q", "−∞"]]);
    let q = -Infinity;
    for (let i = 1; i <= j; i++) {
      const t = P[i] + r[j - i];
      const bedre = t > q;
      if (bedre) q = t;
      add(6, `q = max(q, p[${i}] + r[${j - i}]) = ${q}`, `Prisen p[${i}] = ${P[i]} for første bit ${i} cm, og r[${j - i}] = ${r[j - i]} for resten. Kandidaten er ${t}. ${bedre ? `Den er bedre, så q oppdateres til ${q}.` : `Den er ikke bedre enn ${q}, så q står.`}`, j, i, q, [["j", j], ["i", i], ["t", t], ["q", q]]);
    }
    r[j] = q; done[j] = true;
    add(7, `r[${j}] = ${q}`, `Beste pris for en stav på ${j} cm er ${q}. Lengre staver bruker denne verdien.`, j, null, q, [["j", j], ["r", q]]);
  }
  add(8, `return r[${N}] = ${r[N]}`, `Svaret for hele staven er r[${N}] = ${r[N]}. Tabellen sier hvilken pris, men ikke hvilke kutt. Det gjør neste simulering.`, N, null, null, [["n", N], ["r", r[N]]]);
  return steps;
}

function FigBU({ st }) {
  // Alle N + 1 plassene tegnes, også den som skal beregnes nå (tom ennå).
  const states = Array.from({ length: N + 1 }, (_, k) => {
    if (k === st.j) return "cur";
    if (st.i !== null && k === st.j - st.i) return "src";
    return st.done[k] ? "done" : "todo";
  });
  const pilKilder = st.j > 0 && st.i !== null ? [[st.j - st.i, st.j]] : [];
  const pStates = P.map((_, k) => (k === 0 ? "todo" : st.i === k ? "src" : "done"));
  const visQ = st.j > 0 && st.q !== null && st.q !== undefined && st.q !== -Infinity;
  return (
    <svg viewBox="0 0 700 290" width={700} height={290} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Pristabell og r-tabell for bottom-up">
      <ArrowDefs />
      <Indekser y={36} />
      <text x={X0 - 22} y={96 + SZ / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 800, fill: VCOL6.p }}>p</text>
      {P.map((v, k) => k === 0 ? null : (
        <Cell key={"p" + k} x={xOf(k)} y={96} s={SZ} val={v} state={pStates[k]} color={VCOL6.p} />
      ))}
      <Rad y={180} navn="r" verdier={Array.from({ length: N + 1 }, (_, k) => (st.done[k] ? st.r[k] : ""))} states={states} pilKilder={pilKilder} />
      {visQ && <text x={xOf(st.j) + SZ / 2} y={172} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.q }}>{`q = ${st.q}`}</text>}
    </svg>
  );
}

export function SimRodBottomUp() {
  const steps = byggBU();
  return (
    <Sim6 steps={steps} code={BU_CODE} title="BOTTOM-UP-CUT-ROD" desc={DESC} figW={700} figH={290}
      renderFigure={(st) => <FigBU st={st} />} />
  );
}

// Extended bottom-up og utskrift: r og s fylles ut, og så følges s fra n til 0.
function byggExt() {
  const steps = [];
  const r = [0], s = [null];
  const done = [true], sDone = [false];
  const add = (line, eq, txt, cur, cand, vars, extra = {}) => steps.push({ line: String(line), eq, txt, r: [...r], s: [...s], done: [...done], sDone: [...sDone], cur, cand, vars, fase: "fyll", pil: [], q: null, ...extra });
  add(1, "let r[0 : n] and s[1 : n] be new arrays", "Vi lager r som før, og i tillegg s. Hver s[j] lagrer første bit i en beste løsning for lengde j.", 0, [], [["n", N]]);
  add(2, "r[0] = 0", "Vi starter som før.", 0, [], [["j", 0]]);
  for (let j = 1; j <= N; j++) {
    add(4, `q = −∞, lengde ${j}`, `Vi regner ut r[${j}] og s[${j}].`, j, [], [["j", j], ["q", "−∞"]]);
    let q = -Infinity, arg = 0;
    for (let i = 1; i <= j; i++) {
      const t = P[i] + r[j - i];
      const bedre = t > q;
      add(6, `q < p[${i}] + r[${j - i}]?  ${bedre ? "ja" : "nei"}`, bedre ? `Kandidaten ${i} cm gir ${t}, som er bedre enn ${q === -Infinity ? "−∞" : q}.` : `Kandidaten ${i} cm gir ${t}, som ikke er bedre enn ${q}. Vi beholder q og s[${j}].`, j, [i], [["j", j], ["i", i], ["t", t], ["q", q === -Infinity ? "−∞" : q]], { q: q === -Infinity ? null : q });
      if (bedre) {
        q = t; arg = i;
        s[j] = arg;
        add(7, `q = p[${i}] + r[${j - i}] = ${q}`, `Vi oppdaterer q til ${q}.`, j, [i], [["j", j], ["i", i], ["q", q]], { q });
        add(8, `s[${j}] = ${arg}`, `Første bit i den beste løsningen for ${j} cm er ${arg} cm. Vi lagrer det i s[${j}].`, j, [i], [["j", j], ["s", arg]], { q });
      }
    }
    r[j] = q; s[j] = arg; done[j] = true; sDone[j] = true;
    add(9, `r[${j}] = ${q}, s[${j}] = ${arg}`, `Beste pris for ${j} cm er ${q}, og den første biten er ${arg} cm.`, j, [], [["j", j], ["r", q], ["s", arg]]);
  }
  // Utskrift: så lenge n > 0, skriv ut s[n] og gå til n − s[n].
  let n = N;
  const kutt = [];
  const utskrevet = [];
  add(10, "return r og s", "Tabellene er ferdige. Nå henter vi kuttene ut med s.", N, [], [["r", r[N]], ["s", s[N]]]);
  add("p1", "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, 4)", "Vi har fått r og s. Utskriften bruker bare s.", N, [], [["n", N]], { fase: "print" });
  add("p2",`n = ${N} > 0`, `Nå henter vi kuttene ut. Vi starter med n = ${N}, og s[${N}] forteller den første biten.`, N, [], [["n", N]], { fase: "print" });
  while (n > 0) {
    utskrevet.push([n, s[n]]);
    add("p3", `print s[${n}] = ${s[n]}`, `Første bit i en beste løsning for ${n} cm er ${s[n]} cm. Vi skriver den ut.`, n, [], [["n", n], ["s", s[n]]], { fase: "print", pil: [...utskrevet] });
    kutt.push(s[n]);
    const rest = n - s[n];
    add("p4", `n = ${n} − ${s[n]} = ${rest}`, rest > 0 ? `Resten er ${rest} cm, og den løses på samme måte.` : "Resten er 0 cm, så vi er ferdige.", rest, [], [["n", rest]], { fase: "print", pil: [...utskrevet] });
    n = rest;
    if (n > 0) add("p2", `n = ${n} > 0`, `Vi fortsetter, fordi resten er ${n} cm.`, n, [], [["n", n]], { fase: "print", pil: [...utskrevet] });
  }
  add("p2", "n = 0, stopp", `Kuttene er ${kutt.join(" + ")}, med total verdi ${r[N]}.`, 0, [], [["r", r[N]]], { fase: "print", pil: [...utskrevet] });
  return steps;
}

function FigExt({ st }) {
  const yR = 60, yS = 170;
  // Alle N + 1 plassene tegnes, også de som ikke er fylt ut ennå.
  const stR = Array.from({ length: N + 1 }, (_, k) => (k === st.cur && st.fase === "fyll" ? "cur" : st.done[k] ? "done" : "todo"));
  const stS = Array.from({ length: N + 1 }, (_, k) => (k === st.cur ? "cur" : st.sDone[k] ? "done" : "todo"));
  const pilKilder = st.fase === "fyll" && st.cur > 0 ? st.cand.map(i => [st.cur - i, st.cur]) : [];
  const sVerdier = Array.from({ length: N + 1 }, (_, k) => ((st.sDone[k] || k === st.cur) && st.s[k] !== null && st.s[k] !== undefined ? st.s[k] : ""));
  return (
    <svg viewBox="0 0 700 290" width={700} height={290} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabellene r og s for extended bottom-up">
      <ArrowDefs />
      <Indekser y={yR} />
      <Rad y={yR} navn="r" verdier={Array.from({ length: N + 1 }, (_, k) => (st.done[k] ? st.r[k] : ""))} states={stR} pilKilder={pilKilder} />
      <Rad y={yS} navn="s" verdier={sVerdier} states={stS} farge={VCOL6.s} />
      {st.q !== null && st.q !== undefined && st.fase === "fyll" && st.cur > 0 && (
        <text x={xOf(st.cur) + SZ / 2} y={yR - 6} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.q }}>{`q = ${st.q}`}</text>
      )}
      {(st.pil || []).map(([idx, val], k) => (
        <text key={"sp" + k} x={xOf(idx) + SZ / 2} y={yS + SZ + 24} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.i }}>{`kutt ${val} cm`}</text>
      ))}
    </svg>
  );
}

export function SimRodPrint() {
  const steps = byggExt();
  return (
    <Sim6 steps={steps} code={EXT_PRINT_CODE} title="EXTENDED-BOTTOM-UP-CUT-ROD og PRINT-CUT-ROD-SOLUTION" desc={DESC} figW={700} figH={290}
      renderFigure={(st) => <FigExt st={st} />} />
  );
}
