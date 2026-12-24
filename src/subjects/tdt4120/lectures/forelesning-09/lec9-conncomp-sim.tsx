// Forelesning 9: simulering av Connected-Components og Same-Component.
// Bruker samme skogfigur (DSFig) og samme ramme (Sim9) som Disjunkte mengder i lec9-sim.tsx.
// Grafen er A–E med kantene AB, CB, DE og AC. AC viser den grenen der nodene allerede er i samme mengde.
// Pseudokoden er lysarkets for Disjunkte mengder og Connected-Components (CLRS 19.1).
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { G9, Sim9, type Step9 } from "./lec9-felles";
import { DSFig, ForestValues, SAME_COMPONENT_CODE } from "./lec9-sim";
import { VT9 } from "./lec9-farger";

const V = ["A", "B", "C", "D", "E"];
const EDGES = [["A", "B"], ["C", "B"], ["D", "E"], ["A", "C"]];

export const CC_CODE: CodeLine[] = [
  { hdr: true, t: "Connected-Components(G)" },
  { n: "CC1", ln: 1, t: "for each vertex v ∈ G.V", m: "Hver node starter i sin egen mengde." },
  { n: "CC2", ln: 2, t: "  Make-Set(v)", m: "" },
  { n: "CC3", ln: 3, t: "for each edge (u, v) ∈ G.E", m: "Gå gjennom kantene én gang." },
  { n: "CC4", ln: 4, t: "  if Find-Set(u) ≠ Find-Set(v)", m: "Er endene i ulike mengder?" },
  { n: "CC5", ln: 5, t: "    Union(u, v)", m: "Da slås mengdene sammen." },
  ...SAME_COMPONENT_CODE
];

