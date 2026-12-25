// Forelesning 11: simuleringene. Tidslinjene kommer fra lec11-algoritmer.ts, og pseudokoden er lysarkets.
// Hver simulering viser: graf (relevante veier stiplet), matrisen med de tre cellene som sammenlignes, indekser
// i, j og k i samme farge, pseudokode, variabelpanel og en gul forklaringsboks. Steg og k-runder kan hoppes mellom.
// Siste steg er et sluttsteg: gul boks viser «Ferdig!» og det endelige resultatet (visuell standard, avsnitt 31).
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import {
  Sim11, GraphSvg11, MatrixSvg11, FW_LAYOUT, FW_CURVED, FW_LABELS, TC_LAYOUT, TC_CURVED, routeBend, labelPoints,
  type Arc, type Curved, type IndexRoles, type Layout, type Roles, type Step11,
} from "./lec11-felles";
import { SubR, BSubR, fmt, VCOL11, BVar, OK11, BAD11, Val11, Idx11, valChip11, type Var11 } from "./lec11-farger";
import { FW_EDGES, TC_EDGES, floydSteps, transitiveSteps, printSteps, type Edge } from "./lec11-algoritmer";

const ROLE = { i: ["i", VCOL11.i], j: ["j", VCOL11.j], k: ["k", VCOL11.k] } as const;

// Kurvede kanter må få samme bøy i andre retning (normalen snur). Brukes for relevante veier som er kanter.
function bendOf(curved: Curved, u: number, v: number) {
  if (curved[u + "-" + v] !== undefined) return curved[u + "-" + v];
  if (curved[v + "-" + u] !== undefined) return -curved[v + "-" + u];
  return 0;
}

// Bøyning for en relevant vei (for eksempel i → k). Er veien en kant i samme retning, følger den kantens bøyning.
// Finnes bare kanten i motsatt retning, må buen bort fra den rette linjen, ellers ligger den oppå kanten.
const FW_PAIRS = FW_EDGES.map(([u, v]) => [u, v] as const);
const TC_PAIRS = TC_EDGES;
const FW_LBL = labelPoints(FW_LAYOUT, FW_PAIRS, FW_LABELS, FW_CURVED);
const TC_LBL = labelPoints(TC_LAYOUT, TC_PAIRS, {}, TC_CURVED);
function arcBend(P: Layout, pairs: readonly Edge[], curved: Curved, u: number, v: number, labels: ReturnType<typeof labelPoints>) {
  if (pairs.some(([a, b]) => a === u && b === v)) return bendOf(curved, u, v);
  if (pairs.some(([a, b]) => a === v && b === u)) {
    return curved[v + "-" + u] !== undefined ? bendOf(curved, u, v) : routeBend(P, u, v, labels, 40);
  }
  return routeBend(P, u, v, labels);
}

