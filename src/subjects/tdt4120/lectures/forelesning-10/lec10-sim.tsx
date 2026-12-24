// @ts-nocheck
// Forelesning 10: simuleringene for Bellman-Ford, DAG-Shortest-Paths og PRINT-PATH. Dijkstra ligger i fagbiblioteket.
// Pseudokodene for Bellman-Ford og DAG-Shortest-Paths følger foreleserens lysark. PRINT-PATH er
// ikke i lysarkene for forelesning 10, og er fra CLRS 4. utgave, side 608.
// Alle steg genereres av algoritmene i lec10-algoritmer.ts, slik at tidslinjen er rekkefølgen i algoritmen.
import * as React from "react";
import { DIJKSTRA_EXAMPLE } from "../../bibliotek/algoritmer/dijkstra/eksempler";
import { runDijkstra } from "../../bibliotek/algoritmer/dijkstra/kjoring";
import { PATH_COLORS } from "../../bibliotek/korteste-vei/farger";
import { ShortestPathFigure } from "../../bibliotek/korteste-vei/GrafFigur";
import { Chips } from "../../bibliotek/korteste-vei/Paneler";
import { distanceList, dOf, dValue, explainRelax, nodeName, relaxComparison, relaxVariables, showNumber } from "../../bibliotek/korteste-vei/tekst";
import { Sim10 } from "./lec10-felles";
import { GRAPH_A, BF_ORDER_A, GRAPH_DAG, GRAPH_NEG, BF_ORDER_NEG, traceBF, traceDAG } from "./lec10-algoritmer";

// ---------- Pseudokode (lysarkene) ----------
export const INIT_CODE = [
  { hdr: true, t: "Initialize-Single-Source(G, s)" },
  { n: "1", ln: 1, t: "for each vertex v ∈ G.V" },
  { n: "2", ln: 2, t: "  v.d = ∞" },
  { n: "3", ln: 3, t: "  v.π = NIL" },
  { n: "4", ln: 4, t: "s.d = 0" }
];

export const BF_CODE = [
  { hdr: true, t: "Bellman-Ford(G, w, s)" },
  { n: "1", ln: 1, t: "Initialize-Single-Source(G, s)" },
  { n: "2", ln: 2, t: "for i = 1 to |G.V| − 1" },
  { n: "3", ln: 3, t: "  for each edge (u, v) ∈ G.E" },
  { n: "4", ln: 4, t: "    Relax(u, v, w)" },
  { n: "5", ln: 5, t: "for each edge (u, v) ∈ G.E" },
  { n: "6", ln: 6, t: "  if v.d > u.d + w(u, v)" },
  { n: "7", ln: 7, t: "    return false" },
  { n: "8", ln: 8, t: "return true" }
];

export const DAG_CODE = [
  { hdr: true, t: "Dag-Shortest-Paths(G, w, s)" },
  { n: "1", ln: 1, t: "topologically sort G" },
  { n: "2", ln: 2, t: "Initialize-Single-Source(G, s)" },
  { n: "3", ln: 3, t: "for each vertex u, in topsort order" },
  { n: "4", ln: 4, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "5", ln: 5, t: "    Relax(u, v, w)" }
];

// PRINT-PATH er fra CLRS 4. utgave, side 608. Den er ikke i lysarkene for forelesning 10, og er merket som avvik.
export const PATH_CODE = [
  { hdr: true, t: "PRINT-PATH(G, s, v)  (CLRS)" },
  { n: "1", ln: 1, t: "if v == s" },
  { n: "2", ln: 2, t: "  print s" },
  { n: "3", ln: 3, t: "elseif v.π == NIL" },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v “exists”" },
  { n: "5", ln: 5, t: "else PRINT-PATH(G, s, v.π)" },
  { n: "6", ln: 6, t: "  print v" }
];

// ---------- Bellman-Ford: graf A ----------
// Markerer første steg i hver runde, så knappen «Neste runde» kan hoppe dit.
function markRounds(steps) {
  return steps.map((x, k) => ({ ...x, roundStart: k === 0 || x.phase !== steps[k - 1].phase }));
}

