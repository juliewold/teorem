// @ts-nocheck
// Forelesning 10: statiske figurer. Begreper uten prosess vises som figurer, ikke simuleringer (prinsipp 9).
// Graf A–E er den samme grafen som i forelesning 9, slik at minimalt spenntre og korteste-vei-tre kan sammenlignes.
import * as React from "react";
import { G10, dd, wt } from "./lec10-felles";
import { VCOL10, STATE10, EDGE10, lt10, rtc } from "./lec10-farger";
import { EX_V, EX_POS, EX_E, EX_W, EX_ADJ } from "../forelesning-09/lec9-felles";
import { GRAPH_DJ, traceDijkstra, traceBF, GRAPH_NEG, BF_ORDER_NEG } from "./lec10-algoritmer";
import { rt } from "../shared/felles-komponenter";

// Statiske figurer: fyller opptil 600 px, så de utnytter bredden. Grafens egen maxWidth overstyres i denne containeren.
function Box({ children, title }) {
  return (
    <figure className="g10-wrap" style={{ margin: "10px auto", maxWidth: 600, minWidth: 0, width: "100%" }}>
      <style>{".g10-wrap svg{height:auto}"}</style>
      {title && <figcaption style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{lt10(title)}</figcaption>}
      {children}
    </figure>
  );
}

// ---------- 1. Raskeste vei: kantvekter og avstander ----------
// s → b → a → t gir 2 + 1 + 5 = 8, mens s → a → t gir 4 + 5 = 9. Den raskeste veien er ikke den med færrest kanter.
const RV = {
  V: ["s", "a", "b", "t"],
  E: [["s", "a", 4], ["s", "b", 2], ["b", "a", 1], ["a", "t", 5], ["b", "t", 9]],
  pos: { s: [50, 135], a: [175, 45], b: [175, 225], t: [300, 135] }
};
export function RaskesteVeiFig() {
  const best = new Set(["s>b", "b>a", "a>t"]);
  const nodes = RV.V.map(n => ({ id: n, x: RV.pos[n][0], y: RV.pos[n][1], st: n === "s" ? "b" : "w" }));
  const edges = RV.E.map(([a, b, w]) => ({ u: a, v: b, w, kind: best.has(a + ">" + b) ? "cur" : "plain" }));
  return (
    <Box title="Raskeste vei fra s til t. Den gule veien har lavest total vekt, 2 + 1 + 5 = 8.">
      <G10 nodes={nodes} edges={edges} W={340} H={270} showD={false} showPi={false} uid="rv10" />
      <div className="small" style={{ textAlign: "center", marginTop: 4 }}>{rtc("s → a → t: 4 + 5 = 9 · s → b → a → t: 2 + 1 + 5 = 8")}</div>
    </Box>
  );
}

// ---------- 2. Negative sykler: nåbar og ikke nåbar ----------
export function NegSyklerFig() {
  const nodesA = [
    { id: "s", x: 50, y: 110, st: "b" }, { id: "a", x: 150, y: 50, st: "w" }, { id: "b", x: 150, y: 170, st: "w" }
  ];
  const edgesA = [{ u: "s", v: "a", w: 2, kind: "plain" }, { u: "a", v: "b", w: 3, kind: "plain" }, { u: "b", v: "a", w: -4, kind: "plain" }];
  const nodesB = [
    { id: "s", x: 50, y: 110, st: "b" }, { id: "a", x: 150, y: 60, st: "w" }, { id: "c", x: 60, y: 200, st: "w" }, { id: "d", x: 170, y: 200, st: "w" }
  ];
  const edgesB = [{ u: "s", v: "a", w: 2, kind: "plain" }, { u: "c", v: "d", w: 3, kind: "plain" }, { u: "d", v: "c", w: -4, kind: "plain" }];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
      <Box title="Nåbar: s → a → b → a gir en sykel med vekt 3 − 4 = −1" maxW={300}>
        <G10 nodes={nodesA} edges={edgesA} W={300} H={230} showD={false} showPi={false} uid="nega10" />
        <div className="small" style={{ textAlign: "center" }}>{rtc("Korteste vei til a og b er −∞. Bellman-Ford svarer FALSE.")}</div>
      </Box>
      <Box title="Ikke nåbar: sykelen c ↔ d kan ikke nås fra s" maxW={300}>
        <G10 nodes={nodesB} edges={edgesB} W={300} H={230} showD={false} showPi={false} uid="negb10" />
        <div className="small" style={{ textAlign: "center" }}>{rtc("Sykelen skaper ingen problemer. Bellman-Ford svarer TRUE.")}</div>
      </Box>
    </div>
  );
}

