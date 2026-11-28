// @ts-nocheck
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-farger";

// ---------- Forelesning 8: traversering med pseudokoden fra lysarkene (forelesn08_kort) ----------
// BFS: trykt 866–868 (PDF 210–212). DFS(G) og DFS-Visit: trykt 352–354 (PDF 92–93).
// Topological-Sort: trykt 521–525 (PDF 124–127). Strongly-Conn-Comp: trykt 575 (PDF 161). Print-Path: trykt 913–915 (PDF 218–220).
// Eksempelgrafene er hentet fra lysarkene der det går (lysark 130 og 161), og ellers fra CLRS-grafene for BFS og DFS.

const EK_FWD = "#0891b2";   // forover-kant: cyan
const EK_CROSS = "#65a30d"; // kryss-kant: lime
const EK_CUR = "#111827";   // kanten vi sjekker nå: mørk og tykk, så den ikke forveksles med grå noder (amber)

// Fargene betyr det samme i alle simuleringene i forelesningen:
// hvit = ikke oppdaget, gul = oppdaget og ikke ferdig (i kø eller på stakken), grønn = ferdig.
export const NODE_LEG = [["#94a3b8", "hvit: ikke oppdaget"], [CL.cur, "grå: oppdaget, ikke ferdig"], [CL.ok, "svart: ferdig"], [CL.ptr, "ring: noden vi behandler nå"]];
// Kantfarger: trekant, bakover, forover og kryss er fire ulike farger, og ingen av dem er rosa (rosa er n).
export const EDGE_LEG = [[CL.blu, "trekant (π-kant)"], [CL.bad, "bakoverkant"], [EK_FWD, "forover-kant"], [EK_CROSS, "kryss-kant"], [EK_CUR, "kant vi sjekker nå"]];
const EK = { tree: CL.blu, back: CL.bad, fwd: EK_FWD, cross: EK_CROSS, cur: EK_CUR, plain: "#94a3b8" };
const KIND_NAME = { tree: "trekant", back: "bakoverkant", fwd: "forover-kant", cross: "kryss-kant" };
const COMP_COL = ["#2563eb", "#16a34a", "#db2777", "#ea580c", "#0d9488", "#7c3aed", "#ca8a04", "#64748b"];

// ---------- Tegning ----------
export function Graph({ nodes, edges, W, H, directed, radius }) {
  const R = radius || 20;
  const P = {};
  nodes.forEach(n => { P[n.id] = n; });
  const rev = new Set(edges.map(e => e.u + ">" + e.v));
  const seg = (a, b, off) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    return { x1: a.x + ux * R + nx, y1: a.y + uy * R + ny, x2: b.x - ux * (R + 5) + nx, y2: b.y - uy * (R + 5) + ny };
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W + 20, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Graf">
      <defs>
        <marker id="gr-arr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#334155" /></marker>
      </defs>
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const col = EK[e.kind] || EK.plain;
        const w = e.kind === "cur" ? 4 : e.kind === "plain" ? 1.6 : 3;
        if (e.u === e.v) {
          return <path key={i} d={`M${a.x + 14},${a.y - 14} C${a.x + 58},${a.y - 58} ${a.x + 58},${a.y + 22} ${a.x + 14},${a.y + 14}`} fill="none" stroke={col} strokeWidth={w} markerEnd={directed ? "url(#gr-arr)" : undefined} />;
        }
        const off = directed && rev.has(e.v + ">" + e.u) ? 7 : 0;
        const s = seg(a, b, off);
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={col} strokeWidth={w} markerEnd={directed ? "url(#gr-arr)" : undefined} />;
      })}
      {nodes.map(n => (
        <g key={n.id}>
          {n.tag && <text x={n.x} y={n.y - R - 8} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f9488">{n.tag}</text>}
          {n.ring && <circle cx={n.x} cy={n.y} r={R + 6} fill="none" stroke={CL.ptr} strokeWidth={3} strokeDasharray="5 3" />}
          <circle cx={n.x} cy={n.y} r={R} fill={n.fill || "#ffffff"} stroke={n.stroke || "#94a3b8"} strokeWidth={2.5} />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={String(n.label).length > 4 ? 11 : 16} fontWeight="800" fill="#0f172a">{n.label}</text>
          {n.sub && <text x={n.x} y={n.y + R + 15} textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" stroke="#ffffff" strokeWidth="5" paintOrder="stroke">{n.sub}</text>}
        </g>
      ))}
    </svg>
  );
}

