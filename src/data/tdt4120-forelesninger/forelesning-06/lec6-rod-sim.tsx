// @ts-nocheck
import * as React from "react";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { DpTable, CallTree, RodBar, DPC, colorSteps } from "./lec6-dp-figurer";

// Lokal palett for forelesning 6: pseudokodefarger følger variabelpanelet og tabellene.
export const RC_PAL = { n: "v-n", q: "v-q", p: "v-p", i: "v-i" };
export const MEMO_PAL = { n: "v-n", r: "v-r" };
export const BU_PAL = { i: "v-i", j: "v-j", n: "v-n", q: "v-q", r: "v-r", p: "v-p" };
export const PRINT_PAL = { n: "v-n", r: "v-r", s: "v-d" };
const R_TXT = "#16a34a", S_TXT = "#d97706", RT_TXT = "#16a34a";

// ---------- Stavkapping (forelesning 6, tema 3): simuleringer med samme eksempel ----------
// Eksempel: n = 4 og priser p[1…4] = 1, 5, 8, 9. Beste løsning er 2 + 2 med inntekt 10.
// Pseudokoden er lysarkenes: CUT-ROD (lysark 49), FUNC′ (lysark 344–347) og BOTTOM-UP-CUT-ROD (lysark 79–80).
// PRINT-CUT-ROD-SOLUTION og s-tabellen er CLRS 14.1. Det står ikke på lysarkene, og det står i koden.

export const RC_P = [0, 1, 5, 8, 9];
export const RC_N = 4;
const P = RC_P;

export const RC_CODE = [
  { hdr: true, t: "CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n == 0", m: "Grunntilfelle: ingen stav, ingen pris." },
  { n: "2", ln: 2, t: "  return 0", m: "" },
  { n: "3", ln: 3, t: "q = −∞", m: "Start under alle mulige priser." },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Prøv alle lengder i som første bit." },
  { n: "5", ln: 5, t: "  q′ = p[i] + CUT-ROD(p, n − i)", m: "Pris for bit i, pluss beste pris for resten n − i. Dette er et nytt kall." },
  { n: "6", ln: 6, t: "  q = max{q, q′}", m: "Behold den beste prisen så langt." },
  { n: "7", ln: 7, t: "return q", m: "Beste pris for staven av lengde n." }
];

export const MEMO_CODE = [
  { hdr: true, t: "FUNC′(args)" },
  { n: "1", ln: 1, t: "if args not in cache", m: "Har vi regnet ut dette før?" },
  { n: "2", ln: 2, t: "  cache[args] = FUNC(args)", m: "Nei: regn ut, og lagre svaret i cache." },
  { n: "3", ln: 3, t: "return cache[args]", m: "Svaret er i cachen, enten nå eller før." }
];

export const BU_CODE = [
  { hdr: true, t: "BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] be a new array", m: "Tabell: r[j] er beste pris for en stav av lengde j." },
  { n: "2", ln: 2, t: "r[0] = 0", m: "En stav av lengde 0 gir ingen pris." },
  { n: "3", ln: 3, t: "for j = 1 to n", m: "For hver lengde j. Kortere staver er allerede løst." },
  { n: "4", ln: 4, t: "  q = −∞", m: "Start under alle mulige priser." },
  { n: "5", ln: 5, t: "  for i = 1 to j", m: "Prøv alle lengder i som første bit." },
  { n: "6", ln: 6, t: "    q = max(q, p[i] + r[j − i])", m: "Pris for bit i, pluss beste pris for resten j − i." },
  { n: "7", ln: 7, t: "  r[j] = q", m: "Lagre beste pris for lengde j." },
  { n: "8", ln: 8, t: "return r[n]", m: "r[n] er beste pris for hele staven." }
];

export const PRINT_CODE = [
  { hdr: true, t: "PRINT-CUT-ROD-SOLUTION(p, n)" },
  { n: "1", ln: 1, t: "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)", m: "s[j] er første bit i den beste løsningen for lengde j. Dette er CLRS 14.1." },
  { n: "2", ln: 2, t: "while n > 0", m: "Så lenge det er igjen av staven." },
  { n: "3", ln: 3, t: "  print s[n]", m: "Skriv ut den første biten i resten." },
  { n: "4", ln: 4, t: "  n = n − s[n]", m: "Trekk fra biten, og løs resten på nytt." }
];

