// @ts-nocheck
import * as React from "react";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { DpTable, CallTree, RodBar, DPC, colorSteps } from "./lec6-dp-figurer";

// Lokal palett for forelesning 6: pseudokodefarger følger variabelpanelet og tabellene.
export const RC_PAL = { n: "v-n", q: "v-q", "q′": "v-q", p: "v-p", i: "v-i" };
export const MEMO_PAL = { n: "v-n", i: "v-i", r: "v-r", q: "v-q", "q′": "v-q", p: "v-p" };
export const BU_PAL = { i: "v-i", j: "v-j", n: "v-n", q: "v-q", r: "v-r", p: "v-p" };
export const PRINT_PAL = { n: "v-n", r: "v-r", s: "v-d" };
const R_TXT = "#16a34a", S_TXT = "#d97706", RT_TXT = "#16a34a";

// ---------- Stavkapping (forelesning 6, tema 3): simuleringer med samme eksempel ----------
// Eksempel: n = 4 og priser p[1…4] = 1, 5, 8, 9. Beste løsning er 2 + 2 med inntekt 10.
// Pseudokoden er lysarkenes: CUT-ROD (lysark 54–57), FUNC′ (lysark 344–347) og BOTTOM-UP-CUT-ROD (lysark 298–302).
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
// bit = i er lengden på biten som kuttes av i foreldrekallet (linje 5).
function buildTree(N) {
  const nodes = [];
  const rec = (k, depth, parent, bit) => {
    const id = nodes.length;
    nodes.push({ n: k, depth, parent, bit, children: [], rep: false });
    if (parent !== null) nodes[parent].children.push(id);
    for (let i = 1; i <= k; i++) rec(k - i, depth + 1, id, i);
    return id;
  };
  rec(N, 0, null, null);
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
  const PX = 84, PADX = 40, PY = 70, PADY = 26;
  const maxDepth = Math.max(...nodes.map(nd => nd.depth));
  const pos = nodes.map((nd, id) => ({ x: PADX + xs[id] * PX, y: PADY + nd.depth * PY }));
  return { pos, width: PADX * 2 + Math.max(0, leaf - 1) * PX, height: PADY * 2 + maxDepth * PY };
}

