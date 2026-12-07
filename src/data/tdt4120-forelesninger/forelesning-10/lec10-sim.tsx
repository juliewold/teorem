// @ts-nocheck
// Forelesning 10: simuleringene for Bellman-Ford, DAG-Shortest-Paths, Dijkstra og PRINT-PATH.
// Pseudokodene for Bellman-Ford, DAG-Shortest-Paths og Dijkstra følger foreleserens lysark. PRINT-PATH er
// ikke i lysarkene for forelesning 10, og er fra CLRS 4. utgave, side 608. Det er merket som avvik i pensumkontrollen.
// Alle steg genereres av algoritmene i lec10-algoritmer.ts, slik at tidslinjen er rekkefølgen i algoritmen.
import * as React from "react";
import { Sim10, G10, SimIntro10, dd, wt } from "./lec10-felles";
import { VCOL10, nd10, dK10, wK10, vd10, vpi10, ok10, bad10 } from "./lec10-farger";
import { GRAPH_A, BF_ORDER_A, GRAPH_DAG, GRAPH_NEG, BF_ORDER_NEG, GRAPH_DJ, GRAPH_FAIL, traceBF, traceDAG, traceDijkstra, wOf } from "./lec10-algoritmer";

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

// ---------- Hjelpere ----------
// Tilstanden til en node i figuren: hvit = d er ∞, grå = har et estimat, svart = ferdig.
function nodeState(f, n) {
  if ((f.done && f.done.includes(n)) || (f.S && f.S.includes(n))) return "b";
  return f.d[n] === undefined || f.d[n] === Infinity ? "w" : "g";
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
  return <G10 nodes={nodes} edges={edges} W={G.W || 340} H={G.H || 270} uid={uid} showPi={false} />;
}

// Endelige avstander fra s, én gang per node. Brukes i sluttsteget, slik at resultatet står i den gule boksen.
function dist10(G, d) {
  return G.V.filter(n => n !== "s").map(n => nd10(n) + " = " + dK10(d[n])).join(", ");
}

// Tekst for en RELAX-sammenligning, med variablene i sin farge og nodenavn som nøytrale brikker (lec10-farger).
function relaxEq(u, v, w, du, dv, sum, updated) {
  return `${vd10(v)} = ${dK10(dv)} > ${dK10(du)} + ${wK10(w)} = ${dK10(sum)}?  ${updated ? ok10("Ja") : bad10("Nei")}`;
}

