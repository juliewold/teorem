// @ts-nocheck
// Forelesning 11: simuleringene. Tidslinjene kommer fra lec11-algoritmer.ts, og pseudokoden er lysarkets.
// Hver simulering viser: graf (relevante veier stiplet), matrisen med de tre cellene som sammenlignes, indekser
// i, j og k i samme farge, pseudokode, variabelpanel og en gul forklaringsboks. Steg og k-runder kan hoppes mellom.
import * as React from "react";
import { Sim11, GraphSvg11, MatrixSvg11, FW_LAYOUT, FW_TAGS, FW_CURVED, FW_LABELS, TC_LAYOUT, TC_TAGS, TC_CURVED, routeBend, labelPoints } from "./lec11-felles";
import { Sub, fmt, VCOL11, EDGE11, BSub, BNum, BVar } from "./lec11-farger";
import { FW_EDGES, TC_EDGES, floydSteps, transitiveSteps, printSteps } from "./lec11-algoritmer";

const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉" };
const subTxt = (a, b) => `${SUB[a]}${SUB[b]}`;
const ROLE = { i: ["i", VCOL11.i], j: ["j", VCOL11.j], k: ["k", VCOL11.k] };

// Kurvede kanter må få samme bøy i andre retning (normalen snur). Brukes for relevante veier som er kanter.
function bendOf(curved, u, v) {
  if (curved[u + "-" + v] !== undefined) return curved[u + "-" + v];
  if (curved[v + "-" + u] !== undefined) return -curved[v + "-" + u];
  return 0;
}

// Bøyning for en relevant vei: er det en kant, følger den kantens bøyning. Ellers går buen utenom de andre nodene.
const FW_PAIRS = FW_EDGES.map(([u, v]) => [u, v]);
const TC_PAIRS = TC_EDGES;
const FW_LBL = labelPoints(FW_LAYOUT, FW_PAIRS, FW_LABELS, FW_CURVED);
const TC_LBL = labelPoints(TC_LAYOUT, TC_PAIRS, {}, TC_CURVED);
function arcBend(P, pairs, curved, u, v, badges, labels) {
  const isEdge = pairs.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  return isEdge ? bendOf(curved, u, v) : routeBend(P, u, v, badges, labels);
}

// Kodelinjer for lysarkets pseudokode. n er linjenummeret, t er teksten.
export const FW_CODE = [
  { hdr: true, t: "FLOYD-WARSHALL'(W, n)" },
  { n: "1", t: "initialize D and Π" },
  { n: "2", t: "for k = 1 to n" },
  { n: "3", t: "  for i = 1 to n" },
  { n: "4", t: "    for j = 1 to n" },
  { n: "5", t: "      if d_ij > d_ik + d_kj" },
  { n: "6", t: "        d_ij = d_ik + d_kj" },
  { n: "7", t: "        π_ij = π_kj" },
  { n: "8", t: "return D, Π" }
];

export const PRINT_CODE = [
  { hdr: true, t: "PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)" },
  { n: "1", t: "if i == j" },
  { n: "2", t: "  print i" },
  { n: "3", t: "elseif π_ij == NIL" },
  { n: "4", t: "  print “no path from” i “to” j “exists”" },
  { n: "5", t: "else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_ij)" },
  { n: "6", t: "  print j" }
];

export const TCP_CODE = [
  { hdr: true, t: "TRANSITIVE-CLOSURE'(G, n)" },
  { n: "1", t: "initialize T" },
  { n: "2", t: "for k = 1 to n" },
  { n: "3", t: "  for i = 1 to n" },
  { n: "4", t: "    for j = 1 to n" },
  { n: "5", t: "      t_ij = t_ij ∨ (t_ik ∧ t_kj)" },
  { n: "6", t: "return T" }
];

// ---------- Floyd-Warshall ----------
const FW = floydSteps(5, FW_EDGES);

