// @ts-nocheck
// Forelesning 10: simuleringene for Bellman-Ford, DAG-Shortest-Paths, Dijkstra og PRINT-PATH.
// Pseudokodene for Bellman-Ford, DAG-Shortest-Paths og Dijkstra er lysarkenes (forelesn10_kort). PRINT-PATH er
// ikke i lysarkene for forelesning 10, og er fra CLRS 22.2. Det er merket som avvik i pensumkontrollen.
// Alle steg genereres av algoritmene i lec10-algoritmer.ts, slik at tidslinjen er rekkefølgen i algoritmen.
import * as React from "react";
import { Sim10, G10, SimIntro10, dd, wt } from "./lec10-felles";
import { VCOL10, lt10 } from "./lec10-farger";
import { GRAPH_A, BF_ORDER_A, GRAPH_DAG, GRAPH_NEG, BF_ORDER_NEG, GRAPH_DJ, GRAPH_FAIL, traceBF, traceDAG, traceDijkstra, wOf } from "./lec10-algoritmer";

// ---------- Pseudokode (lysarkene) ----------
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

export const DJ_CODE = [
  { hdr: true, t: "Dijkstra(G, w, s)" },
  { n: "1", ln: 1, t: "Initialize-Single-Source(G, s)" },
  { n: "2", ln: 2, t: "S = ∅" },
  { n: "3", ln: 3, t: "Q = ∅" },
  { n: "4", ln: 4, t: "for each vertex u ∈ G.V" },
  { n: "5", ln: 5, t: "  Insert(Q, u)" },
  { n: "6", ln: 6, t: "while Q ≠ ∅" },
  { n: "7", ln: 7, t: "  u = Extract-Min(Q)" },
  { n: "8", ln: 8, t: "  S = S ∪ {u}" },
  { n: "9", ln: 9, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "10", ln: 10, t: "    Relax(u, v, w)" },
  { n: "11", ln: 11, t: "    if Relax decreased v.d" },
  { n: "12", ln: 12, t: "      Decr-Key(Q, v, v.d)" }
];

// PRINT-PATH er fra CLRS 22.2. Den er ikke i lysarkene for forelesning 10, og er merket som avvik.
export const PATH_CODE = [
  { hdr: true, t: "PRINT-PATH(G, s, v)  (CLRS)" },
  { n: "1", ln: 1, t: "if v == s" },
  { n: "2", ln: 2, t: "  print s" },
  { n: "3", ln: 3, t: "elseif v.π == NIL" },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v" },
  { n: "5", ln: 5, t: "else PRINT-PATH(G, s, v.π)" },
  { n: "6", ln: 6, t: "  print v" }
];

// ---------- Hjelpere ----------
// Tilstanden til en node i figuren: hvit = d er ∞, grå = har et estimat, svart = ferdig.
function nodeState(f, n) {
  if ((f.done && f.done.includes(n)) || (f.S && f.S.includes(n))) return "b";
  return f.d[n] === Infinity ? "w" : "g";
}

function graphFig(G, f, uid, opt = {}) {
  const nodes = G.V.map(n => ({
    id: n, x: G.pos[n][0], y: G.pos[n][1], st: nodeState(f, n), d: f.d[n], pi: f.pi[n],
    ringU: f.u === n, ringV: f.v === n
  }));
  const edges = G.E.map(([a, b, w]) => {
    const kind = f.u === a && f.v === b && !opt.noCur ? "cur" : f.pi[b] === a ? "tree" : "plain";
    return { u: a, v: b, w, kind };
  });
  return <G10 nodes={nodes} edges={edges} W={G.W || 340} H={G.H || 270} uid={uid} />;
}

// Tekst for en RELAX-sammenligning, med variablene i sin farge (lt10 gjør det).
function relaxEq(u, v, w, du, dv, sum, updated) {
  return `${v}.d = ${dd(dv)} > ${u}.d + w(${u},${v}) = ${dd(du)} + ${wt(w)} = ${dd(sum)}?  ${updated ? "Ja" : "Nei"}`;
}