// Kodelinjer for lysarkets pseudokode. n er linjenummeret, t er teksten.
export const FW_CODE: CodeLine[] = [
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

export const PRINT_CODE: CodeLine[] = [
  { hdr: true, t: "PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)" },
  { n: "1", t: "if i == j" },
  { n: "2", t: "  print i" },
  { n: "3", t: "elseif π_ij == NIL" },
  { n: "4", t: "  print “no path from” i “to” j “exists”" },
  { n: "5", t: "else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_ij)" },
  { n: "6", t: "  print j" }
];

export const TCP_CODE: CodeLine[] = [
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

// Sann og falsk i gul boks: grønn og rød (visuell standard, avsnitt 33).
const YES = <b style={{ color: OK11 }}>ja</b>;
const NO = <b style={{ color: BAD11 }}>nei</b>;

// Brikker i gul boks, identiske med variabelpanelet og figuren (visuell standard, avsnitt 31 og 33).
// Verdier er firkanter (d, π, t), indekser er piller (i, j, k), og nodenavn er nøytrale brikker.
const vd = (v: number) => valChip11(v, "d");
const vp = (v: number | null | undefined) => valChip11(v, "pi");
const vt = (v: number) => valChip11(v, "t");
const iI = (v: number) => <Idx11 c="i">{v}</Idx11>;
const jJ = (v: number | undefined) => <Idx11 c="j">{v}</Idx11>;
const kK = (v: number) => <Idx11 c="k">{v}</Idx11>;
const Nd = ({ v }: { v: number }) => <Val11 c="" minW={22}>{v}</Val11>;
// Variabelnavn er farget tekst, og verdien er brikken.
const dS = (a: number, b: number, ra = "i", rb = "j") => <BSubR c="d" base="d" parts={[[ra, a], [rb, b]]} />;
const pS = (a: number, b: number, ra = "i", rb = "j") => <BSubR c="pi" base="π" parts={[[ra, a], [rb, b]]} />;
const tS = (a: number, b: number, ra = "i", rb = "j") => <BSubR c="t" base="t" parts={[[ra, a], [rb, b]]} />;

// s er tilstanden i algoritmen. Siste steg har ingen: da er alle cellene ferdige, og ingen rolle er aktiv.
type FwState = (typeof FW.steps)[number];
type FwStep = Step11 & { s: FwState | null };
const FW_STEPS = FW.steps.map((s): FwStep => {
  const { i, j, k, old, via, upd, newVal, oldPi, newPi, dik, dkj } = s;
  // Rollen til radindeksen og kolonneindeksen. Er indeksen k, får den k-farge (samme tall, samme rolle).
  const ri = i === k ? "k" : "i";
  const rj = j === k ? "k" : "j";
  const lines = upd ? ["5", "6", "7"] : ["5"];
  if (i === 1 && j === 1) lines.unshift("2", "3", "4");
  let eq: ReactNode, txt: ReactNode;
  if (i === k || j === k) {
    eq = <span>{dS(i, j, ri, rj)} = {vd(old)}</span>;
    txt = <span>{i === k ? "Rad" : "Kolonne"} {kK(k)} endres ikke: en omvei via {kK(k)} er aldri kortere.</span>;
  } else if (via === Infinity) {
    const arsak = dik === Infinity ? <span>Ingen vei fra {iI(i)} til {kK(k)} ennå</span> : <span>Ingen vei fra {kK(k)} til {jJ(j)} ennå</span>;
    eq = <span>{vd(dik)} + {vd(dkj)} = {vd(via)}</span>;
    txt = <span>{arsak}, så veien via {kK(k)} er {vd(Infinity)}. {dS(i, j, ri, rj)} beholdes som {vd(old)}.</span>;
  } else if (upd) {
    eq = <span>{vd(old)} &gt; {vd(dik)} + {vd(dkj)} = {vd(via)}: {YES}</span>;
    txt = <span>Veien via {kK(k)} er kortere. {dS(i, j, ri, rj)} blir {vd(newVal)}, og {pS(i, j, ri, rj)} blir {vp(newPi)}, som er {pS(k, j, "k", rj)}.</span>;
  } else {
    eq = <span>{vd(old)} &gt; {vd(dik)} + {vd(dkj)} = {vd(via)}: {NO}</span>;
    txt = <span>Veien via {kK(k)} er ikke kortere, så {dS(i, j, ri, rj)} og {pS(i, j, ri, rj)} beholdes.</span>;
  }
  const vars: Var11[] = [
    [<span style={{ color: VCOL11.i, fontWeight: 600 }}>i</span>, String(i), "i"],
    [<span style={{ color: VCOL11.j, fontWeight: 600 }}>j</span>, String(j), "j"],
    [<span style={{ color: VCOL11.k, fontWeight: 600 }}>k</span>, String(k), "k"],
    [<SubR c="d" base="d" parts={[[ri, i], [rj, j]]} />, upd ? `${fmt(old)} → ${fmt(newVal)}` : fmt(old), "d"],
    [<SubR c="d" base="d" parts={[[ri, i], ["k", k]]} />, fmt(dik), "d"],
    [<SubR c="d" base="d" parts={[["k", k], [rj, j]]} />, fmt(dkj), "d"],
    [<span style={{ fontWeight: 600 }}><SubR c="d" base="d" parts={[[ri, i], ["k", k]]} /> + <SubR c="d" base="d" parts={[["k", k], [rj, j]]} /></span>, fmt(via), "d"],
    [<SubR c="pi" base="π" parts={[[ri, i], [rj, j]]} />, upd ? `${fmt(oldPi)} → ${fmt(newPi)}` : fmt(oldPi), "pi"]
  ];
  return { lines, vars, banner: eq, what: txt, roundStart: i === 1 && j === 1, s };
});

// Sluttsteget: D og Π er ferdige. Matrisene vises i grønt, og eksempelet viser stien fra 1 til 2.
const FW_FINAL: FwStep = {
  lines: [], roundStart: false,
  vars: [
    [<SubR c="d" base="d" parts={[["i", 1], ["j", 2]]} />, fmt(FW.D[1][2]), "d"],
    [<SubR c="pi" base="π" parts={[["i", 1], ["j", 2]]} />, fmt(FW.Pi[1][2]), "pi"]
  ],
  banner: <span><BVar c="d">D</BVar> og <BVar c="pi">Π</BVar> er ferdige</span>,
  what: <span>{dS(1, 2)} = {vd(FW.D[1][2])} er den korteste avstanden fra <Nd v={1} /> til <Nd v={2} />, via <Nd v={5} />, <Nd v={4} /> og <Nd v={3} />. Diagonalen er {vd(0)}, så det finnes ingen negativ sykel.</span>,
  s: null
};
const FW_ALL = [...FW_STEPS, FW_FINAL];

// Fargede ringer for i, j og k rundt nodene og på indeksene i matrisen.
function addRoles(roles: Roles, rowRole: IndexRoles, colRole: IndexRoles, { i, j, k }: { i: number; j: number; k: number }) {
  for (const [node, role] of [[i, ROLE.i], [j, ROLE.j], [k, ROLE.k]] as const) (roles[node] ??= []).push(role);
  (rowRole[i] ??= []).push(VCOL11.i);
  (rowRole[k] ??= []).push(VCOL11.k);
  (colRole[k] ??= []).push(VCOL11.k);
  (colRole[j] ??= []).push(VCOL11.j);
}

// Figuren: graf øverst (samme nodeplassering hele forelesningen), D til venstre og Π til høyre.
// Markeringer: d_ij er grønn strek mellom i og j (den lengste veien vi har funnet). d_ik og d_kj er grønne stiplede veier.
function fwFig({ s }: FwStep) {
  const roles: Roles = {};
  const arcs: Arc[] = [];
  const rowRole: IndexRoles = {};
  const colRole: IndexRoles = {};
  if (s) {
    const { i, j, k } = s;
    addRoles(roles, rowRole, colRole, s);
    if (i !== k && s.dik !== Infinity) arcs.push({ from: i, to: k, color: VCOL11.d, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, i, k, FW_LBL), marker: "d" });
    if (k !== j && s.dkj !== Infinity) arcs.push({ from: k, to: j, color: VCOL11.d, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, k, j, FW_LBL), marker: "d" });
    if (i !== j && s.old !== Infinity) arcs.push({ from: i, to: j, color: VCOL11.d, bend: arcBend(FW_LAYOUT, FW_PAIRS, FW_CURVED, i, j, FW_LBL), marker: "d" });
  }
  const cells = { n: 5, y0: 296, cell: 34, cur: s, upd: s?.upd ? [s.i, s.j] as const : null, rowRole, colRole, okAll: !s };
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Graf og matriser for Floyd-Warshall">
      <GraphSvg11 id="fwg" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={arcs} roles={roles} curved={FW_CURVED} labelOpts={FW_LABELS} />
      <MatrixSvg11 {...cells} M={(s ?? FW).D} x0={0} title="D" titleColor={VCOL11.d} used={s ? [[s.i, s.k], [s.k, s.j]] : []} />
      <MatrixSvg11 {...cells} M={(s ?? FW).Pi} x0={300} title="Π" titleColor={VCOL11.pi} used={s ? [[s.k, s.j]] : []} usedColor={VCOL11.pi} updColor={"color-mix(in srgb, var(--c11-pi) 22%, var(--surface))"} />
    </svg>
  );
}