export function Chips({ title, items, empty }) {
  return (
    <div style={{ margin: "6px 0", minHeight: 30 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)", marginBottom: 3 }}>{title}</div>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {items && items.length ? items.map((x, i) => (
          <span key={i} style={{ border: "2px solid " + CL.cur, borderRadius: 8, padding: "1px 8px", fontWeight: 800 }}>{x}</span>
        )) : <span className="muted small">{empty || "tom"}</span>}
      </div>
    </div>
  );
}

export function NodeTable({ ids, rows, compact }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: compact ? 13 : 14, marginTop: 2 }}>
        <thead><tr><th></th>{ids.map(v => <th key={v}>{v}</th>)}</tr></thead>
        <tbody>{rows.map((r, k) => <tr key={k}><th>{r[0]}</th>{ids.map(v => <td key={v} style={{ textAlign: "center" }}>{r[1](v)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

// Variabelfarger for forelesning 8 (klasse i posisjon 4 i vars). Samme farge som i teksten: u sky, v indigo, Q oransje, d gul-oransje, f brun, π fiolett, time skifer.
const VV = (name, val, cls) => [name, val, null, null, cls];

// ---------- BFS (CLRS-grafen, ikke-rettet) ----------
export const BFS_V = ["r", "s", "t", "u", "v", "w", "x", "y"];
export const BFS_ADJ = { s: ["r", "w"], r: ["s", "v"], w: ["s", "t", "x"], t: ["w", "x", "u"], x: ["w", "t", "u", "y"], v: ["r"], u: ["t", "x", "y"], y: ["x", "u"] };
// Plassene er komprimert vertikalt, så figuren er lav nok til at tabellen under den får plass på desktop.
export const BFS_POS = { r: [110, 40], v: [220, 40], s: [40, 100], w: [150, 100], t: [260, 100], x: [150, 161], u: [260, 161], y: [260, 221] };
export const BFS_EDGES = [["s", "r"], ["s", "w"], ["r", "v"], ["w", "t"], ["w", "x"], ["t", "x"], ["t", "u"], ["x", "u"], ["x", "y"], ["u", "y"]];
export const BFS_CODE = [
  { hdr: true, t: "BFS(G, s)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V − {s}" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.d = ∞" },
  { n: "4", ln: 4, t: "  u.π = NIL" },
  { n: "5", ln: 5, t: "s.color = gray" },
  { n: "6", ln: 6, t: "s.d = 0" },
  { n: "7", ln: 7, t: "s.π = NIL" },
  { n: "8", ln: 8, t: "Q = ∅" },
  { n: "9", ln: 9, t: "Enqueue(Q, s)" },
  { n: "10", ln: 10, t: "while Q ≠ ∅" },
  { n: "11", ln: 11, t: "  u = Dequeue(Q)" },
  { n: "12", ln: 12, t: "  for each v ∈ G.Adj[u]" },
  { n: "13", ln: 13, t: "    if v.color == white" },
  { n: "14", ln: 14, t: "      v.color = gray" },
  { n: "15", ln: 15, t: "      v.d = u.d + 1" },
  { n: "16", ln: 16, t: "      v.π = u" },
  { n: "17", ln: 17, t: "      Enqueue(Q, v)" },
  { n: "18", ln: 18, t: "  u.color = black" }
];

export function bfsSteps() {
  const out = [], S = "s";
  const color = {}, d = {}, pi = {};
  let Q = [], cur = null, hi = null, checked = 0;
  const snap = o => {
    out.push({
      line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "", nxt: o.nxt || [],
      vars: [VV("u", cur || "–", "c-u8"), VV("v", hi ? hi[1] : "–", "c-v8"), VV("Q", Q.length ? Q.join(" ") : "∅", "c-q8")],
      counters: [["Kanter sjekket", checked]],
      view: { color: { ...color }, d: { ...d }, pi: { ...pi }, Q: [...Q], cur, hi }
    });
  };
  snap({ banner: "Startnoden s er gitt. Alle andre noder er ubesøkte.", what: "BFS starter i s. Den besøker først alle nodene ett steg unna, så de to steg unna, og så videre.", why: "Køen Q er FIFO: først inn, først ut." });
  for (const u of BFS_V) {
    if (u === S) continue;
    color[u] = "white"; d[u] = "∞"; pi[u] = "NIL";
    snap({ line: ["1", "2", "3", "4"], banner: `u = ${u}: hvit, d = ∞, π = NIL`, what: "Initialiseringen gjelder alle nodene unntatt s." });
  }
  color[S] = "gray";
  snap({ line: "5", banner: `s: grå`, what: "s er oppdaget, men ikke besøkt." });
  d[S] = 0;
  snap({ line: "6", banner: "s.d = 0", what: "Avstanden fra s til s er 0." });
  pi[S] = "NIL";
  snap({ line: "7", banner: "s.π = NIL", what: "Startnoden har aldri noen forgjenger." });
  Q = [];
  snap({ line: "8", banner: "Q = ∅", what: "Køen starter tom." });
  Q = [S];
  snap({ line: "9", banner: `Enqueue(Q, s): Q = ${Q.join(" ")}`, what: "Vi skriver opp startnoden på huskelisten." });
  while (Q.length) {
    snap({ line: "10", banner: `Q ≠ ∅: Q = ${Q.join(" ")}`, cond: "Q ≠ ∅? Ja", nxt: [{ n: "11", c: "ja", tag: "sant → ta ut" }], what: "Så lenge vi har oppdagede, ubesøkte noder." });
    cur = Q.shift();
    snap({ line: "11", banner: `u = Dequeue(Q) = ${cur}`, what: `${cur} er først i køen, så den ble oppdaget tidligst. Den besøkes nå.` });
    for (const v of BFS_ADJ[cur]) {
      hi = [cur, v]; checked++;
      snap({ line: "12", banner: `v = ${v}: nabo til ${cur}`, what: `Vi sjekker om ${v} er oppdaget.` });
      if (color[v] === "white") {
        snap({ line: "13", banner: `${v}.color = white? Ja`, cond: `${v} er hvit? Ja`, nxt: [{ n: "14", c: "ja", tag: "sant → oppdag" }], what: `${v} er ikke oppdaget ennå.` });
        color[v] = "gray"; d[v] = d[cur] + 1; pi[v] = cur; Q.push(v);
        snap({ line: ["14", "15", "16", "17"], banner: `${v}: grå, d = ${d[v]}, π = ${cur}, Enqueue`, what: `${v} legges bakerst i køen. Avstanden er ett steg mer enn ${cur}, og forgjengeren er ${cur}.`, why: "Kanten fra forgjengeren er med i BFS-treet." });
      } else {
        snap({ line: "13", banner: `${v}.color = white? Nei`, nxt: [{ n: "12", c: "nei", tag: "usant → neste nabo" }], what: `${v} er ${color[v] === "gray" ? "grå" : "svart"}, altså allerede oppdaget. Vi gjør ingenting.` });
      }
    }
    hi = null;
    color[cur] = "black";
    snap({ line: "18", banner: `${cur} er ferdig: svart`, what: `Alle naboene til ${cur} er sjekket.` });
    cur = null;
  }
  snap({ line: null, banner: "Q = ∅: alle noder som kan nås fra s er besøkt", what: "Avstandene fra s er d = 0 for s, 1 for r og w, 2 for v, t og x, og 3 for u og y." });
  return out;
}
export const BFS_STEPS = bfsSteps();

export function BfsView({ view }) {
  const nodes = BFS_V.map(v => ({
    id: v, x: BFS_POS[v][0], y: BFS_POS[v][1], label: v, tag: v === "s" ? "start" : undefined,
    fill: view.color[v] === "gray" ? "#fef3c7" : view.color[v] === "black" ? "#dcfce7" : "#ffffff",
    stroke: view.color[v] === "gray" ? CL.cur : view.color[v] === "black" ? CL.ok : "#94a3b8",
    ring: view.cur === v, sub: view.d[v] !== undefined ? `d=${view.d[v]}` : ""
  }));
  const edges = BFS_EDGES.map(([a, b]) => {
    const isHi = view.hi && ((view.hi[0] === a && view.hi[1] === b) || (view.hi[0] === b && view.hi[1] === a));
    const isTree = view.pi[b] === a || view.pi[a] === b;
    return { u: a, v: b, kind: isHi ? "cur" : isTree ? "tree" : "plain" };
  });
  return (
    <div>
      <Graph nodes={nodes} edges={edges} W={300} H={250} directed={false} />
      <Chips title="Kø Q (FIFO: først inn, først ut)" items={view.Q} empty="Q er tom" />
      <NodeTable ids={BFS_V} rows={[["d", v => (view.d[v] !== undefined ? view.d[v] : "∞")], ["π", v => (view.pi[v] !== undefined ? view.pi[v] : "–")]]} compact />
    </div>
  );
}

export function SimBFS() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight dense title="BFS: bredde-først-søk fra s (CLRS-grafen)" steps={BFS_STEPS} codeLines={BFS_CODE}
      legend={[...NODE_LEG.slice(0, 3), ...EDGE_LEG.filter(x => x[0] === CL.blu || x[0] === CL.cur)]}
      intro={"BFS besøker nodene nivå for nivå. Køen er FIFO, så den eldste oppdagede noden behandles først. d er avstanden fra s, og π peker tilbake til forgjengeren."}
      varNotesCols varNotes={[["[[u8:u]]", "noden vi behandler nå"], ["[[v8:v]]", "nabo vi sjekker"], ["[[d8:d]]", "avstand fra s (antall kanter)"], ["[[pi8:π]]", "forgjenger i BFS-treet"]]}
      render={st => <BfsView view={st.view} />} />
  );
}

// ---------- DFS (CLRS-grafen, rettet). Brukes også av topologisk sortering og SCC ----------
export const DFS_V = ["u", "v", "w", "x", "y", "z"];
export const DFS_ADJ = { u: ["v", "x"], v: ["y"], w: ["y", "z"], x: ["v"], y: ["x"], z: ["z"] };
export const DFS_POS = { u: [60, 50], v: [200, 50], x: [60, 125], y: [200, 125], w: [340, 125], z: [340, 195] };
export const DFS_EDGES = [["u", "v"], ["u", "x"], ["v", "y"], ["w", "y"], ["w", "z"], ["x", "v"], ["y", "x"], ["z", "z"]];

export const DFS_CODE = [
  { hdr: true, t: "DFS(G)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.π = nil" },
  { n: "4", ln: 4, t: "time = 0" },
  { n: "5", ln: 5, t: "for each vertex u ∈ G.V" },
  { n: "6", ln: 6, t: "  if u.color == white" },
  { n: "7", ln: 7, t: "    DFS-Visit(G, u)" },
  { hdr: true, t: "DFS-Visit(G, u)" },
  { n: "V1", ln: 1, t: "time = time + 1" },
  { n: "V2", ln: 2, t: "u.d = time" },
  { n: "V3", ln: 3, t: "u.color = gray" },
  { n: "V4", ln: 4, t: "for each v ∈ G.Adj[u]" },
  { n: "V5", ln: 5, t: "  if v.color == white" },
  { n: "V6", ln: 6, t: "    v.π = u" },
  { n: "V7", ln: 7, t: "    DFS-Visit(G, v)" },
  { n: "V8", ln: 8, t: "time = time + 1" },
  { n: "V9", ln: 9, t: "u.f = time" },
  { n: "V10", ln: 10, t: "u.color = black" }
];

const KIND_TEXT = {
  tree: (u, v) => `${v} er hvit, så vi går dit. Kanten ${u} → ${v} blir en trekant i DFS-skogen.`,
  back: (u, v) => `${v} er grå: den ligger på kallstakken, så ${v} er en forfar til ${u}. Kanten ${u} → ${v} er en bakoverkant, og den lager en sykel.`,
  fwd: (u, v) => `${v} er svart, og d[${v}] > d[${u}]: ${v} er en etterkommer av ${u}. Kanten er en forover-kant.`,
  cross: (u, v) => `${v} er svart, og d[${v}] < d[${u}]: ${v} ble ferdig i en annen gren. Kanten er en kryss-kant.`
};

// Felles motor for DFS(G): brukes av DFS, topologisk sortering og SCC.
// ctx: out, color, d, f, pi, time, kinds, stack, list (topo), comp (SCC), u, v, hi, cnt, topo, newComp()
export function dfsRun(ctx, V, adj, outerLines, outerTop) {
  const snap = o => {
    ctx.out.push({
      line: o.line, banner: o.banner || "", what: o.what || "", why: o.why || "", cond: o.cond || "", nxt: o.nxt || [],
      vars: [VV("time", ctx.time, "c-t8"), VV("u", ctx.u || "–", "c-u8"), VV("v", ctx.v || "–", "c-v8")],
      counters: [["Kallstakk", ctx.stack.length], ["Kanter sjekket", ctx.cnt]],
      view: { color: { ...ctx.color }, d: { ...ctx.d }, f: { ...ctx.f }, pi: { ...ctx.pi }, kinds: { ...ctx.kinds }, stack: [...ctx.stack], list: ctx.list ? [...ctx.list] : null, comp: { ...ctx.comp }, hi: ctx.hi ? [...ctx.hi] : null, cur: ctx.u || null, gt: !!ctx.gt, top: ctx.top || null }
    });
  };
  const visit = u => {
    ctx.stack.push(u); ctx.u = u; ctx.v = null; ctx.hi = null;
    ctx.time += 1; ctx.d[u] = ctx.time; ctx.color[u] = "gray";
    if (ctx.compNo !== undefined) ctx.comp[u] = ctx.compNo;
    snap({ line: ["V1", "V2", "V3"], banner: `DFS-Visit(${u}): d[${u}] = ${ctx.time}, ${u} er grå`, what: `${u} er oppdaget nå, og får starttid ${ctx.time}. Den er ikke ferdig ennå.`, why: "Grå noder er på kallstakken." });
    for (const v of adj[u]) {
      ctx.hi = [u, v]; ctx.v = v; ctx.cnt++;
      if (ctx.color[v] === "white") {
        snap({ line: ["V4", "V5"], banner: `Nabo ${v}: ${v} er hvit? Ja`, cond: `${v} er hvit? Ja`, nxt: [{ n: "V6", c: "ja", tag: "sant → trekant" }], what: `${v} er ikke oppdaget ennå. Vi går videre dit.` });
        ctx.pi[v] = u; ctx.kinds[u + ">" + v] = "tree";
        snap({ line: ["V6", "V7"], banner: `${v}.π = ${u}, DFS-Visit(${v})`, what: `${u} er forgjengeren til ${v} i DFS-skogen. Vi kaller DFS-Visit på ${v} før vi fortsetter med naboene til ${u}.`, why: "Rekursjon: kallet på v er ferdig før vi går tilbake til u." });
        visit(v);
        ctx.u = u; ctx.v = v; ctx.hi = [u, v];
      } else {
        const kind = ctx.color[v] === "gray" ? "back" : ctx.d[v] > ctx.d[u] ? "fwd" : "cross";
        ctx.kinds[u + ">" + v] = kind;
        snap({ line: ["V4", "V5"], banner: `Nabo ${v}: ${v} er ${ctx.color[v] === "gray" ? "grå" : "svart"}, altså ${KIND_NAME[kind]}`, nxt: [{ n: "V4", c: "nei", tag: "usant → neste nabo" }], what: KIND_TEXT[kind](u, v) });
      }
    }
    ctx.hi = null; ctx.v = null;
    ctx.time += 1; ctx.f[u] = ctx.time; ctx.color[u] = "black";
    snap({ line: ["V8", "V9", "V10"], banner: `${u} er ferdig: f[${u}] = ${ctx.time}, ${u} er svart`, what: `Alle naboene til ${u} er sjekket. Sluttiden er ${ctx.time}.`, why: "Intervallet [d, f] er alt vi trenger for å si hvem som er etterkommere av hvem." });
    if (ctx.topo) {
      ctx.list.unshift(u);
      snap({ line: ["V9", "T2"], banner: `Sett ${u} først i listen`, what: `Listen er nå: ${ctx.list.join(" → ")}.`, why: "Noden som blir ferdig sist, kommer først. Derfor er listen sortert etter synkende f." });
    }
    ctx.stack.pop(); ctx.u = ctx.stack[ctx.stack.length - 1] || null; ctx.v = null;
  };
  // DFS(G): initialisering og hovedløkke
  for (const u of V) { ctx.color[u] = "white"; ctx.pi[u] = "NIL"; ctx.kinds = ctx.kinds || {}; }
  ctx.time = 0;
  snap({ line: outerTop ? [outerTop, "1", "2", "3"] : ["1", "2", "3"], banner: "DFS(G): alle noder hvite, π = NIL", what: "Initialiseringen setter alle noder til hvit og alle forgjengere til NIL." });
  snap({ line: "4", banner: "time = 0", what: "Klokken starter på null." });
  for (const u of V) {
    if (ctx.color[u] === "white") {
      if (ctx.newComp) ctx.newComp(u);
      snap({ line: ["5", "6", "7"], banner: `${u} er hvit: DFS-Visit(${u})`, cond: `${u} er hvit? Ja`, nxt: [{ n: "7", c: "ja", tag: "sant → besøk" }], what: `${u} er ikke besøkt ennå. Vi starter en ny DFS-Visit fra ${u}.` });
      visit(u);
    } else {
      snap({ line: ["5", "6"], banner: `${u} er ${ctx.color[u] === "gray" ? "grå" : "svart"}, hopp over`, nxt: [{ n: "5", c: "nei", tag: "usant → neste node" }], what: `${u} er allerede besøkt, så vi går videre.` });
    }
  }
  snap({ line: null, banner: "DFS(G) er ferdig: alle noder er svarte", what: `Starttider og sluttider: ${V.map(v => `${v}[${ctx.d[v]}/${ctx.f[v]}]`).join(" ")}.` });
}

function newDfsCtx(out, extra) {
  return Object.assign({ out, color: {}, d: {}, f: {}, pi: {}, time: 0, kinds: {}, stack: [], list: null, comp: {}, u: null, v: null, hi: null, cnt: 0, topo: false }, extra || {});
}

export const DFS_STEPS = (() => {
  const out = [];
  dfsRun(newDfsCtx(out), DFS_V, DFS_ADJ);
  return out;
})();

export function DfsView({ view, V, pos, edges, directed, radius, table = true, H = 260 }) {
  const nodes = V.map(v => {
    const col = view.color[v];
    const compKey = view.comp && view.comp[v] !== undefined && view.gt ? view.comp[v] : undefined;
    const cc = compKey !== undefined ? COMP_COL[compKey % COMP_COL.length] : null;
    return {
      id: v, x: pos[v][0], y: pos[v][1], label: v,
      fill: cc ? cc + "22" : col === "gray" ? "#fef3c7" : col === "black" ? "#dcfce7" : "#ffffff",
      stroke: cc || (col === "gray" ? CL.cur : col === "black" ? CL.ok : "#94a3b8"),
      ring: view.cur === v,
      sub: view.d[v] !== undefined ? (view.f[v] !== undefined ? `${view.d[v]}/${view.f[v]}` : `${view.d[v]}`) : ""
    };
  });
  const es = edges.map(([a, b]) => {
    const key = a + ">" + b;
    const isHi = view.hi && view.hi[0] === a && view.hi[1] === b;
    const k = view.kinds[key];
    return { u: a, v: b, kind: isHi ? "cur" : k || "plain" };
  });
  return (
    <div>
      <Graph nodes={nodes} edges={es} W={380} H={H} directed={directed} radius={radius} />
      <Chips title="Kallstakk (DFS-Visit-kall som er i gang)" items={view.stack} empty="tomt: ingen kall i gang" />
      {table && <NodeTable ids={V} rows={[["d", v => (view.d[v] !== undefined ? view.d[v] : "–")], ["f", v => (view.f[v] !== undefined ? view.f[v] : "–")], ["π", v => (view.pi[v] !== undefined ? view.pi[v] : "–")]]} compact />}
    </div>
  );
}

export function SimDFS() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight dense title="DFS: dybde-først-søk fra alle hvite noder (CLRS-grafen)" steps={DFS_STEPS} codeLines={DFS_CODE}
      legend={[...NODE_LEG.slice(0, 3), ...EDGE_LEG]}
      intro={"DFS går så dypt den kan langs en vei, og går tilbake når alle naboene er ferdige. Hver node får starttid d og sluttid f. Kallstakken viser hvilke DFS-Visit-kall som er i gang."}
      varNotesCols varNotes={[["[[t8:time]]", "klokken: øker ved hver start og slutt"], ["[[u8:u]]", "noden vi behandler"], ["[[v8:v]]", "nabo vi sjekker"], ["[[d8:d]], [[f8:f]]", "start- og sluttid"], ["[[pi8:π]]", "forgjenger i DFS-skogen"]]}
      render={st => <DfsView view={st.view} V={DFS_V} pos={DFS_POS} edges={DFS_EDGES} directed H={232} />} />
  );
}

// ---------- Topologisk sortering (lysark 130: skjorte, slips, jakke, belte, klokke, truse, bukse, sko, sokker) ----------
export const TOPO_V = ["skjorte", "slips", "jakke", "belte", "klokke", "truse", "bukse", "sko", "sokker"];
export const TOPO_ADJ = { skjorte: ["slips", "belte"], slips: ["jakke"], jakke: [], belte: ["jakke"], klokke: [], truse: ["bukse", "sko"], bukse: ["sko", "belte"], sko: [], sokker: ["sko"] };
// Plasseringen er valgt slik at ingen kant går gjennom tidsstemplene under nodene.
export const TOPO_POS = { skjorte: [50, 40], slips: [160, 40], jakke: [270, 40], belte: [160, 100], klokke: [270, 100], truse: [50, 160], bukse: [270, 160], sokker: [50, 220], sko: [160, 220] };
export const TOPO_EDGES = [["skjorte", "slips"], ["skjorte", "belte"], ["slips", "jakke"], ["belte", "jakke"], ["truse", "bukse"], ["truse", "sko"], ["bukse", "sko"], ["bukse", "belte"], ["sokker", "sko"]];
export const TOPO_CODE = [
  { hdr: true, t: "Topological-Sort(G)" },
  { n: "T1", ln: 1, t: "call DFS(G) to compute v.f for each v" },
  { n: "T2", ln: 2, t: "as each is finished, insert in front of a list" },
  { n: "T3", ln: 3, t: "return the list of vertices" },
  ...DFS_CODE
];

export const TOPO_STEPS = (() => {
  const out = [];
  const ctx = newDfsCtx(out, { topo: true, list: [] });
  out.push({ line: "T1", banner: "Topological-Sort(G) kaller DFS(G)", what: "Vi trenger bare sluttidene f. Rekkefølgen av listen følger av dem.", vars: [VV("time", 0, "c-t8"), VV("u", "–", "c-u8"), VV("v", "–", "c-v8")], counters: [], view: { color: {}, d: {}, f: {}, pi: {}, kinds: {}, stack: [], list: [], comp: {}, hi: null, cur: null } });
  dfsRun(ctx, TOPO_V, TOPO_ADJ, null, "T1");
  out.push({ line: "T3", banner: `Returner listen: ${ctx.list.join(" → ")}`, what: "Listen er en topologisk sortering. Hver kant peker fra en node til en node lenger ut i listen.", why: "Sjekk: skjorte → belte, og belte står før jakke. Ingen kant peker bakover.", vars: [["list", ctx.list.join(" ")]], counters: [], view: { color: { ...ctx.color }, d: { ...ctx.d }, f: { ...ctx.f }, pi: { ...ctx.pi }, kinds: { ...ctx.kinds }, stack: [], list: [...ctx.list], comp: {}, hi: null, cur: null } });
  return out;
})();

export function TopoView({ view }) {
  return (
    <div>
      <DfsView view={view} V={TOPO_V} pos={TOPO_POS} edges={TOPO_EDGES} directed radius={22} table={false} />
      <Chips title="Listen (fremst er sist ferdig)" items={view.list} empty="tom ennå" />
    </div>
  );
}

export function SimTopo() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight dense title="Topologisk sortering: DFS, og listen bygges fra fronten (lysark 130)" steps={TOPO_STEPS} codeLines={TOPO_CODE}
      legend={[...NODE_LEG.slice(0, 3), ...EDGE_LEG.slice(0, 4)]}
      intro={"Vi kjører DFS, og setter hver node først i en liste når den blir ferdig. Den som blir ferdig sist, kommer først. Da peker alle kantene framover i listen."}
      varNotesCols varNotes={[["list", "den topologiske rekkefølgen, fremst først"], ["[[t8:time]]", "klokken i DFS"], ["[[u8:u]], [[v8:v]]", "node og nabo vi behandler"]]}
      render={st => <TopoView view={st.view} />} />
  );
}

