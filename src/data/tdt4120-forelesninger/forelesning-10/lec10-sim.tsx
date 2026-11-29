// @ts-nocheck
// Forelesning 10: korteste vei fra én node (RELAX, Bellman-Ford, DAG-Shortest-Paths, Dijkstra, PRINT-PATH, negativ sykel).
// Layout og nodetilstander følger lec8-slide-sim (godkjent): figur til venstre, navigasjon øverst til høyre,
// hele pseudokoden, variabelpanel og gul forklaringsboks. Den delte AlgoPlayer brukes ikke her.
//
// Nodetilstand er algoritmens egen tilstand, ikke BFS- eller DFS-tilstanden:
//   hvit = d = ∞ (ikke nådd ennå)
//   grå  = har fått et estimat d, men er ikke ferdig
//   svart = ferdig, verdien er δ (Dijkstra: nodene i S. DAG-SP: nodene som er behandlet). Bellman-Ford har ingen svarte noder.
// Ytre ring: sky for u (noden som behandles), indigo for v (noden som sjekkes).
// Kanter: gul = kanten som sjekkes nå, lilla = forgjengerkant (π), grå = øvrige kanter. Negativ vekt er rød.
// d er amber, π er lilla, og u, v, Q og s har samme farger som i variabelpanelet og pseudokoden.

import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { Vars, rt } from "../shared/felles-komponenter";
import { Chips, DataTable } from "../forelesning-08/lec8-slide-sim";

export const SPC = { u: "#0284c7", v: "#4f46e5", d: "#d97706", pi: "#7c3aed", cur: "#f59e0b", plain: "#94a3b8", neg: "#dc2626", Q: "#ea580c" };

// Variablene i forklaringene får samme farge som i grafen, variabelpanelet og pseudokoden.
// Bare enkeltbokstavene u, v, s, d, Q og S skrives om. Ord som «vekt» eller «blir» er ikke berørt.
const VAR_COL = { u: "sky", v: "indigo", s: "teal", d: "d", Q: "orange", S: "green" };
export function colourVars(t) {
  if (typeof t !== "string") return t;
  // Bokstaver som er del av et ord (også æ, ø, å) skal ikke endres, så ordet «så» beholdes.
  return t.replace(/(^|[^\p{L}\p{N}_\[:$\\])([uvsdQS])(?![\p{L}\p{N}_\]])/gu, (m, pre, ch) => pre + "[[" + VAR_COL[ch] + ":" + ch + "]]");
}
// Relaksjonen skrives med kilden til hvert tall: v.d (estimatet til v), u.d og w.
export function relaxCond(u, v, w, du, dv, sum, bedre) {
  return `${v}.d = ${dvOf(dv)} > ${u}.d + w = ${dvOf(du)} + ${wS(w)} = ${dvOf(sum)}? ${bedre ? "Ja" : "Nei"}`;
}
const SPST = {
  w: { fill: "#ffffff", stroke: "#475569", text: "#0f172a" },
  g: { fill: "#9ca3af", stroke: "#374151", text: "#0f172a" },
  b: { fill: "#111827", stroke: "#111827", text: "#ffffff" }
};
const SP_R = 22;
const PAL = { u: "c-u8", v: "c-v8", Q: "c-q8", d: "c-d8", "π": "c-pi8", s: "c-s8" };

const LEG_STATE = [
  { color: "#ffffff", border: "#475569", shape: "dot", text: "hvit: d = ∞" },
  { color: "#9ca3af", border: "#374151", shape: "dot", text: "grå: har estimat d" },
  { color: "#111827", border: "#111827", shape: "dot", text: "svart: ferdig, δ" }
];
const LEG_RING = [
  { color: "#ffffff", border: SPC.u, shape: "dot", text: "sky ring: u" },
  { color: "#ffffff", border: SPC.v, shape: "dot", text: "indigo ring: v" }
];
const LEG_EDGE = [
  { color: SPC.cur, shape: "line", text: "gul kant: sjekkes nå" },
  { color: SPC.pi, shape: "line", text: "lilla kant: forgjenger (π)" }
];

// ---------- Hjelpere ----------
export const spDt = v => (v === Infinity ? "∞" : String(v));
const wS = w => (w < 0 ? "−" + (-w) : String(w));
const dvOf = v => (v === Infinity ? "∞" : String(v));

// Bygger figurens data for ett steg: noder med tilstand, ringer og estimater, og kanter med rolle.
function scene(names, pos, edges, d, pi, o) {
  return {
    nodes: names.map(n => ({
      id: n, x: pos[n].x, y: pos[n].y, state: o.state(n), ringU: o.U === n, ringV: o.V === n,
      sub: o.sub ? o.sub(n) : "d=" + dvOf(d[n]), pi: pi[n] || null, tag: o.tag ? o.tag(n) : null
    })),
    edges: edges.map(([a, b, w, fr, side]) => ({ u: a, v: b, w, frac: fr, side: side || 1, kind: o.E === a + "-" + b ? "cur" : pi[b] === a ? "tree" : "plain" })),
    tab: { d: names.map(n => dvOf(d[n])), pi: names.map(n => pi[n] || "–"), st: names.map(n => (o.statusOf ? o.statusOf(n) : "–")) }
  };
}