export function SimFloyd() {
  return (
    <Sim11
      steps={FW_ALL}
      code={FW_CODE}
      title="Floyd-Warshall på grafen i lysark s. 407 (5 noder, to negative kanter)"
      macTitle="FLOYD-WARSHALL'(W, n)"
      figure={fwFig}
      figW={560}
      figH={506}
    />
  );
}

// ---------- Forgjengere og utskrift ----------
// Utskriften følger Π-matrisen fra den ferdige Floyd-Warshall-kjøringen, fra 1 til 2.
const PR = printSteps(FW.Pi, 1, 2);

type Call = readonly [i: number, j: number];
type PrintStep = Step11 & { s: (typeof PR.steps)[number]; stack: Call[]; edgesSoFar: Call[] };

// Linjene i pseudokoden som gir steget.
function printLines({ kind, line }: PrintStep["s"]) {
  if (kind === "nopath") return ["1", "3", "4"];
  if (kind === "print") return line === 2 ? ["1", "2"] : ["6"];
  if (kind === "recurse") return ["5"];
  return line === 1 ? ["1"] : ["1", "3"];
}

const PR_STEPS = (() => {
  const calls: Call[] = [];
  const seen: Call[] = [];
  return PR.steps.map((s): PrintStep => {
    calls[s.depth] = [s.i, s.j];
    const stack = calls.slice(0, s.depth + 1);
    // Kallene som er gjort så langt. Kantene π_ab → b er stien som er funnet så langt.
    if (!seen.some(([a, b]) => a === s.i && b === s.j)) seen.push([s.i, s.j]);
    const edgesSoFar = seen.flatMap(([a, b]): Call[] => {
      const before = FW.Pi[a][b];
      return before === null ? [] : [[before, b]];
    });
    let eq: ReactNode, txt: ReactNode;
    if (s.kind === "print" && s.line === 2) {
      eq = <span>{iI(s.i)} = {jJ(s.j)}: <b>print {iI(s.i)}</b></span>;
      txt = <span>Vi er framme. Noden {iI(s.i)} skrives ut først, og de andre kommer etter.</span>;
    } else if (s.kind === "nopath") {
      eq = <span>{pS(s.i, s.j)} = NIL</span>;
      txt = <span>Det finnes ingen sti fra {iI(s.i)} til {jJ(s.j)}.</span>;
    } else if (s.kind === "recurse") {
      eq = <span>{pS(s.i, s.j)} = {vp(s.p)}, så <BVar c="pi">Print(Π</BVar>, {iI(s.i)}, {jJ(s.p)})</span>;
      txt = <span>Forgjengeren til {jJ(s.j)} er {jJ(s.p)}. Stien fra {iI(s.i)} til {jJ(s.p)} skrives ut først.</span>;
    } else if (s.kind === "print") {
      eq = <span>print {jJ(s.j)}</span>;
      txt = <span>Stien fra {iI(s.i)} til {jJ(s.p)} er ferdig. Nå skrives {jJ(s.j)} ut etter den.</span>;
    } else if (s.i === s.j) {
      eq = <span>{iI(s.i)} = {jJ(s.j)}</span>;
      txt = <span>Start: {iI(s.i)} og {jJ(s.j)} er like, så vi kan skrive ut {iI(s.i)} med én gang.</span>;
    } else {
      eq = <span>{iI(s.i)} ≠ {jJ(s.j)}, og {pS(s.i, s.j)} = {vp(FW.Pi[s.i][s.j])} ≠ NIL</span>;
      txt = <span>Vi må finne forgjengeren til {jJ(s.j)}.</span>;
    }
    const vars: Var11[] = [
      [<span style={{ color: VCOL11.i, fontWeight: 600 }}>i</span>, String(s.i), "i"],
      [<span style={{ color: VCOL11.j, fontWeight: 600 }}>j</span>, String(s.j), "j"],
      [<SubR c="pi" base="π" parts={[["i", s.i], ["j", s.j]]} />, s.p !== undefined ? fmt(s.p) : fmt(FW.Pi[s.i][s.j]), "pi"],
      ["Utskrift", s.out.length ? s.out.join(" ") : "tom", ""]
    ];
    return { lines: printLines(s), vars, banner: eq, what: txt, roundStart: false, s, stack, edgesSoFar };
  });
})();