// Mulige oppdelinger av stav 4 (for teksten). Rekkefølgen i delene spiller ingen rolle.
export const RC_OPTIONS = [
  { parts: [4], sum: 9, txt: "9" },
  { parts: [3, 1], sum: 9, txt: "8 + 1" },
  { parts: [2, 2], sum: 10, txt: "5 + 5" },
  { parts: [2, 1, 1], sum: 7, txt: "5 + 1 + 1" },
  { parts: [1, 1, 1, 1], sum: 4, txt: "1 + 1 + 1 + 1" }
];

// ---------- Rekursjonstre ----------
// Bygger treet for CUT-ROD(N) i preorden. Barn i rekkefølgen i = 1…k, slik pseudokoden kaller dem.
function buildTree(N) {
  const nodes = [];
  const rec = (k, depth, parent) => {
    const id = nodes.length;
    nodes.push({ n: k, depth, parent, children: [], rep: false });
    if (parent !== null) nodes[parent].children.push(id);
    for (let i = 1; i <= k; i++) rec(k - i, depth + 1, id);
    return id;
  };
  rec(N, 0, null);
  return nodes;
}

// Plassering: bladene får hver sin kolonne, og en forelder står midt mellom sine barn.
function layoutTree(nodes) {
  let leaf = 0;
  const xs = [];
  const place = id => {
    const nd = nodes[id];
    if (!nd.children.length) { xs[id] = leaf++; return xs[id]; }
    const vals = nd.children.map(place);
    xs[id] = vals.reduce((a, b) => a + b, 0) / vals.length;
    return xs[id];
  };
  place(0);
  const PX = 84, PADX = 40, PY = 74, PADY = 26;
  const maxDepth = Math.max(...nodes.map(nd => nd.depth));
  const pos = nodes.map((nd, id) => ({ x: PADX + xs[id] * PX, y: PADY + nd.depth * PY }));
  return { pos, width: PADX * 2 + Math.max(0, leaf - 1) * PX, height: PADY * 2 + maxDepth * PY };
}

// Bygger figuren for ett steg. vis: noder som er synlige. st: id -> { active, rep, hit, val, valLabel, tag, tagCol }.
function treeFrame(nodes, pos, vis, st) {
  const nodesOut = [], edges = [];
  nodes.forEach((nd, id) => {
    if (!vis.has(id)) { nodesOut.push({ show: false }); return; }
    const s = st[id] || {};
    let style = {};
    if (s.active) style = { border: "3px solid " + DPC.act, background: DPC.actBg, color: DPC.act };
    else if (s.hit) style = { border: "3px solid " + DPC.win, background: DPC.winBg, color: DPC.win };
    else if (s.rep) style = { border: "3px solid " + DPC.read, background: DPC.readBg, color: DPC.read };
    nodesOut.push({ show: true, x: pos[id].x, y: pos[id].y, n: nd.n, style, val: s.val, valLabel: s.valLabel, tag: s.tag, tagCol: s.tagCol, valCol: s.valCol });
    if (nd.parent !== null && vis.has(nd.parent)) {
      const pp = pos[nd.parent];
      edges.push({ x1: pp.x, y1: pp.y + 20, x2: pos[id].x, y2: pos[id].y - 20, on: true, col: s.hit ? DPC.win : "var(--muted)" });
    }
  });
  return { nodesOut, edges };
}

// Felles: sett aktiv node og fjern aktiv fra alle andre.
function setActive(st, id) {
  Object.keys(st).forEach(k => { if (st[k]) st[k] = Object.assign({}, st[k], { active: false }); });
  st[id] = Object.assign({}, st[id] || {}, { active: true });
}