// Radene med topologisk rekkefølge og køer. Brukes under figuren, og viser hvilken node som behandles.
function Chips({ label, items, color, hot = [], empty = "tom" }) {
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 800, color, minWidth: 92 }}>{label}</span>
      {items.length ? items.map((x, i) => (
        <span key={i} style={{ border: "2px solid " + color, borderRadius: 999, padding: "2px 10px", fontWeight: 900, fontSize: 15, color, background: hot.includes(i) ? "var(--line)" : "var(--surface)", boxShadow: hot.includes(i) ? "0 0 0 3px " + color : "none", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{x}</span>
      )) : <span className="small muted">{empty}</span>}
    </div>
  );
}

// ---------- Bellman-Ford: graf A ----------
// Markerer første steg i hver runde, så knappen «Neste runde» kan hoppe dit.
function markRounds(steps) {
  return steps.map((x, k) => ({ ...x, roundStart: k === 0 || x.phase !== steps[k - 1].phase }));
}

function bfSteps(G, order) {
  const F = traceBF(G, order, "s");
  return markRounds(F.map(f => {
    if (f.line.includes(1) && f.phase === "Initialisering") {
      return { phase: f.phase, line: [1], vars: [["s.d", 0]], banner: "Initialize-Single-Source", what: "s.d = 0, og alle andre d = ∞. Ingen node har forelder ennå.", f };
    }
    if (f.result === true) {
      return { phase: f.phase, line: [8], vars: [], banner: "return true", what: "Ingen kant kan forbedres. Alle d er korteste avstander, og grafen har ingen negativ sykel som kan nås fra s.", f };
    }
    if (f.result === false) {
      return { phase: f.phase, line: [7], vars: [[f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]], banner: "return false", what: "Kanten (" + f.u + ", " + f.v + ") kan fortsatt forbedres. Da finnes en negativ sykel som kan nås fra s.", f };
    }
    if (f.check) {
      return {
        phase: f.phase, line: f.line, f,
        vars: [[f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)], ["w(" + f.u + "," + f.v + ")", wt(f.w)]],
        banner: `Kontroll: ${f.v}.d = ${dd(f.dv)} > ${f.u}.d + w = ${dd(f.du)} + ${wt(f.w)} = ${dd(f.sum)}?  ${f.updated ? "Ja" : "Nei"}`,
        what: f.updated ? "Ja: fortsatt en kortere vei. Da må det finnes en negativ sykel." : "Nei: ingen endring på denne kanten.",
        f2: true
      };
    }
    const why = f.updated && f.v === "z" && f.pass === 4 ? "z får sitt riktige estimat først i runde 4: veien s → y → x → t → z har fire kanter." : (f.updated && f.v === "x" && f.pass === 2 ? "x får riktig verdi i runde 2: veien s → y → x har to kanter." : null);
    return {
      phase: f.phase, line: f.line, f,
      vars: [["i", f.pass], ["u", f.u], ["v", f.v], ["w(u,v)", wt(f.w)], [f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]],
      banner: relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
      what: f.updated ? `${f.v}.d blir ${dd(f.sum)}, og ${f.v}.π blir ${f.u}.` : `Ingen endring: ${f.v}.d er allerede ${dd(f.dv)}.`,
      why
    };
  }));
}

export function SimBellmanFord() {
  const steps = React.useMemo(() => bfSteps(GRAPH_A, BF_ORDER_A), []);
  return (
    <Sim10
      title="Bellman-Ford på graf A (to negative kanter)"
      macTitle="Bellman-Ford"
      steps={steps}
      code={BF_CODE}
      figure={(st) => graphFig(GRAPH_A, st.f, "bf10", { noCur: !st.f.u })}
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
      figure={(st) => graphFig(GRAPH_NEG, st.f, "bfn10", { noCur: !st.f.u })}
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
      return { phase: "Initialisering", line: [2], topo: f.topo, done: [], f, banner: "Initialize-Single-Source", what: "s.d = 0, alle andre d = ∞." };
    }
    if (f.phase === "Ferdig") {
      return { phase: "Ferdig", line: [], topo: f.topo, done: f.done, f, banner: "Ferdig", what: "Alle nodene er behandlet én gang. Resultatet er korteste avstand fra s til hver node, og π-pilene viser veien tilbake." };
    }
    if (f.u && f.v === undefined) {
      return { phase: f.phase, line: [3], topo: f.topo, done: f.done, u: f.u, f, banner: `Behandle ${f.u}: ${f.u}.d er riktig nå`, what: `Alle inn-kanter til ${f.u} er behandlet før ${f.u}. Derfor er ${f.u}.d riktig, og nå relakseres ut-kantene fra ${f.u}.` };
    }
    const why = f.updated && f.w < 0 ? "Negativ kant: den nye veien er kortere, og det er ikke noe problem. I en DAG behandles hver node én gang, etter at alle inn-kantene er behandlet." : null;
    return {
      phase: f.phase, line: [4, 5], topo: f.topo, done: f.done, u: f.u, v: f.v, f,
      vars: [["u", f.u], ["v", f.v], ["w(u,v)", wt(f.w)], [f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]],
      banner: relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
      what: f.updated ? `${f.v}.d blir ${dd(f.sum)}, og ${f.v}.π blir ${f.u}.` : `Ingen endring på ${f.v}.`,
      why
    };
  });
}

