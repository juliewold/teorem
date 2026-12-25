// @ts-nocheck
// Forelesning 10: statiske figurer. Begreper uten prosess vises som figurer, ikke simuleringer (prinsipp 9).
// Graf A–E er den samme grafen som i forelesning 9, slik at minimalt spenntre og korteste-vei-tre kan sammenlignes.
import * as React from "react";
import { PATH_COLORS } from "../../bibliotek/korteste-vei/farger";
import { FigureBox } from "../../bibliotek/korteste-vei/Begrepsfigurer";
import { GraphFigure } from "../../bibliotek/korteste-vei/GrafFigur";
import { markedText, showNumber } from "../../bibliotek/korteste-vei/tekst";
import { pathText } from "../../bibliotek/korteste-vei/formler";
import { EXAMPLE_GRAPH, EXAMPLE_NODES } from "../../bibliotek/spenntraer/eksempelgraf";
import { rt } from "../shared/felles-komponenter";

// ---------- 5. Bellman-Ford: én kant lenger per runde ----------
// En sti med fire kanter fra s gjør at den siste noden først er riktig etter runde 4.
export function BfRundeFig() {
  const names = ["s", "a", "b", "c", "d"];
  const W = 340, H = 116, xs = [40, 100, 160, 220, 280];
  return (
    <FigureBox title="Med kantene lest fra høyre mot venstre når estimatet én node lenger per runde.">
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
            <text x={xs[i]} y={60} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="600" style={{ fill: "var(--fg)" }}>{n}</text>
            <text x={xs[i]} y={100} textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--muted)" }}>{i === 0 ? "start" : "runde " + i}</text>
          </g>
        ))}
      </svg>
    </FigureBox>
  );
}

// ---------- 7. Korteste-vei-tre og minimalt spenntre på graf A–E ----------
const SP_EDGES = new Set(["A>B", "B>C", "B>D", "C>E"]);
const MST_EDGES = new Set(["A>B", "B>C", "C>D", "D>E"]);
function ex9(kindOf) {
  const nodes = EXAMPLE_NODES.map(node => ({ ...node, st: "w" }));
  const edges = EXAMPLE_GRAPH.edges.map(([a, b, w]) => {
    const k = kindOf(a, b);
    return { u: a, v: b, w, kind: k === "cand" ? "plain" : k };
  });
  return <GraphFigure nodes={nodes} edges={edges} W={340} H={260} showD={false} showPi={false} directed={false} />;
}
export function MstSpFig() {
  const onSp = (a, b) => (SP_EDGES.has(a + ">" + b) || SP_EDGES.has(b + ">" + a) ? "tree" : "plain");
  const onMst = (a, b) => (MST_EDGES.has(a + ">" + b) || MST_EDGES.has(b + ">" + a) ? "tree" : "plain");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
      <FigureBox title="Minimalt spenntre: total vekt 2 + 3 + 4 + 7 = 16">{ex9(onMst)}</FigureBox>
      <FigureBox title="Korteste-vei-tre fra A: total vekt 2 + 3 + 5 + 8 = 18, men avstanden til E er 13">{ex9(onSp)}</FigureBox>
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
      <FigureBox title="BFS fra A: færrest kanter. Til E: A → C → E, 2 kanter og vekt 6 + 8 = 14.">{ex9(bfsOn)}</FigureBox>
      <FigureBox title="Dijkstra fra A: lavest vekt. Til E: A → B → C → E, 3 kanter og vekt 2 + 3 + 8 = 13.">{ex9((a, b) => (DJ_EDGES.has(a + ">" + b) || DJ_EDGES.has(b + ">" + a) ? "tree" : "plain"))}</FigureBox>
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
    <FigureBox title="En negativ kant alene er ikke et problem: b får d = 4 − 3 = 1, og det er en endelig, riktig avstand.">
      <GraphFigure nodes={nodes} edges={edges} W={340} H={230} showD />
    </FigureBox>
  );
}

// ---------- 10. Hvilken algoritme? (beslutningstre) ----------
// Bygget i HTML med CSS-variabler, så teksten har riktig kontrast i lys og mørk modus, og boksene vokser med innholdet.
export function DecisionFig() {
  const card = (tittel, sub, farge) => (
    <div style={{ border: "2px solid " + farge, borderRadius: 12, padding: "10px 12px", background: "var(--surface)", color: "var(--fg)", textAlign: "center", flex: "1 1 180px" }}>
      <div style={{ fontWeight: 600, fontSize: 16 }}>{tittel}</div>
      {sub && <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 2 }}>{sub}</div>}
    </div>
  );
  const lab = t => <div style={{ textAlign: "center", fontWeight: 600, fontSize: 14, color: "var(--muted)", margin: "4px 0" }}>{t}</div>;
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
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="600" style={{ fill: "var(--fg)" }}>{n}</text>
    </g>
  );
  return (
    <FigureBox title="Alle piler peker til høyre. En pil bakover gir sykel.">
      <svg viewBox="0 0 310 150" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Topologisk rekkefølge">
        <defs>
          <marker id="topo10" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
          <marker id="topo10r" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--theme-v-bad, #dc2626)" }} />
          </marker>
        </defs>
        {[[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [0, 2]].map(([i, j], k) => (
          j - i > 1
            ? <path key={"f" + k} d={`M${xs[i] + 14},${40 - 16} Q${(xs[i] + xs[j]) / 2},${-4} ${xs[j] - 14},${40 - 16}`} style={{ fill: "none", stroke: "var(--muted)" }} strokeWidth="2" markerEnd="url(#topo10)" />
            : <line key={"f" + k} x1={xs[i] + 19} y1={40} x2={xs[j] - 19} y2={40} style={{ stroke: "var(--muted)" }} strokeWidth="2" markerEnd="url(#topo10)" />
        ))}
        {xs.map((x, i) => node(x, 40, names[i]))}
        <text x="155" y="80" textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--fg)" }}>{pathText("topologisk rekkefølge: a, s, b, c, d")}</text>
        <line x1={xs[4]} y1={120} x2={xs[1]} y2={120} style={{ stroke: "var(--theme-v-bad, #dc2626)" }} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#topo10r)" />
        <text x="155" y="140" textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--theme-v-bad, #dc2626)" }}>{"bakoverpil: sykel"}</text>
      </svg>
    </FigureBox>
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
      <FigureBox title="Prim: key(C) = 3. Den letteste kanten fra treet A–B til C er B–C (vekt 3).">{left}</FigureBox>
      <FigureBox title="Dijkstra: d(C) = 5. Hele veien fra A er A → B → C = 2 + 3.">{right}</FigureBox>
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
    <FigureBox title="Bensinpriser: prisen i en stasjon pluss transportkostnaden. Billigst til Dinoco er via Octan: 30 + 10 = 40.">
      <GraphFigure nodes={nodes} edges={edges} W={340} H={270} showD />
      <div className="small" style={{ textAlign: "center", marginTop: 4 }}>{pathText("Den stiplete veien er dyrere. Hver ny bedre pris er en RELAX.")}</div>
    </FigureBox>
  );
}
