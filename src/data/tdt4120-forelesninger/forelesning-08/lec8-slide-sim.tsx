// @ts-nocheck
import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { Vars, rt } from "../shared/felles-komponenter";

// ---------- Forelesning 8: traversering. Pseudokodene er lysarkenes (forelesn08_kort) ----------
// BFS: trykt 866–868 (PDF 189–212). DFS og DFS-Visit: trykt 352–354 (PDF 80–93).
// Topological-Sort: trykt 521–525 (PDF 124–127). Strongly-Conn-Comp: trykt 572–575 (PDF 158–161).
// Eksemplene er lysarkenes (SCC: lysark 161, topologisk sortering: lysark 130) og CLRS-grafene for BFS og DFS.

// ---------- Farger ----------
// Nodetilstand (hvit, grå, svart) er fyll på selve noden. Variabelfarger (u, v, d, f, π, Q, time) er de samme som i teksten.
// Ytre ring: sky for u (noden vi behandler), indigo for v (naboen vi sjekker). Kanter: klassifisering, aldri rosa (rosa er n).
export const C8 = {
  u: "#0284c7", v: "#4f46e5", d: "#d97706", f: "#b45309", pi: "#7c3aed", Q: "#ea580c", time: "#475569", s: "#0f9488",
  tree: "#2563eb", back: "#dc2626", fwd: "#0891b2", cross: "#65a30d", cur: "#f59e0b", plain: "#94a3b8", muted: "#64748b"
};
const STATE = {
  w: { fill: "#ffffff", stroke: "#475569", text: "#0f172a" },
  g: { fill: "#9ca3af", stroke: "#374151", text: "#0f172a" },
  b: { fill: "#111827", stroke: "#111827", text: "#ffffff" }
};
const STATE_NAME = { w: "hvit: ikke oppdaget", g: "grå: oppdaget, ikke ferdig", b: "svart: ferdig" };
const KIND_NAME = { tree: "trekant", back: "bakoverkant", fwd: "forover-kant", cross: "kryss-kant" };
const KIND_TEXT = {
  tree: (u, v) => `${v} er hvit, så vi går dit. Kanten ${u} → ${v} er en trekant, og den er en del av DFS-skogen.`,
  back: (u, v) => `${v} er grå: den ligger på kallstakken, så ${v} er en forfar til ${u}. Kanten ${u} → ${v} er en bakoverkant, og den lager en sykel.`,
  fwd: (u, v) => `${v} er svart, og d[${v}] > d[${u}]: ${v} er en etterkommer av ${u}. Kanten ${u} → ${v} er en forover-kant.`,
  cross: (u, v) => `${v} er svart, og d[${v}] < d[${u}]: ${v} ble ferdig i en annen gren. Kanten ${u} → ${v} er en kryss-kant.`
};
// Grupperammer for ferdige komponenter i SCC. Ingen av fargene er rosa.
const COMP_COL = ["#2563eb", "#16a34a", "#ca8a04", "#0891b2", "#ea580c", "#4d7c0f"];
// Variabelnavn i pseudokoden får samme farge som i variabelpanelet og i teksten.
const PAL = { u: "c-u8", v: "c-v8", Q: "c-q8", d: "c-d8", f: "c-f8", "π": "c-pi8", s: "c-s8", time: "c-t8" };
const VV = (name, val, cls) => [name, val, null, null, cls];
const R = 22;