// Bygger figuren for ett steg. vis: synlige noder. st: id -> { active, rep, hit, val, valLabel }.
// Tallet i noden (n) har alltid variabelfargen. Aktiv node markeres med en ytre ring, ikke med ny tallfarge.
function treeFrame(nodes, pos, vis, st) {
  const nodesOut = [], edges = [];
  nodes.forEach((nd, id) => {
    if (!vis.has(id)) { nodesOut.push({ show: false }); return; }
    const s = st[id] || {};
    // Kant og bakgrunn viser type kall (gjentatt, oppslag). Aktiv node får en ytre lilla ring i tillegg.
    let style = {};
    if (s.hit) style = { border: "3px solid " + DPC.win, background: DPC.winBg };
    else if (s.rep) style = { border: "3px solid " + DPC.read, background: DPC.readBg };
    else if (s.active) style = { border: "3px solid " + DPC.act, background: DPC.actBg };
    if (s.active) style.boxShadow = "0 0 0 4px " + DPC.act;
    nodesOut.push({ show: true, x: pos[id].x, y: pos[id].y, n: nd.n, style, valLabel: s.valLabel });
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

// 1. Alle kall i rekursjonstreet, med ett steg per kall, per barn som returnerer og per retur.
function recSteps() {
  const nodes = buildTree(RC_N);
  const { pos, width, height } = layoutTree(nodes);
  const seen = {};
  const events = [];
  // Preorden: et kall som har samme n som et tidligere kall, er gjentatt.
  const walk = id => {
    const nd = nodes[id];
    nd.rep = seen[nd.n] === true;
    seen[nd.n] = true;
    events.push({ t: "enter", id });
    if (nd.n === 0) return;
    for (const c of nd.children) {
      walk(c);
      events.push({ t: "cand", id, child: c });
    }
    events.push({ t: "exit", id });
  };
  walk(0);
  const out = [];
  const vis = new Set();
  const st = {};
  const val = {};       // returnert q for fullførte kall
  const run = {};       // løpende q i et kall
  const bestI = {};     // første bit som ga løpende q
  let calls = 0;
  const frame = o => {
    const { nodesOut, edges } = treeFrame(nodes, pos, vis, st);
    const repeats = nodes.filter((nd, id) => vis.has(id) && nd.rep).length;
    const distinct = new Set([...vis].map(id => nodes[id].n)).size;
    out.push({ line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars || [], counters: [["Kall", calls], ["Gjentatte kall", repeats], ["Ulike delproblemer", distinct]], tree: { nodesOut, edges, width, height } });
  };
  frame({ line: null, banner: "Cut-Rod(4): hver node er ett kall", what: "Tallet i noden er n, lengden på staven kallet skal kutte. Vi går fra venstre mot høyre, og starter med det første kallet.", vars: [["n", RC_N, "v-n", "n"]] });
  for (const ev of events) {
    const nd = nodes[ev.id];
    if (ev.t === "enter") {
      vis.add(ev.id); calls++;
      setActive(st, ev.id);
      const rep = nd.rep ? " Samme n er regnet ut før. Uten lagring regnes det ut på nytt." : "";
      if (nd.parent === null) {
        frame({ line: ["1", "3", "4"], banner: "Kall 1: Cut-Rod(n = 4)", what: "Dette er kallet vi starter med. Linje 1 sjekker n = 0, og linje 3 setter q = −∞. Linje 4 prøver så alle første biter i = 1 … 4.", vars: [["n", RC_N, "v-n", "n"], ["q", "−∞", "v-q", "q"]] });
      } else if (nd.n === 0) {
        val[ev.id] = 0;
        st[ev.id] = Object.assign({}, st[ev.id], { valLabel: "q = 0" });
        frame({ line: ["1", "2"], banner: "Cut-Rod(n = 0) returnerer q = 0", what: `Linje 5 i Cut-Rod(n = ${nodes[nd.parent].n}) lager dette kallet med i = ${nd.bit}. Ingen stav er igjen, så linje 2 returnerer 0.`, vars: [["n", 0, "v-n", "n"], ["q", 0, "v-q", "q"]] });
        st[ev.id] = Object.assign({}, st[ev.id], { active: false });
      } else {
        frame({ line: ["1", "3", "4", "5"], banner: `Kall: Cut-Rod(n = ${nd.n})`, what: `Linje 5 i Cut-Rod(n = ${nodes[nd.parent].n}) lager dette kallet med i = ${nd.bit}, så n = ${nodes[nd.parent].n} − ${nd.bit} = ${nd.n}. Kallet prøver selv alle biter 1 … ${nd.n}.` + rep, vars: [["n", nd.n, "v-n", "n"], ["i", nd.bit, "v-i", "i"], ["q", "−∞", "v-q", "q"]] });
      }
    } else if (ev.t === "cand") {
      const parent = nodes[ev.id], child = nodes[ev.child];
      setActive(st, ev.id);
      const bit = child.bit, v = val[ev.child];
      const cand = P[bit] + v;
      const prev = run[ev.id];
      const better = prev === undefined || cand > prev;
      const next = better ? cand : prev;
      run[ev.id] = next;
      if (better) bestI[ev.id] = bit;
      st[ev.id] = Object.assign({}, st[ev.id], { valLabel: "q = " + next });
      frame({ line: ["5", "6"], banner: `i = ${bit}: q′ = p[${bit}] + Cut-Rod(n = ${child.n}) = ${P[bit]} + ${v} = ${cand}`, what: `q = max{q, q′} = max{${prev === undefined ? "−∞" : prev}, ${cand}} = ${next}. ` + (better ? "Ny beste pris for dette kallet." : "Ikke bedre, så q beholdes."), vars: [["n", parent.n, "v-n", "n"], ["i", bit, "v-i", "i"], ["q", next, "v-q", "q"], ["q′", cand, "v-q", "q"]] });
      st[ev.id] = Object.assign({}, st[ev.id], { active: false });
    } else {
      // Exit: alle biter er prøvd. q returneres til kallet over.
      setActive(st, ev.id);
      const q = run[ev.id];
      val[ev.id] = q;
      st[ev.id] = Object.assign({}, st[ev.id], { valLabel: "q = " + q });
      const root = ev.id === 0;
      frame({ line: ["7"], banner: `Cut-Rod(n = ${nd.n}) returnerer q = ${q}`, what: `Alle biter er prøvd. Beste pris er ${q}, med første bit i = ${bestI[ev.id]}. ` + (root ? "Dette er svaret for hele staven." : "Verdien sendes opp til kallet som laget dette kallet, der den brukes i q′."), vars: [["n", nd.n, "v-n", "n"], ["q", q, "v-q", "q"]] });
      st[ev.id] = Object.assign({}, st[ev.id], { active: false });
    }
  }
  Object.keys(st).forEach(k => { if (st[k]) st[k] = Object.assign({}, st[k], { active: false }); });
  frame({ line: ["7"], banner: `Ferdig: Cut-Rod(4) = ${val[0]}`, what: `Treet har ${calls} kall, men bare 5 ulike delproblemer (n = 0 … 4). Derfor kan vi spare arbeid ved å lagre svarene.`, vars: [["n", RC_N, "v-n", "n"], ["q", val[0], "v-q", "q"]] });
  return out;
}
const REC_STEPS = colorSteps(recSteps(), { n: "vn", i: "vi", q: "vq", "q′": "vq", p: "vp" });

export function SimRodRecursion() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="Cut-Rod(4): rekursjonstreet" steps={REC_STEPS} codeLines={RC_CODE} pseudoPal={RC_PAL}
      intro={"Hver node er ett kall til CUT-ROD. Tallet i noden er n, lengden på staven kallet skal kutte. Tallet til høyre er q, den beste prisen kallet finner. Et kall prøver alle første biter i = 1 … n og kaller seg selv på resten n − i (linje 5). Oransje node: samme n er regnet ut før."}
      varNotes={[["n", "lengden på staven i kallet (tallet i noden)"], ["i", "lengden på første bit (linje 4)"], ["q", "beste pris så langt i kallet (linje 3 og 6)"], ["q′", "pris for bit i pluss beste pris for resten (linje 5)"], ["p[i]", "prisen for en bit av lengde i: 1, 5, 8, 9"]]}
      render={st => <CallTree nodes={st.tree.nodesOut} edges={st.tree.edges} width={st.tree.width} height={st.tree.height} />} />
  );
}

// 2. Memoisering: samme kall, men et delproblem som er i cachen slås opp i stedet for å regnes ut på nytt.
function memoSteps() {
  const nodes = [];
  const events = [];
  const cache = {};
  const val = {};
  const run = {};
  // Preorden. Cachen oppdateres når et kall er ferdig, slik at senere søsken kan slå opp.
  const walk = (k, depth, parent, bit) => {
    const id = nodes.length;
    nodes.push({ n: k, depth, parent, bit, children: [], kind: "" });
    if (parent !== null) nodes[parent].children.push(id);
    events.push({ t: "enter", id });
    if (k === 0) { nodes[id].kind = "base"; val[id] = 0; events.push({ t: "leaf", id }); return id; }
    if (cache[k] !== undefined) { nodes[id].kind = "hit"; val[id] = cache[k]; events.push({ t: "hit", id }); return id; }
    nodes[id].kind = "miss";
    let q = -Infinity;
    for (let i = 1; i <= k; i++) {
      const c = walk(k - i, depth + 1, id, i);
      events.push({ t: "cand", id, child: c });
      q = Math.max(q, P[i] + val[c]);
    }
    val[id] = q;
    cache[k] = q;
    events.push({ t: "exit", id });
    return id;
  };
  walk(RC_N, 0, null, null);
  const { pos, width, height } = layoutTree(nodes);
  const out = [];
  const vis = new Set();
  const st = {};
  const tbl = {};
  let computed = 0, lookups = 0;
  const frame = o => {
    const { nodesOut, edges } = treeFrame(nodes, pos, vis, st);
    const cells = [];
    for (let j = 1; j <= RC_N; j++) if (tbl[j] !== undefined) cells.push({ r: 0, c: j - 1, v: tbl[j], st: "done", tc: "#16a34a" });
    if (o.act !== undefined) cells.push({ r: 0, c: o.act - 1, v: tbl[o.act], st: "act", tc: "#16a34a" });
    out.push({
      line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars || [],
      counters: [["Utregninger", computed], ["Oppslag i cachen", lookups]],
      tree: { nodesOut, edges, width, height }, cells, hi: o.act !== undefined ? { r: 0, c: o.act - 1 } : undefined
    });
  };
  frame({ line: null, banner: "Cut-Rod(4) med cache", what: "Første gang et n kommer, regner vi det ut og lagrer r[n] under treet. Neste gang det kommer, slår vi opp i stedet (grønn node).", vars: [["n", RC_N, "v-n", "n"]] });
  for (const ev of events) {
    const nd = nodes[ev.id];
    if (ev.t === "enter") {
      vis.add(ev.id);
      setActive(st, ev.id);
      if (nd.parent === null) {
        frame({ line: ["1", "2"], banner: "Kall 1: Cut-Rod(n = 4)", what: "Er n = 4 i cachen? Nei. Da regner vi det ut. Kallene under er nye delproblemer.", vars: [["n", RC_N, "v-n", "n"]] });
      } else if (nd.kind === "base") {
        st[ev.id] = { active: false, valLabel: "q = 0" };
        frame({ line: null, banner: "Cut-Rod(n = 0) returnerer q = 0", what: `Linje 5 i det forrige kallet lager dette kallet med i = ${nd.bit}. Grunntilfelle: ingen stav igjen, så svaret er 0. Dette trenger ikke lagres.`, vars: [["n", 0, "v-n", "n"]] });
      } else if (nd.kind === "hit") {
        // Treffet vises i hit-steget under, der svaret er «Ja». Her ville vi ellers vist «Nei» først.
      } else {
        frame({ line: ["1", "2"], banner: `Kall: Cut-Rod(n = ${nd.n})`, what: `Er n = ${nd.n} i cachen? Nei. Da regner vi det ut, og kallene under er nye delproblemer.`, vars: [["n", nd.n, "v-n", "n"]] });
      }
    } else if (ev.t === "hit") {
      lookups++;
      setActive(st, ev.id);
      st[ev.id] = { active: false, hit: true, valLabel: "q = " + val[ev.id] };
      frame({ line: ["1", "3"], cond: "i cache? Ja", banner: `Kall: Cut-Rod(n = ${nd.n}) returnerer q = ${val[ev.id]}`, what: `Er n = ${nd.n} i cachen? Ja, r[${nd.n}] = ${val[ev.id]}. Vi slår opp verdien i stedet for å regne den ut. Kallene under dette blir borte.`, vars: [["n", nd.n, "v-n", "n"], ["r[n]", val[ev.id], "v-r", "r"]] });
    } else if (ev.t === "leaf") {
      // grunntilfelle: vises i enter-steget
    } else if (ev.t === "cand") {
      const parent = nodes[ev.id], child = nodes[ev.child];
      setActive(st, ev.id);
      const bit = nodes[ev.child].bit, v = val[ev.child];
      const cand = P[bit] + v;
      const prev = run[ev.id];
      const better = prev === undefined || cand > prev;
      const next = better ? cand : prev;
      run[ev.id] = next;
      st[ev.id] = Object.assign({}, st[ev.id], { valLabel: "q = " + next });
      frame({ line: null, banner: `i = ${bit}: q′ = p[${bit}] + Cut-Rod(n = ${child.n}) = ${P[bit]} + ${v} = ${cand}`, what: `q = max{q, q′} = max{${prev === undefined ? "−∞" : prev}, ${cand}} = ${next}. ` + (better ? "Ny beste pris for dette kallet." : "Ikke bedre, så q beholdes."), vars: [["n", parent.n, "v-n", "n"], ["i", bit, "v-i", "i"], ["q", next, "v-q", "q"], ["q′", cand, "v-q", "q"]] });
      st[ev.id] = Object.assign({}, st[ev.id], { active: false });
    } else {
      computed++;
      tbl[nd.n] = val[ev.id];
      setActive(st, ev.id);
      st[ev.id] = { active: true, valLabel: "q = " + val[ev.id] };
      frame({ line: ["2", "3"], banner: `Cut-Rod(n = ${nd.n}) returnerer q = ${val[ev.id]}`, what: `Alle biter er prøvd. Beste pris er ${val[ev.id]}. Lagres som r[${nd.n}] = ${val[ev.id]} (linje 2–3 i FUNC′), så neste kall med n = ${nd.n} kan slå det opp.`, vars: [["n", nd.n, "v-n", "n"], ["r[n]", val[ev.id], "v-r", "r"]], act: nd.n });
      st[ev.id] = Object.assign({}, st[ev.id], { active: false });
    }
  }
  Object.keys(st).forEach(k => { if (st[k]) st[k] = Object.assign({}, st[k], { active: false }); });
  frame({ line: "3", banner: `Ferdig: Cut-Rod(4) = ${tbl[4]}`, what: `${computed} delproblemer regnes ut, og ${lookups} kall slås opp. Uten cache er det 16 kall.`, vars: [["n", RC_N, "v-n", "n"], ["r[n]", tbl[4], "v-r", "r"]] });
  return out;
}
const MEMO_STEPS = colorSteps(memoSteps(), { n: "vn", i: "vi", r: "vr", q: "vq", "q′": "vq", p: "vp" });

export function SimRodMemo() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="Memoisering: Cut-Rod(4) med cache" steps={MEMO_STEPS} codeLines={MEMO_CODE} pseudoPal={MEMO_PAL}
      intro={"Samme kall som i rekursjonstreet. Første gang et n kommer, regnes det ut og lagres i r[n]. Neste gang slår vi det opp, og den grønne noden har ingen barn. Kallene som regnes ut, er de samme som i forrige figur, men færre."}
      varNotes={[["n", "lengden på staven i kallet (tallet i noden)"], ["i", "lengden på første bit (linje 5)"], ["q", "beste pris så langt i kallet"], ["q′", "pris for bit i pluss beste pris for resten"], ["r[n]", "lagret svar for lengde n"]]}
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
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="Tabellen r for stav 4 med priser 1, 5, 8, 9" steps={BU.out} codeLines={BU_CODE} pseudoPal={BU_PAL}
      intro={"Vi fyller r fra venstre. Hver celle bruker bare celler til venstre, som allerede er ferdige. Alle kandidatene vises. s-raden husker hvilken første bit som ga den beste prisen."}
      varNotes={[["n", "lengden på hele staven"], ["j", "lengden vi løser nå"], ["i", "første bit vi prøver"], ["q", "beste pris så langt for lengde j"], ["r[j]", "beste pris for lengde j"], ["s[j]", "første bit i den beste løsningen"]]}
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
  push({ line: null, banner: `Start med n = ${n}: s[${n}] = ${BU_S[n]} er første bit`, what: `Øverst er hele staven uten kutt. Den er verdt ${P[n]}, men ved å kutte får vi mer. Den første biten er ${BU_S[n]}, og resten av staven løser vi med s[${n - BU_S[n]}].`, vars: [["n", n, "v-n", "n"]], over: [{ r: 1, c: n, v: BU_S[n], st: "act" }], hi: { r: 1, c: n } });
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
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="Stav 4: kuttene gir 2 + 2" steps={PRINT_STEPS} codeLines={PRINT_CODE} pseudoPal={PRINT_PAL}
      intro={"Vi følger s fra n og til 0. Verdien s[n] er første bit, og resten av staven løser vi på samme måte."}
      varNotes={[["n", "lengden som er igjen av staven"], ["s[n]", "første bit i den beste løsningen for lengde n"]]}
      render={st => <React.Fragment><RodBar pieces={st.rod.pieces} p={P} total={RC_N} cutAt={st.rod.cutAt} /><DpTable rows={BU_ROWS} cols={BU_COLS} cells={st.cells} arrows={st.arrows} hi={st.hi} top={40} labelW={70} pitch={64} /></React.Fragment>} />
  );
}
