// @ts-nocheck
// Forelesning 9: simulering av Connected-Components og Same-Component.
// Bruker samme skogfigur (DSFig) og samme ramme (Sim9) som Disjunkte mengder i lec9-sim.tsx.
// Grafen er A–E med kantene AB, CB, DE og AC. AC viser den grenen der nodene allerede er i samme mengde.
// Pseudokoden er lysarkets for Disjunkte mengder og Connected-Components (CLRS 19.1).
import * as React from "react";
import { Sim9 } from "./lec9-felles";
import { DSFig } from "./lec9-sim";
import { VT9 } from "./lec9-farger";

const V = ["A", "B", "C", "D", "E"];
const EDGES = [["A", "B"], ["C", "B"], ["D", "E"], ["A", "C"]];

export const CC_CODE = [
  { hdr: true, t: "Connected-Components(G)" },
  { n: "CC1", ln: 1, t: "for each vertex v ∈ G.V", m: "Hver node starter i sin egen mengde." },
  { n: "CC2", ln: 2, t: "  Make-Set(v)", m: "" },
  { n: "CC3", ln: 3, t: "for each edge (u, v) ∈ G.E", m: "Gå gjennom kantene én gang." },
  { n: "CC4", ln: 4, t: "  if Find-Set(u) ≠ Find-Set(v)", m: "Er endene i ulike mengder?" },
  { n: "CC5", ln: 5, t: "    Union(u, v)", m: "Da slås mengdene sammen." },
  { hdr: true, t: "Same-Component(u, v)" },
  { n: "S1", ln: 1, t: "if Find-Set(u) == Find-Set(v)", m: "Samme representant betyr samme komponent." },
  { n: "S2", ln: 2, t: "  return true", m: "" },
  { n: "S3", ln: 3, t: "else return false", m: "" }
];