const FW_STEPS = FW.steps.map(s => {
  const { i, j, k, old, via, upd, newVal, oldPi, newPi, dik, dkj } = s;
  const lines = upd ? ["5", "6", "7"] : ["5"];
  if (i === 1 && j === 1) lines.unshift("2", "3", "4");
  const viaInf = via === Infinity;
  let eq, txt;
  if (i === k || j === k) {
    eq = <span><BSub c="d" base="d" sub={`${i}${j}`} /> = <BNum v={old} c="d" /></span>;
    txt = <span>{i === k ? "Rad" : "Kolonne"} {k} endres ikke, fordi d<sub>{k}{k}</sub> = 0. Veien via {k} blir da bare en omvei.</span>;
  } else if (viaInf) {
    eq = <span><BSub c="d" base="d" sub={`${i}${k}`} /> + <BSub c="d" base="d" sub={`${k}${j}`} /> = ∞</span>;
    txt = <span>Ingen vei via {k} er kjent ennå. d<sub>{i}{j}</sub> = {fmt(old)} står.</span>;
  } else if (upd) {
    eq = <span><BNum v={old} c="d" /> &gt; <BNum v={dik} c="d" /> + <BNum v={dkj} c="d" /> = <BNum v={via} c="d" />: <b>ja</b></span>;
    txt = <span>Veien via {k} er kortere. d<sub>{i}{j}</sub> blir <BNum v={newVal} c="d" />, og π<sub>{i}{j}</sub> = π<sub>{k}{j}</sub> = {fmt(newPi)}.</span>;
  } else {
    eq = <span><BNum v={old} c="d" /> &gt; <BNum v={dik} c="d" /> + <BNum v={dkj} c="d" /> = <BNum v={via} c="d" />: <b>nei</b></span>;
    txt = <span>Veien via {k} er ikke kortere. d<sub>{i}{j}</sub> og π<sub>{i}{j}</sub> står.</span>;
  }
  const vars = [
    [<span style={{ color: VCOL11.i, fontWeight: 900 }}>i</span>, String(i), "i"],
    [<span style={{ color: VCOL11.j, fontWeight: 900 }}>j</span>, String(j), "j"],
    [<span style={{ color: VCOL11.k, fontWeight: 900 }}>k</span>, String(k), "k"],
    [<Sub c="d" base="d" sub={`${i}${j}`} />, upd ? `${fmt(old)} → ${fmt(newVal)}` : fmt(old), "d"],
    [<Sub c="d" base="d" sub={`${i}${k}`} />, fmt(dik), "d"],
    [<Sub c="d" base="d" sub={`${k}${j}`} />, fmt(dkj), "d"],
    [<span style={{ fontWeight: 900, color: VCOL11.d }}>d<sub>{i}{k}</sub> + d<sub>{k}{j}</sub></span>, fmt(via), "d"],
    [<Sub c="pi" base="π" sub={`${i}${j}`} />, upd ? `${fmt(oldPi)} → ${fmt(newPi)}` : fmt(oldPi), "pi"]
  ];
  return { lines, vars, banner: eq, what: txt, roundStart: i === 1 && j === 1, s, i, j, k, upd, viaInf };
});