// ---------- Sterke komponenter (lysark 161: 8 noder) ----------
export const SCC_V = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const SCC_ADJ = { "1": ["2"], "2": ["3", "5", "6"], "3": ["4", "7"], "4": ["3", "8"], "5": ["1", "6"], "6": ["7"], "7": ["6", "8"], "8": [] };
// Rader med 70 px avstand, så d/f-tallene under hver node ikke overlapper noden under.
export const SCC_POS = { "1": [50, 40], "5": [210, 40], "2": [50, 110], "6": [210, 110], "3": [50, 180], "7": [210, 180], "4": [50, 250], "8": [210, 250] };
export const SCC_EDGES = [["1", "2"], ["2", "3"], ["2", "5"], ["2", "6"], ["3", "4"], ["3", "7"], ["4", "3"], ["4", "8"], ["5", "1"], ["5", "6"], ["6", "7"], ["7", "6"], ["7", "8"]];
export const SCC_ADJ_T = (() => {
  const t = {}; SCC_V.forEach(v => { t[v] = []; });
  SCC_EDGES.forEach(([a, b]) => t[b].push(a));
  return t;
})();
export const SCC_CODE = [
  { hdr: true, t: "Strongly-Conn-Comp(G)" },
  { n: "S1", ln: 1, t: "DFS(G) to get u.f for each u" },
  { n: "S2", ln: 2, t: "create G^T" },
  { n: "S3", ln: 3, t: "DFS(G^T) by decreasing u.f" },
  { n: "S4", ln: 4, t: "output DFS-trees as SCCs" },
  ...DFS_CODE
];