// ---------- Tegning ----------
// nodes: {id, x, y, label, state: "w"|"g"|"b", ringU, ringV, sub: [[tekst, farge], ...], tag, hl}
// edges: {u, v, kind: "tree"|"back"|"fwd"|"cross"|"cur"|"plain"}
// groups: [{pts: [{x, y}], color}] for ferdige komponenter
export function Graph({ nodes, edges, W = 380, H = 280, directed = false, groups = [], radius }) {
  const Rr = radius || R;
  const P = {};
  nodes.forEach(n => { P[n.id] = n; });
  const has = new Set(edges.map(e => e.u + ">" + e.v));
  const kinds = ["tree", "back", "fwd", "cross", "cur", "plain"];
  const ends = (a, b, off) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    // Pilen starter og slutter på kanten av sirkelen, med en liten avstand til sirkelen.
    return { x1: a.x + ux * (Rr + 2) + nx, y1: a.y + uy * (Rr + 2) + ny, x2: b.x - ux * (Rr + 3) + nx, y2: b.y - uy * (Rr + 3) + ny };
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {kinds.map(k => (
          <marker key={k} id={"a8-" + k} markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="10" refY="5.5" orient="auto">
            <path d="M0,0 L11,5.5 L0,11 z" fill={C8[k] || C8.plain} />
          </marker>
        ))}
      </defs>
      {groups.map((g, i) => {
        const xs = g.pts.map(p => p.x), ys = g.pts.map(p => p.y);
        const pad = Rr + 9;
        const padB = Rr + 26; // plass til d/f-tallene under nodene, så rammen ikke går gjennom dem
        return (
          <rect key={"g" + i} x={Math.min(...xs) - pad} y={Math.min(...ys) - pad} width={Math.max(...xs) - Math.min(...xs) + 2 * pad} height={Math.max(...ys) - Math.min(...ys) + pad + padB} rx="14" fill={g.color} fillOpacity="0.10" stroke={g.color} strokeWidth="2.5" strokeDasharray="6 4" />
        );
      })}
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const k = e.kind || "plain";
        const c = C8[k] || C8.plain;
        const w = k === "cur" ? 4.5 : k === "plain" ? 2 : 3;
        const mk = directed ? "url(#a8-" + k + ")" : undefined;
        if (e.u === e.v) {
          return <path key={i} d={`M${a.x + 10},${a.y - Rr + 1} C${a.x + 56},${a.y - 40} ${a.x + 56},${a.y + 28} ${a.x + 10},${a.y + Rr - 1}`} fill="none" stroke={c} strokeWidth={w} markerEnd={mk} />;
        }
        const off = directed && has.has(e.v + ">" + e.u) ? 7 : 0;
        const s = ends(a, b, off);
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={c} strokeWidth={w} markerEnd={mk} strokeLinecap="round" />;
      })}
      {nodes.map(n => {
        const st = STATE[n.state || "w"];
        const fs = String(n.label).length > 2 ? 12 : 15;
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={Rr + 11} fill="none" stroke={C8.v} strokeWidth="2.5" strokeDasharray="4 3" />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={Rr + 6} fill="none" stroke={C8.u} strokeWidth="3" strokeDasharray="5 3" />}
            <circle cx={n.x} cy={n.y} r={Rr} fill={st.fill} stroke={n.hl ? C8.cur : st.stroke} strokeWidth={n.hl ? 3.5 : 2} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="800" fill={st.text} style={{ fill: st.text }}>{n.label}</text>
            {n.tag && <text x={n.x} y={n.y - Rr - 9} textAnchor="middle" fontSize="12" fontWeight="800" fill={C8.s}>{n.tag}</text>}
            {n.sub && (
              // d og f står til høyre for noden, på samme linje som sentrum. Kanter mellom noder i samme kolonne krysser ikke denne plassen.
              <text x={n.x + Rr + 6} y={n.y + 4} textAnchor="start" fontSize="13" fontWeight="800" stroke="#ffffff" strokeWidth="4" paintOrder="stroke">
                {n.sub.map((p, k) => <tspan key={k} fill={p[1]}>{p[0]}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// Brikker for køen, kallstakken og listen.
export function Chips({ title, items, color, empty }) {
  return (
    <div style={{ margin: "6px 0", minHeight: 30 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)", marginBottom: 3 }}>{title}</div>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {items && items.length ? items.map((x, i) => (
          <span key={i} style={{ border: "2px solid " + (color || C8.muted), borderRadius: 8, padding: "1px 8px", fontWeight: 800 }}>{x}</span>
        )) : <span className="muted small">{empty || "tom"}</span>}
      </div>
    </div>
  );
}

// Tabell over d, f og π. Radene har variabelfarge, og verdiene har samme farge som i grafen.
export function DataTable({ ids, rows }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: 13, marginTop: 2 }}>
        <thead><tr><th></th>{ids.map(v => <th key={v}>{v}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <th style={{ color: r.colour }}>{r.label}</th>
              {ids.map(v => <td key={v} style={{ textAlign: "center", color: r.colour, fontWeight: 800 }}>{r.get(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Felles spiller: fast layout ----------
// Venstre: figur, tabell og gul forklaringsboks. Høyre: navigasjon øverst, hele pseudokoden uten scrolling, variabelpanelet.
function Lec8Sim({ title, steps, codeLines, figure, dataRow, legend, varNotes, minNote }) {
  const [i, setI] = React.useState(0);
  const n = steps.length;
  const cur = Math.min(i, n - 1);
  const st = steps[cur];
  const active = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const go = k => setI(Math.max(0, Math.min(n - 1, k)));
  const btn = { padding: "6px 10px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--surface)", fontWeight: 700, cursor: "pointer", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="small muted">Steg {cur + 1}/{n}</span>
      </div>
      {st.phase && (
        <div style={{ margin: "6px 0", padding: "4px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 800, fontSize: 14 }}>
          Fase {st.phase.n} av {st.phase.total}: {st.phase.name}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 12, alignItems: "start", marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <div className="small" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
            {legend.map((l, k) => (
              <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <i style={{ display: "inline-block", width: 12, height: l.shape === "line" ? 4 : 12, borderRadius: l.shape === "dot" ? "50%" : 2, background: l.color, border: l.border ? "2px solid " + l.border : "none" }} />{l.text}
              </span>
            ))}
          </div>
          {figure(st)}
          {dataRow && dataRow(st)}
          <div style={{ marginTop: 6, padding: "9px 12px", borderRadius: 12, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: minNote || 96, fontSize: 15, lineHeight: 1.45 }}>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{rt(st.banner)}</div>
            {st.what && <div style={{ marginTop: 3 }}>{rt(st.what)}</div>}
            {st.why && <div style={{ marginTop: 3, color: "#78350f" }}>{rt(st.why)}</div>}
          </div>
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
            <button style={btn} onClick={() => go(0)} disabled={cur === 0}>⏮ Start på nytt</button>
            <button style={btn} onClick={() => go(cur - 1)} disabled={cur === 0}>◀ Forrige</button>
            <button style={btn} onClick={() => go(cur + 1)} disabled={cur >= n - 1}>Neste ▶</button>
            <button style={btn} onClick={() => go(n - 1)} disabled={cur >= n - 1}>⏭ Siste</button>
          </div>
          {codeLines ? <CodePanel lines={codeLines} active={active} next={[]} maxH="none" dense pal={PAL} /> : null}
          <div style={{ marginTop: 6 }}>
            <Vars items={st.vars || []} plain />
            {varNotes && (
              <div className="small muted" style={{ marginTop: 4, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 10 }}>
                {varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- BFS (CLRS-grafen, ikke-rettet) ----------
// CLRS 4. utg., figur 20.3 (ikke-rettet graf med 9 noder). Naboene er i samme rekkefølge som i figuren.
export const BFS_V = ["r", "s", "t", "u", "v", "w", "x", "y", "z"];
export const BFS_ADJ = { s: ["r", "u", "v"], r: ["s", "t", "w"], u: ["s", "t", "y"], v: ["s", "w", "y"], t: ["r", "u"], w: ["r", "v", "x", "z"], y: ["u", "v", "x"], x: ["w", "y", "z"], z: ["w", "x"] };
// Plasseringene følger figuren, skalert til viewBox.
export const BFS_POS = { w: [142, 40], x: [291, 40], r: [75, 139], v: [211, 139], z: [360, 139], s: [142, 212], t: [40, 265], u: [142, 300], y: [244, 265] };
export const BFS_EDGES = [["r", "s"], ["r", "t"], ["r", "w"], ["s", "u"], ["s", "v"], ["t", "u"], ["u", "y"], ["v", "w"], ["v", "y"], ["w", "x"], ["w", "z"], ["x", "y"], ["x", "z"]];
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

function bfsSteps() {
  const out = [];
  const color = {}, d = {}, pi = {};
  const tree = new Set();
  let Q = [], u = null, v = null, cur = null;
  const key = (a, b) => [a, b].sort().join("|");
  const snap = (line, banner, what, why) => {
    out.push({
      line, banner, what: what || "", why: why || "", phase: null,
      vars: [VV("u", u || "–", "c-u8"), VV("v", v || "–", "c-v8"), VV("Q", Q.length ? Q.join(" ") : "∅", "c-q8")],
      view: { color: { ...color }, d: { ...d }, pi: { ...pi }, Q: [...Q], u, v, cur, tree: new Set(tree) }
    });
  };
  // Initialisering: ett steg for alle nodene u ≠ s (linje 1–4), så s (linje 5–7).
  for (const x of BFS_V) if (x !== "s") { color[x] = "w"; d[x] = "∞"; pi[x] = "NIL"; }
  snap(["1", "2", "3", "4"], "Alle noder u ≠ s er hvite, med d = ∞ og π = NIL", "Hvit betyr at noden ikke er oppdaget ennå.");
  color.s = "g"; d.s = 0; pi.s = "NIL";
  snap(["5", "6", "7"], "s blir grå: d[s] = 0 og π[s] = NIL", "s er oppdaget, og avstanden fra s til s er 0.");
  Q = ["s"];
  snap(["8", "9"], "Køen starter tom, og s legges inn: Q = s", "Køen er først inn, først ut. s er den eneste noden vi vet om.");
  while (Q.length) {
    u = Q.shift(); v = null; cur = null;
    snap(["10", "11"], `Q ≠ ∅: u = ${u} tas ut av køen`, `${u} er først i køen, så den ble oppdaget tidligst. Vi besøker ${u} nå.`);
    for (const w of BFS_ADJ[u]) {
      v = w; cur = key(u, w);
      if (color[w] === "w") {
        color[w] = "g"; d[w] = d[u] + 1; pi[w] = u; Q.push(w); tree.add(key(u, w));
        snap(["12", "13", "14", "15", "16", "17"], `${w} er hvit: oppdag ${w}`, `${w} får d = ${d[w]} og π = ${u}, og legges bakerst i køen. ${d[w]} er ett steg mer enn d[${u}].`);
      } else {
        snap(["12", "13"], `${w} er ${color[w] === "g" ? "grå" : "svart"}, altså allerede oppdaget`, `Vi gjør ingenting med ${w}.`);
      }
    }
    color[u] = "b"; v = null; cur = null;
    snap(["18"], `${u} er ferdig: svart`, `Alle naboene til ${u} er sjekket.`);
  }
  u = null; v = null; cur = null;
  snap([], "Q = ∅: alle noder som kan nås fra s er besøkt", "d er nå lik korteste avstand fra s, og π peker mot forgjengeren. Stien til z: s → r → w → z.");
  return out;
}
export const BFS_STEPS = bfsSteps();

function bfsFig(view) {
  const nodes = BFS_V.map(x => ({
    id: x, x: BFS_POS[x][0], y: BFS_POS[x][1], label: x,
    state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
    ringU: view.u === x, ringV: view.v === x,
    tag: x === "s" ? "start" : undefined,
    sub: view.d[x] !== undefined ? [["d=" + view.d[x], C8.d]] : undefined
  }));
  const edges = BFS_EDGES.map(([a, b]) => {
    const k = [a, b].sort().join("|");
    const kind = view.cur === k ? "cur" : view.tree.has(k) ? "tree" : "plain";
    return { u: a, v: b, kind };
  });
  return <Graph nodes={nodes} edges={edges} W={400} H={345} directed={false} />;
}

function bfsData(view) {
  return (
    <div>
      <Chips title="Kø Q (først inn, først ut)" items={view.Q} color={C8.Q} empty="Q er tom" />
      <DataTable ids={BFS_V} rows={[
        { label: "d", colour: C8.d, get: x => (view.d[x] !== undefined ? view.d[x] : "∞") },
        { label: "π", colour: C8.pi, get: x => (view.pi[x] !== undefined ? view.pi[x] : "–") }
      ]} />
    </div>
  );
}

export function SimBFS() {
  return (
    <Lec8Sim
      title="BFS: bredde-først-søk fra s (CLRS-grafen)"
      steps={BFS_STEPS}
      codeLines={BFS_CODE}
      legend={[{ color: STATE.w.fill, border: STATE.w.stroke, shape: "dot", text: STATE_NAME.w }, { color: STATE.g.fill, border: STATE.g.stroke, shape: "dot", text: STATE_NAME.g }, { color: STATE.b.fill, border: STATE.b.stroke, shape: "dot", text: STATE_NAME.b }, { color: C8.u, shape: "dot", text: "u: noden vi behandler" }, { color: C8.v, shape: "dot", text: "v: nabo vi sjekker" }, { color: C8.tree, shape: "line", text: "trekant (π)" }]}
      figure={st => bfsFig(st.view)}
      dataRow={st => bfsData(st.view)}
      varNotes={[["[[u8:u]]", "noden vi behandler nå"], ["[[v8:v]]", "nabo vi sjekker"], ["[[d8:d]]", "avstand fra s (antall kanter)"], ["[[pi8:π]]", "forgjenger i BFS-treet"]]}
    />
  );
}

// ---------- DFS (CLRS-grafen, rettet). Brukes også av topologisk sortering og SCC ----------
export const DFS_V = ["u", "v", "w", "x", "y", "z"];
export const DFS_ADJ = { u: ["v", "x"], v: ["y"], w: ["y", "z"], x: ["v"], y: ["x"], z: ["z"] };
// Plasseringen følger CLRS 4. utg., figur 20.4: u, v, w øverst og x, y, z nederst.
export const DFS_POS = { u: [60, 50], v: [200, 50], w: [340, 50], x: [60, 170], y: [200, 170], z: [340, 170] };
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

// Felles motor for DFS. countComp: tell komponenter (SCC fase 4). topo: sett inn i listen når noden er ferdig.
function dfsEngine(o) {
  const X = {
    out: o.out, V: o.V, ADJ: o.ADJ, color: {}, d: {}, f: {}, pi: {}, ek: {}, time: 0, stack: [], list: o.topo ? [] : null,
    comp: {}, compNo: -1, countComp: !!o.countComp, u: null, v: null, edge: null, topo: !!o.topo, gt: !!o.gt, phase: o.phase || null,
    lastSkip: false, skipNames: []
  };
  const snap = (line, banner, what, why) => {
    const groups = [];
    if (X.countComp) {
      for (let k = 0; k <= X.compNo; k++) {
        const members = X.V.filter(x => X.comp[x] === k);
        if (members.length && members.every(x => X.color[x] === "b")) groups.push({ k, members });
      }
    }
    X.out.push({
      line, banner, what: what || "", why: why || "", phase: X.phase,
      vars: [VV("time", X.time, "c-t8"), VV("u", X.u || "–", "c-u8"), VV("v", X.v || "–", "c-v8")],
      view: {
        color: { ...X.color }, d: { ...X.d }, f: { ...X.f }, pi: { ...X.pi }, ek: { ...X.ek }, stack: [...X.stack],
        list: X.list ? [...X.list] : null, comp: { ...X.comp }, groups, u: X.u, v: X.v, edge: X.edge, gt: X.gt, topo: X.topo, V: X.V, order: o.order || null
      }
    });
    X.lastSkip = false;
  };
  const visit = u => {
    X.time++; X.d[u] = X.time; X.color[u] = "g"; X.stack.push(u); X.u = u; X.v = null; X.edge = null;
    if (X.countComp) X.comp[u] = X.compNo;
    snap(["V1", "V2", "V3"], `DFS-Visit(${u}): time = ${X.time}, d[${u}] = ${X.time}, og ${u} blir grå`, `${u} er oppdaget nå, men ikke ferdig. Den ligger nå på kallstakken.`);
    for (const v of X.ADJ[u]) {
      X.v = v; X.edge = u + ">" + v;
      if (X.color[v] === "w") {
        X.pi[v] = u; X.ek[X.edge] = "tree";
        snap(["V4", "V5", "V6", "V7"], `Nabo ${v} er hvit: π[${v}] = ${u}, og DFS-Visit(${v}) kalles`, `Kanten ${u} → ${v} er en trekant. ${u} venter til DFS-Visit(${v}) er ferdig.`);
        visit(v);
        X.u = u; X.v = v; X.edge = u + ">" + v;
      } else {
        const kind = X.color[v] === "g" ? "back" : X.d[v] > X.d[u] ? "fwd" : "cross";
        X.ek[X.edge] = kind;
        snap(["V4", "V5"], `Nabo ${v}: ${v} er ${X.color[v] === "g" ? "grå" : "svart"}, altså ${KIND_NAME[kind]}`, KIND_TEXT[kind](u, v));
      }
    }
    X.time++; X.f[u] = X.time; X.color[u] = "b"; X.stack.pop(); X.u = X.stack[X.stack.length - 1] || null; X.v = null; X.edge = null;
    if (X.topo) {
      X.list.unshift(u);
      snap(["V8", "V9", "V10", "T2"], `${u} er ferdig: f[${u}] = ${X.time}. Sett ${u} først i listen`, `Listen er nå: ${X.list.join(" → ")}.`, "Noden som blir ferdig sist, kommer først i listen.");
    } else {
      snap(["V8", "V9", "V10"], `${u} er ferdig: f[${u}] = ${X.time}, og ${u} blir svart`, `Alle naboene til ${u} er sjekket.`);
    }
  };
  // Den ytre løkken. Flere svarte noder etter hverandre slås sammen til ett steg.
  const outer = (list, startLines, skipLines) => {
    for (const u of list) {
      if (X.color[u] === "w") {
        if (X.countComp) X.compNo++;
        snap(startLines, `${u} er hvit: DFS-Visit(${u})`, X.countComp ? "Hver DFS-Visit fra toppnivå i denne fasen blir én komponent." : `Vi starter en ny DFS-Visit fra ${u}.`);
        visit(u);
      } else if (X.lastSkip) {
        X.skipNames.push(u);
        X.out[X.out.length - 1].banner = `${X.skipNames.join(", ")}: allerede svarte, hopp over`;
      } else {
        X.skipNames = [u];
        snap(skipLines, `${u} er svart: hopp over`, "Denne noden er allerede besøkt.");
        X.lastSkip = true;
      }
    }
  };
  const init = startLines => {
    for (const u of X.V) { X.color[u] = "w"; X.pi[u] = "NIL"; }
    snap(startLines, "Alle noder er hvite, π = NIL, og time = 0", "Initialiseringen gjelder alle nodene. Klokken starter på null.");
  };
  return { X, snap, init, outer, visit };
}

export const DFS_STEPS = (() => {
  const out = [];
  const e = dfsEngine({ out, V: DFS_V, ADJ: DFS_ADJ });
  e.init(["1", "2", "3", "4"]);
  e.outer(DFS_V, ["5", "6", "7"], ["5", "6"]);
  e.snap([], "DFS(G) er ferdig: alle noder er svarte", `Tidsstemplene: ${DFS_V.map(x => `${x}[${e.X.d[x]}/${e.X.f[x]}]`).join(" ")}.`);
  return out;
})();

// Figur for DFS-varianter. POS og EDGES bestemmer plasseringen.
function dfsFig(view, V, POS, EDGES, H, o = {}) {
  const edges = view.gt ? EDGES.map(([a, b]) => [b, a]) : EDGES;
  const nodes = V.map(x => {
    const sub = [];
    if (view.d[x] !== undefined) sub.push([String(view.d[x]), C8.d]);
    if (view.f[x] !== undefined && view.d[x] !== undefined) { sub.push(["/", C8.muted]); sub.push([String(view.f[x]), C8.f]); }
    else if (view.f[x] !== undefined) sub.push(["f=" + view.f[x], C8.f]);
    return {
      id: x, x: POS[x][0], y: POS[x][1], label: x,
      state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
      ringU: view.u === x, ringV: view.v === x, sub: sub.length ? sub : undefined
    };
  });
  const es = edges.map(([a, b]) => {
    const k = a + ">" + b;
    const kind = view.edge === k ? "cur" : view.ek[k] || "plain";
    return { u: a, v: b, kind };
  });
  const groups = (view.groups || []).map(g => ({ pts: g.members.map(x => ({ x: POS[x][0], y: POS[x][1] })), color: COMP_COL[g.k % COMP_COL.length] }));
  return <Graph nodes={nodes} edges={es} W={380} H={H} directed groups={groups} radius={o.radius} />;
}

function dfsData(view, V) {
  return (
    <div>
      <Chips title="Kallstakk (DFS-Visit-kall som er i gang)" items={view.stack} color={C8.muted} empty="tomt: ingen kall i gang" />
      <DataTable ids={V} rows={[
        { label: "d", colour: C8.d, get: x => (view.d[x] !== undefined ? view.d[x] : "–") },
        { label: "f", colour: C8.f, get: x => (view.f[x] !== undefined ? view.f[x] : "–") },
        { label: "π", colour: C8.pi, get: x => (view.pi[x] !== undefined ? view.pi[x] : "–") }
      ]} />
    </div>
  );
}

const DFS_LEGEND = [
  { color: STATE.w.fill, border: STATE.w.stroke, shape: "dot", text: STATE_NAME.w },
  { color: STATE.g.fill, border: STATE.g.stroke, shape: "dot", text: STATE_NAME.g },
  { color: STATE.b.fill, border: STATE.b.stroke, shape: "dot", text: STATE_NAME.b },
  { color: C8.u, shape: "dot", text: "u: noden vi behandler" },
  { color: C8.v, shape: "dot", text: "v: nabo vi sjekker" },
  { color: C8.tree, shape: "line", text: "trekant" },
  { color: C8.back, shape: "line", text: "bakoverkant" },
  { color: C8.fwd, shape: "line", text: "forover-kant" },
  { color: C8.cross, shape: "line", text: "kryss-kant" }
];

export function SimDFS() {
  return (
    <Lec8Sim
      title="DFS: dybde-først-søk fra alle hvite noder (CLRS-grafen)"
      steps={DFS_STEPS}
      codeLines={DFS_CODE}
      legend={DFS_LEGEND}
      figure={st => dfsFig(st.view, DFS_V, DFS_POS, DFS_EDGES, 225)}
      dataRow={st => dfsData(st.view, DFS_V)}
      varNotes={[["[[t8:time]]", "klokken: øker ved hver start og slutt"], ["[[u8:u]]", "noden vi behandler"], ["[[v8:v]]", "nabo vi sjekker"], ["[[d8:d]], [[f8:f]]", "start- og sluttid"], ["[[pi8:π]]", "forgjenger i DFS-skogen"]]}
    />
  );
}

// ---------- H9: traversering med vilkårlig prioritetskø (appendiks F) ----------
// BFS med Q som prioritetskø: vi tar ut den node med lavest prioritet, ikke den eldste. Grafen er den samme som i BFS.
// Prioriteten er valgt her, og den er ikke en del av BFS. Hele grafen blir besøkt, uansett prioritet.
const H9_PRI = { r: 5, s: 0, t: 6, u: 2, v: 4, w: 3, x: 7, y: 1, z: 8 };
function h9Steps() {
  const out = [];
  const color = {}, pq = [], order = {};
  let k = 0, u = null;
  const snap = (banner, what, why) => {
    out.push({
      line: null, banner, what: what || "", why: why || "", phase: null,
      vars: [VV("u", u || "–", "c-u8"), VV("Q", pq.length ? pq.map(x => x + ":" + H9_PRI[x]).join(" ") : "∅", "c-q8")],
      view: { color: { ...color }, pq: [...pq], order: { ...order }, u }
    });
  };
  for (const x of BFS_V) color[x] = "w";
  snap("Startnoden s legges i prioritetskøen", "Prioriteten er et tall per node. Lavest tall tas ut først. Her er prioriteten valgt, og den er ikke en del av BFS.", "Kø med vilkårlig prioritet gir en annen rekkefølge enn BFS, men alle noder som kan nås fra s blir besøkt.");
  color.s = "g"; pq.push("s");
  snap("s er grå og i køen", `Køen: s (prioritet ${H9_PRI.s}).`);
  while (pq.length) {
    pq.sort((a, b) => H9_PRI[a] - H9_PRI[b]);
    u = pq.shift(); k++; order[u] = k;
    snap(`Ta ut u = ${u}, som har lavest prioritet (${H9_PRI[u]}) i køen`, `Vi besøker ${u} som nummer ${k}. Den som ble oppdaget først, er ikke nødvendigvis den som tas ut.`);
    const newNodes = BFS_ADJ[u].filter(w => color[w] === "w");
    for (const w of newNodes) { color[w] = "g"; pq.push(w); }
    color[u] = "b";
    snap(newNodes.length ? `Naboene ${newNodes.join(", ")} er hvite: legg dem i køen` : `${u} har ingen nye naboer`, newNodes.length ? `${u} er ferdig: svart. Hver av naboene får prioritet, og blir lagt i køen.` : `${u} er ferdig: svart. Ingen nye noder blir lagt i køen.`);
  }
  u = null;
  snap("Køen er tom: alle noder som kan nås fra s er besøkt", "Rekkefølgen er bestemt av prioritetene, ikke av avstanden fra s.", "Med binærhaug koster hver innsetting og uttak O(lg V). Hver kant gir høyst én innsetting, så totalt O(E lg V).");
  return out;
}
export const H9_STEPS = h9Steps();

function h9Fig(view) {
  const nodes = BFS_V.map(x => ({
    id: x, x: BFS_POS[x][0], y: BFS_POS[x][1], label: x,
    state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
    ringU: view.u === x,
    sub: view.color[x] === "g" ? [["p=" + H9_PRI[x], C8.Q]] : view.color[x] === "b" ? [["#" + view.order[x], C8.muted]] : undefined,
    tag: x === "s" ? "start" : undefined
  }));
  const edges = BFS_EDGES.map(([a, b]) => ({ u: a, v: b, kind: "plain" }));
  return <Graph nodes={nodes} edges={edges} W={400} H={345} directed={false} />;
}

export function SimH9() {
  return (
    <Lec8Sim
      title="H9: traversering med vilkårlig prioritetskø (grafen fra BFS)"
      steps={H9_STEPS}
      codeLines={null}
      legend={[{ color: STATE.w.fill, border: STATE.w.stroke, shape: "dot", text: STATE_NAME.w }, { color: STATE.g.fill, border: STATE.g.stroke, shape: "dot", text: "grå: i køen, p = prioritet" }, { color: STATE.b.fill, border: STATE.b.stroke, shape: "dot", text: "svart: besøkt, #nr = rekkefølge" }, { color: C8.u, shape: "dot", text: "u: noden vi tar ut" }]}
      figure={st => h9Fig(st.view)}
      dataRow={st => (
        <Chips title="Prioritetskøen (lavest prioritet først)" items={st.view.pq.slice().sort((a, b) => H9_PRI[a] - H9_PRI[b]).map(x => x + " (p=" + H9_PRI[x] + ")")} color={C8.Q} empty="tom" />
      )}
      varNotes={[["[[u8:u]]", "noden vi tar ut av køen"], ["[[q8:Q]]", "prioritetskøen: lavest prioritet først"]]}
    />
  );
}

// ---------- Topologisk sortering (lysark 130) ----------
export const TOPO_V = ["skjorte", "slips", "jakke", "belte", "klokke", "truse", "bukse", "sko", "sokker"];
export const TOPO_ADJ = { skjorte: ["slips", "belte"], slips: ["jakke"], jakke: [], belte: ["jakke"], klokke: [], truse: ["bukse", "sko"], bukse: ["sko", "belte"], sko: [], sokker: ["sko"] };
export const TOPO_POS = { skjorte: [50, 40], slips: [160, 40], jakke: [270, 40], belte: [160, 110], klokke: [270, 110], truse: [50, 180], bukse: [270, 180], sokker: [50, 250], sko: [160, 250] };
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
  const e = dfsEngine({ out, V: TOPO_V, ADJ: TOPO_ADJ, topo: true });
  e.snap(["T1"], "Topological-Sort(G) kaller DFS(G)", "Vi trenger bare sluttidene f. Listen bygges mens DFS fullfører nodene.");
  e.init(["1", "2", "3", "4"]);
  e.outer(TOPO_V, ["5", "6", "7"], ["5", "6"]);
  e.snap(["T3"], `Returner listen: ${e.X.list.join(" → ")}`, "Hver kant peker fra en node til en node lenger ut i listen. Det er en topologisk sortering.", "Sjekk: skjorte kommer før belte, og belte kommer før jakke.");
  return out;
})();

function topoFig(view) {
  return dfsFig(view, TOPO_V, TOPO_POS, TOPO_EDGES, 300, { radius: 25 });
}

export function SimTopo() {
  return (
    <Lec8Sim
      title="Topologisk sortering: DFS, og listen bygges fra fronten (lysark 130)"
      steps={TOPO_STEPS}
      codeLines={TOPO_CODE}
      legend={DFS_LEGEND.slice(0, 6)}
      figure={st => topoFig(st.view)}
      dataRow={st => (
        <div>
          <Chips title="Listen (fremst er sist ferdig)" items={st.view.list} color={C8.f} empty="tom ennå" />
        </div>
      )}
      varNotes={[["list", "den topologiske rekkefølgen, fremst først"], ["[[t8:time]]", "klokken i DFS"], ["[[u8:u]], [[v8:v]]", "node og nabo vi behandler"]]}
    />
  );
}

// ---------- Sterke komponenter (lysark 161) ----------
export const SCC_V = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const SCC_ADJ = { "1": ["2"], "2": ["3", "5", "6"], "3": ["4", "7"], "4": ["3", "8"], "5": ["1", "6"], "6": ["7"], "7": ["6", "8"], "8": [] };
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

const SCC_PHASES = ["DFS(G): finn sluttidene f", "Sorter nodene etter synkende f", "Transponer grafen: G^T", "DFS(G^T) i synkende f-rekkefølge", "Hvert DFS-tre er en sterk komponent"];
const phaseOf = n => ({ n, total: 5, name: SCC_PHASES[n - 1] });

export const SCC_STEPS = (() => {
  const out = [];
  // Fase 1: DFS(G) gir sluttidene f.
  const a = dfsEngine({ out, V: SCC_V, ADJ: SCC_ADJ, phase: phaseOf(1) });
  a.snap(["S1"], "Strongly-Conn-Comp(G): kjør DFS(G) først", "Vi trenger sluttidene f. Kantene kan ha hvilken som helst retning.");
  a.init(["1", "2", "3", "4"]);
  a.outer(SCC_V, ["5", "6", "7"], ["5", "6"]);
  const fAll = { ...a.X.f };
  const order = [...SCC_V].sort((p, q) => fAll[q] - fAll[p]);
  // Fase 2: sorter etter synkende f.
  out.push({ line: null, banner: "Sorter nodene etter synkende f", what: `Nodene med størst f er først: ${order.map(x => `${x} (${fAll[x]})`).join(", ")}.`, why: "Noden med størst f ligger i en komponent som ingen andre komponenter har kanter inn til.", phase: phaseOf(2), vars: [VV("u", "–", "c-u8"), VV("v", "–", "c-v8"), VV("time", "–", "c-t8")], view: { color: { ...a.X.color }, d: { ...a.X.d }, f: { ...fAll }, pi: { ...a.X.pi }, ek: { ...a.X.ek }, stack: [], list: null, groups: [], u: null, v: null, edge: null, gt: false, topo: false, V: SCC_V, order } });
  // Fase 3: transponering. Kantene er de samme, bare med motsatt retning.
  out.push({ line: "S2", banner: "G^T: alle kantene er snudd", what: "Hver kant u → v i G blir v → u i G^T. Nodene er de samme.", why: "Kantene i G^T: " + SCC_EDGES.map(([x, y]) => `${y}→${x}`).join(", ") + ".", phase: phaseOf(3), vars: [VV("u", "–", "c-u8"), VV("v", "–", "c-v8"), VV("time", "–", "c-t8")], view: { color: {}, d: {}, f: { ...fAll }, pi: {}, ek: {}, stack: [], list: null, groups: [], u: null, v: null, edge: null, gt: true, topo: false, V: SCC_V, order, mapping: SCC_EDGES.map(([x, y]) => `${y}→${x}`) } });
  // Fase 4: DFS(G^T) i synkende f-rekkefølge. Hver toppnivå-DFS-Visit er én komponent.
  const b = dfsEngine({ out, V: order, ADJ: SCC_ADJ_T, gt: true, countComp: true, phase: phaseOf(4), order });
  b.snap(["S3"], `DFS(G^T) starter i ${order[0]}, som har størst f`, `Startnodene er i synkende f-rekkefølge: ${order.join(", ")}.`);
  b.init(["S3", "1", "2", "3", "4"]);
  b.outer(order, ["S3", "5", "6", "7"], ["S3", "5", "6"]);
  // Fase 5: hvert DFS-tre er en komponent.
  const comps = [];
  for (let k = 0; k <= b.X.compNo; k++) comps.push(SCC_V.filter(x => b.X.comp[x] === k));
  out.push({ line: "S4", banner: "Ferdig: hvert DFS-tre fra toppnivå er én sterk komponent", what: `Komponentene er ${comps.map(c => "{" + c.join(", ") + "}").join(", ")}.`, why: "Hver node i en komponent kan nå hver annen node i komponenten, og komponentene er ikke koblet i begge retninger.", phase: phaseOf(5), vars: [VV("time", "–", "c-t8"), VV("u", "–", "c-u8"), VV("v", "–", "c-v8")], view: { color: { ...b.X.color }, d: { ...b.X.d }, f: { ...b.X.f }, pi: { ...b.X.pi }, ek: {}, stack: [], list: null, comp: { ...b.X.comp }, groups: comps.map((members, k) => ({ k, members })), u: null, v: null, edge: null, gt: true, topo: false, V: SCC_V, order } });
  return out;
})();

function sccFig(view) {
  // Fase 1–3: nodene viser bare f fra første DFS. Fase 4–5: d og f er fra DFS(G^T).
  const v2 = view.gt && view.d && Object.keys(view.d).length ? view : { ...view, d: {}, f: view.f || {} };
  return dfsFig(v2, SCC_V, SCC_POS, SCC_EDGES, 290);
}

function sccData(st) {
  const view = st.view;
  if (st.phase && st.phase.n === 2) {
    return <Chips title="Nodene i synkende f-rekkefølge" items={view.order.map(x => `${x} (${view.f[x]})`)} color={C8.f} />;
  }
  if (st.phase && st.phase.n === 3) {
    return <Chips title="Kantene i G^T (snudd)" items={view.mapping} color={C8.muted} />;
  }
  if (st.phase && st.phase.n === 1) {
    return <Chips title="Stoppe-tider f fra første DFS (G)" items={SCC_V.map(x => x + ": " + (view.f[x] !== undefined ? view.f[x] : "–"))} color={C8.f} empty="ingen ennå" />;
  }
  return <Chips title="d og f i andre DFS (G^T)" items={SCC_V.map(x => x + ": " + (view.d[x] !== undefined ? view.d[x] : "–") + "/" + (view.f[x] !== undefined ? view.f[x] : "–"))} color={C8.f} empty="ingen ennå" />;
}

export function SimSCC() {
  return (
    <Lec8Sim
      title="Sterke komponenter: fem faser (lysark 161)"
      steps={SCC_STEPS}
      codeLines={SCC_CODE}
      legend={[...DFS_LEGEND.slice(0, 6)]}
      figure={st => sccFig(st.view)}
      dataRow={st => sccData(st)}
      varNotes={[["[[f8:f]]", "sluttid fra første DFS"], ["G^T", "grafen med alle kanter snudd"], ["komponent", "hvilken DFS-Visit fra toppnivå noden tilhører"], ["[[t8:time]]", "klokken i DFS(G^T)"]]}
      minNote={110}
    />
  );
}