// ---------- Figur ----------
// Samme tegnemåte som Graph i lec8-slide-sim: sirkler med fyll for tilstand, ytre ringer for u og v, og piler som stopper ved kanten.
export function SpGraph({ nodes, edges, W = 380, H = 250, maxW = 380 }) {
  const P = {};
  nodes.forEach(n => { P[n.id] = n; });
  const has = new Set(edges.map(e => e.u + ">" + e.v));
  const colOf = k => (k === "cur" ? SPC.cur : k === "tree" ? SPC.pi : SPC.plain);
  const ends = (a, b, off) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    return { x1: a.x + ux * (SP_R + 2) + nx, y1: a.y + uy * (SP_R + 2) + ny, x2: b.x - ux * (SP_R + 3) + nx, y2: b.y - uy * (SP_R + 3) + ny, mx: (a.x + b.x) / 2 + nx, my: (a.y + b.y) / 2 + ny, ux, uy };
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: maxW, height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {["tree", "cur", "plain"].map(k => (
          <marker key={k} id={"sp10-" + k} markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="10" refY="5.5" orient="auto">
            <path d="M0,0 L11,5.5 L0,11 z" fill={colOf(k)} />
          </marker>
        ))}
      </defs>
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const k = e.kind || "plain";
        const c = colOf(k);
        const off = has.has(e.v + ">" + e.u) ? 7 : 0;
        const s = ends(a, b, off);
        const lw = k === "plain" ? 2 : 3.5;
        const wNeg = e.w < 0;
        // Vekten settes utenfor linjen, på den siden som gir mest plass.
        // Vekten plasseres på linjen mellom nodene (andel frac), og settes ut til siden.
        const f = e.frac ?? 0.5;
        const bx = a.x + f * (b.x - a.x), by = a.y + f * (b.y - a.y);
        const sd = (e.side || 1) * (off + (off ? 17 : 22));
        const lx = bx + (-s.uy) * sd, ly = by + s.ux * sd;
        return (
          <g key={i}>
            <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={c} strokeWidth={lw} markerEnd={"url(#sp10-" + k + ")"} strokeLinecap="round" />
            {e.w !== undefined && (
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="800" style={{ fill: wNeg ? SPC.neg : "#0f172a" }} stroke="#ffffff" strokeWidth="4" paintOrder="stroke">{wS(e.w)}</text>
            )}
          </g>
        );
      })}
      {nodes.map(n => {
        const st = SPST[n.state || "w"];
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={SP_R + 11} fill="none" stroke={SPC.v} strokeWidth="2.5" strokeDasharray="4 3" />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={SP_R + 6} fill="none" stroke={SPC.u} strokeWidth="3" strokeDasharray="5 3" />}
            <circle cx={n.x} cy={n.y} r={SP_R} fill={st.fill} stroke={st.stroke} strokeWidth="2" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="800" style={{ fill: st.text }}>{n.id}</text>
            {n.tag && <text x={n.tagTop ? n.x : n.x - SP_R - 6} y={n.tagTop ? n.y - SP_R - 24 : n.y - 7} textAnchor={n.tagTop ? "middle" : "end"} fontSize="16" fontWeight="900" style={{ fill: n.tagCol || SPC.Q }} stroke="#ffffff" strokeWidth="4" paintOrder="stroke">{n.tag}</text>}
            {n.sub && (
              <text x={n.x} y={n.y - SP_R - 8} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: SPC.d }} stroke="#ffffff" strokeWidth="4" paintOrder="stroke">{n.sub}</text>
            )}
            {n.pi && (
              <text x={n.x} y={n.y + SP_R + 15} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: SPC.pi }} stroke="#ffffff" strokeWidth="4" paintOrder="stroke">{"π=" + n.pi}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Felles spiller (samme layout som lec8-slide-sim) ----------