// 1. Alle kall i rekursjonstreet. Gjentatte delproblemer får stiplet oransje ramme og merkelapp.
function recSteps() {
  const nodes = buildTree(RC_N);
  const { pos, width, height } = layoutTree(nodes);
  // Gjentatte delproblemer: et kall med samme n som et tidligere kall i preordenen.
  const seen = {};
  const events = [];
  const mark = id => {
    const nd = nodes[id];
    nd.rep = seen[nd.n] === true;
    seen[nd.n] = true;
    events.push({ t: "enter", id });
    for (const c of nd.children) mark(c);
    if (nd.n > 0) events.push({ t: "exit", id });
  };
  mark(0);
  const out = [];
  const vis = new Set();
  const st = {};
  const valOf = {};
  let calls = 0;
  const frame = (o) => {
    const { nodesOut, edges } = treeFrame(nodes, pos, vis, st);
    const distinct = new Set([...vis].map(id => nodes[id].n)).size;
    out.push({ line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars, counters: [["Kall", calls], ["Ulike delproblemer", distinct]], tree: { nodesOut, edges, width, height } });
  };
  // Roten vises fra start, men er ikke aktiv før det første kallet.
  vis.add(0);
  frame({ line: null, banner: "Cut-Rod(4): hvert kall er én node, og tallet er n", what: "Et kall med n prøver alle første biter 1 … n. For hver bit kaller det seg selv på n − i. Vi går fra venstre mot høyre.", vars: [["n", RC_N, "v-n", "n"]] });
  vis.delete(0);
  for (const ev of events) {
    const nd = nodes[ev.id];
    if (ev.t === "enter") {
      vis.add(ev.id); calls++;
      setActive(st, ev.id);
      if (nd.n === 0) {
        valOf[ev.id] = 0;
        st[ev.id].val = 0; st[ev.id].valLabel = "= 0";
        frame({ line: ["1", "2"], cond: "n == 0? Ja", banner: "Cut-Rod(0) = 0: grunntilfelle", what: "Ingen stav igjen, så vi returnerer 0.", vars: [["n", 0, "v-n", "n"]] });
        st[ev.id].active = false;
      } else {
        frame({ line: ["1", "3", "4", "5"], cond: "n == 0? Nei", banner: `Cut-Rod(${nd.n}) kalles`, what: nd.rep ? `Vi har regnet ut Cut-Rod(${nd.n}) før. Uten lagring gjør vi det om igjen.` : `Vi prøver første biter 1 … ${nd.n}. Hver gir et nytt kall med ${nd.n} − i.`, vars: [["n", nd.n, "v-n", "n"], ["q", "−∞", "v-q", "q"]] });
      }
    } else {
      // Exit: alle barn er ferdige. Vi finner maksimum over alle første biter.
      setActive(st, ev.id);
      const vals = nd.children.map((c, k) => P[k + 1] + valOf[c]);
      const q = Math.max(...vals);
      const bi = vals.indexOf(q) + 1;
      valOf[ev.id] = q;
      st[ev.id].val = q; st[ev.id].valLabel = "= " + q;
      const parts = nd.children.map((c, k) => `${P[k + 1]} + ${valOf[c]} = ${vals[k]}`).join(", ");
      frame({ line: ["6", "7"], cond: "", banner: `Cut-Rod(${nd.n}): q = max(p[i] + Cut-Rod(n − i)) = ${q}`, what: `${parts}. Størst er ${q}, med første bit ${bi}.`, vars: [["n", nd.n, "v-n", "n"], ["q", q, "v-q", "q"]] });
      st[ev.id].active = false;
    }
  }
  Object.keys(st).forEach(k => { if (st[k]) st[k] = Object.assign({}, st[k], { active: false }); });
  frame({ line: "7", banner: `Ferdig: Cut-Rod(4) = ${valOf[0]}`, what: `Treet har ${calls} kall, men bare 5 ulike delproblemer (n = 0 … 4). Det er derfor vi kan spare arbeid.`, vars: [["n", RC_N, "v-n", "n"], ["q", valOf[0], "v-q", "q"]] });
  return out;
}
const REC_STEPS = colorSteps(recSteps(), { n: "vn", q: "vq", p: "vp" });