// Skogen som en tilstand: forelder per node og rang per node. Stiene brukes på nytt i hvert steg.
function ccSteps() {
  const out = [];
  // Alle nodene er forelder av seg selv fra start, men har rang først når Make-Set er kjørt på dem.
  const p = Object.fromEntries(V.map(x => [x, x])), rank = {};
  const snap = () => ({ p: { ...p }, rank: { ...rank } });
  const push = o => out.push(Object.assign({ line: null, nxt: [], eq: "", txt: "", cond: "", counters: [], vars: [], act: null, path: [], changed: [], phase: "" }, snap(), o));
  const root = x => { let y = x; while (p[y] !== y) y = p[y]; return y; };
  const stiOf = x => { const s = [x]; let y = x; while (p[y] !== y) { y = p[y]; s.push(y); } return s; };
  const link = (a, b) => {
    // Samme regel som i Disjunkte mengder: den med størst rang blir rot.
    if (rank[a] > rank[b]) { p[b] = a; return [b]; }
    p[a] = b;
    if (rank[a] === rank[b]) rank[b] = rank[b] + 1;
    return [a];
  };

  push({ line: null, eq: "Connected-Components(G)", txt: "Start med én mengde per node. Så går vi gjennom kantene, og slår sammen mengdene i hver kant med ulik representant.", phase: "Connected-Components", vars: [] });

  V.forEach((v, idx) => {
    p[v] = v; rank[v] = 0;
    push({ line: ["CC1", "CC2"], act: v, eq: `Make-Set(${v})`, txt: `${v} blir sin egen mengde: ${v}.p = ${v}, og rang 0.`, phase: "Make-Set", vars: [["v", v], ["rang", 0]], counters: [["Noder", idx + 1]], changed: [v] });
  });

  EDGES.forEach(([u, v], k) => {
    push({ line: "CC3", act: u, eq: `(u, v) = (${u}, ${v})`, txt: `Kant nummer ${k + 1}: ${u} og ${v}.`, phase: "Union", vars: [["u", u], ["v", v]], counters: [["Kanter", k + 1]] });
    const ru = root(u), rv = root(v);
    const same = ru === rv;
    push({
      line: "CC4", act: u, path: stiOf(u).concat(stiOf(v).filter(x => !stiOf(u).includes(x))),
      nxt: same ? [{ n: "CC3", c: "nei", tag: "usant → neste kant" }] : [{ n: "CC5", c: "ja", tag: "sant → union" }],
      eq: `Find-Set(${u}) ≠ Find-Set(${v})?  ${same ? `[[bad:${ru} = ${rv}]]` : `[[ok:${ru} ≠ ${rv}]]`}`,
      txt: same ? `${u} og ${v} har samme representant, ${ru}. De er allerede i samme komponent, så kanten gir ingenting nytt.` : `${u} er i mengden til ${ru}, og ${v} er i mengden til ${rv}. Ulike representanter, så vi slår dem sammen.`,
      cond: same ? "Nei" : "Ja", phase: "Union",
      vars: [["Find-Set(u)", ru], ["Find-Set(v)", rv]], counters: [["Kanter", k + 1]]
    });
    if (!same) {
      const changed = link(ru, rv);
      push({
        line: "CC5", act: u, changed, path: [],
        eq: `Union(${u}, ${v}): Link(${ru}, ${rv})`,
        txt: p[ru] === rv ? `${ru} blir barn av ${rv}. Den med størst rang blir rot.` : `${rv} blir barn av ${ru}. Den med størst rang blir rot.`,
        phase: "Union", vars: [["u", u], ["v", v]], counters: [["Kanter", k + 1]]
      });
    }
  });

  // Komponentene er ferdige. Same-Component sjekker to par: én i samme komponent, og én i ulike.
  push({ line: null, eq: "Komponentene er ferdige", txt: "Tre noder i én komponent og to i en annen. Nodene som har samme rot, er i samme komponent.", phase: "Ferdig", vars: [], counters: [] });
  [["A", "C"], ["A", "D"]].forEach(([u, v], pair) => {
    const ru = root(u), rv = root(v);
    const eq = ru === rv;
    push({
      line: "S1", act: u, path: stiOf(u),
      nxt: eq ? [{ n: "S2", c: "ja", tag: "sant → return true" }] : [{ n: "S3", c: "nei", tag: "usant → return false" }],
      eq: `Same-Component(${u}, ${v}):  ${eq ? `[[ok:${ru} == ${rv}]]` : `[[bad:${ru} == ${rv}]]`}`,
      txt: eq ? `${u} og ${v} har samme representant, så de er i samme komponent.` : `${u} og ${v} har ulike representanter, så de er i ulike komponenter.`,
      cond: eq ? "Ja" : "Nei", phase: "Same-Component",
      vars: [["u", u], ["v", v], ["Find-Set(u)", ru], ["Find-Set(v)", rv]], counters: []
    });
    push({
      line: eq ? "S2" : "S3", act: u,
      eq: eq ? "return [[ok:true]]" : "return [[bad:false]]",
      final: pair === 1,
      txt: eq ? `Svaret er ja: ${u} og ${v} er i samme komponent.` : `Svaret er nei: ${u} og ${v} er i ulike komponenter.`,
      phase: "Same-Component", vars: [["u", u], ["v", v]], counters: []
    });
  });
  // Feltene som Sim9 leser: banner (overskrift) og what (forklaring).
  return out.map(s => ({ ...s, banner: s.eq, what: s.txt }));
}

export function SimConnComp() {
  const steps = React.useMemo(() => ccSteps(), []);
  return (
    <Sim9
      title="Connected-Components: én mengde per node, og union for hver kant"
      macTitle="Connected-Components(G)"
      steps={steps}
      code={CC_CODE}
      renderFigure={st => <DSFig p={st.p} rank={st.rank} act={st.act} actCol={st.phase === "Make-Set" ? VT9.v : VT9.u} path={st.path || []} changed={st.changed || []} />}
      minYellow={110}
    />
  );
}