// Figuren: graf øverst (samme nodeplassering hele forelesningen), D til venstre og Π til høyre.
// Markeringer: d_ij er svart kant i tabellen og svart stiplet vei i grafen. d_ik og d_kj er grønne stiplede veier.
function FwFigure(st) {
  const s = st.s;
  const { i, j, k } = s;
  const roles = {};
  const addRole = (n, r) => { roles[n] = (roles[n] || []).concat([r]); };
  addRole(i, ROLE.i);
  addRole(j, ROLE.j);
  if (k !== i && k !== j) addRole(k, ROLE.k); else addRole(k, ROLE.k);
  const arcs = [];
  if (i !== k && s.dik !== Infinity) arcs.push({ from: i, to: k, color: VCOL11.d, dash: true, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, i, k, {}, FW_LBL), marker: "d", width: 3 });
  if (k !== j && s.dkj !== Infinity) arcs.push({ from: k, to: j, color: VCOL11.d, dash: true, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, k, j, {}, FW_LBL), marker: "d", width: 3 });
  if (i !== j && s.old !== Infinity) arcs.push({ from: i, to: j, color: "var(--fg)", dash: true, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, i, j, {}, FW_LBL), marker: "fg", width: 2.6 });
  const rowRole = { [i]: VCOL11.i, [k]: VCOL11.k };
  const colRole = { [j]: VCOL11.j, [k]: VCOL11.k };
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Graf og matriser for Floyd-Warshall">
      <GraphSvg11 id="fwg" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={arcs} roles={roles} tagPos={FW_TAGS} curved={FW_CURVED} labelOpts={FW_LABELS} />
      <MatrixSvg11 M={st.D} n={5} x0={0} y0={296} title="D" cell={34} cur={{ i, j }} used={[[i, k], [k, j]]} upd={st.upd ? [i, j] : null} rowRole={rowRole} colRole={colRole} />
      <MatrixSvg11 M={st.Pi} n={5} x0={300} y0={296} title="Π" cell={34} cur={{ i, j }} used={[[k, j]]} upd={st.upd ? [i, j] : null} rowRole={rowRole} colRole={colRole} />
    </svg>
  );
}

function fwFig(st) {
  return FwFigure({ ...st, D: st.s.D, Pi: st.s.Pi });
}

export function SimFloyd() {
  return (
    <Sim11
      steps={FW_STEPS}
      code={FW_CODE}
      title="Floyd-Warshall på grafen i lysark s. 407 (5 noder, to negative kanter)"
      macTitle="FLOYD-WARSHALL'(W, n)"
      figure={fwFig}
      figW={560}
      figH={506}
      roundLabel="k"
    />
  );
}

// ---------- Forgjengere og utskrift ----------
// Utskriften følger Π-matrisen fra den ferdige Floyd-Warshall-kjøringen, fra 1 til 2.
const PR = printSteps(FW.Pi, 1, 2);

const PR_STEPS = (() => {
  const calls = [];
  const seen = [];
  return PR.steps.map(s => {
    calls[s.depth] = [s.i, s.j];
    const stack = calls.slice(0, s.depth + 1);
    // Kallene som er gjort så langt. Kantene π_ab → b er stien som er funnet så langt.
    if (!seen.some(([a, b]) => a === s.i && b === s.j)) seen.push([s.i, s.j]);
    const edgesSoFar = seen.filter(([a, b]) => FW.Pi[a][b] !== null).map(([a, b]) => [FW.Pi[a][b], b]);
    let eq, txt;
    if (s.kind === "print" && s.line === 2) {
      eq = <span>i = j = {s.i}: <b>print {s.i}</b></span>;
      txt = <span>Vi er framme. Noden {s.i} skrives ut først, og resten kommer etter i utskriften.</span>;
    } else if (s.kind === "nopath") {
      eq = <span>π<sub>{s.i}{s.j}</sub> = NIL</span>;
      txt = <span>Det finnes ingen sti fra {s.i} til {s.j}.</span>;
    } else if (s.kind === "recurse") {
      eq = <span>π<sub>{s.i}{s.j}</sub> = <b>{s.p}</b>, så Print(Π, {s.i}, {s.p})</span>;
      txt = <span>Forgjengeren til {s.j} er {s.p}. Stien fra {s.i} til {s.p} skrives ut først.</span>;
    } else if (s.kind === "print") {
      eq = <span>print <b>{s.j}</b></span>;
      txt = <span>Stien fra {s.i} til {s.p} er skrevet ut. Nå skrives {s.j} ut etter den.</span>;
    } else {
      eq = <span>i ≠ j, og π<sub>{s.i}{s.j}</sub> = {s.p} ≠ NIL</span>;
      txt = <span>Vi må finne forgjengeren til {s.j}.</span>;
    }
    const vars = [
      [<span style={{ color: VCOL11.i, fontWeight: 900 }}>i</span>, String(s.i), "i"],
      [<span style={{ color: VCOL11.j, fontWeight: 900 }}>j</span>, String(s.j), "j"],
      [<Sub c="pi" base="π" sub={`${s.i}${s.j}`} />, s.p !== undefined ? fmt(s.p) : fmt(FW.Pi[s.i][s.j]), "pi"],
      ["Utskrift", s.out.length ? s.out.join(" ") : "tom", "i"]
    ];
    return { vars, banner: eq, what: txt, roundStart: false, s, stack, out: s.out, edgesSoFar };
  });
})();

