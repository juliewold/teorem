// @ts-nocheck
// Forelesning 6: stavkapping med én stav på 4 cm og priser p[1…4] = 1, 5, 8, 9 (CLRS 4. utg. figur 14.1, forkortet).
// Fire simuleringer med samme tall:
//  1. CUT-ROD: vanlig rekursjon. Kalltreet fylles ut i den rekkefølgen algoritmen kaller.
//  2. MEMOIZED-CUT-ROD: samme kall, men svaret for hver lengde lagres. Lagrede kall slås opp.
//  3. BOTTOM-UP-CUT-ROD: tabellen r fylles ut fra lengde 1 til 4.
//  4. EXTENDED-BOTTOM-UP-CUT-ROD og PRINT-CUT-ROD-SOLUTION: tabellen s lagrer første bit, og kuttene hentes ut.
// Pseudokoden er CLRS 14.1 (CUT-ROD, MEMOIZED-CUT-ROD, BOTTOM-UP-CUT-ROD, EXTENDED-BOTTOM-UP-CUT-ROD, PRINT-CUT-ROD-SOLUTION).
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk, Cell, Pill } from "./lec6-figurer";

export const P = [0, 1, 5, 8, 9];
export const N = 4;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// ---------- Pseudokode (linjenumrene er CLRS sine) ----------
export const REC_CODE = [
  { hdr: true, t: "CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n == 0" },
  { n: "2", ln: 2, t: "  return 0" },
  { n: "3", ln: 3, t: "q = −∞" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  q = max(q, p[i] + CUT-ROD(p, n − i))" },
  { n: "6", ln: 6, t: "return q" }
];
export const MEMO_CODE = [
  { hdr: true, t: "MEMOIZED-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n in cache" },
  { n: "2", ln: 2, t: "  return cache[n]" },
  { n: "3", ln: 3, t: "if n == 0" },
  { n: "4", ln: 4, t: "  return 0" },
  { n: "5", ln: 5, t: "q = −∞" },
  { n: "6", ln: 6, t: "for i = 1 to n" },
  { n: "7", ln: 7, t: "  q = max(q, p[i] + MEMOIZED-CUT-ROD(p, n − i))" },
  { n: "8", ln: 8, t: "cache[n] = q" },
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
  t: "pris for kuttet: p[i] + verdien av resten",
  q: "beste verdi så langt",
  r: "r[j]: beste pris for en stav på j cm",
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

// Kjør algoritmen og lag ett steg per hendelse. Hvert steg har en kopi av treet og variablene.
function kjorKalltre(memo) {
  const steps = [];
  const cache = {};
  const val = {};
  const called = new Set();
  const hits = new Set();
  const skip = new Set();
  let active = null;
  let calls = 0;
  const C = memo
    ? { call: 1, hit: 2, zc: 3, zr: 4, init: 5, loop: 6, cand: 7, store: 8, ret: 9 }
    : { call: 1, zr: 2, init: 3, loop: 4, cand: 5, ret: 6 };
  const snap = (line, vars, eq, txt) => {
    steps.push({ line: String(line), vars, eq, txt, active, val: { ...val }, called: [...called], hits: [...hits], skip: [...skip], calls });
  };
  const skipSub = (v) => { TREE[v].kids.forEach(k => { skip.add(k); skipSub(k); }); };

  const kall = (v, forelder) => {
    const nd = TREE[v];
    const n = nd.n;
    calls++;
    called.add(v);
    skip.delete(v);
    active = v;
    snap(C.call, [["n", n]], `CUT-ROD kalles med n = ${n}`, memo ? "Vi sjekker først om denne lengden allerede er lagret." : "Ingen cache: svaret regnes ut på nytt hver gang kallet skjer.");
    if (memo && n > 0 && cache[n] !== undefined) {
      hits.add(v);
      val[v] = cache[n];
      snap(C.hit, [["n", n], ["q", cache[n]]], `cache[${n}] = ${cache[n]}`, "Svaret er lagret, så vi slår det opp i stedet for å regne det på nytt. Kallene under denne noden blir ikke gjort.");
      skipSub(v);
      active = forelder;
      return cache[n];
    }
    if (n === 0) {
      val[v] = 0;
      snap(C.zr, [["n", 0], ["q", 0]], "n = 0: returnerer 0", "Grunntilfellet: en stav på 0 cm er verdt 0.");
      active = forelder;
      return 0;
    }
    snap(C.init, [["n", n], ["q", "−∞"]], "q = −∞", "Vi har ingen kandidat ennå.");
    let q = -Infinity;
    for (let i = 1; i <= n; i++) {
      snap(C.loop, [["n", n], ["i", i], ["q", q === -Infinity ? "−∞" : q]], `i = ${i}`, `Vi prøver å kutte av en bit på ${i} cm først. Resten er ${n - i} cm.`);
      const child = nd.kids[i - 1];
      const r = kall(child, v);
      active = v;
      const t = P[i] + r;
      if (t > q) q = t;
      snap(C.cand, [["n", n], ["i", i], ["t", t], ["q", q]], `q = max(q, p[${i}] + ${r}) = ${q}`, `Kuttet med bit ${i} cm gir ${P[i]} + ${r} = ${t}. Beste så langt er ${q}.`);
    }
    val[v] = q;
    if (memo) {
      cache[n] = q;
      snap(C.store, [["n", n], ["q", q]], `cache[${n}] = ${q}`, "Vi lagrer svaret, så neste kall for samme lengde kan slå det opp.");
    }
    snap(C.ret, [["n", n], ["q", q]], `returnerer ${q}`, `Beste verdi for en stav på ${n} cm er ${q}.`);
    active = forelder;
    return q;
  };
  kall(0, null);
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

// ---------- Tabellrader for r og s ----------
// En rad med celler og indekser over. Pilene går fra cellene som er brukt til cellen som beregnes.
const X0 = 96, PITCH = 92, SZ = 58;
const xOf = (k) => X0 + k * PITCH;
function Rad({ y, navn, verdier, states, pilKilder = [] }) {
  return (
    <g>
      <text x={X0 - 22} y={y + SZ / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 800, fill: FG }}>{navn}</text>
      {verdier.map((v, k) => (
        <Cell key={navn + k} x={xOf(k)} y={y} s={SZ} val={v} state={states[k]} color={VCOL6.r} />
      ))}
      {pilKilder.map(([fra, til], k) => {
        const x1 = xOf(fra) + SZ / 2, x2 = xOf(til) + SZ / 2, y0 = y + SZ + 4;
        const dep = 16 + Math.abs(til - fra) * 12;
        return <path key={navn + "p" + k} d={`M${x1},${y0} Q${(x1 + x2) / 2},${y0 + dep * 2} ${x2},${y0}`} style={{ fill: "none", stroke: VCOL6.i, strokeWidth: 2.6 }} markerEnd={mk("i")} />;
      })}
    </g>
  );
}
function Indekser({ y }) {
  return Array.from({ length: N + 1 }, (_, k) => <Pill key={"ix" + k} x={xOf(k) + SZ / 2} y={y - 20} text={String(k)} color={FG} />);
}

// Bottom-up: r fylles ut en celle om gangen. Hver beregning viser kandidatene og hvilke celler de bruker.
function byggBU() {
  const steps = [];
  const r = [0];
  const done = [true];
  const add = (line, eq, txt, cur, cand, vars) => steps.push({ line: String(line), eq, txt, r: [...r], done: [...done], cur, cand, vars });
  add(2, "r[0] = 0", "En stav på 0 cm er verdt 0. Grunntilfellet står først.", 0, [], [["j", 0]]);
  for (let j = 1; j <= N; j++) {
    add(4, `q = −∞, lengde ${j}`, `Vi regner ut r[${j}]. Kandidatene er p[i] + r[${j} − i] for i = 1 til ${j}.`, j, [], [["j", j], ["q", "−∞"]]);
    let q = -Infinity;
    for (let i = 1; i <= j; i++) {
      const t = P[i] + r[j - i];
      if (t > q) q = t;
      add(6, `p[${i}] + r[${j - i}] = ${P[i]} + ${r[j - i]} = ${t}`, `Første bit ${i} cm gir ${t}. Resten ${j - i} cm er allerede i tabellen: r[${j - i}] = ${r[j - i]}. Beste så langt er ${q}.`, j, [i], [["j", j], ["i", i], ["t", t], ["q", q]]);
    }
    r[j] = q; done[j] = true;
    add(7, `r[${j}] = ${q}`, `Beste pris for en stav på ${j} cm er ${q}. Lengre staver bruker denne verdien.`, j, [], [["j", j], ["r", q]]);
  }
  add(8, `returnerer r[${N}] = ${r[N]}`, `Svaret for hele staven er r[${N}] = ${r[N]}. Tabellen sier hvilken pris, men ikke hvilke kutt. Det gjør neste simulering.`, N, [], [["n", N], ["r", r[N]]]);
  return steps;
}

function FigBU({ st }) {
  const states = st.r.map((_, k) => (k === st.cur ? "cur" : st.done[k] ? "done" : "todo"));
  const pilKilder = st.cur > 0 ? st.cand.map(i => [st.cur - i, st.cur]) : [];
  return (
    <svg viewBox="0 0 700 170" width={700} height={170} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabell r for bottom-up">
      <ArrowDefs />
      <Indekser y={60} />
      <Rad y={60} navn="r" verdier={st.r.map((v, k) => (st.done[k] ? v : ""))} states={states} pilKilder={pilKilder} />
    </svg>
  );
}

export function SimRodBottomUp() {
  const steps = byggBU();
  return (
    <Sim6 steps={steps} code={BU_CODE} title="BOTTOM-UP-CUT-ROD" desc={DESC} figW={700} figH={170}
      renderFigure={(st) => <FigBU st={st} />} />
  );
}

// Extended bottom-up og utskrift: r og s fylles ut, og så følges s fra n til 0.
function byggExt() {
  const steps = [];
  const r = [0], s = [null];
  const done = [true], sDone = [false];
  const add = (line, eq, txt, cur, cand, vars, extra = {}) => steps.push({ line: String(line), eq, txt, r: [...r], s: [...s], done: [...done], sDone: [...sDone], cur, cand, vars, fase: "fyll", pil: [], ...extra });
  add(2, "r[0] = 0", "Vi starter som før. I tillegg lagrer vi s[j]: første bit i en beste løsning for lengde j.", 0, [], [["j", 0]]);
  for (let j = 1; j <= N; j++) {
    add(4, `q = −∞, lengde ${j}`, `Vi regner ut r[${j}] og s[${j}].`, j, [], [["j", j], ["q", "−∞"]]);
    let q = -Infinity, arg = 0;
    for (let i = 1; i <= j; i++) {
      const t = P[i] + r[j - i];
      const bedre = t > q;
      if (bedre) { q = t; arg = i; }
      add(6, `q < p[${i}] + r[${j - i}]?  ${bedre ? "ja" : "nei"}`, bedre ? `Kandidaten ${i} cm gir ${t}, som er bedre enn før. Vi lagrer q = ${q} og s[${j}] = ${i}.` : `Kandidaten ${i} cm gir ${t}, som ikke er bedre enn ${q}. Vi beholder q = ${q} og s[${j}] = ${arg}.`, j, [i], [["j", j], ["i", i], ["t", t], ["q", q]]);
    }
    r[j] = q; s[j] = arg; done[j] = true; sDone[j] = true;
    add(9, `r[${j}] = ${q}, s[${j}] = ${arg}`, `Beste pris for ${j} cm er ${q}, og den første biten er ${arg} cm.`, j, [], [["j", j], ["r", q], ["s", arg]]);
  }
  // Utskrift: så lenge n > 0, skriv ut s[n] og gå til n − s[n].
  let n = N;
  const kutt = [];
  const utskrevet = [];
  add("p2", `n = ${N} > 0`, `Nå henter vi kuttene ut. Vi starter med n = ${N}, og s[${N}] forteller den første biten.`, N, [], [["n", N]], { fase: "print", pil: [] });
  while (n > 0) {
    utskrevet.push([n, s[n]]);
    add("p3", `print s[${n}] = ${s[n]}`, `Første bit i en beste løsning for ${n} cm er ${s[n]} cm. Vi skriver den ut.`, n, [], [["n", n], ["s", s[n]]], { fase: "print", pil: [...utskrevet] });
    kutt.push(s[n]);
    const rest = n - s[n];
    add("p4", `n = ${n} − ${s[n]} = ${rest}`, rest > 0 ? `Resten er ${rest} cm, og den løses på samme måte.` : "Resten er 0 cm, så vi er ferdige.", rest, [], [["n", rest]], { fase: "print", pil: [...utskrevet] });
    n = rest;
    if (n > 0) add("p2", `n = ${n} > 0`, `Vi løkker videre fordi resten er ${n} cm.`, n, [], [["n", n]], { fase: "print", pil: [...utskrevet] });
  }
  add("p2", `n = 0, stopp`, `Kuttene er ${kutt.join(" + ")}, med total verdi ${r[N]}.`, 0, [], [["r", r[N]]], { fase: "print", pil: [...utskrevet] });
  return steps;
}

function FigExt({ st }) {
  const yR = 60, yS = 170;
  const stR = st.r.map((_, k) => (k === st.cur && st.fase === "fyll" ? "cur" : st.done[k] ? "done" : "todo"));
  const stS = st.s.map((_, k) => {
    if (st.fase === "print") return k === st.cur ? "cur" : st.sDone[k] ? "done" : "todo";
    return k === st.cur ? "cur" : st.sDone[k] ? "done" : "todo";
  });
  const pilKilder = st.fase === "fyll" && st.cur > 0 ? st.cand.map(i => [st.cur - i, st.cur]) : [];
  return (
    <svg viewBox="0 0 700 250" width={700} height={250} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabellene r og s for extended bottom-up">
      <ArrowDefs />
      <Indekser y={yR} />
      <Rad y={yR} navn="r" verdier={st.r.map((v, k) => (st.done[k] ? v : ""))} states={stR} pilKilder={pilKilder} />
      <Rad y={yS} navn="s" verdier={st.s.map((v, k) => (st.sDone[k] ? v : ""))} states={stS} />
      {(st.pil || []).map(([idx, val], k) => (
        <text key={"sp" + k} x={xOf(idx) + SZ / 2} y={yS + SZ + 24} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.i }}>{`kutt ${val} cm`}</text>
      ))}
    </svg>
  );
}

export function SimRodPrint() {
  const steps = byggExt();
  return (
    <Sim6 steps={steps} code={EXT_PRINT_CODE} title="EXTENDED-BOTTOM-UP-CUT-ROD og PRINT-CUT-ROD-SOLUTION" desc={DESC} figW={700} figH={250}
      renderFigure={(st) => <FigExt st={st} />} />
  );
}