// Skogen som en tilstand: forelder per node og rang per node. Stiene brukes på nytt i hvert steg.
type CCStep = Step9 & { p: Record<string, string>; rank: Record<string, number>; changed?: string[]; act?: string; path?: string[]; edge?: number };
function ccSteps() {
  const out: CCStep[] = [];
  // Alle nodene er forelder av seg selv fra start, men har rang først når Make-Set er kjørt på dem.
  const p: CCStep["p"] = Object.fromEntries(V.map(x => [x, x])), rank: CCStep["rank"] = {};
  const push = (o: Omit<CCStep, "p" | "rank">) => out.push({ p: { ...p }, rank: { ...rank }, ...o });
  const find = (x: string) => { if (p[x] !== x) p[x] = find(p[x]); return p[x]; };
  const stiOf = (x: string) => { const s = [x]; let y = x; while (p[y] !== y) { y = p[y]; s.push(y); } return s; };
  const link = (a: string, b: string) => {
    // Samme regel som i Disjunkte mengder: den med størst rang blir rot.
    if (rank[a] > rank[b]) { p[b] = a; return [b]; }
    p[a] = b;
    if (rank[a] === rank[b]) rank[b] = rank[b] + 1;
    return [a];
  };

  push({ line: [], banner: "Connected-Components(G)", what: "Start med én mengde per node. Så går vi gjennom kantene, og slår sammen mengdene i hver kant med ulik representant.", phase: "Connected-Components", vars: [] });

  V.forEach(v => {
    p[v] = v; rank[v] = 0;
    push({ line: ["CC1", "CC2"], act: v, banner: `Make-Set(${v})`, what: `${v} blir sin egen mengde: ${v}.p = ${v}, og rang 0.`, phase: "Make-Set", vars: [["v", v], ["rang", 0]], changed: [v] });
  });

  EDGES.forEach(([u, v], k) => {
    push({ line: ["CC3"], edge: k, act: u, banner: `(u, v) = (${u}, ${v})`, what: `Kant nummer ${k + 1}: ${u} og ${v}.`, phase: "Union", vars: [["u", u], ["v", v]] });
    const path = [...stiOf(u), ...stiOf(v)];
    const ru = find(u), rv = find(v);
    const same = ru === rv;
    push({
      line: ["CC4"], edge: k, act: u, path,
      nxt: same ? [{ n: "CC3", c: "nei", tag: "usant → neste kant" }] : [{ n: "CC5", c: "ja", tag: "sant → union" }],
      banner: `Find-Set(${u}) ≠ Find-Set(${v})?  ${same ? `[[bad:${ru} = ${rv}]]` : `[[ok:${ru} ≠ ${rv}]]`}`,
      what: same ? `${u} og ${v} har samme representant, ${ru}. De er allerede i samme komponent, så kanten gir ingenting nytt.` : `${u} er i mengden til ${ru}, og ${v} er i mengden til ${rv}. Ulike representanter, så vi slår dem sammen.`,
      phase: "Union",
      vars: [["Find-Set(u)", ru], ["Find-Set(v)", rv]]
    });
    if (!same) {
      const changed = link(ru, rv);
      push({
        line: ["CC5"], edge: k, act: u, changed,
        banner: `Union(${u}, ${v}): Link(${ru}, ${rv})`,
        what: p[ru] === rv ? `${ru} blir barn av ${rv}. Den med størst rang blir rot.` : `${rv} blir barn av ${ru}. Den med størst rang blir rot.`,
        phase: "Union", vars: [["u", u], ["v", v]]
      });
    }
  });

  // Komponentene er ferdige. Same-Component sjekker to par: én i samme komponent, og én i ulike.
  push({ line: [], banner: "Komponentene er ferdige", what: "Tre noder i én komponent og to i en annen. Nodene som har samme rot, er i samme komponent.", phase: "Ferdig", vars: [] });
  [["A", "C"], ["A", "D"]].forEach(([u, v], pair) => {
    const path = [...stiOf(u), ...stiOf(v)];
    const ru = find(u), rv = find(v);
    const eq = ru === rv;
    push({
      line: ["S1"], act: u, path,
      nxt: eq ? [{ n: "S2", c: "ja", tag: "sant → return true" }] : [{ n: "S3", c: "nei", tag: "usant → return false" }],
      banner: `Same-Component(${u}, ${v}):  ${eq ? `[[ok:${ru} == ${rv}]]` : `[[bad:${ru} == ${rv}]]`}`,
      what: eq ? `${u} og ${v} har samme representant, så de er i samme komponent.` : `${u} og ${v} har ulike representanter, så de er i ulike komponenter.`,
      phase: "Same-Component",
      vars: [["u", u], ["v", v], ["Find-Set(u)", ru], ["Find-Set(v)", rv]]
    });
    push({
      line: [eq ? "S2" : "S3"], act: u,
      banner: eq ? "return [[ok:true]]" : "return [[bad:false]]",
      final: pair === 1,
      what: eq ? `Svaret er ja: ${u} og ${v} er i samme komponent.` : `Svaret er nei: ${u} og ${v} er i ulike komponenter.`,
      phase: "Same-Component", vars: [["u", u], ["v", v]]
    });
  });
  return out;
}

const POS: Record<string, readonly [x: number, y: number]> = { A: [45, 44], B: [140, 44], C: [92, 122], D: [225, 80], E: [310, 80] };

function componentGraph(step: CCStep) {
  const active = step.edge === undefined ? [] : EDGES[step.edge];
  return <G9 W={360} H={165} nodes={V.map(id => ({
    id, x: POS[id][0], y: POS[id][1], ring: active.includes(id) ? VT9.u : undefined,
  }))} edges={EDGES.map(([u, v], i) => ({
    u, v, kind: i === step.edge ? "cur" : "plain",
  }))} />;
}

const CC_STEPS = ccSteps();
export function SimConnComp() {
  return (
    <Sim9
      title="Connected-Components: én mengde per node, og union mellom ulike mengder"
      macTitle="Connected-Components(G)"
      steps={CC_STEPS}
      code={CC_CODE}
      nodeValues={st => <ForestValues {...st} />}
      figW={360}
      figH={165}
      figure={componentGraph}
      extra={st => <DSFig {...st} actCol={st.phase === "Make-Set" ? VT9.v : VT9.u} />}
    />
  );
}