// ---------- 3. Korteste-vei-tre (π-pilene) ----------
export function KorresTreFig() {
  const F = traceDijkstra(GRAPH_DJ, "s");
  const f = F[F.length - 1];
  const nodes = GRAPH_DJ.V.map(n => ({ id: n, x: GRAPH_DJ.pos[n][0], y: GRAPH_DJ.pos[n][1], st: "b", d: f.d[n], pi: f.pi[n] }));
  const edges = GRAPH_DJ.E.map(([a, b, w]) => ({ u: a, v: b, w, kind: f.pi[b] === a ? "tree" : "plain" }));
  return (
    <Box title="Korteste-vei-tre fra s på graf C. Brune piler er π-pilene. Tallet er d, avstanden fra s.">
      <G10 nodes={nodes} edges={edges} W={GRAPH_DJ.W} H={GRAPH_DJ.H} uid="tree10" />
    </Box>
  );
}

// ---------- 4. DP-koblingen: v.d er minimum over inn-naboene ----------
export function DpKoblingFig() {
  const nodes = [
    { id: "u1", x: 50, y: 45, st: "g", d: 2 }, { id: "u2", x: 50, y: 135, st: "g", d: 4 }, { id: "u3", x: 50, y: 225, st: "g", d: 3 },
    { id: "v", x: 260, y: 135, st: "w", d: "∞" }
  ];
  const edges = [
    { u: "u1", v: "v", w: 5, kind: "plain" }, { u: "u2", v: "v", w: 1, kind: "cur" }, { u: "u3", v: "v", w: 4, kind: "plain" }
  ];
  return (
    <Box title="Den tykke kanten gir minimum.">
      <G10 nodes={nodes} edges={edges} W={340} H={270} showD={true} showPi={false} uid="dp10" />
      <table className="tab" style={{ marginTop: 4 }}>
        <thead><tr><th>Kant</th><th>u.d + w(u,v)</th><th></th></tr></thead>
        <tbody>
          <tr><td>u1 → v</td><td>2 + 5 = 7</td><td></td></tr>
          <tr><td><b>u2 → v</b></td><td><b>4 + 1 = 5</b></td><td><b>minst</b></td></tr>
          <tr><td>u3 → v</td><td>3 + 4 = 7</td><td></td></tr>
        </tbody>
      </table>
    </Box>
  );
}

// ---------- 5. Bellman-Ford: én kant lenger per runde ----------
// En sti med fire kanter fra s gjør at den siste noden først er riktig etter runde 4.
export function BfRundeFig() {
  const names = ["s", "a", "b", "c", "d"];
  const W = 340, H = 150, xs = [40, 100, 160, 220, 280];
  return (
    <Box title="En sti med fire kanter fra s. Etter hver runde er én node til riktig." maxW={380}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Kjede av fem noder">
        <defs>
          <marker id="bfr10" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
        </defs>
        {names.slice(1).map((n, i) => (
          <line key={"l" + i} x1={xs[i] + 22} y1={60} x2={xs[i + 1] - 24} y2={60} style={{ stroke: "var(--muted)" }} strokeWidth="2.5" markerEnd="url(#bfr10)" />
        ))}
        {names.map((n, i) => (
          <g key={n}>
            <circle cx={xs[i]} cy={60} r={20} strokeWidth="2.5" style={{ fill: "var(--surface)", stroke: "var(--fg)" }} />
            <text x={xs[i]} y={60} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="900" style={{ fill: "var(--fg)" }}>{n}</text>
            <text x={xs[i]} y={100} textAnchor="middle" fontSize="13" fontWeight="800" style={{ fill: "var(--muted)" }}>{"runde " + i}</text>
          </g>
        ))}
        <text x={W / 2} y={135} textAnchor="middle" fontSize="13" fontWeight="800" style={{ fill: "var(--fg)" }}>{"Node med i kanter fra s er riktig etter runde i. Ett steg per runde."}</text>
      </svg>
    </Box>
  );
}