function bfSteps(G, order) {
  const F = traceBF(G, order, "s");
  const N = F.length;
  return markRounds(F.map((f, k) => {
    const last = k === N - 1;
    if (f.line.includes(1) && f.phase === "Initialisering") {
      return { phase: f.phase, line: [1], vars: [["s.d", 0]], banner: "Initialize-Single-Source", what: `${dOf("s")} = ${dValue(0)}, og alle andre har ${dValue(Infinity)}. Ingen node har forelder ennå.`, f };
    }
    if (f.result === true) {
      return { phase: f.phase, line: [8], vars: [], banner: "return true", what: `Ingen kant kan forbedres, så alle [[d:d]] er korteste avstander fra ${nodeName("s")}: ${distanceList(f.d)}. Det finnes ingen negativ sykel som kan nås fra ${nodeName("s")}.`, f, final: true };
    }
    if (f.result === false) {
      return { phase: f.phase, line: [7], vars: [[f.u + ".d", showNumber(f.du)], [f.v + ".d", showNumber(f.dv)]], banner: "return false", what: `Kanten (${nodeName(f.u)}, ${nodeName(f.v)}) kan fortsatt forbedres. Da finnes en negativ sykel som kan nås fra ${nodeName("s")}.`, f, final: true };
    }
    if (f.check) {
      return {
        phase: f.phase, line: f.line, f,
        vars: [[f.u + ".d", showNumber(f.du)], [f.v + ".d", showNumber(f.dv)], ["w(" + f.u + "," + f.v + ")", showNumber(f.w)]],
        banner: "Kontroll: " + relaxComparison(f),
        what: f.updated ? "Ja. Kanten kan fortsatt forbedres. Kontrollrunden endrer ingen verdier, men funnet viser at det finnes en nåbar negativ sykel." : "Nei. Kanten kan ikke forbedres, så vi sjekker neste kant.",
        f2: true
      };
    }
    const why = f.updated && f.v === "z" && f.pass === 4 ? `${nodeName("z")} får sitt riktige estimat i runde 4 med denne kantrekkefølgen: veien ${nodeName("s")} → ${nodeName("y")} → ${nodeName("x")} → ${nodeName("t")} → ${nodeName("z")} har fire kanter.` : (f.updated && f.v === "x" && f.pass === 2 ? `${nodeName("x")} får riktig verdi i runde 2: veien ${nodeName("s")} → ${nodeName("y")} → ${nodeName("x")} har to kanter.` : null);
    return {
      phase: f.phase, line: f.line, f,
      vars: [["i", f.pass], ["u", f.u], ["v", f.v], ["w(u,v)", showNumber(f.w)], [f.u + ".d", showNumber(f.du)], [f.v + ".d", f.updated ? showNumber(f.dv) + " → " + showNumber(f.sum) : showNumber(f.dv)]],
      banner: relaxComparison(f),
      what: explainRelax(f),
      why
    };
  }));
}

export function SimBellmanFord() {
  const steps = React.useMemo(() => bfSteps(GRAPH_A, BF_ORDER_A), []);
  return (
    <Sim10
      title="Bellman-Ford på graf A (tre negative kanter)"
      macTitle="Bellman-Ford"
      steps={steps}
      code={BF_CODE}
      nodeIds={GRAPH_A.V}
      figure={(st) => <ShortestPathFigure graph={GRAPH_A} {...st.f} finished={st.f.done} />}
      minYellow={130}
      lineFor={(st) => st.line}
    />
  );
}

// ---------- Bellman-Ford: negativ sykel som kan nås ----------
export function SimBFNeg() {
  const steps = React.useMemo(() => bfSteps(GRAPH_NEG, BF_ORDER_NEG), []);
  return (
    <Sim10
      title="Bellman-Ford med en negativ sykel som kan nås fra s"
      macTitle="Bellman-Ford"
      steps={steps}
      code={BF_CODE}
      nodeIds={GRAPH_NEG.V}
      figure={(st) => <ShortestPathFigure graph={GRAPH_NEG} {...st.f} finished={st.f.done} />}
      minYellow={130}
      lineFor={(st) => st.line}
    />
  );
}

// ---------- DAG-Shortest-Paths: graf A uten sykler ----------
function dagSteps() {
  const F = traceDAG(GRAPH_DAG, "s");
  return F.map(f => {
    if (f.phase === "Topologisk sortering") {
      return { phase: "Topologisk sortering", line: [1], topo: f.topo, f, banner: "Topologisk sortering", what: "Hver kant peker framover i rekkefølgen. Da er alle inn-kanter til en node behandlet før noden selv. Samme sortering som i forelesning 8." };
    }
    if (f.phase === "Initialisering") {
      return { phase: "Initialisering", line: [2], topo: f.topo, done: [], f, banner: "Initialize-Single-Source", what: `${dOf("s")} = ${dValue(0)}, og alle andre har ${dValue(Infinity)}.` };
    }
    if (f.phase === "Ferdig") {
      return { phase: "Ferdig", line: [], topo: f.topo, done: f.done, f, banner: "Alle nodene er behandlet", what: `Hver node ble behandlet én gang, i topologisk rekkefølge. [[d:d]]-verdiene er korteste avstander fra ${nodeName("s")}, og [[π:π]]-pilene viser veien tilbake. Avstandene er ${distanceList(f.d)}.`, final: true };
    }
    if (f.u && f.v === undefined) {
      return { phase: f.phase, line: [3], topo: f.topo, done: f.done, u: f.u, f, banner: `Behandle ${nodeName(f.u)}: ${dOf(f.u)} er riktig nå`, what: `Alle inn-kanter til ${nodeName(f.u)} er behandlet før ${nodeName(f.u)}. Derfor er ${dOf(f.u)} riktig, og nå relakseres ut-kantene fra ${nodeName(f.u)}.` };
    }
    const why = f.updated && f.w < 0 ? "Negativ kant: den nye veien er kortere, og det er ikke noe problem. I en DAG behandles hver node én gang, etter at alle inn-kantene er behandlet." : null;
    return {
      phase: f.phase, line: [4, 5], topo: f.topo, done: f.done, u: f.u, v: f.v, f,
      vars: relaxVariables(f),
      banner: relaxComparison(f),
      what: explainRelax(f),
      why
    };
  });
}