function PrintFigure(st) {
  const s = st.s;
  // Kantene i stien: for hvert kall på kallstakken er π_ab → b en kant i den korteste veien.
  const pathArcs = st.edgesSoFar.map(([p, b]) => ({ from: p, to: b, color: VCOL11.pi, dash: false, bend: bendOf(FW_CURVED, p, b), marker: "pi", width: 4 }));
  const used = st.stack.slice(0, -1).map(([a, b]) => [a, b]);
  const rowRole = { [s.i]: VCOL11.i };
  const colRole = { [s.j]: VCOL11.j };
  const pills = st.out.map((v, idx) => (
    <g key={idx} transform={`translate(${300 + idx * 48},${462})`}>
      <rect x={0} y={0} width={38} height={38} rx={19} style={{ fill: "var(--surface)", stroke: VCOL11.i, strokeWidth: 2 }} />
      <text x={19} y={26} textAnchor="middle" fontSize="18" fontWeight="900" style={{ fill: VCOL11.i }}>{v}</text>
    </g>
  ));
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Grafen, forgjengermatrisen Π og utskriften">
      <GraphSvg11 id="prg" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={pathArcs} roles={{ [s.i]: [ROLE.i], [s.j]: [ROLE.j] }} tagPos={FW_TAGS} curved={FW_CURVED} noLabels />
      <MatrixSvg11 M={FW.Pi} n={5} x0={0} y0={296} title="Π" cell={34} cur={{ i: s.i, j: s.j }} used={used} rowRole={rowRole} colRole={colRole} />
      <text x={300} y={312} fontSize="15" fontWeight="800" style={{ fill: "var(--fg)" }}>Kallstakken</text>
      {st.stack.map(([a, b], idx) => (
        <text key={idx} x={300} y={336 + idx * 22} fontSize="15" fontWeight={idx === st.stack.length - 1 ? 900 : 600} style={{ fill: idx === st.stack.length - 1 ? "var(--fg)" : "var(--muted)" }}>
          {"Print(Π, " + a + ", " + b + ")"}
        </text>
      ))}
      <text x={300} y={448} fontSize="15" fontWeight="800" style={{ fill: "var(--fg)" }}>Utskrift</text>
      {pills}
    </svg>
  );
}

export function SimFwPath() {
  return (
    <Sim11
      steps={PR_STEPS}
      code={PRINT_CODE}
      title="Skriv ut stien fra 1 til 2 med Π (lysark s. 433)"
      macTitle="PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)"
      figure={(st) => PrintFigure(st)}
      figW={560}
      figH={506}
      roundLabel="kall"
      lineFor={(st) => {
        const s = st.s;
        if (s.kind === "nopath") return ["1", "3", "4"];
        if (s.kind === "print" && s.line === 2) return ["1", "2"];
        if (s.kind === "print") return ["6"];
        if (s.kind === "recurse") return ["5"];
        if (s.line === 1) return ["1"];
        return ["1", "3"];
      }}
    />
  );
}

// ---------- Transitiv lukning ----------
const TC = transitiveSteps(5, TC_EDGES);