// ---------- 6. Prim og Dijkstra: key og d er ulike ting ----------
// Graf A–E etter at A og B er ferdige. Prim: key er den letteste kanten inn til treet. Dijkstra: d er hele veien fra A.
export function PrimDijkstraFig() {
  const ids = ["C", "D", "E"];
  const rows = [
    { label: "key (Prim)", col: VCOL10.key, vals: { C: 3, D: 5, E: "∞" } },
    { label: "d (Dijkstra)", col: VCOL10.d, vals: { C: 5, D: 7, E: "∞" } }
  ];
  const cell = { border: "2px solid", borderRadius: 8, minHeight: 30, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, background: "var(--surface)", fontVariantNumeric: "tabular-nums" };
  return (
    <Box title="Etter at A og B er ferdige (A er startnoden)." maxW={380}>
      <div style={{ display: "grid", gridTemplateColumns: "auto repeat(3, minmax(44px, 1fr))", gap: 6, alignItems: "center", maxWidth: 380 }}>
        <span />
        {ids.map(v => <span key={"h" + v} style={{ textAlign: "center", fontWeight: 800, fontSize: 14, borderRadius: 999, background: "var(--line)", padding: "2px 6px" }}>{v}</span>)}
        {rows.map(r => (
          <React.Fragment key={r.label}>
            <span style={{ fontWeight: 900, fontSize: 14, color: r.col, paddingRight: 4 }}>{r.label}</span>
            {ids.map(v => <span key={r.label + v} style={{ ...cell, borderColor: r.col, color: r.col }}>{r.vals[v]}</span>)}
          </React.Fragment>
        ))}
      </div>
      <div className="small" style={{ marginTop: 6 }}>{rtc("key(C) = 3 er den letteste kanten fra treet til C (B–C). d(C) = 5 er hele veien A → B → C.")}</div>
    </Box>
  );
}

// ---------- 7. Korteste-vei-tre og minimalt spenntre på graf A–E ----------
const SP_EDGES = new Set(["A>B", "B>C", "B>D", "C>E"]);
const MST_EDGES = new Set(["A>B", "B>C", "C>D", "D>E"]);
function ex9(kindOf) {
  const nodes = EX_V.map(v => ({ id: v, x: EX_POS[v][0], y: EX_POS[v][1], st: "w" }));
  const edges = EX_E.map(([a, b, w]) => {
    const k = kindOf(a, b);
    return { u: a, v: b, w, kind: k === "cand" ? "plain" : k };
  });
  return <G10 nodes={nodes} edges={edges} W={340} H={260} showD={false} showPi={false} directed={false} uid={"ex10-" + Math.random().toString(36).slice(2, 6)} />;
}
export function MstSpFig() {
  const onSp = (a, b) => (SP_EDGES.has(a + ">" + b) || SP_EDGES.has(b + ">" + a) ? "tree" : "plain");
  const onMst = (a, b) => (MST_EDGES.has(a + ">" + b) || MST_EDGES.has(b + ">" + a) ? "tree" : "plain");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
      <Box title="Minimalt spenntre: total vekt 2 + 3 + 4 + 7 = 16" maxW={330}>{ex9(onMst)}</Box>
      <Box title="Korteste-vei-tre fra A: total vekt 2 + 3 + 5 + 8 = 18, men avstanden til E er 13" maxW={330}>{ex9(onSp)}</Box>
    </div>
  );
}