function TopoRow({ topo, u, done = [] }) {
  if (!topo) return null;
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 800, minWidth: 110 }}>Topologisk rekkefølge</span>
      {topo.map((n, i) => {
        const isU = n === u, isDone = done.includes(n);
        return (
          <span key={n} style={{ border: "2px solid " + (isU ? VCOL10.u : "var(--line)"), borderRadius: 999, padding: "2px 10px", fontWeight: 900, fontSize: 15, background: isDone ? "var(--line)" : "var(--surface)", color: isU ? VCOL10.u : "var(--fg)", opacity: isDone && !isU ? 0.6 : 1 }}>{n}</span>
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
      figure={(st) => graphFig(GRAPH_DAG, st.f, "dag10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <TopoRow topo={st.topo} u={st.u} done={st.done || []} />}
      minYellow={110}
    />
  );
}

// ---------- Dijkstra ----------
// neg = true for graf A. Der kan Dijkstra gi feil svar, så tekstene sier ikke at d er riktig.
function djSteps(G, neg) {
  const F = traceDijkstra(G, "s");
  return F.map(f => {
    if (f.phase === "Initialisering") {
      return { phase: "Initialisering", line: f.line, Q: f.Q, S: [], f, banner: f.banner, what: f.line.includes(1) ? "s.d = 0, alle andre d = ∞. Alle nodene legges i Q." : "S er tom. Q har alle nodene, og nøkkelen er d." };
    }
    if (f.extract) {
      const what = neg
        ? `${f.u} tas ut av Q og legges i S. Vi antar at d[${f.u}] er riktig nå, men med negative kanter kan en senere kant gi en lavere verdi.`
        : `${f.u} tas ut av Q og legges i S. Ingen kant kan senere gi ${f.u} en lavere verdi, fordi kantene ikke er negative.`;
      return { phase: f.phase, line: [6, 7, 8], Q: f.Q, S: f.S, f, u: f.u, banner: `Extract-Min: ${f.u} har lavest d i Q (${dd(f.d[f.u])})`, what };
    }
    if (f.phase === "Ferdig") {
      return { phase: "Ferdig", line: [], Q: [], S: f.S, f, banner: "Q er tom", what: "Alle nodene er i S. d er de korteste avstandene, og π-pilene danner det korteste-vei-treet." };
    }
    const note = f.updated ? (f.inQ ? "Nøkkelen i Q oppdateres (Decr-Key)." : `${f.v} er allerede i S. d endres, men ${f.v} blir ikke behandlet på nytt.`) : "Ingen endring.";
    return {
      phase: f.phase, line: f.line, Q: f.Q, S: f.S, u: f.u, v: f.v, f,
      vars: [["u", f.u], ["v", f.v], ["w(u,v)", wt(f.w)], [f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]],
      banner: relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
      what: note
    };
  });
}

// Q vises sortert etter d, med minst først. Elementet øverst er det som tas ut neste (Extract-Min), og er markert.
// Det er ikke en FIFO-kø: rekkefølgen i listen er prioriteten.
function DjQS({ st }) {
  const d = st.f.d;
  const sorted = [...(st.Q || [])].sort((a, b) => (d[a] === d[b] ? 0 : d[a] < d[b] ? -1 : 1));
  const qItems = sorted.map(n => n + "=" + dd(d[n]));
  const sItems = st.S || [];
  return (
    <div>
      <Chips label="Q (minst d først)" items={qItems} color={VCOL10.Q} hot={sorted.length ? [0] : []} empty="tom" />
      <div className="small muted" style={{ marginTop: -2 }}>{sorted.length ? "Øverst (markert) er den som tas ut neste." : ""}</div>
      <Chips label="S (ferdige)" items={sItems} color={VCOL10.S} empty="tom" />
    </div>
  );
}

export function SimDijkstra() {
  const steps = React.useMemo(() => djSteps(GRAPH_DJ, false), []);
  return (
    <Sim10
      title="Dijkstra på en graf med ikke-negative kanter"
      macTitle="Dijkstra"
      steps={steps}
      code={DJ_CODE}
      figure={(st) => graphFig(GRAPH_DJ, st.f, "dj10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <DjQS st={st} />}
      minYellow={120}
    />
  );
}

// Dijkstra på graf A, som har negative kanter. Algoritmen gir feil svar.
export function SimDijkFail() {
  const steps = React.useMemo(() => djSteps(GRAPH_FAIL, true), []);
  return (
    <Sim10
      title="Dijkstra med en negativ kant"
      macTitle="Dijkstra"
      steps={steps.map((s, k) => (k === steps.length - 1 ? { ...s, banner: "Ferdig: c.d = 3, men riktig verdi er 2", what: "b ble ferdig med d = 2, og c fikk 3 fra b. Så kom kanten a → b (−2) og ga b verdien 1. Men b var allerede i S, og c ble ikke oppdatert på nytt." } : s))}
      code={DJ_CODE}
      figure={(st) => graphFig(GRAPH_FAIL, st.f, "djf10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <DjQS st={st} />}
      minYellow={120}
    />
  );
}

// ---------- PRINT-PATH: skriver stien fra s til x ved å følge π-pilene bakover ----------
function pathSteps() {
  const F = traceDijkstra(GRAPH_DJ, "s");
  const f = F[F.length - 1];
  const pi = f.pi;
  const out = [];
  const print = [];
  const step = (banner, what, line, vis, extraWhy) => out.push({ phase: "PRINT-PATH(s, x)", line, banner, what, vars: [["v", vis.v], ["v.π", vis.pi]], f, path: [...print], vis, why: extraWhy || null });
  const rec = (v, depth) => {
    const pv = pi[v];
    if (v === "s") { print.push("s"); step("v == s", "Stien begynner i s. Vi skriver ut s.", [1, 2], { v, pi: pi[v] }); return; }
    if (pv === null) { step("v.π == NIL", "Ingen sti fra s til " + v + ".", [3, 4], { v, pi: pv }); return; }
    step("Kall: PRINT-PATH(s, " + pv + ")", "Vi går til forelderen " + pv + " først, fordi stien skrives fra s.", [5], { v, pi: pv });
    rec(pv, depth + 1);
    print.push(v);
    step("print " + v, "Stien så langt er skrevet ut. Neste node er " + v + ".", [6], { v, pi: pv });
  };
  rec("x", 0);
  step("Ferdig", "Stien er s → y → t → x. Vekten er 5 + 3 + 1 = 9, som er d(x).", [], { v: "x", pi: pi.x });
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
      figure={(st) => {
        const f = st.f;
        const path = new Set(st.path || []);
        const nodes = GRAPH_DJ.V.map(n => ({ id: n, x: GRAPH_DJ.pos[n][0], y: GRAPH_DJ.pos[n][1], st: "b", d: f.d[n], pi: f.pi[n], ringU: st.vis && st.vis.v === n, ringV: false }));
        const edges = GRAPH_DJ.E.map(([a, b, w]) => ({ u: a, v: b, w, kind: f.pi[b] === a ? "tree" : "plain" }));
        return <G10 nodes={nodes} edges={edges} W={340} H={270} uid="path10" />;
      }}
      extra={(st) => <Chips label="Utskrift" items={st.path || []} color={VCOL10.u} empty="ingen ennå" />}
      minYellow={110}
    />
  );
}