export function SimRodRecursion() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" title="Cut-Rod(4): 16 kall, med gjentatte delproblemer" steps={REC_STEPS} codeLines={RC_CODE} pseudoPal={RC_PAL}
      intro={"Hvert kall prøver alle første biter og kaller seg selv på resten. Oransje kall er gjentatte delproblemer, og de regnes ut på nytt. Verdien står til høyre for hver node."}
      varNotes={[["n", "lengden på staven i kallet"], ["q", "beste pris så langt i kallet"], ["p[i]", "prisen for en bit av lengde i: 1, 5, 8, 9"]]}
      render={st => <CallTree nodes={st.tree.nodesOut} edges={st.tree.edges} width={st.tree.width} height={st.tree.height} />} />
  );
}

// 2. Memoisering: samme kall, men et delproblem som er i cachen slås opp i stedet for å regnes ut på nytt.
function memoSteps() {
  const nodes = [];
  const events = [];
  const cache = {};
  const val = {};
  // Bygger treet i samme rekkefølge som kallene skjer. Cachen oppdateres når et kall er ferdig.
  const walk = (k, depth, parent) => {
    const id = nodes.length;
    nodes.push({ n: k, depth, parent, children: [], kind: "" });
    if (parent !== null) nodes[parent].children.push(id);
    events.push({ t: "enter", id });
    if (k === 0) { nodes[id].kind = "base"; val[id] = 0; return { id, v: 0 }; }
    if (cache[k] !== undefined) {
      nodes[id].kind = "hit"; val[id] = cache[k];
      events.push({ t: "hit", id });
      return { id, v: cache[k] };
    }
    nodes[id].kind = "miss";
    let q = -Infinity;
    const terms = [];
    for (let i = 1; i <= k; i++) {
      const c = walk(k - i, depth + 1, id);
      terms.push([i, c.v]);
      q = Math.max(q, P[i] + c.v);
    }
    cache[k] = q;
    val[id] = q;
    events.push({ t: "exit", id, terms, q });
    return { id, v: q };
  };
  walk(RC_N, 0, null);
  const { pos, width, height } = layoutTree(nodes);
  const out = [];
  const vis = new Set();
  const st = {};
  const tbl = {};     // j -> verdi lagret i cachen (kun j = 1…4)
  let computed = 0, lookups = 0;
  const frame = (o) => {
    const { nodesOut, edges } = treeFrame(nodes, pos, vis, st);
    const cells = [];
    for (let j = 1; j <= RC_N; j++) if (tbl[j] !== undefined) cells.push({ r: 0, c: j - 1, v: tbl[j], st: "done", tc: RT_TXT });
    if (o.act !== undefined) cells.push({ r: 0, c: o.act - 1, v: tbl[o.act], st: "act" });
    out.push({
      line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
      counters: [["Utregninger", computed], ["Oppslag i cachen", lookups]],
      tree: { nodesOut, edges, width, height }, cells, hi: o.act !== undefined ? { r: 0, c: o.act - 1 } : undefined
    });
  };
  frame({ line: null, banner: "Cut-Rod(4) med cache: et delproblem som er gjort før, slås opp", what: "Tabellen r[1…4] under treet fylles etter hvert som vi regner ut et delproblem.", vars: [["n", RC_N, "v-n", "n"]] });
  for (const ev of events) {
    const nd = nodes[ev.id];
    if (ev.t === "enter") {
      vis.add(ev.id);
      setActive(st, ev.id);
      if (nd.kind === "base") {
        st[ev.id] = { active: false, val: 0, valLabel: "= 0" };
        frame({ line: null, banner: "Cut-Rod(0): grunntilfelle", what: "Ingen stav igjen. Vi returnerer 0, og det trenger ikke lagres.", vars: [["n", 0, "v-n", "n"]] });
      } else {
        frame({ line: ["1", "2"], banner: `Cut-Rod(${nd.n}): sjekker cachen`, what: "Vi ser om svaret finnes fra før.", vars: [["n", nd.n, "v-n", "n"]] });
      }
    } else if (ev.t === "hit") {
      lookups++;
      setActive(st, ev.id);
      st[ev.id] = { active: false, hit: true, val: val[ev.id], valLabel: "= " + val[ev.id], valCol: DPC.win };
      frame({ line: ["1", "3"], cond: "i cache? Ja", banner: `Cut-Rod(${nd.n}) står i cachen: r[${nd.n}] = ${val[ev.id]}`, what: `Vi slår opp ${val[ev.id]} i stedet for å regne ut på nytt. Alt under dette kallet blir borte.`, vars: [["n", nd.n, "v-n", "n"], ["r[n]", val[ev.id], "v-r", "r"]] });
    } else {
      computed++;
      tbl[nd.n] = ev.q;
      setActive(st, ev.id);
      st[ev.id] = { active: true, val: ev.q, valLabel: "= " + ev.q };
      const parts = ev.terms.map(([i, v]) => `${P[i]} + ${v} = ${P[i] + v}`).join(", ");
      frame({ line: ["2", "3"], cond: "i cache? Nei", banner: `Cut-Rod(${nd.n}) = ${ev.q}, lagres i cachen`, what: `${parts}. Største er ${ev.q}. Vi lagrer r[${nd.n}] = ${ev.q}.`, vars: [["n", nd.n, "v-n", "n"], ["r[n]", ev.q, "v-r", "r"]], act: nd.n });
      st[ev.id].active = false;
    }
  }
  Object.keys(st).forEach(k => { if (st[k]) st[k] = Object.assign({}, st[k], { active: false }); });
  frame({ line: "3", banner: `Ferdig: Cut-Rod(4) = ${tbl[4]}`, what: `${computed} delproblemer regnes ut, og ${lookups} kall slås opp. Uten cache er det 16 kall.`, vars: [["n", RC_N, "v-n", "n"], ["r[n]", tbl[4], "v-r", "r"]] });
  return out;
}
const MEMO_STEPS = colorSteps(memoSteps(), { n: "vn", r: "vr", q: "vq" });