// ---------- 8. BFS og Dijkstra: færrest kanter mot lavest vekt ----------
const BFS_EDGES = new Set(["A>B", "A>C", "B>D", "C>E"]);
const DJ_EDGES = new Set(["A>B", "B>C", "B>D", "C>E"]);
export function BfsDjFig() {
  const bfsOn = (a, b) => (BFS_EDGES.has(a + ">" + b) || BFS_EDGES.has(b + ">" + a) ? "tree" : "plain");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
      <Box title="BFS fra A: færrest kanter. Til E: A → C → E, 2 kanter og vekt 6 + 8 = 14." maxW={330}>{ex9(bfsOn)}</Box>
      <Box title="Dijkstra fra A: lavest vekt. Til E: A → B → C → E, 3 kanter og vekt 2 + 3 + 8 = 13." maxW={330}>{ex9((a, b) => (DJ_EDGES.has(a + ">" + b) || DJ_EDGES.has(b + ">" + a) ? "tree" : "plain"))}</Box>
    </div>
  );
}

// ---------- 9. En negativ kant alene er ikke et problem ----------
// s → a (4), a → b (−3). Avstanden til b er 1, og det er en endelig, riktig verdi.
export function NegKantFig() {
  const nodes = [
    { id: "s", x: 45, y: 110, st: "b", d: 0 }, { id: "a", x: 160, y: 110, st: "g", d: 4 }, { id: "b", x: 275, y: 110, st: "g", d: 1 }
  ];
  const edges = [{ u: "s", v: "a", w: 4, kind: "plain" }, { u: "a", v: "b", w: -3, kind: "cur" }];
  return (
    <Box title="En negativ kant alene er ikke et problem: b får d = 4 − 3 = 1, og det er en endelig, riktig avstand." maxW={360}>
      <G10 nodes={nodes} edges={edges} W={340} H={230} showD uid="negk10" />
    </Box>
  );
}

// ---------- 10. Hvilken algoritme? (beslutningstre) ----------
// Bygget i HTML med CSS-variabler, så teksten har riktig kontrast i lys og mørk modus, og boksene vokser med innholdet.
export function DecisionFig() {
  const card = (tittel, sub, farge) => (
    <div style={{ border: "2px solid " + farge, borderRadius: 12, padding: "10px 12px", background: "var(--surface)", color: "var(--fg)", textAlign: "center", flex: "1 1 180px" }}>
      <div style={{ fontWeight: 900, fontSize: 16 }}>{tittel}</div>
      {sub && <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 2 }}>{sub}</div>}
    </div>
  );
  const lab = t => <div style={{ textAlign: "center", fontWeight: 900, fontSize: 14, color: "var(--muted)", margin: "4px 0" }}>{t}</div>;
  return (
    <div style={{ maxWidth: 760, margin: "10px auto", display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "center" }}>{card("Er grafen en DAG?", "ingen sykler", "var(--fg)")}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 240px" }}>{lab("ja ↓")}{card("DAG-Shortest-Paths", "topologisk sortering, også med negative kanter", "var(--fg)")}</div>
        <div style={{ flex: "2 1 380px" }}>
          {lab("nei ↓")}
          <div style={{ display: "flex", justifyContent: "center" }}>{card("Har grafen negative kanter?", null, "var(--fg)")}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
            <div style={{ flex: "1 1 180px" }}>{lab("ja ↓")}{card("Bellman-Ford", "oppdager negative sykler som kan nås", "var(--fg)")}</div>
            <div style={{ flex: "1 1 180px" }}>{lab("nei ↓")}{card("Dijkstra", "alle kanter er ≥ 0", "var(--fg)")}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- 11. Topologisk rekkefølge og DAG ----------
export function TopoFig() {
  const xs = [30, 90, 150, 210, 270];
  const names = ["a", "s", "b", "c", "d"];
  const node = (x, y, n, col) => (
    <g key={"n" + n + x + y}>
      <circle cx={x} cy={y} r="18" strokeWidth="2.5" style={{ fill: "var(--surface)", stroke: col || "var(--fg)" }} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" style={{ fill: "var(--fg)" }}>{n}</text>
    </g>
  );
  return (
    <Box title="Alle piler peker til høyre. En pil bakover gir sykel." maxW={380}>
      <svg viewBox="0 0 310 150" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Topologisk rekkefølge">
        <defs>
          <marker id="topo10" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
          <marker id="topo10r" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "#dc2626" }} />
          </marker>
        </defs>
        {[[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [0, 2]].map(([i, j], k) => (
          j - i > 1
            ? <path key={"f" + k} d={`M${xs[i] + 14},${40 - 16} Q${(xs[i] + xs[j]) / 2},${-4} ${xs[j] - 14},${40 - 16}`} style={{ fill: "none", stroke: "var(--muted)" }} strokeWidth="2" markerEnd="url(#topo10)" />
            : <line key={"f" + k} x1={xs[i] + 19} y1={40} x2={xs[j] - 19} y2={40} style={{ stroke: "var(--muted)" }} strokeWidth="2" markerEnd="url(#topo10)" />
        ))}
        {xs.map((x, i) => node(x, 40, names[i]))}
        <text x="155" y="80" textAnchor="middle" fontSize="13" fontWeight="800" style={{ fill: "var(--fg)" }}>{rtc("topologisk rekkefølge: a, s, b, c, d")}</text>
        <line x1={xs[4]} y1={120} x2={xs[1]} y2={120} style={{ stroke: "#dc2626" }} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#topo10r)" />
        <text x="155" y="140" textAnchor="middle" fontSize="13" fontWeight="800" style={{ fill: "#dc2626" }}>{"bakoverpil: sykel"}</text>
      </svg>
    </Box>
  );
}