// Forklaring av ett RELAX-steg: hvorfor v.d endres, eller hvorfor den står stille. Regnestykket står med i teksten.
function relaxWhy(f) {
  const via = `${nd10(f.u)}: ${dK10(f.du)} + ${wK10(f.w)} = ${dK10(f.sum)}`;
  if (f.du === Infinity) return `${nd10(f.u)} har ingen kjent vei fra ${nd10("s")} ennå (${vd10(f.u)} = ∞), så kanten kan ikke gi ${nd10(f.v)} en kortere vei.`;
  if (f.updated) return `Den nye veien via ${via}, og det er mindre enn ${vd10(f.v)} = ${dK10(f.dv)}. Derfor blir ${vd10(f.v)} = ${dK10(f.sum)}, og ${vpi10(f.v)} peker på ${nd10(f.u)}.`;
  return `Den nye veien via ${via}, og det er ikke mindre enn ${vd10(f.v)} = ${dK10(f.dv)}. Derfor beholder ${nd10(f.v)} verdien sin, og ${vpi10(f.v)} endres ikke.`;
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
  const N = F.length;
  return markRounds(F.map((f, k) => {
    const last = k === N - 1;
    if (f.line.includes(1) && f.phase === "Initialisering") {
      return { phase: f.phase, line: [1], vars: [["s.d", 0]], banner: "Initialize-Single-Source", what: `${vd10("s")} = ${dK10(0)}, og alle andre har ${dK10(Infinity)}. Ingen node har forelder ennå.`, f };
    }
    if (f.result === true) {
      return { phase: f.phase, line: [8], vars: [], banner: "return true", what: `Ingen kant kan forbedres, så alle [[d:d]] er korteste avstander fra ${nd10("s")}: ${dist10(G, f.d)}. Det finnes ingen negativ sykel som kan nås fra ${nd10("s")}.`, f, final: true };
    }
    if (f.result === false) {
      return { phase: f.phase, line: [7], vars: [[f.u + ".d", dd(f.du)], [f.v + ".d", dd(f.dv)]], banner: "return false", what: `Kanten (${nd10(f.u)}, ${nd10(f.v)}) kan fortsatt forbedres. Da finnes en negativ sykel som kan nås fra ${nd10("s")}.`, f, final: true };
    }
    if (f.check) {
      return {
        phase: f.phase, line: f.line, f,
        vars: [[f.u + ".d", dd(f.du)], [f.v + ".d", dd(f.dv)], ["w(" + f.u + "," + f.v + ")", wt(f.w)]],
        banner: "Kontroll: " + relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
        what: f.updated ? "Ja. Kanten kan fortsatt forbedres. Kontrollrunden endrer ingen verdier, men funnet viser at det finnes en nåbar negativ sykel." : "Nei. Kanten kan ikke forbedres, så vi sjekker neste kant.",
        f2: true
      };
    }
    const why = f.updated && f.v === "z" && f.pass === 4 ? `${nd10("z")} får sitt riktige estimat i runde 4 med denne kantrekkefølgen: veien ${nd10("s")} → ${nd10("y")} → ${nd10("x")} → ${nd10("t")} → ${nd10("z")} har fire kanter.` : (f.updated && f.v === "x" && f.pass === 2 ? `${nd10("x")} får riktig verdi i runde 2: veien ${nd10("s")} → ${nd10("y")} → ${nd10("x")} har to kanter.` : null);
    return {
      phase: f.phase, line: f.line, f,
      vars: [["i", f.pass], ["u", f.u], ["v", f.v], ["w(u,v)", wt(f.w)], [f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]],
      banner: relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
      what: relaxWhy(f),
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
      nodeIds={GRAPH_NEG.V}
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
      return { phase: "Initialisering", line: [2], topo: f.topo, done: [], f, banner: "Initialize-Single-Source", what: `${vd10("s")} = ${dK10(0)}, og alle andre har ${dK10(Infinity)}.` };
    }
    if (f.phase === "Ferdig") {
      return { phase: "Ferdig", line: [], topo: f.topo, done: f.done, f, banner: "Alle nodene er behandlet", what: `Hver node ble behandlet én gang, i topologisk rekkefølge. [[d:d]]-verdiene er korteste avstander fra ${nd10("s")}, og [[π:π]]-pilene viser veien tilbake. Avstandene er ${dist10(GRAPH_DAG, f.d)}.`, final: true };
    }
    if (f.u && f.v === undefined) {
      return { phase: f.phase, line: [3], topo: f.topo, done: f.done, u: f.u, f, banner: `Behandle ${nd10(f.u)}: ${vd10(f.u)} er riktig nå`, what: `Alle inn-kanter til ${nd10(f.u)} er behandlet før ${nd10(f.u)}. Derfor er ${vd10(f.u)} riktig, og nå relakseres ut-kantene fra ${nd10(f.u)}.` };
    }
    const why = f.updated && f.w < 0 ? "Negativ kant: den nye veien er kortere, og det er ikke noe problem. I en DAG behandles hver node én gang, etter at alle inn-kantene er behandlet." : null;
    return {
      phase: f.phase, line: [4, 5], topo: f.topo, done: f.done, u: f.u, v: f.v, f,
      vars: [["u", f.u], ["v", f.v], ["w(u,v)", wt(f.w)], [f.u + ".d", dd(f.du)], [f.v + ".d", f.updated ? dd(f.dv) + " → " + dd(f.sum) : dd(f.dv)]],
      banner: relaxEq(f.u, f.v, f.w, f.du, f.dv, f.sum, f.updated),
      what: relaxWhy(f),
      why
    };
  });
}

function TopoRow({ topo, u, done = [] }) {
  if (!topo) return null;
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 800, minWidth: 110 }}>Behandlingsrekkefølge</span>
      {topo.map((n, i) => {
        const isU = n === u, isDone = done.includes(n);
        return (
          <span key={n} title={"Nummer " + (i + 1) + " i topologisk rekkefølge"} style={{ border: "2px solid " + (isU ? VCOL10.u : "var(--line)"), borderRadius: 999, padding: "2px 10px", fontWeight: 900, fontSize: 15, background: isDone ? "var(--line)" : "var(--surface)", color: isU ? VCOL10.u : "var(--fg)", opacity: isDone && !isU ? 0.6 : 1 }}>{(i + 1) + ". " + n}</span>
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
      figure={(st) => graphFig(GRAPH_DAG, st.f, "dag10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <TopoRow topo={st.topo} u={st.u} done={st.done || []} />}
      minYellow={110}
    />
  );
}

// ---------- Dijkstra ----------
// Moteksemplet har en negativ kant. Uttakene er ikke et bevis på at estimatene er endelige.
function djSteps(G, neg) {
  const F = traceDijkstra(G, "s");
  return F.map(f => {
    if (f.phase === "Initialisering") {
      return { phase: "Initialisering", line: f.line, Q: f.Q, S: [], f, banner: f.banner, what: f.line.includes(1) ? `${vd10("s")} = ${dK10(0)}, og alle andre har ${dK10(Infinity)}.` : f.line.includes(3) ? "Opprett tomme S og Q." : "Alle nodene legges i Q med d som nøkkel." };
    }
    if (f.extract) {
      const what = neg
        ? `${nd10(f.u)} har lavest d i Q og legges i S. Med negative kanter kan en senere relaksering fortsatt senke ${vd10(f.u)}.`
        : `${nd10(f.u)} har lavest d i Q og legges i S. Alle kanter er ikke-negative, så en vei via noder som fortsatt er i Q, kan ikke bli kortere enn ${dK10(f.d[f.u])}. Derfor er ${vd10(f.u)} riktig nå.`;
      return { phase: f.phase, line: [6, 7, 8], Q: f.Q, S: f.S, f, u: f.u, banner: `Extract-Min: ${nd10(f.u)} har lavest d i Q (${dK10(f.d[f.u])})`, what };
    }
    if (f.phase === "Ferdig") {
      return { phase: "Ferdig", line: [], Q: [], S: f.S, f, banner: "Q er tom", what: `Alle nodene er i S. Endelige avstander fra ${nd10("s")}: ${dist10(G, f.d)}. [[π:π]]-pilene danner det korteste-vei-treet.`, final: true };
    }
    const extra = f.updated ? (f.inQ ? " Nøkkelen i Q oppdateres (Decr-Key)." : ` ${nd10(f.v)} er allerede i S, så nøkkelen i Q kan ikke oppdateres. Her brytes forutsetningen for algoritmen. Figuren fortsetter uten å sette noden inn igjen.`) : "";
    const note = relaxWhy(f) + extra;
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
function DjQS({ st, neg = false }) {
  const d = st.f.d;
  const sorted = [...(st.Q || [])].sort((a, b) => (d[a] === d[b] ? 0 : d[a] < d[b] ? -1 : 1));
  const qItems = sorted.map(n => n + "=" + dd(d[n]));
  const sItems = st.S || [];
  return (
    <div>
      <Chips label="Q (minst d først)" items={qItems} color={VCOL10.Q} hot={sorted.length ? [0] : []} empty="tom" />
      <div className="small muted" style={{ marginTop: -2 }}>{sorted.length ? "Første node (markert) er neste uttak. Visningen viser prioritet." : ""}</div>
      <Chips label={neg ? "S (tatt ut)" : "S (ferdige)"} items={sItems} color={VCOL10.S} empty="tom" />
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
      nodeIds={GRAPH_DJ.V}
      figure={(st) => graphFig(GRAPH_DJ, st.f, "dj10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <DjQS st={st} />}
      minYellow={120}
    />
  );
}

// Eksempel på hva som går galt når Dijkstras forutsetning brytes.
export function SimDijkFail() {
  const steps = React.useMemo(() => djSteps(GRAPH_FAIL, true), []);
  return (
    <Sim10
      title="Dijkstra med en negativ kant"
      macTitle="Dijkstra"
      steps={steps.map((s, k) => (k === steps.length - 1 ? { ...s, banner: `Feil svar: ${vd10("c")} = ${dK10(3)}, men riktig verdi er ${dK10(2)}`, what: `${nd10("b")} ble ferdig med ${vd10("b")} = ${dK10(2)}, og ${nd10("c")} fikk ${dK10(3)} fra ${nd10("b")}. Så kom kanten ${nd10("a")} → ${nd10("b")} (${wK10(-2)}) og ga ${nd10("b")} verdien ${dK10(1)}. Men ${nd10("b")} var allerede i S, og ${nd10("c")} ble ikke oppdatert på nytt.` } : s))}
      code={DJ_CODE}
      nodeIds={GRAPH_FAIL.V}
      figure={(st) => graphFig(GRAPH_FAIL, st.f, "djf10", { noCur: !st.u || st.v === undefined })}
      extra={(st) => <DjQS st={st} neg />}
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
  const rec = (v) => {
    const pv = pi[v];
    if (v === "s") { print.push("s"); step("v == s", `Stien begynner i ${nd10("s")}. Vi skriver ut ${nd10("s")}.`, [1, 2], { v, pi: pi[v] }); return; }
    if (pv === null) { step("v.π == NIL", `Ingen sti fra ${nd10("s")} til ${nd10(v)}.`, [3, 4], { v, pi: pv }); return; }
    step(`Kall: PRINT-PATH(s, ${pv})`, `Vi går til forelderen ${nd10(pv)} først, fordi stien skrives fra ${nd10("s")}.`, [5], { v, pi: pv });
    rec(pv);
    print.push(v);
    step(`print ${v}`, `Stien så langt er skrevet ut. Neste node er ${nd10(v)}.`, [6], { v, pi: pv });
  };
  rec("x");
  step("Stien er ferdig", `Stien er ${nd10("s")} → ${nd10("y")} → ${nd10("t")} → ${nd10("x")}. Vekten er 5 + 3 + 1 = ${dK10(9)}, som er ${vd10("x")}.`, [], { v: "x", pi: pi.x }, null);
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
      nodeIds={GRAPH_DJ.V}
      figure={(st) => {
        const f = st.f;
        const nodes = GRAPH_DJ.V.map(n => ({ id: n, x: GRAPH_DJ.pos[n][0], y: GRAPH_DJ.pos[n][1], st: "b", d: f.d[n], pi: f.pi[n], ringU: st.vis && st.vis.v === n, ringV: false }));
        const edges = GRAPH_DJ.E.map(([a, b, w]) => ({ u: a, v: b, w, kind: f.pi[b] === a ? "tree" : "plain" }));
        return <G10 nodes={nodes} edges={edges} W={GRAPH_DJ.W} H={GRAPH_DJ.H} uid="path10" showPi={false} />;
      }}
      extra={(st) => <Chips label="Utskrift" items={st.path || []} color={VCOL10.u} empty="ingen ennå" />}
      minYellow={110}
    />
  );
}