// Sluttsteget: utskriften er ferdig, og stien er tegnet i grafen. Kallstakken er tom.
const PR_LAST = PR_STEPS[PR_STEPS.length - 1];
const PR_FINAL: PrintStep = {
  ...PR_LAST, stack: [], lines: [], roundStart: false,
  vars: [
    ["Utskrift", PR.out.join(" "), ""],
    ["Sti", PR.out.join(" → "), ""]
  ],
  banner: <span>Stien er skrevet ut</span>,
  what: <span>Utskriften {PR.out.map((v, k) => <span key={k}><Nd v={v} />{k < PR.out.length - 1 ? " " : ""}</span>)} er stien fra <Nd v={1} /> til <Nd v={2} />. Den er skrevet ut forfra, selv om <BVar c="pi">Π</BVar> ble fulgt baklengs.</span>
};
const PR_ALL = [...PR_STEPS, PR_FINAL];

function printFig(st: PrintStep) {
  const s = st.s;
  // Kantene i stien: for hvert kall på kallstakken er π_ab → b en kant i den korteste veien.
  const pathArcs = st.edgesSoFar.map(([p, b]) => ({ from: p, to: b, color: VCOL11.pi, bend: bendOf(FW_CURVED, p, b), marker: "pi" }));
  const used = st.stack.slice(0, -1);
  const rowRole = { [s.i]: [VCOL11.i] };
  const colRole = { [s.j]: [VCOL11.j] };
  // Utskriften er nøytrale brikker: tallene er noder, og de har ingen rolle.
  const pills = s.out.map((v, idx) => (
    <g key={idx} transform={`translate(${300 + idx * 48},${462})`}>
      <rect x={0} y={0} width={38} height={38} rx={19} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />
      <text x={19} y={26} textAnchor="middle" fontSize="18" fontWeight="600" style={{ fill: "var(--fg)" }}>{v}</text>
    </g>
  ));
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Grafen, forgjengermatrisen Π og utskriften">
      <GraphSvg11 id="prg" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={pathArcs} roles={{ [s.i]: [ROLE.i], [s.j]: [ROLE.j] }} curved={FW_CURVED} noLabels />
      <MatrixSvg11 M={FW.Pi} n={5} x0={0} y0={296} title="Π" titleColor={VCOL11.pi} cell={34} cur={{ i: s.i, j: s.j }} used={used} rowRole={rowRole} colRole={colRole} usedColor={VCOL11.pi} updColor={"color-mix(in srgb, var(--c11-pi) 22%, var(--surface))"} />
      <text x={300} y={312} fontSize="15" fontWeight="600" style={{ fill: "var(--fg)" }}>Kallstakken</text>
      {st.stack.map(([a, b], idx) => (
        <text key={idx} x={300} y={336 + idx * 22} fontSize="15" fontWeight={idx === st.stack.length - 1 ? 600 : 400} style={{ fill: idx === st.stack.length - 1 ? "var(--fg)" : "var(--muted)" }}>
          {"Print(Π, " + a + ", " + b + ")"}
        </text>
      ))}
      <text x={300} y={448} fontSize="15" fontWeight="600" style={{ fill: "var(--fg)" }}>Utskrift</text>
      {pills}
    </svg>
  );
}