function TopoRow({ topo, u, done = [] }) {
  if (!topo) return null;
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 600, minWidth: 110 }}>Behandlingsrekkefølge</span>
      {topo.map((n, i) => {
        const isU = n === u, isDone = done.includes(n);
        return (
          <span key={n} title={"Nummer " + (i + 1) + " i topologisk rekkefølge"} style={{ border: "2px solid " + (isU ? PATH_COLORS.u : "var(--line)"), borderRadius: 999, padding: "2px 10px", fontWeight: 600, fontSize: 15, background: isDone ? "var(--line)" : "var(--surface)", color: isU ? PATH_COLORS.u : "var(--fg)", opacity: isDone && !isU ? 0.6 : 1 }}>{(i + 1) + ". " + n}</span>
        );
      })}
    </div>
  );
}

export function SimDag() {
  const steps = React.useMemo(dagSteps, []);
  return (
    <Sim10
      title="DAG-Shortest-Paths: nodene er i topologisk rekkefølge"
      macTitle="Dag-Shortest-Paths"
      steps={steps}
      code={DAG_CODE}
      nodeIds={GRAPH_DAG.V}
      figure={(st) => <ShortestPathFigure graph={GRAPH_DAG} {...st.f} finished={st.f.done} />}
      extra={(st) => <TopoRow topo={st.topo} u={st.u} done={st.done || []} />}
      minYellow={110}
    />
  );
}

// ---------- PRINT-PATH: skriver stien fra s til x ved å følge π-pilene bakover ----------
const { graph } = DIJKSTRA_EXAMPLE;

function pathSteps() {
  const F = runDijkstra(graph, "s");
  const f = F[F.length - 1];
  const pi = f.pi;
  const out = [];
  const print = [];
  const step = (banner, what, line, vis, extraWhy) => out.push({ phase: "PRINT-PATH(s, x)", line, banner, what, vars: [["v", vis.v], ["v.π", vis.pi]], f, path: [...print], vis, why: extraWhy || null });
  const rec = (v) => {
    const pv = pi[v];
    if (v === "s") { print.push("s"); step("v == s", `Stien begynner i ${nodeName("s")}. Vi skriver ut ${nodeName("s")}.`, [1, 2], { v, pi: pi[v] }); return; }
    if (pv === null) { step("v.π == NIL", `Ingen sti fra ${nodeName("s")} til ${nodeName(v)}.`, [3, 4], { v, pi: pv }); return; }
    step(`Kall: PRINT-PATH(s, ${pv})`, `Vi går til forelderen ${nodeName(pv)} først, fordi stien skrives fra ${nodeName("s")}.`, [5], { v, pi: pv });
    rec(pv);
    print.push(v);
    step(`print ${v}`, `Stien så langt er skrevet ut. Neste node er ${nodeName(v)}.`, [6], { v, pi: pv });
  };
  rec("x");
  step("Stien er ferdig", `Stien er ${nodeName("s")} → ${nodeName("y")} → ${nodeName("t")} → ${nodeName("x")}. Vekten er 5 + 3 + 1 = ${dValue(9)}, som er ${dOf("x")}.`, [], { v: "x", pi: pi.x }, null);
  return out;
}

export function SimPathRebuild() {
  const steps = React.useMemo(pathSteps, []);
  return (
    <Sim10
      title="PRINT-PATH: stien fra s til x"
      macTitle="PRINT-PATH (CLRS)"
      steps={steps}
      code={PATH_CODE}
      nodeIds={graph.V}
      figure={(st) => <ShortestPathFigure graph={graph} d={st.f.d} pi={st.f.pi} finished={graph.V} u={st.vis.v} showPi={false} />}
      extra={(st) => <Chips label="Utskrift" items={st.path || []} color={PATH_COLORS.u} empty="ingen ennå" />}
      minYellow={110}
    />
  );
}