export function SimRodMemo() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" title="Memoisering: Cut-Rod(4) med cache" steps={MEMO_STEPS} codeLines={MEMO_CODE} pseudoPal={MEMO_PAL}
      intro={"Første gang et delproblem kommer, regner vi det ut og lagrer svaret. Neste gang slår vi det opp. Grønne kall er oppslag, og de har ingen barn."}
      varNotes={[["n", "lengden på staven i kallet"], ["r[n]", "lagret svar for lengde n"]]}
      render={st => <React.Fragment><CallTree nodes={st.tree.nodesOut} edges={st.tree.edges} width={st.tree.width} height={st.tree.height} /><DpTable rows={["r[j]"]} cols={["1", "2", "3", "4"]} cells={st.cells} hi={st.hi} top={36} labelW={70} pitch={56} /></React.Fragment>} />
  );
}

// ---------- 3. Bottom-up: fyll tabellen fra venstre, med alle kandidatene ----------
const BU_COLS = ["0", "1", "2", "3", "4"];
const BU_ROWS = ["r[j]", "s[j]"];

function buSteps() {
  const n = RC_N;
  const r = [], s = [];
  const out = [];
  // Cellene som er fylt ut. over: midlertidige celler (aktiv, lest) som erstatter de faste.
  const cellsOf = (over) => {
    const c = [];
    r.forEach((v, j) => { if (v !== undefined) c.push({ r: 0, c: j, v, st: "done", tc: R_TXT }); });
    s.forEach((v, j) => { if (v !== undefined && j > 0) c.push({ r: 1, c: j, v, st: "done", tc: S_TXT }); });
    (over || []).forEach(x => {
      const k = c.findIndex(e => e.r === x.r && e.c === x.c);
      if (k >= 0) c[k] = x; else c.push(x);
    });
    return c;
  };
  let cmp = 0;
  const push = (o) => {
    out.push({ line: o.line, banner: o.banner, what: o.what, cond: o.cond || "", vars: o.vars, counters: [["Sammenligninger", cmp]], cells: cellsOf(o.over), arrows: o.arrows || [], hi: o.hi });
  };
  push({ line: "1", banner: "Tabell for r[0…4], med s[1…4] under", what: "r[j] er beste pris for lengde j. s[j] er første bit i den beste løsningen. s-raden er en utvidelse av CLRS 14.1.", vars: [["n", n, "v-n", "n"]] });
  r[0] = 0;
  push({ line: "2", banner: "r[0] = 0", what: "Ingen stav gir ingen pris. Cellen er ferdig.", vars: [["n", n, "v-n", "n"], ["j", 0, "v-j", "j"]], over: [{ r: 0, c: 0, v: 0, st: "done" }], hi: { r: 0, c: 0 } });
  for (let j = 1; j <= n; j++) {
    push({ line: "3", banner: `j = ${j}: vi beregner r[${j}]`, what: `Vi finner beste pris for en stav av lengde ${j}. Alle celler til venstre er ferdige.`, vars: [["j", j, "v-j", "j"]], over: [{ r: 0, c: j, v: "", st: "act" }], hi: { r: 0, c: j } });
    let q = -Infinity;
    push({ line: "4", banner: "q = −∞", what: `Vi starter lavere enn alle mulige priser for lengde ${j}.`, vars: [["j", j, "v-j", "j"], ["q", "−∞", "v-q", "q"]], over: [{ r: 0, c: j, v: "−∞", st: "act" }], hi: { r: 0, c: j } });
    for (let i = 1; i <= j; i++) {
      const cand = P[i] + r[j - i];
      cmp++;
      const better = cand > q;
      const prevQ = q;
      if (better) { q = cand; s[j] = i; }
      push({
        line: ["5", "6"],
        banner: `q = max(q, p[i] + r[j − i])`,
        what: `i = ${i}: p[${i}] + r[${j - i}] = ${P[i]} + ${r[j - i]} = ${cand}. ` + (better
          ? (prevQ === -Infinity ? `Første kandidat, så q blir ${cand}, og s[${j}] = ${i}.` : `${cand} er større enn ${prevQ}, så q blir ${cand}, og s[${j}] = ${i}.`)
          : `${cand} er ikke større enn q = ${q}, så q og s[${j}] beholdes.`),
        vars: [["j", j, "v-j", "j"], ["i", i, "v-i", "i"], ["q", q, "v-q", "q"]],
        over: [{ r: 0, c: j, v: q, st: "act" }, { r: 0, c: j - i, v: r[j - i], st: "read" }],
        arrows: [{ from: [0, j - i], to: [0, j], col: better ? "win" : "read" }],
        hi: { r: 0, c: j }
      });
    }
    r[j] = q;
    push({ line: "7", banner: `r[${j}] = ${q}`, what: `Beste pris for lengde ${j} er ${q}, med første bit ${s[j]}.`, vars: [["j", j, "v-j", "j"], ["r[j]", q, "v-r", "r"]], over: [{ r: 0, c: j, v: q, st: "done" }], hi: { r: 0, c: j } });
  }
  push({ line: "8", banner: `return r[${n}] = ${r[n]}`, what: `Beste pris for en stav av lengde ${n} er ${r[n]}. Med s-raden kan vi finne kuttene.`, vars: [["n", n, "v-n", "n"], ["r[n]", r[n], "v-r", "r"]], hi: { r: 0, c: n } });
  return { out, r, s };
}
const BU = buSteps();
colorSteps(BU.out, { i: "vi", j: "vj", n: "vn", q: "vq", r: "vr", p: "vp", s: "vd" });
export const BU_R = BU.r, BU_S = BU.s;