export function SimFwPath() {
  return (
    <Sim11
      steps={PR_ALL}
      code={PRINT_CODE}
      title="Skriv ut stien fra 1 til 2 med Π (lysark s. 433)"
      macTitle="PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)"
      figure={printFig}
      figW={560}
      figH={506}
    />
  );
}

// ---------- Transitiv lukning ----------
const TC = transitiveSteps(5, TC_EDGES);

type TcStep = Step11 & { s: (typeof TC.steps)[number] | null };
const TC_STEPS = TC.steps.map((s): TcStep => {
  const { i, j, k, tik, tkj, old, and, newVal, upd } = s;
  const ri = i === k ? "k" : "i";
  const rj = j === k ? "k" : "j";
  const lines = ["5"];
  if (i === 1 && j === 1) lines.unshift("2", "3", "4");
  let eq: ReactNode, txt: ReactNode;
  if (i === k || j === k) {
    eq = <span>{tS(i, j, ri, rj)} = {vt(old)}</span>;
    txt = <span>{i === k ? "Rad" : "Kolonne"} {kK(k)} endres ikke: en vei via {kK(k)} gir ingen ny vei.</span>;
  } else {
    eq = <span>{tS(i, k, ri, "k")} ∧ {tS(k, j, "k", rj)} = {vt(tik)} ∧ {vt(tkj)} = {vt(and)}: {and === 1 ? YES : NO}</span>;
    if (and === 1 && upd) txt = <span>Det finnes en vei fra {iI(i)} til {kK(k)} og fra {kK(k)} til {jJ(j)}, så {tS(i, j, ri, rj)} blir {vt(1)}.</span>;
    else if (i === j) txt = <span>Diagonalen er {vt(1)}: noden har alltid vei til seg selv, så {tS(i, j, ri, rj)} beholdes.</span>;
    else if (old === 1) txt = <span>Det fantes allerede en vei fra {iI(i)} til {jJ(j)}, så {tS(i, j, ri, rj)} beholdes som {vt(1)}.</span>;
    else txt = <span>Ingen vei via {kK(k)} ennå, så {tS(i, j, ri, rj)} beholdes som {vt(0)}.</span>;
  }
  const vars: Var11[] = [
    [<span style={{ color: VCOL11.i, fontWeight: 600 }}>i</span>, String(i), "i"],
    [<span style={{ color: VCOL11.j, fontWeight: 600 }}>j</span>, String(j), "j"],
    [<span style={{ color: VCOL11.k, fontWeight: 600 }}>k</span>, String(k), "k"],
    [<SubR c="t" base="t" parts={[[ri, i], [rj, j]]} />, upd ? `${old} → ${newVal}` : String(old), "t"],
    [<SubR c="t" base="t" parts={[[ri, i], ["k", k]]} />, String(tik), "t"],
    [<SubR c="t" base="t" parts={[["k", k], [rj, j]]} />, String(tkj), "t"]
  ];
  return { lines, vars, banner: eq, what: txt, roundStart: i === 1 && j === 1, s };
});