// Layout: figur i venstre kolonne, og kontroller, kode, tabell, variabler og gul boks i høyre kolonne.
// Legender er fjernet. Fargenes betydning står i det første steget (intro).
export function SpSim({ title, steps, codeLines, figure, varNotes, intro }) {
  const [i, setI] = React.useState(0);
  const n = steps.length;
  const cur = Math.min(i, n - 1);
  const st = steps[cur];
  const active = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const go = k => setI(Math.max(0, Math.min(n - 1, k)));
  const split = figure.length > 1;
  const btn = { padding: "6px 10px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--surface)", fontWeight: 700, cursor: "pointer", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="small muted">Steg {cur + 1}/{n}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          {split ? figure(st, "graph") : figure(st)}
        </div>
        <div style={{ flex: "1 1 300px", minWidth: 280, maxWidth: 460 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
            <button style={btn} onClick={() => go(0)} disabled={cur === 0}>⏮ Start på nytt</button>
            <button style={btn} onClick={() => go(cur - 1)} disabled={cur === 0}>◀ Forrige</button>
            <button style={btn} onClick={() => go(cur + 1)} disabled={cur >= n - 1}>Neste ▶</button>
            <button style={btn} onClick={() => go(n - 1)} disabled={cur >= n - 1}>⏭ Siste</button>
          </div>
          {codeLines ? <CodePanel lines={codeLines} active={active} next={[]} maxH={230} dense pal={PAL} /> : null}
          {split && <div style={{ marginTop: 6 }}>{figure(st, "table")}</div>}
          <SpVars items={st.vars || []} />
          {varNotes && (
            <div className="small muted" style={{ marginTop: 4, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 10 }}>
              {varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}
            </div>
          )}
          <div style={{ marginTop: 6, padding: "9px 12px", borderRadius: 12, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: 96, fontSize: 15, lineHeight: 1.45 }} aria-live="polite">
            {cur === 0 && intro && <div className="small" style={{ marginBottom: 4 }}>{rt(colourVars(intro))}</div>}
            <div style={{ fontWeight: 800, fontSize: 16 }}>{rt(colourVars(st.banner))}</div>
            {st.cond && <div style={{ marginTop: 3, fontWeight: 700 }}>{rt(colourVars(st.cond))}</div>}
            {st.then && <div style={{ marginTop: 3 }}>{rt(colourVars(st.then))}</div>}
            {st.what && <div style={{ marginTop: 3 }}>{rt(colourVars(st.what))}</div>}
            {st.why && <div style={{ marginTop: 3, color: "#78350f" }}>{rt(colourVars(st.why))}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

// Variabelpanel i samme form som Insertion-Sort: én linje per variabel, navn = verdi, i variabelens farge.
export function SpVars({ items }) {
  return (
    <div style={{ marginTop: 6, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {items.map((it, k) => {
        const cls = it[4] || "";
        const val = it[1] === null || it[1] === undefined ? "–" : String(it[1]);
        return <div key={k} className={cls} style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.5, fontVariantNumeric: "tabular-nums" }}>{it[0]} = {val}</div>;
      })}
    </div>
  );
}

// Figur og tabell. part = "graph" gir grafen, part = "table" gir tabellen og historikken. Uten part vises alt.
function SpFigure({ st, names, showQ, showHist, histLabel, big, part }) {
  return (
    <div>
      {(!part || part === "graph") && (
        <div>
          <SpGraph nodes={st.nodes} edges={st.edges} maxW={big ? 600 : 460} />
          {showQ && <Chips title="Q (prioritetskø, minst d først)" items={st.Q} color={SPC.Q} empty="tom" />}
        </div>
      )}
      {(!part || part === "table") && st.tab && (
        <DataTable ids={names} rows={[
          { label: "d / δ", colour: SPC.d, get: v => st.tab.d[names.indexOf(v)] },
          { label: "π", colour: SPC.pi, get: v => st.tab.pi[names.indexOf(v)] },
          { label: "Status", colour: "#0f172a", get: v => st.tab.st[names.indexOf(v)] }
        ]} />
      )}
      {(!part || part === "table") && showHist && st.hist && (
        <table className="tab" style={{ fontSize: 13, marginTop: 4 }}>
          <thead><tr><th>{histLabel}</th>{names.map(n => <th key={n} style={{ textAlign: "center" }}><span style={{ color: SPC.d }}>d[{n}]</span></th>)}</tr></thead>
          <tbody>
            {st.hist.map((r, k) => (
              <tr key={k} style={{ background: k === st.hist.length - 1 ? "#fef3c7" : undefined }}>
                <td><b>{r[0]}</b></td>
                {r[1].map((x, j) => <td key={j} style={{ textAlign: "center", color: SPC.d, fontWeight: 800 }}>{x}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ---------- INITIALIZE-SINGLE-SOURCE ----------
export const INIT_CODE = [
  { hdr: true, t: "INITIALIZE-SINGLE-SOURCE(G, s)" },
  { n: "1", ln: 1, t: "for each vertex v ∈ V" },
  { n: "2", ln: 2, t: "  v.d = ∞" },
  { n: "3", ln: 3, t: "  v.π = NIL" },
  { n: "4", ln: 4, t: "s.d = 0" }
];

// ---------- Dijkstra (CLRS figur 22.6) ----------
export const SP_NAMES = ["s", "t", "x", "y", "z"];
export const SP_POS = { s: { x: 45, y: 50 }, t: { x: 175, y: 45 }, x: { x: 325, y: 50 }, y: { x: 100, y: 190 }, z: { x: 270, y: 190 } };
export const SP_EDGES = [["s", "t", 10], ["s", "y", 5], ["t", "x", 1], ["t", "y", 2], ["y", "t", 3, 0.3, -1], ["x", "z", 4], ["y", "x", 9], ["y", "z", 2], ["z", "s", 7, 0.35, -1], ["z", "x", 6]];

export const DJ_CODE = [
  { hdr: true, t: "DIJKSTRA(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)" },
  { n: "2", ln: 2, t: "S = ∅" },
  { n: "3", ln: 3, t: "Q = ∅" },
  { n: "4", ln: 4, t: "for each vertex u ∈ G.V" },
  { n: "5", ln: 5, t: "  INSERT(Q, u)" },
  { n: "6", ln: 6, t: "while Q ≠ ∅" },
  { n: "7", ln: 7, t: "  u = EXTRACT-MIN(Q)" },
  { n: "8", ln: 8, t: "  S = S ∪ {u}" },
  { n: "9", ln: 9, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "10", ln: 10, t: "    RELAX(u, v, w)" },
  { n: "11", ln: 11, t: "    if RELAX decreased v.d" },
  { n: "12", ln: 12, t: "      DECR-KEY(Q, v, v.d)" }
];

// Dijkstra-kjøring. Brukes for både CLRS-eksemplet og negativ-kant-eksemplet.
export function dijkstraSteps(names, pos, edges, src, final) {
  const out = [];
  const adj = {};
  names.forEach(n => { adj[n] = []; });
  edges.forEach(([a, b, w]) => adj[a].push([b, w]));
  const d = {}, pi = {}, inS = {}, inQ = {};
  names.forEach(n => { d[n] = Infinity; pi[n] = null; inS[n] = false; inQ[n] = false; });
  let U = null, V = null, E = null;
  const qList = () => names.filter(n => inQ[n]).sort((x, y) => (d[x] - d[y]) || (x < y ? -1 : 1));
  const sList = () => names.filter(n => inS[n]);
  const push = (o) => {
    const q = qList();
    const sc = scene(names, pos, edges, d, pi, {
      state: n => (inS[n] ? "b" : d[n] !== Infinity ? "g" : "w"),
      sub: n => (inS[n] ? "δ=" : "d=") + dvOf(d[n]),
      U, V, E, statusOf: n => (inS[n] ? "S" : inQ[n] ? "Q" : "–")
    });
    out.push(Object.assign(sc, {
      Q: q.map(n => n + ": " + dvOf(d[n])),
      vars: [["u", U || "–", null, null, "c-u8"], ["v", V || "–", null, null, "c-v8"], ["S", sList().join(", ") || "∅", null, null, ""], ["Q", q.length ? q.join(", ") : "∅", null, null, "c-q8"]]
    }, o));
  };
  push({ line: "1", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, unntatt s", what: "d er vårt beste estimat på avstanden fra s. ∞ betyr at vi ikke har funnet en vei ennå." });
  d[src] = 0;
  push({ line: "1", banner: `${src}.d = 0`, what: `Avstanden fra ${src} til seg selv er 0. Alle andre har fortsatt d = ∞.` });
  push({ line: "2", banner: "S = ∅", what: "S er de nodene der avstanden er ferdig." });
  push({ line: "3", banner: "Q = ∅", what: "Q er prioritetskøen. Den fylles i neste linje." });
  names.forEach(n => { inQ[n] = true; });
  push({ line: ["4", "5"], banner: "INSERT(Q, u) for alle noder", what: "Alle noder legges i Q med d som nøkkel. Noden med lavest d står først.", why: "Med ∞ bakerst og s først tar vi ut s først." });
  for (let guard = 0; guard < 60; guard++) {
    const q = qList();
    const nonEmpty = q.length > 0;
    push({ line: "6", banner: `Q ≠ ∅? ${nonEmpty ? "Ja" : "Nei"}`, cond: nonEmpty ? "Ja: det finnes noder igjen i Q." : "Nei: alle noder er i S.", what: "" });
    if (!nonEmpty) break;
    const u = q[0];
    if (d[u] === Infinity) {
      push({ line: null, banner: "Resten av nodene kan ikke nås fra s", what: "De står igjen med d = ∞, så det finnes ingen vei fra s til dem." });
      break;
    }
    U = u; V = null; E = null;
    inQ[u] = false;
    push({ line: "7", banner: `u = EXTRACT-MIN(Q) = ${u}, med d = ${dvOf(d[u])}`, what: `${u} har lavest d i Q. ${dvOf(d[u])} er nå den riktige avstanden til ${u}.`, why: "Ingen andre noder i Q har lavere d, og kantene er ikke-negative, så ingen senere vei kan bli kortere." });
    inS[u] = true;
    push({ line: "8", banner: `S = S ∪ {${u}}`, what: `${u} er ferdig, så den blir svart. Verdien er nå δ.` });
    push({ line: "9", banner: `for each v ∈ Adj[${u}]`, what: `Vi sjekker alle kantene ut fra ${u}.` });
    for (const [v, w] of adj[u]) {
      V = v; E = u + "-" + v;
      const sum = d[u] + w;
      const bedre = sum < d[v];
      push({
        line: "10", banner: `RELAX(${u}, ${v}): er ${v}.d > ${u}.d + w(${u}, ${v})?`,
        cond: relaxCond(u, v, w, d[u], d[v], sum, bedre),
        then: bedre ? `Ja: ${v}.d blir ${sum}, og ${v}.π blir ${u}.` : `Nei: ${dvOf(sum)} er ikke mindre enn ${dvOf(d[v])}. Ingen endring.`
      });
      if (bedre) {
        d[v] = sum; pi[v] = u;
        push({ line: "11", banner: `${v}.d = ${sum}, og ${v}.π = ${u}`, what: `Den nye veien til ${v} er kortere, så ${v}.d og ${v}.π oppdateres.` });
        if (inQ[v]) {
          push({ line: "12", banner: `DECR-KEY(Q, ${v}, ${sum})`, what: `${v} er i Q, så prioriteten i køen settes ned til ${sum}.` });
        } else {
          push({ line: "12", banner: `${v} er ikke i Q, så DECR-KEY kan ikke kjøres`, what: `${v} er allerede svart, altså ferdig og tatt ut av Q. Den nye verdien ${sum} er lagret, men ${v} blir ikke behandlet på nytt.`, why: "Derfor blir feilen ikke rettet videre. Dette er grunnen til at Dijkstra krever kanter ≥ 0." });
        }
      }
    }
    U = null; V = null; E = null;
  }
  const finalBanner = final && final.banner ? final.banner : "Q = ∅: alle noder er svarte, og d er δ for alle noder som kan nås";
  push({ line: null, banner: finalBanner, what: final && final.what ? final.what : "π-pilene danner korteste-vei-treet fra s.", why: final && final.why ? final.why : "Dijkstra gir riktig avstand når alle kantene har vekt ≥ 0." });
  return out;
}

export const DJ_STEPS = dijkstraSteps(SP_NAMES, SP_POS, SP_EDGES, "s");
export function SimDijkstra() {
  return (
    <SpSim title="Dijkstra: den neste noden er den med lavest d i Q (CLRS figur 22.6)" intro="Svart: ferdig, er i S. Grå: har estimat, er i Q. Hvit: d = ∞. Sky ring: u. Indigo ring: v. Gul kant: kanten vi sjekker nå. Lilla kant: forgjenger π." steps={DJ_STEPS} codeLines={DJ_CODE}
      legend={[...LEG_STATE, ...LEG_RING, ...LEG_EDGE]}
      figure={(st, part) => <SpFigure part={part} st={st} names={SP_NAMES} showQ />}
      varNotes={[["d", "beste estimat, eller δ når noden er svart"], ["π", "forelderen"], ["S", "ferdige noder"], ["Q", "prioritetskøen, minst d først"]]} />
  );
}

// ---------- Dijkstra med negativ kant ----------
export const DF_POS = { s: { x: 50, y: 130 }, a: { x: 170, y: 50 }, b: { x: 170, y: 210 }, t: { x: 300, y: 130 } };
export const DF_NAMES = ["s", "a", "b", "t"];
export const DF_EDGES = [["s", "a", 2], ["s", "b", 3], ["b", "a", -3], ["a", "t", 1]];
export const DF_STEPS = dijkstraSteps(DF_NAMES, DF_POS, DF_EDGES, "s", {
  banner: "Q = ∅: t får 3, men riktig avstand til t er 1",
  what: "Dijkstra gir d[t] = 3. Veien s → b → a → t har vekt 3 + (−3) + 1 = 1, så svaret er feil.",
  why: "t fikk 3 da a.d var 2. Da a senere ble 0, ble t aldri sjekket igjen, fordi a allerede var svart."
});
export function SimDijkFail() {
  return (
    <SpSim title="Dijkstra med negativ kant: a er ferdig, men får likevel en kortere vei" intro="Svart: ferdig, er i S. Grå: har estimat, er i Q. Hvit: d = ∞. Sky ring: u. Indigo ring: v. Gul kant: kanten vi sjekker nå. Lilla kant: forgjenger π." steps={DF_STEPS} codeLines={DJ_CODE}
      legend={[...LEG_STATE, ...LEG_RING, ...LEG_EDGE]}
      figure={(st, part) => <SpFigure part={part} st={st} names={DF_NAMES} showQ />}
      varNotes={[["d", "beste estimat, eller δ når noden er svart"], ["S", "ferdige noder"], ["Q", "prioritetskøen"]]} />
  );
}

// ---------- Bellman-Ford (CLRS figur 22.4) ----------
export const BF_POS = { s: { x: 50, y: 50 }, t: { x: 180, y: 50 }, y: { x: 50, y: 180 }, x: { x: 180, y: 200 }, z: { x: 300, y: 130 } };
export const BF_NAMES = ["s", "t", "x", "y", "z"];
export const BF_EDGES = [["t", "x", 5], ["t", "y", 8], ["t", "z", -4], ["x", "t", -2], ["y", "x", -3], ["y", "z", 9], ["z", "x", 7], ["z", "s", 2], ["s", "t", 6], ["s", "y", 7]];
export const BF_CODE = [
  { hdr: true, t: "BELLMAN-FORD(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)" },
  { n: "2", ln: 2, t: "for i = 1 to |G.V| − 1" },
  { n: "3", ln: 3, t: "  for each edge (u, v) ∈ G.E" },
  { n: "4", ln: 4, t: "    RELAX(u, v, w)" },
  { n: "5", ln: 5, t: "for each edge (u, v) ∈ G.E" },
  { n: "6", ln: 6, t: "  if v.d > u.d + w(u, v)" },
  { n: "7", ln: 7, t: "    return FALSE" },
  { n: "8", ln: 8, t: "return TRUE" }
];

export function bellmanSteps() {
  const out = [];
  const names = BF_NAMES, edges = BF_EDGES, pos = BF_POS;
  const d = {}, pi = {};
  names.forEach(n => { d[n] = Infinity; pi[n] = null; });
  const hist = [];
  let U = null, V = null, E = null, runde = "–";
  const histRows = () => hist.map(r => [r[0], r[1].slice()]);
  const push = (o) => {
    const sc = scene(names, pos, edges, d, pi, { state: n => (d[n] !== Infinity ? "g" : "w"), U, V, E });
    out.push(Object.assign(sc, { hist: histRows(), vars: [["i", runde, null, null, "c-v8"], ["u", U || "–", null, null, "c-u8"], ["v", V || "–", null, null, "c-v8"]] }, o));
  };
  const row = label => hist.push([label, names.map(n => dvOf(d[n]))]);
  push({ line: "1", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, unntatt s", what: "Vi har ingen vei ennå, bortsett fra startnoden." });
  d.s = 0;
  push({ line: "1", banner: "s.d = 0", what: "Startnoden har avstand 0." });
  row("Start");
  const n = names.length;
  for (let i = 1; i <= n - 1; i++) {
    runde = String(i);
    push({ line: "2", banner: `Runde i = ${i}: gå gjennom alle kantene i samme rekkefølge`, what: `Etter runde ${i} har alle noder med korteste vei på høyst ${i} kanter riktig d.` });
    for (const [u, v, w] of edges) {
      U = u; V = v; E = u + "-" + v;
      const sum = d[u] + w, bedre = sum < d[v];
      push({
        line: ["3", "4"], banner: `RELAX(${u}, ${v}): er ${v}.d > ${u}.d + w(${u}, ${v})?`,
        cond: relaxCond(u, v, w, d[u], d[v], sum, bedre),
        then: bedre ? `Ja: ${v}.d blir ${sum}, og ${v}.π blir ${u}.` : "Nei: ingen endring."
      });
      if (bedre) {
        d[v] = sum; pi[v] = u;
        push({ line: "4", banner: `${v}.d = ${sum}, og ${v}.π = ${u}`, what: "d-verdien ble mindre, så vi oppdaterer den og forgjengeren." });
      }
    }
    U = null; V = null; E = null;
    row("Runde " + i);
  }
  runde = "kontroll";
  push({ line: "5", banner: "Kontrollrunde: kan noen kant fortsatt RELAX-es?", what: "Hvis ingen kant kan bli bedre, finnes det ingen negativ sykel som kan nås fra s." });
  let negativ = false;
  for (const [u, v, w] of edges) {
    U = u; V = v; E = u + "-" + v;
    const sum = d[u] + w, bedre = sum < d[v];
    push({ line: ["5", "6"], banner: `Sjekk ${u} → ${v}: er ${v}.d > ${u}.d + w(${u}, ${v})?`, cond: relaxCond(u, v, w, d[u], d[v], sum, bedre), then: bedre ? "Ja: det finnes en negativ sykel som kan nås fra s." : "Nei: ingen endring." });
    if (bedre) { negativ = true; break; }
  }
  U = null; V = null; E = null;
  if (negativ) {
    push({ line: "7", banner: "return FALSE: det finnes en negativ sykel som kan nås fra s", what: "Korteste vei er ikke veldefinert for noder som kan nås via sykelen.", why: "Derfor kan vi ikke stole på d-verdiene." });
  } else {
    push({ line: "8", banner: "return TRUE: d er riktig for alle noder", what: "Ingen kant kan forbedres lenger. Da er d-verdiene de korteste avstandene.", why: "Hver korteste enkle vei har høyst |V| − 1 kanter, så |V| − 1 runder er nok." });
  }
  return out;
}
export const BF_STEPS = bellmanSteps();
export function SimBellmanFord() {
  return (
    <SpSim title="Bellman-Ford: |V| − 1 runder med RELAX på alle kanter (CLRS figur 22.4)" intro="Grå: har estimat. Hvit: d = ∞. Sky ring: u. Indigo ring: v. Gul kant: kanten vi sjekker nå. Lilla kant: forgjenger π." steps={BF_STEPS} codeLines={BF_CODE}
      legend={[LEG_STATE[0], LEG_STATE[1], ...LEG_RING, ...LEG_EDGE]}
      figure={(st, part) => <SpFigure part={part} st={st} names={BF_NAMES} showHist histLabel="Etter" />}
      varNotes={[["i", "nummer på runden"], ["d", "beste estimat"]]} />
  );
}

// ---------- DAG-Shortest-Paths ----------
export const DAG_POS = { r: { x: 30, y: 130 }, s: { x: 115, y: 55 }, t: { x: 115, y: 205 }, x: { x: 215, y: 55 }, y: { x: 245, y: 205 }, z: { x: 330, y: 130 } };
// Grafen og vektene er fra CLRS figur 22.5 (4. utgave, s. 618). Kantene peker framover i den topologiske rekkefølgen.
export const DAG_EDGES = [["r", "s", 5], ["r", "t", 3], ["s", "x", 6, 0.5, -1], ["s", "t", 2, 0.5, -1], ["t", "x", 7, 0.5, -1], ["t", "y", 4, 0.5, 1], ["t", "z", 2, 0.3, -1], ["x", "y", -1, 0.5, 1], ["x", "z", 1, 0.5, -1], ["y", "z", -2, 0.5, 1]];
export const DAG_ORDER = ["r", "s", "t", "x", "y", "z"];
export const DAG_NAMES = ["r", "s", "t", "x", "y", "z"];
export const DAG_CODE = [
  { hdr: true, t: "DAG-SHORTEST-PATHS(G, w, s)" },
  { n: "1", ln: 1, t: "topologically sort G" },
  { n: "2", ln: 2, t: "INITIALIZE-SINGLE-SOURCE(G, s)" },
  { n: "3", ln: 3, t: "for each vertex u, in topsort order" },
  { n: "4", ln: 4, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "5", ln: 5, t: "    RELAX(u, v, w)" }
];

export function dagSteps() {
  const out = [];
  const d = {}, pi = {}, done = {};
  DAG_NAMES.forEach(n => { d[n] = Infinity; pi[n] = null; done[n] = false; });
  let U = null, V = null, E = null;
  const push = (o) => {
    const sc = scene(DAG_NAMES, DAG_POS, DAG_EDGES, d, pi, {
      state: n => (done[n] ? "b" : d[n] !== Infinity ? "g" : "w"),
      sub: n => (done[n] ? "δ=" : "d=") + dvOf(d[n]),
      U, V, E, statusOf: n => (done[n] ? "ferdig" : d[n] !== Infinity ? "estimat" : "–")
    });
    out.push(Object.assign(sc, { vars: [["u", U || "–", null, null, "c-u8"], ["v", V || "–", null, null, "c-v8"]] }, o));
  };
  push({ line: "1", banner: `Topologisk sortering: ${DAG_ORDER.join(" → ")}`, what: "Hver kant peker framover i denne rekkefølgen, så alle inn-kanter til en node er behandlet før noden selv.", why: "Derfor trenger vi bare én gjennomgang." });
  push({ line: "2", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, s.d = 0", what: "Startnoden s har avstand 0. Alle andre er ∞." });
  d.s = 0;
  push({ line: "2", banner: "s.d = 0", what: "Vi har nå en startverdi." });
  for (const u of DAG_ORDER) {
    U = u;
    push({ line: "3", banner: `u = ${u}, i topologisk rekkefølge`, what: `${u} har d = ${dvOf(d[u])}. Når vi kommer til ${u}, er d[${u}] riktig, fordi alle inn-kanter er behandlet.` });
    for (const [a, v, w] of DAG_EDGES.filter(e => e[0] === u)) {
      V = v; E = u + "-" + v;
      const sum = d[u] + w, bedre = sum < d[v];
      push({
        line: "4", banner: `RELAX(${u}, ${v}): er ${v}.d > ${u}.d + w(${u}, ${v})?`,
        cond: relaxCond(u, v, w, d[u], d[v], sum, bedre),
        then: bedre ? `Ja: ${v}.d blir ${sum}, og ${v}.π blir ${u}.` : "Nei: ingen endring."
      });
      if (bedre) {
        d[v] = sum; pi[v] = u;
        push({ line: "5", banner: `${v}.d = ${sum}, og ${v}.π = ${u}`, what: "Vi lagrer den nye verdien og forgjengeren." });
      }
    }
    done[u] = true;
    U = null; V = null; E = null;
    push({ line: "3", banner: `${u} er behandlet: δ(s, ${u}) = ${dvOf(d[u])}`, what: `Ingen senere kant kan endre ${u}, så ${u} blir svart.` });
  }
  push({ line: null, banner: "Ferdig: " + DAG_NAMES.map(n => n + " = " + dvOf(d[n])).join(", "), what: "π-pilene danner det korteste-vei-treet fra s.", why: "Én gjennomgang gir alle riktige avstander: Θ(V + E)." });
  return out;
}
export const DAG_STEPS = dagSteps();
export function SimDag() {
  return (
    <SpSim title="DAG-Shortest-Paths: topologisk sortering, deretter RELAX langs ut-kanter (CLRS figur 22.5)" intro="Grå: har estimat. Svart: ferdig. Sky ring: u. Indigo ring: v. Gul kant: kanten vi sjekker nå. Lilla kant: forgjenger π." steps={DAG_STEPS} codeLines={DAG_CODE}
      legend={[LEG_STATE[0], LEG_STATE[1], LEG_STATE[2], ...LEG_RING, ...LEG_EDGE]}
      figure={(st, part) => <SpFigure part={part} st={st} names={DAG_NAMES} />}
      varNotes={[["u", "noden vi sender estimatet fra"], ["v", "naboen vi sjekker"]]} />
  );
}

// ---------- Negativ sykel ----------
export const NEG_POS = { s: { x: 60, y: 130 }, a: { x: 180, y: 60 }, b: { x: 300, y: 130 } };
export const NEG_NAMES = ["s", "a", "b"];
export const NEG_EDGES = [["s", "a", 4], ["a", "b", 1], ["b", "a", -3]];
export function negRun() {
  const out = [];
  const pos = NEG_POS;
  const base = (o, cur, edge, vekt) => {
    const sc = { nodes: NEG_NAMES.map(n => ({ id: n, x: pos[n].x, y: pos[n].y, state: "w", ringU: cur === n, ringV: false, sub: null, pi: null, tag: null })),
      edges: NEG_EDGES.map(([a, b, w]) => ({ u: a, v: b, w, kind: edge === a + "-" + b ? "cur" : "plain" })) };
    out.push(Object.assign(sc, { vars: [["vekt", vekt, null, null, "c-d8"]] }, o));
  };
  base({ banner: "Vi vil finne korteste vei fra s til b", what: "Vekten på en vei er summen av kantvektene. Kanten b → a har vekt −3.", why: "En negativ kant kan gjøre en vei billigere." }, null, null, "–");
  base({ banner: "s → a: 0 + 4 = 4", what: "Vi er i a med vekt 4.", why: "Første kant på veien." }, "a", "s-a", "4");
  base({ banner: "a → b: 4 + 1 = 5", what: "Vi er i b med vekt 5. Dette er en vei fra s til b.", why: "Er det den korteste veien?" }, "b", "a-b", "5");
  base({ banner: "b → a: 5 + (−3) = 2", what: "Vi er tilbake i a med vekt 2 (4 + 1 − 3). Sykelen a → b → a har vekt 1 + (−3) = −2.", why: "Sykelen har negativ vekt, så den gjør veien kortere." }, "a", "b-a", "2");
  base({ banner: "a → b: 2 + 1 = 3", what: "Vi er i b med vekt 3. Forrige gang var det 5.", why: "Vi kan fortsette rundt sykelen." }, "b", "a-b", "3");
  base({ banner: "b → a: 3 + (−3) = 0", what: "Vekten har gått ned igjen, til 0. Hver runde rundt sykelen gir −2.", why: "Vekten synker for hver runde." }, "a", "b-a", "0");
  base({ banner: "Hver runde gir −2, så vekten går mot −∞", what: "Det finnes ingen korteste vei til b, fordi vi kan gjøre veien kortere uten slutt.", why: "Korteste vei er bare veldefinert når det ikke finnes negative sykler på veien.", then: "δ(s, b) = −∞. Negativ sykel på en vei fra s til b." }, null, null, "→ −∞");
  return out;
}
export const NEG_STEPS = negRun();
export const NEG_CODE = [];
export function SimNegSykel() {
  return (
    <SpSim title="Negativ sykel: korteste vei finnes ikke" intro="Rød vekt: negativ kant. Gul kant: kanten vi går nå." steps={NEG_STEPS} codeLines={null}
      legend={[...LEG_RING.slice(0, 1), ...LEG_EDGE.slice(0, 1)]}
      figure={st => <SpGraph nodes={st.nodes} edges={st.edges} W={380} H={230} />}
      varNotes={[["vekt", "summen av kantene vi har gått så langt"]]} />
  );
}

// ---------- PRINT-PATH ----------
export const PATH_CODE = [
  { hdr: true, t: "PRINT-PATH(G, s, v)" },
  { n: "1", ln: 1, t: "if v == s" },
  { n: "2", ln: 2, t: "  print s" },
  { n: "3", ln: 3, t: "elseif v.π == NIL" },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v" },
  { n: "5", ln: 5, t: "else PRINT-PATH(G, s, v.π)" },
  { n: "6", ln: 6, t: "  print v" }
];

export function pathSteps(target, pi, dFinal) {
  const out = [];
  const chain = [target];
  while (pi[chain[chain.length - 1]] && pi[chain[chain.length - 1]] !== null) chain.push(pi[chain[chain.length - 1]]);
  const printed = [];
  const order = {};
  const names = SP_NAMES;
  const push = (o, cur, edge, pr) => {
    const sc = scene(names, SP_POS, SP_EDGES, dFinal, pi, {
      state: () => "b", sub: n => "δ=" + dvOf(dFinal[n]), U: cur, V: null, E: edge,
      tag: n => (order[n] ? String(order[n]) : null)
    });
    out.push(Object.assign(sc, { vars: [["v", cur || "–", null, null, "c-v8"], ["utskrift", printed.length ? printed.join(" → ") : "–", null, null, ""]] }, o));
  };
  push({ line: "1", banner: `PRINT-PATH(G, s, ${target}): er ${target} lik s?`, what: `Vi følger π-pilene bakover fra ${target}, og skriver ut stien forfra.`, why: "Den siste noden vi kommer til, er s, og den skrives ut først." }, target, pi[target] ? pi[target] + "-" + target : null, false);
  for (let k = 0; k < chain.length - 1; k++) {
    const v = chain[k], p = chain[k + 1];
    push({ line: ["3", "5"], banner: `${v} ≠ s, og ${v}.π = ${p}`, what: `Skriv først ut stien til ${p}, rekursivt. Så skriver vi ut ${v}.` }, v, p + "-" + v, false);
  }
  order.s = 1;
  printed.push("s");
  push({ line: ["1", "2"], banner: "v == s: print s", what: "Vi er framme ved startnoden, så vi skriver den ut først." }, "s", null, true);
  for (let k = chain.length - 2; k >= 0; k--) {
    const v = chain[k];
    printed.push(v);
    order[v] = printed.length;
    push({ line: "6", banner: `print ${v}`, what: `Stien er nå ${printed.join(" → ")}.`, why: `Hver node skrives ut etter forelderen sin. Forelderen til ${v} er ${pi[v]}.` }, v, pi[v] + "-" + v, true);
  }
  return out;
}
export const PATH_TARGET = "x";
export const PATH_STEPS = (() => {
  const steps = dijkstraSteps(SP_NAMES, SP_POS, SP_EDGES, "s");
  const last = steps[steps.length - 1];
  const pi = {};
  SP_NAMES.forEach(n => { pi[n] = null; });
  last.edges.forEach(e => { if (e.kind === "tree") pi[e.v] = e.u; });
  const dF = { s: 0, t: 8, x: 9, y: 5, z: 7 };
  return pathSteps(PATH_TARGET, pi, dF);
})();

export function SimPathRebuild() {
  return (
    <SpSim title="Korteste vei ut fra π: følg forgjengerne bakover, og skriv ut forfra" intro="Lilla kant: forgjenger π. Vi følger π bakover fra t." steps={PATH_STEPS} codeLines={PATH_CODE}
      legend={[LEG_STATE[2], ...LEG_RING.slice(0, 1), ...LEG_EDGE]}
      figure={st => <SpGraph nodes={st.nodes} edges={st.edges} />}
      varNotes={[["v", "noden vi ser på"], ["π", "forelderen i treet"]]} />
  );
}

export const SP_PI = (() => {
  const m = {};
  DJ_STEPS[DJ_STEPS.length - 1].edges.forEach(e => { if (e.kind === "tree") m[e.v] = e.u; });
  return m;
})();

// ---------- DP-visning av DAG-Shortest-Paths (samme graf som figur 22.5) ----------
// Viser dynamisk programmering: for hver node v velges minimum av u.d + w(u, v) over inn-naboene u.
// Ingen pseudokode her. Den offisielle pseudokoden står i SimDag.
export function dpMinSteps() {
  const names = DAG_NAMES, pos = DAG_POS, edges = DAG_EDGES;
  const d = {}, pi = {}, done = {};
  names.forEach(n => { d[n] = Infinity; pi[n] = null; done[n] = false; });
  d.s = 0; done.s = true;
  const out = [];
  const push = (o) => {
    const sc = scene(names, pos, edges, d, pi, {
      state: n => (done[n] ? "b" : d[n] !== Infinity ? "g" : "w"),
      sub: n => (done[n] ? "δ=" : "d=") + dvOf(d[n]),
      U: o.U || null, V: o.V || null, E: o.E || null,
      statusOf: n => (done[n] ? "ferdig" : d[n] !== Infinity ? "estimat" : "–")
    });
    out.push(Object.assign(sc, { banner: o.banner, what: o.what, why: o.why, vars: [["u", o.U || "–", null, null, "c-u8"], ["v", o.V || "–", null, null, "c-v8"]] }));
  };
  push({ banner: "Mål: δ(s, v) for alle noder", what: "Svart: avstanden er ferdig. Grå: vi har et estimat. Hvit: ukjent (∞)." });
  push({ banner: "Start: s.d = 0", what: "Den tomme veien fra s til s har lengde 0." });
  push({ V: "t", banner: "Hvorfor denne rekkefølgen?", what: "For å regne ut v.d må vi kjenne u.d for alle inn-naboene u. Topologisk rekkefølge gir det.", why: "Vi går derfor i rekkefølgen r, s, t, x, y, z." });
  for (const v of DAG_ORDER) {
    if (v === "s") continue;
    const ins = edges.filter(e => e[1] === v);
    if (ins.length === 0) {
      d[v] = Infinity; done[v] = true;
      push({ V: v, banner: `${v} har ingen inn-kanter`, what: `Ingen vei fra s til ${v}, så ${v}.d = ∞.` });
      continue;
    }
    push({ V: v, banner: `Neste node: ${v}. Inn-naboer: ${ins.map(e => e[0]).join(", ")}`, what: "Vi har allerede avstanden til disse nodene." });
    const cands = [];
    for (const [u, , w] of ins) {
      const sum = d[u] + w;
      cands.push({ u, sum });
      push({ U: u, V: v, E: u + "-" + v, banner: `${u}.d + w(${u}, ${v}) = ${dvOf(d[u])} + ${wS(w)} = ${dvOf(sum)}`, what: `Ett alternativ til ${v}: ${dvOf(sum)}.` });
    }
    const best = Math.min(...cands.map(c => c.sum));
    const from = cands.find(c => c.sum === best).u;
    d[v] = best; pi[v] = from; done[v] = true;
    push({ V: v, banner: `Minimum: ${cands.map(c => dvOf(c.sum)).join(", ")} → ${dvOf(best)}`, what: `${v}.d = ${dvOf(best)}, og ${v}.π = ${from}. ${v} er ferdig.` });
  }
  push({ banner: "Alle avstandene er funnet", what: "Hver node ble regnet ut én gang, fordi alle inn-naboene var ferdige før den.", why: "Det er dynamisk programmering: delproblemene løses først, og svarene gjenbrukes." });
  return out;
}
export const DP_STEPS = dpMinSteps();
export function SimDpMin() {
  return (
    <SpSim title="DP på DAG: v.d er minimum av u.d + w(u, v) over inn-naboene u" intro="Grå: har estimat. Svart: ferdig. Sky ring: u, en inn-nabo. Indigo ring: v, noden vi regner ut. Gul kant: kanten vi ser på nå." steps={DP_STEPS}
      legend={[LEG_STATE[0], LEG_STATE[1], LEG_STATE[2], ...LEG_RING, ...LEG_EDGE]}
      figure={(st, part) => <SpFigure part={part} st={st} names={DAG_NAMES} big />}
      varNotes={[["u", "inn-nabo vi bruker nå"], ["v", "noden vi regner ut"]]} />
  );
}