export function SimRodBottomUp() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" title="Tabellen r for stav 4 med priser 1, 5, 8, 9" steps={BU.out} codeLines={BU_CODE} pseudoPal={BU_PAL}
      intro={"Vi fyller r fra venstre. Hver celle bruker bare celler til venstre, som allerede er ferdige. Alle kandidatene vises. s-raden husker hvilken første bit som ga den beste prisen."}
      varNotes={[["j", "lengden vi løser nå"], ["i", "første bit vi prøver"], ["q", "beste pris så langt for lengde j"], ["r[j]", "beste pris for lengde j"], ["s[j]", "første bit i den beste løsningen"]]}
      render={st => <DpTable rows={BU_ROWS} cols={BU_COLS} cells={st.cells} arrows={st.arrows} hi={st.hi} top={40} labelW={70} pitch={64} />} />
  );
}

// ---------- 4. Hent ut den optimale oppdelingen: følg s fra n til 0 ----------
function printSteps() {
  const n = RC_N;
  const out = [];
  const cellsOf = (over) => {
    const c = [];
    for (let j = 0; j <= n; j++) {
      c.push({ r: 0, c: j, v: BU_R[j], st: "done", tc: R_TXT });
      if (j > 0) c.push({ r: 1, c: j, v: BU_S[j], st: "done", tc: S_TXT });
    }
    (over || []).forEach(x => {
      const k = c.findIndex(e => e.r === x.r && e.c === x.c);
      if (k >= 0) c[k] = x; else c.push(x);
    });
    return c;
  };
  const printed = [];      // lengder som er skrevet ut
  let rest = n;            // gjenstående lengde
  const rodOf = () => {
    const pieces = rest > 0 ? [...printed, rest] : printed.slice();
    const cutAt = [];
    let acc = 0;
    printed.forEach(p => { acc += p; if (acc < n) cutAt.push(acc); });
    return { pieces, cutAt };
  };
  const push = (o) => {
    out.push({
      line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
      counters: [["Skrevet ut", printed.join(" + ") || "–"], ["Sum", printed.reduce((a, b) => a + P[b], 0)]],
      cells: cellsOf(o.over), arrows: o.arrows || [], hi: o.hi, rod: rodOf()
    });
  };
  push({ line: null, banner: `Start med n = ${n}: s[${n}] = ${BU_S[n]} er første bit`, what: `Den første biten er ${BU_S[n]}. Resten av staven løser vi med s[${n - BU_S[n]}].`, vars: [["n", n, "v-n", "n"]], over: [{ r: 1, c: n, v: BU_S[n], st: "act" }], hi: { r: 1, c: n } });
  let guard = 0;
  while (rest > 0 && guard++ < 10) {
    push({ line: "2", cond: "n > 0? Ja", banner: `n = ${rest} > 0`, what: `Vi har ${rest} igjen av staven, så vi kutter av en bit til.`, vars: [["n", rest, "v-n", "n"]], over: [{ r: 1, c: rest, v: BU_S[rest], st: "read" }], hi: { r: 1, c: rest } });
    const b = BU_S[rest];
    const next = rest - b;
    push({ line: "3", banner: `print s[${rest}] = ${b}`, what: `Den første biten er ${b}, og den gir prisen ${P[b]}. Den skrives ut.`, vars: [["n", rest, "v-n", "n"]], over: [{ r: 1, c: rest, v: BU_S[rest], st: "win" }], hi: { r: 1, c: rest } });
    printed.push(b);
    rest = next;
    push({ line: "4", banner: `n = ${next + b} − ${b} = ${next}`, what: next > 0 ? `Vi har ${next} igjen, og løser det på samme måte.` : "Ingen stav igjen, så løsningen er ferdig.", vars: [["n", next, "v-n", "n"]], over: [{ r: 0, c: next + b, v: BU_R[next + b], st: "done" }], arrows: [{ from: [0, next + b], to: [0, next], col: "ptr" }], hi: { r: 0, c: next } });
  }
  push({ line: "2", banner: `Ferdig: ${printed.join(" + ")} gir ${BU_R[n]}`, what: `n = 0, så løkken stopper. Delene 2 og 2 gir prisen ${P[2]} + ${P[2]} = ${BU_R[n]}, som er den beste løsningen for stav 4.`, vars: [["n", 0, "v-n", "n"]] });
  return out;
}
const PRINT_STEPS = colorSteps(printSteps(), { n: "vn", s: "vd" });

export function SimRodPrint() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" title="Stav 4: kuttene gir 2 + 2" steps={PRINT_STEPS} codeLines={PRINT_CODE} pseudoPal={PRINT_PAL}
      intro={"Vi følger s fra n og til 0. Verdien s[n] er første bit, og resten av staven løser vi på samme måte."}
      varNotes={[["n", "lengden som er igjen av staven"], ["s[n]", "første bit i den beste løsningen for lengde n"]]}
      render={st => <React.Fragment><RodBar pieces={st.rod.pieces} p={P} total={RC_N} cutAt={st.rod.cutAt} /><DpTable rows={BU_ROWS} cols={BU_COLS} cells={st.cells} arrows={st.arrows} hi={st.hi} top={40} labelW={70} pitch={64} /></React.Fragment>} />
  );
}