const TC_STEPS = TC.steps.map(s => {
  const { i, j, k, tik, tkj, old, and, newVal, upd } = s;
  const lines = ["5"];
  if (i === 1 && j === 1) lines.unshift("2", "3", "4");
  let eq, txt;
  if (i === k || j === k) {
    eq = <span><BVar c="t">t<sub>{i}{j}</sub></BVar> = {old}</span>;
    txt = <span>{i === k ? "Rad" : "Kolonne"} {k} endres ikke. Vi trenger ingen ny vei.</span>;
  } else if (upd) {
    eq = <span>{old} ∨ ({tik} ∧ {tkj}) = <b>{newVal}</b>: <b>ja</b></span>;
    txt = <span>Det finnes en vei fra {i} til {j} via {k}, så t<sub>{i}{j}</sub> blir 1.</span>;
  } else if (old === 1) {
    eq = <span>{old} ∨ ({tik} ∧ {tkj}) = 1: <b>nei</b></span>;
    txt = <span>Det fantes allerede en vei fra {i} til {j}.</span>;
  } else {
    eq = <span>{old} ∨ ({tik} ∧ {tkj}) = 0: <b>nei</b></span>;
    txt = <span>Ingen vei via {k} ennå, så t<sub>{i}{j}</sub> blir 0.</span>;
  }
  const vars = [
    [<span style={{ color: VCOL11.i, fontWeight: 900 }}>i</span>, String(i), "i"],
    [<span style={{ color: VCOL11.j, fontWeight: 900 }}>j</span>, String(j), "j"],
    [<span style={{ color: VCOL11.k, fontWeight: 900 }}>k</span>, String(k), "k"],
    [<Sub c="t" base="t" sub={`${i}${j}`} />, upd ? `${old} → ${newVal}` : String(old), "t"],
    [<Sub c="t" base="t" sub={`${i}${k}`} />, String(tik), "t"],
    [<Sub c="t" base="t" sub={`${k}${j}`} />, String(tkj), "t"]
  ];
  return { lines, vars, banner: eq, what: txt, roundStart: i === 1 && j === 1, s, i, j, k, upd };
});

function TcFigure(st) {
  const s = st.s;
  const { i, j, k } = s;
  const roles = {};
  const add = (n, r) => { roles[n] = (roles[n] || []).concat([r]); };
  add(i, ROLE.i); add(j, ROLE.j); add(k, ROLE.k);
  const arcs = [];
  if (i !== k && tkOk(s.tik)) arcs.push({ from: i, to: k, color: VCOL11.t, dash: true, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, i, k, {}, TC_LBL), marker: "t", width: 3 });
  if (k !== j && tkOk(s.tkj)) arcs.push({ from: k, to: j, color: VCOL11.t, dash: true, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, k, j, {}, TC_LBL), marker: "t", width: 3 });
  if (i !== j) arcs.push({ from: i, to: j, color: "var(--fg)", dash: true, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, i, j, {}, TC_LBL), marker: "fg", width: 2.6 });
  const rowRole = { [i]: VCOL11.i, [k]: VCOL11.k };
  const colRole = { [j]: VCOL11.j, [k]: VCOL11.k };
  const edges = TC_EDGES.map(([u, v]) => [u, v, 1]);
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Graf og matrise for transitiv lukning">
      <GraphSvg11 id="tcg" W={560} H={270} nodes={TC_LAYOUT} edges={edges} arcs={arcs} roles={roles} tagPos={TC_TAGS} curved={TC_CURVED} noLabels />
      <MatrixSvg11 M={st.T} n={5} x0={178} y0={296} title="T" cell={34} cur={{ i, j }} used={[[i, k], [k, j]]} upd={st.upd ? [i, j] : null} rowRole={rowRole} colRole={colRole} neg={false} oneColor={VCOL11.t} />
    </svg>
  );
}
const tkOk = (x) => x === 1;

export function SimTransClosure() {
  const steps = TC_STEPS.map(x => ({ ...x, T: x.s.T }));
  return (
    <Sim11
      steps={steps}
      code={TCP_CODE}
      title="Transitiv lukning på grafen i lysark s. 65 (5 noder, 7 kanter)"
      macTitle="TRANSITIVE-CLOSURE'(G, n)"
      figure={(st) => TcFigure({ ...st, T: st.s.T })}
      figW={560}
      figH={506}
      roundLabel="k"
    />
  );
}

export { FW, TC, FW_EDGES, TC_EDGES };