export const SCC_STEPS = (() => {
  const out = [];
  out.push({ line: "S1", banner: "Strongly-Conn-Comp(G): kjør DFS(G)", what: "Vi trenger sluttidene f. Den noden som har størst f, ligger i en komponent som ingen andre komponenter har kanter inn til.", vars: [["time", 0]], counters: [], view: { color: {}, d: {}, f: {}, pi: {}, kinds: {}, stack: [], list: null, comp: {}, hi: null, cur: null, gt: false } });
  const c1 = newDfsCtx(out);
  dfsRun(c1, SCC_V, SCC_ADJ, null, "S1");
  const order = [...SCC_V].sort((a, b) => c1.f[b] - c1.f[a]);
  out.push({ line: "S2", banner: "Snu alle kantene: G^T", what: "Hver kant u → v i G blir v → u i G^T. Nodene er de samme.", why: "Snudde kanter gjør at DFS fra en node med størst f bare finner sin egen komponent.", vars: [["f-rekkefølge", order.join(" ")]], counters: [], view: { color: {}, d: {}, f: { ...c1.f }, pi: {}, kinds: {}, stack: [], list: null, comp: {}, hi: null, cur: null, gt: true } });
  out.push({ line: "S3", banner: `DFS(G^T) etter synkende f: ${order.join(", ")}`, what: `Vi starter fra noden med størst f, som er ${order[0]}. Hver ny DFS-Visit fra toppnivå gir én komponent.`, vars: [["f-rekkefølge", order.join(" ")]], counters: [], view: { color: {}, d: {}, f: {}, pi: {}, kinds: {}, stack: [], list: null, comp: {}, hi: null, cur: null, gt: true } });
  const c2 = newDfsCtx(out, { gt: true, compNo: -1, newComp: () => { c2.compNo += 1; c2.top = c2.compNo; } });
  const ordered = order;
  const origAdj = SCC_ADJ_T;
  dfsRun(c2, ordered, origAdj, null, "S3");
  out.push({ line: "S4", banner: "Ferdig: hver DFS-Visit fra toppnivå er én sterkt sammenhengende komponent", what: `Komponentene er {1, 2, 5}, {3, 4}, {6, 7} og {8}. Fargene på nodene viser hvilken komponent hver node tilhører.`, why: "Kantene er snudd, så hver DFS-Visit fra toppnivå i andre runde når bare nodene i sin egen komponent.", vars: [["komponenter", "4"]], counters: [], view: { color: { ...c2.color }, d: { ...c2.d }, f: { ...c2.f }, pi: { ...c2.pi }, kinds: {}, stack: [], list: null, comp: { ...c2.comp }, hi: null, cur: null, gt: true } });
  return out;
})();

export function SccView({ view }) {
  return <DfsView view={view} V={SCC_V} pos={SCC_POS} edges={view.gt ? SCC_EDGES.map(([a, b]) => [b, a]) : SCC_EDGES} directed table={false} H={290} />;
}

export function SimSCC() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight dense title="Sterke komponenter: to DFS, med snudd graf i andre runde (lysark 161)" steps={SCC_STEPS} codeLines={SCC_CODE}
      legend={[...NODE_LEG.slice(0, 3), ...EDGE_LEG.slice(0, 4)]}
      intro={"En sterkt sammenhengende komponent er en mengde noder der alle kan nå hverandre. Vi kjører DFS, snur alle kantene, og kjører DFS igjen etter synkende sluttid. Hvert DFS-tre i andre runde er én komponent."}
      varNotesCols varNotes={[["[[f8:f]]", "sluttid fra første DFS"], ["G^T", "grafen med alle kanter snudd"], ["komponent", "hvilken DFS-Visit fra toppnivå noden tilhører"]]}
      render={st => <SccView view={st.view} />} />
  );
}