// Sluttsteget: T* er ferdig. Alle par med en vei er 1, og resten er 0.
const TC_FINAL: TcStep = {
  lines: [], roundStart: false,
  vars: [],
  banner: <span><BVar c="t">T*</BVar> er ferdig</span>,
  what: <span>{vt(1)} betyr at det finnes en vei fra raden til kolonnen, og {vt(0)} betyr at det ikke finnes noen vei.</span>,
  s: null
};
const TC_ALL = [...TC_STEPS, TC_FINAL];

function tcFig({ s }: TcStep) {
  const roles: Roles = {};
  const arcs: Arc[] = [];
  const rowRole: IndexRoles = {};
  const colRole: IndexRoles = {};
  if (s) {
    const { i, j, k } = s;
    addRoles(roles, rowRole, colRole, s);
    if (i !== k && s.tik === 1) arcs.push({ from: i, to: k, color: VCOL11.t, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, i, k, TC_LBL), marker: "t" });
    if (k !== j && s.tkj === 1) arcs.push({ from: k, to: j, color: VCOL11.t, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, k, j, TC_LBL), marker: "t" });
    if (i !== j && s.old === 1) arcs.push({ from: i, to: j, color: VCOL11.t, bend: arcBend(TC_LAYOUT, TC_PAIRS, TC_CURVED, i, j, TC_LBL), marker: "t" });
  }
  const edges = TC_EDGES.map(([u, v]) => [u, v, 1] as const);
  return (
    <svg viewBox="0 0 560 506" width={560} height={506} role="img" aria-label="Graf og matrise for transitiv lukning">
      <GraphSvg11 id="tcg" W={560} H={270} nodes={TC_LAYOUT} edges={edges} arcs={arcs} roles={roles} curved={TC_CURVED} noLabels />
      <MatrixSvg11 M={(s ?? TC).T} n={5} x0={178} y0={296} title="T" titleColor={VCOL11.t} cell={34} cur={s} used={s ? [[s.i, s.k], [s.k, s.j]] : []} upd={s?.upd ? [s.i, s.j] : null} rowRole={rowRole} colRole={colRole} neg={false} oneColor={VCOL11.t} usedColor={VCOL11.t} updColor={"color-mix(in srgb, var(--c11-t) 22%, var(--surface))"} okAll={!s} />
    </svg>
  );
}

export function SimTransClosure() {
  return (
    <Sim11
      steps={TC_ALL}
      code={TCP_CODE}
      title="Transitiv lukning på grafen i lysark s. 65 (5 noder, 7 kanter)"
      macTitle="TRANSITIVE-CLOSURE'(G, n)"
      figure={tcFig}
      figW={560}
      figH={506}
    />
  );
}