// ---------- 12. Prim og Dijkstra på samme graf ----------
// Begge har A som start og B som ferdig. Prim: key(C) er den letteste kanten inn til treet (B–C = 3).
// Dijkstra: d(C) er hele veien fra A (A → B → C = 5).
export function PrimDijkstraGrafFig() {
  const left = ex9((a, b) => {
    const k = a + b;
    if (k === "AB" || k === "BA") return "tree";
    if (k === "BC" || k === "CB") return "cur";
    if (k === "BD" || k === "DB") return "cand";
    return "plain";
  });
  const right = ex9((a, b) => {
    const k = a + b;
    if (k === "AB" || k === "BA") return "tree";
    if (k === "BC" || k === "CB") return "cur";
    return "plain";
  });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
      <Box title="Prim: key(C) = 3. Den letteste kanten fra treet A–B til C er B–C (vekt 3)." maxW={330}>{left}</Box>
      <Box title="Dijkstra: d(C) = 5. Hele veien fra A er A → B → C = 2 + 3." maxW={330}>{right}</Box>
    </div>
  );
}

// ---------- 13. Bensinstasjoner: RELAX som prisendring (lysark 3–19) ----------
// Alaco har gratis bensin (0). Billigst til Dinoco er via Octan: 30 + 10 = 40, mot 0 + 50 direkte.
// Xero får 60 via Dinoco (40 + 20), mot 70 via Octan (30 + 40).
export function BensinFig() {
  const nodes = [
    { id: "Alaco", x: 45, y: 60, st: "b", d: 0 }, { id: "Dinoco", x: 290, y: 60, st: "g", d: 40 },
    { id: "Octan", x: 45, y: 215, st: "g", d: 30 }, { id: "Xero", x: 290, y: 215, st: "g", d: 60 }
  ];
  const edges = [
    { u: "Alaco", v: "Dinoco", w: 50, kind: "rej" }, { u: "Alaco", v: "Octan", w: 30, kind: "tree" },
    { u: "Octan", v: "Dinoco", w: 10, kind: "tree" }, { u: "Dinoco", v: "Xero", w: 20, kind: "tree" },
    { u: "Octan", v: "Xero", w: 40, kind: "rej" }
  ];
  return (
    <Box title="Bensinpriser: prisen i en stasjon pluss transportkostnaden. Billigst til Dinoco er via Octan: 30 + 10 = 40." maxW={380}>
      <G10 nodes={nodes} edges={edges} W={340} H={270} showD uid="bens10" />
      <div className="small" style={{ textAlign: "center", marginTop: 4 }}>{rtc("Den stiplete veien er dyrere. Hver ny bedre pris er en RELAX.")}</div>
    </Box>
  );
}
