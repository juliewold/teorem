// Migrert fra TDT4120-artifacten (37-lec9-sim.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { CL } from "../shared/felles-algoritmefigurer";
import { AlgoPlayer, CL2 } from "../shared/felles-simuleringer-clrs";
import { rt } from "../shared/felles-komponenter";
import { GR_R, GraphBoard } from "../forelesning-08/lec8-tegning";

// ---------- Minimale spenntrær (forelesning 9) ----------
// Grafen er CLRS figur 21.1: 9 noder og 14 kanter. Kantene står sortert etter vekt.
// Figurene bruker faste plasser: en node flytter seg aldri, bare pekere og farger endres.

export const MST_NODES = { a: [40, 40], b: [130, 40], c: [230, 40], d: [320, 40], h: [40, 140], g: [165, 150], f: [250, 140], e: [320, 200], i: [60, 210] };
export const MST_EDGES = [["g", "h", 1], ["c", "i", 2], ["f", "g", 2], ["a", "b", 4], ["c", "f", 4], ["g", "i", 6], ["c", "d", 7], ["h", "i", 7], ["a", "h", 8], ["b", "c", 8], ["d", "e", 9], ["e", "f", 10], ["b", "h", 11], ["d", "f", 14]];
export const MST_NAMES = Object.keys(MST_NODES).sort();
// Naboliste med vekter, sortert etter navn (Prim tar naboene i den rekkefølgen).
export const MST_ADJ = {};
MST_NAMES.forEach(n => { MST_ADJ[n] = []; });
MST_EDGES.forEach(([x, y, w]) => { MST_ADJ[x].push([y, w]); MST_ADJ[y].push([x, w]); });
MST_NAMES.forEach(n => MST_ADJ[n].sort((p, q) => (p[0] < q[0] ? -1 : 1)));

// Hjelpere for kantlister på formen "u-v".
export function mstHas(list, u, v) { return list.indexOf(u + "-" + v) >= 0 || list.indexOf(v + "-" + u) >= 0; }
export function mstWeight(list) { return MST_EDGES.reduce((s, e) => s + (mstHas(list, e[0], e[1]) ? e[2] : 0), 0); }
export function mstSame(a, b) { return a.length === b.length && a.every(k => { const [u, v] = k.split("-"); return mstHas(b, u, v); }); }
// Stien mellom to noder i et tre (liste av noder fra s til t). Brukes til å vise sykelen.
export function treePath(list, s, t) {
  const adj = {};
  list.forEach(k => { const [x, y] = k.split("-"); (adj[x] = adj[x] || []).push(y); (adj[y] = adj[y] || []).push(x); });
  const prev = { [s]: null }, q = [s];
  while (q.length) { const x = q.shift(); if (x === t) break; (adj[x] || []).forEach(y => { if (!(y in prev)) { prev[y] = x; q.push(y); } }); }
  const path = []; let c = t;
  while (c !== undefined && c !== null) { path.unshift(c); c = prev[c]; }
  return path;
}
// Vekten på én kant (kanten må finnes i grafen).
export function mstEdgeW(a, b) { const e = MST_EDGES.find(([x, y]) => (x === a && y === b) || (x === b && y === a)); return e ? e[2] : 0; }

export const MST_LEG_KRUSKAL = [[CL.ok, "Grønn: kant i treet"], [CL.bad, "Stiplet rød: hoppet over (lager sykel)"], [CL.cur, "Gul: kanten vi sjekker nå"]];
// Nodefyll (som i forelesning 8): hvit = ikke nådd, grå = i Q med nøkkel, mørk = tatt ut og i treet.
export const MST_LEG_PRIM = [["var(--surface)", "Hvit: ikke nådd (key ∞)"], ["#cbd5e1", "Grå: i Q, har fått en key"], [CL2.val, "Mørk: tatt ut, i treet"], [CL.ok, "Grønn kant: i treet"], [CL.cur, "Gul kant: vi sjekker den nå"], ["#2563eb", "Blå ring: u, den som tas ut"], ["#db2777", "Rosa ring: v, naboen vi sjekker"]];
// Ytre ringer: u (blå) og v (rosa), i samme farger som pseudokoden. Ringene overskriver ikke nodefyllet.
export function primRings(st) {
  const r = {};
  if (st.cur) r[st.cur] = "#2563eb";
  if (st.curV) r[st.curV] = "#db2777";
  return r;
}
export function primFills(state) {
  const f = {};
  Object.keys(state).forEach(n => {
    const s = state[n];
    f[n] = s === "b" ? { bg: CL2.val, fg: "#ffffff" } : s === "g" ? { bg: "#cbd5e1", fg: "var(--fg)" } : { bg: "var(--surface)", fg: "var(--fg)" };
  });
  return f;
}

// ---------- MST-Kruskal ----------
export const KR_CODE = [
  { hdr: true, t: "MST-Kruskal(G, w)" },
  { n: "1", ln: 1, t: "A = ∅", m: "[[teal:A]] er kantene i det minimale spenntreet. Vi starter med ingen kanter." },
  { n: "2", ln: 2, t: "for each vertex v ∈ G.V", m: "Hver node får sin egen mengde." },
  { n: "3", ln: 3, t: "  Make-Set(v)", m: "Hver node er sin egen mengde av noder." },
  { n: "4", ln: 4, t: "create list of edges in G.E", m: "Alle kantene samles i en liste." },
  { n: "5", ln: 5, t: "sort edge list by w", m: "Kantene sorteres fra letteste til tyngste." },
  { n: "6", ln: 6, t: "for each edge (u, v) in edge list", m: "Gå gjennom kantene i sortert rekkefølge." },
  { n: "7", ln: 7, t: "  if Find-Set(u) ≠ Find-Set(v)", m: "Ligger [[blue:u]] og [[pink:v]] i ulike mengder? Da lager ikke kanten en sykel." },
  { n: "8", ln: 8, t: "    A = A ∪ {(u, v)}", m: "Legg kanten til [[teal:A]]." },
  { n: "9", ln: 9, t: "    Union(u, v)", m: "Slå de to mengdene sammen, så [[blue:u]] og [[pink:v]] er i samme tre." },
  { n: "10", ln: 10, t: "return A", m: "Når alle kantene er gått gjennom, er [[teal:A]] et minimalt spenntre." }
];

export function kruskalRun() {
  const out = [], rep = {}, tree = [], rej = [];
  const kst = MST_EDGES.map(() => "todo");
  let total = 0, made = false, ci = null;
  MST_NAMES.forEach(n => { rep[n] = n; });
  const groups = () => {
    const g = {};
    MST_NAMES.forEach(n => { (g[rep[n]] = g[rep[n]] || []).push(n); });
    return Object.values(g);
  };
  const tagsNow = () => { const t = {}; if (made) MST_NAMES.forEach(n => { t[n] = "M:" + rep[n]; }); return t; };
  const snap = o => {
    const s = Object.assign({ state: {}, tree: [...tree], rej: [...rej], cur: null, curEdge: null, vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.tags = tagsNow();
    s.kst = [...kst];
    s.ci = ci;
    s.comps = made ? groups() : [];
    s.total = total;
    out.push(s);
  };
  snap({ line: "1", banner: "A er en tom mengde. Vi starter uten kanter i treet.", what: "[[teal:A]] vokser med én kant om gangen. Til slutt har den $|V| - 1 = 8$ kanter.", why: "Kantene som ikke er i [[teal:A]], er enten hoppet over eller ikke sjekket ennå.", vars: [["A", "∅", "v-A"]] });
  made = true;
  snap({ line: ["2", "3"], banner: "MAKE-SET: hver node er sin egen mengde", what: "Hver node står alene i sin mengde. Merket under noden viser hvilken mengde den hører til.", why: "Når to noder er i samme mengde, er de koblet sammen i treet.", vars: [["A", "∅", "v-A"]] });
  snap({ line: ["4", "5"], banner: "Kantene er sortert etter vekt, den letteste først", what: "Kantlisten under figuren er den sorterte rekkefølgen. Vi går gjennom den fra topp til bunn.", why: "Når vi alltid tar den letteste kanten som ikke lager en sykel, får vi et minimalt tre.", vars: [["A", "∅", "v-A"]] });
  for (let k = 0; k < MST_EDGES.length; k++) {
    const [u, v, w] = MST_EDGES[k];
    ci = k; kst[k] = "cur";
    const ulike = rep[u] !== rep[v];
    snap({ line: ["6", "7"], curEdge: u + "-" + v, banner: `Neste kant: ${u}–${v}, vekt ${w}. Ligger ${u} og ${v} i ulike mengder?`, cond: `${u} og ${v} i ulike mengder? ${ulike ? "Ja" : "Nei"}`, what: ulike ? `${u} og ${v} er i ulike mengder, så kanten forbinder to deler av skogen.` : `${u} og ${v} er allerede i samme mengde, så det finnes allerede en sti mellom dem.`, why: ulike ? "Da lager ikke kanten en sykel, så den kan trygt legges til." : "En ny kant mellom to noder i samme tre ville gi en sykel, og det er ikke lov i et spenntre.", vars: [["u", u, "v-i"], ["v", v, "v-n"], ["w", w, "v-w"]] });
    if (ulike) {
      tree.push(u + "-" + v); total += w; kst[k] = "ok";
      const ru = rep[u], rv = rep[v];
      MST_NAMES.forEach(n => { if (rep[n] === rv) rep[n] = ru; });
      snap({ line: ["8", "9"], curEdge: null, banner: `${u}–${v} legges til A, og mengdene slås sammen`, what: `[[teal:A]] har nå ${tree.length} kanter, og total vekt ${total}.`, why: "UNION slår sammen de to mengdene, så resten av algoritmen vet at nodene er koblet.", vars: [["A", tree.length + " kanter", "v-A"], ["vekt", total, "v-m"]] });
    } else {
      rej.push(u + "-" + v); kst[k] = "skip";
      // Stien i A fra u til v, lukket med den forkastede kanten, er sykelen.
      const sti = treePath(tree, u, v);
      snap({ line: "7", curEdge: null, banner: `${u}–${v} hoppes over: den lager en sykel`, cond: "Lager sykel? Ja", what: `Grønn sti i A: ${sti.join("–")}. Med den stiplede kanten ${u}–${v} blir det sykelen ${sti.join("–")}–${u}.`, why: "En sykel er ikke et tre, så kanten blir ikke med i A.", vars: [["A", tree.length + " kanter", "v-A"]] });
    }
  }
  ci = null;
  snap({ line: "10", banner: `Ferdig: A har ${tree.length} kanter og total vekt ${total}`, what: "Alle kantene er sjekket. [[teal:A]] er et minimalt spenntre.", why: "Vekten 37 er den minste mulige for denne grafen.", vars: [["A", tree.length + " kanter", "v-A"], ["vekt", total, "v-m"]] });
  return out;
}
export const KR_STEPS = kruskalRun();

// Kantlisten: alle kantene i sortert rekkefølge, med tilstand for hver kant.
export function KrEdgeList({ kst }) {
  return (
    <div className="small" style={{ margin: "6px 0" }}>
      <b>Kantlisten, sortert etter vekt:</b>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 4 }}>
        {MST_EDGES.map((e, k) => {
          const s = kst[k];
          const look = s === "ok" ? { background: "var(--green-soft)", borderColor: CL.ok }
            : s === "skip" ? { background: "var(--red-soft)", borderColor: CL.bad, textDecoration: "line-through" }
            : s === "cur" ? { background: "var(--amber-soft)", borderColor: CL.cur } : {};
          return <span key={k} style={{ border: "2px solid var(--line)", borderRadius: 8, padding: "1px 6px", fontWeight: 700, color: "var(--fg)", ...look }}>{e[0]}–{e[1]} ({e[2]})</span>;
        })}
      </div>
    </div>
  );
}
// Mengdene akkurat nå: hver gruppe er en komponent i skogen.
export function KrGroups({ comps }) {
  if (!comps || !comps.length) return null;
  return (
    <div className="small" style={{ marginTop: 4 }}>
      <b>Mengder nå (komponenter):</b>{" "}
      {comps.map((g, k) => <span key={k} style={{ marginRight: 10 }}>{"{" + g.join(", ") + "}"}</span>)}
    </div>
  );
}

export function SimKruskal() {
  return (
    <AlgoPlayer fit varsOpen codeMaxH="none" title="MST-Kruskal: sorter kantene, og legg til de som ikke lager sykler" steps={KR_STEPS} codeLines={KR_CODE} legend={MST_LEG_KRUSKAL}
      intro={"Kruskal bygger et minimalt spenntre ved å gå gjennom kantene fra letteste til tyngste. Vi tar en kant hvis den forbinder to ulike mengder, og hopper over den hvis den lager en sykel."}
      start={<div className="small">{rt("Grafen har 9 noder og 14 kanter, med vekter fra 1 til 14. [[teal:A]] starter tom, og hver node er sin egen mengde.")}</div>}
      varNotes={[["A", "kantene i det minimale spenntreet (teal)"], ["u, v", "endenodene til kanten vi sjekker nå (u blå, v rosa)"], ["w", "vekten på kanten vi sjekker nå"], ["vekt", "summen av vektene i A (ikke en variabel i pseudokoden)"]]}
      render={st => (
        <div>
          <GraphBoard nodes={MST_NODES} edges={MST_EDGES} state={st.state} tree={st.tree} rej={st.rej} curEdge={st.curEdge} h={260} />
          <KrEdgeList kst={st.kst} />
          <KrGroups comps={st.comps} />
        </div>
      )} />
  );
}

// ---------- MST-Prim ----------
export const PR_CODE = [
  { hdr: true, t: "MST-Prim(G, w, r)" },
  { n: "1", ln: 1, t: "for each u ∈ G.V", m: "Gå gjennom alle nodene." },
  { n: "2", ln: 2, t: "  u.key = ∞", m: "Alle noder begynner med [[purple:key]] ∞, som betyr at vi ikke har nådd dem ennå." },
  { n: "3", ln: 3, t: "  u.π = NIL", m: "Ingen forelder ennå." },
  { n: "4", ln: 4, t: "r.key = 0", m: "Startnoden [[blue:r]] får [[purple:key]] 0, så den blir tatt ut først." },
  { n: "5", ln: 5, t: "Q = ∅", m: "Køen [[orange:Q]] starter tom." },
  { n: "6", ln: 6, t: "for each u ∈ G.V", m: "Legg alle nodene inn i køen." },
  { n: "7", ln: 7, t: "  Insert(Q, u)", m: "Hver node settes inn i køen med sin key." },
  { n: "8", ln: 8, t: "while Q ≠ ∅", m: "Så lenge det finnes noder igjen i [[orange:Q]]." },
  { n: "9", ln: 9, t: "  u = Extract-Min(Q)", m: "Ta ut [[blue:u]], noden med lavest [[purple:key]]. Kanten fra [[blue:u]] til treet er den letteste som forbinder den med treet." },
  { n: "10", ln: 10, t: "  for each v ∈ G.Adj[u]", m: "Sjekk naboene til [[blue:u]]." },
  { n: "11", ln: 11, t: "    if v ∈ Q and w(u, v) < v.key", m: "Er [[pink:v]] fortsatt i køen, og er kanten lettere enn den beste vi har sett til [[pink:v]]?" },
  { n: "12", ln: 12, t: "      v.π = u", m: "Da blir [[blue:u]] den beste forelderen til [[pink:v]] så langt." },
  { n: "13", ln: 13, t: "      v.key = w(u, v)", m: "[[purple:key]] settes til vekten." },
  { n: "14", ln: 14, t: "      Decr-Key(Q, v, w(u, v))", m: "Oppdater prioriteten til [[pink:v]] i køen." }
];

export function primRun(start) {
  const out = [], key = {}, pi = {}, inQ = {}, tree = [];
  let total = 0; // summen av vektene på kantene i treet (ikke nøkkelverdiene)
  MST_NAMES.forEach(n => { key[n] = Infinity; pi[n] = null; inQ[n] = true; });
  const kTxt = n => key[n] === Infinity ? "∞" : String(key[n]);
  const tagsNow = () => { const t = {}; MST_NAMES.forEach(n => { t[n] = "k=" + kTxt(n); }); return t; };
  const stateNow = () => { const s = {}; MST_NAMES.forEach(n => { s[n] = !inQ[n] ? "b" : key[n] !== Infinity ? "g" : "w"; }); return s; };
  const pqNow = () => MST_NAMES.filter(n => inQ[n]).sort((x, y) => ((key[x] - key[y]) || (x < y ? -1 : 1)));
  const snap = o => {
    const s = Object.assign({ state: stateNow(), tree: [...tree], rej: [], cur: null, curEdge: null, vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.tags = tagsNow();
    s.pq = pqNow().map(n => [n, kTxt(n)]);
    s.keys = Object.fromEntries(MST_NAMES.map(n => [n, kTxt(n)]));
    s.pi = Object.fromEntries(MST_NAMES.map(n => [n, pi[n] === null ? "NIL" : pi[n]]));
    out.push(s);
  };
  snap({ line: ["1", "2", "3"], banner: "Alle noder har key ∞, så ingen er nådd ennå", what: "[[purple:key]] er den letteste kanten vi har sett fra treet til noden. ∞ betyr at vi ikke har sett noen kant ennå.", why: "Vi trenger en startnode. Den får [[purple:key]] 0 i neste steg.", vars: [["Q", "9 noder", "v-j"]] });
  key[start] = 0;
  snap({ line: "4", banner: `${start} får key 0: den er startnoden`, what: `${start} er første node i treet. Den har [[purple:key]] 0, så den blir tatt ut først.`, why: "Startnoden endrer ikke resultatet, bare rekkefølgen treet vokser i.", vars: [["key[" + start + "]", 0, "v-key"]] });
  snap({ line: ["5", "6", "7"], banner: "Q inneholder alle nodene, sortert etter key", what: "Øverst i køen står noden med lavest [[purple:key]]. Den er den neste som tas ut.", why: "Prim tar alltid ut den noden som er nærmest treet.", vars: [["Q", "9 noder", "v-j"]] });
  while (MST_NAMES.some(n => inQ[n])) {
    snap({ line: "8", banner: "Er Q tom?", cond: "Q tom? Nei", what: "Det finnes fortsatt noder som ikke er i treet.", why: "Vi fortsetter til alle nodene er tatt ut.", vars: [["Q", pqNow().length + " noder", "v-j"]] });
    const u = pqNow()[0];
    inQ[u] = false;
    if (pi[u] !== null) { tree.push(pi[u] + "-" + u); total += mstEdgeW(pi[u], u); }
    snap({ line: "9", cur: u, banner: `EXTRACT-MIN: ta ut ${u}, med key ${kTxt(u)}`, what: pi[u] !== null ? `Kanten ${pi[u]}–${u} er den letteste som forbinder ${u} med treet, så den legges til.` : `${u} er startnoden, og den er første node i treet.`, why: "Prim vokser alltid treet med den letteste kanten ut fra treet.", vars: [["u", u, "v-i"], ["key[u]", kTxt(u), "v-key"], ["Q", pqNow().length + " noder", "v-j"], ["vekt", total, "v-m"]] });
    for (const [v, w] of MST_ADJ[u]) {
      const sjekk = inQ[v] && w < key[v];
      snap({ line: ["10", "11"], cur: u, curV: v, curEdge: u + "-" + v, banner: `Sjekk nabo ${v} til ${u}, med vekt ${w}`, cond: `${v} i Q, og ${w} < key ${kTxt(v)}? ${sjekk ? "Ja" : "Nei"}`, what: sjekk ? `${w} er lettere enn den beste kanten vi har sett til ${v} (${kTxt(v)}), så ${v} får ${u} som forelder.` : `${v} er allerede tatt ut, eller har en lettere kant allerede, så vi endrer ingenting.`, why: "Vi holder bare den letteste kanten til hver node. Det er grådigheten i Prim.", vars: [["u", u, "v-i"], ["v", v, "v-n"], ["w", w, "v-w"]] });
      if (sjekk) {
        pi[v] = u; key[v] = w;
        snap({ line: ["12", "13", "14"], cur: u, curV: v, curEdge: u + "-" + v, banner: `${v} får key ${w} og forelder ${u}`, what: `Nå er den letteste kanten fra treet til ${v} kanten ${u}–${v}, med vekt ${w}.`, why: "Hvis v tas ut senere, er denne kanten den som blir med i treet.", vars: [["v", v, "v-n"], ["key[v]", w, "v-key"], ["π[v]", u, "v-ptr"]] });
      }
    }
  }
  snap({ line: "8", banner: `Q er tom: treet har ${tree.length} kanter og total vekt ${total}`, cond: "Q tom? Ja", what: `Summen av vektene på de ${tree.length} kantene i treet er ${total}. Det er den samme vekten som Kruskal fikk.`, why: "Prim fant et minimalt spenntre fordi den hver gang valgte den letteste kanten ut fra treet.", vars: [["Q", "tom", "v-j"], ["vekt", total, "v-m"]] });
  return out;
}
export const PR_STEPS = primRun("a");

// Prioritetskøen: minst først. Den første er den neste som tas ut.
export function PrQueue({ pq }) {
  return (
    <div className="small" style={{ margin: "6px 0" }}>
      <b>Prioritetskøen <span className="c-orange">Q</span>, minst først:</b>
      <span style={{ display: "inline-flex", flexWrap: "wrap", gap: 4, marginLeft: 6, verticalAlign: "middle" }}>
        {pq.length === 0 ? <span className="muted">tom</span> : pq.map(([n, k], i) => (
          <span key={n} style={{ border: "2px solid " + (i === 0 ? CL.cur : "var(--line)"), borderRadius: 8, padding: "1px 6px", fontWeight: 700, color: "var(--fg)", background: i === 0 ? "var(--amber-soft)" : "transparent" }}>{n}: <span className="c-purple">{k}</span></span>
        ))}
      </span>
    </div>
  );
}
// Nøkkel og forelder for alle nodene. π (pi) er forelderen i treet.
export function PrTable({ keys, pi }) {
  return (
    <table className="tab" style={{ fontSize: 13, textAlign: "center" }}>
      <thead><tr><th>Node</th>{MST_NAMES.map(n => <th key={n}>{n}</th>)}</tr></thead>
      <tbody>
        <tr><th><span className="c-purple">key</span></th>{MST_NAMES.map(n => <td key={n}><span className="c-purple">{keys[n]}</span></td>)}</tr>
        <tr><th><span className="c-sky">π</span></th>{MST_NAMES.map(n => <td key={n}><span className="c-sky">{pi[n]}</span></td>)}</tr>
      </tbody>
    </table>
  );
}

export function SimPrim() {
  return (
    <AlgoPlayer fit varsOpen btnsRight codeMaxH="none" title="MST-Prim: vokse ett tre fra startnoden a" steps={PR_STEPS} codeLines={PR_CODE} legend={MST_LEG_PRIM}
      intro={"Prim vokser ett tre fra én startnode. Hver gang tar vi ut noden i køen som er nærmest treet, altså den med lavest key, og legger til kanten som forbinder den med treet."}
      start={<div className="small">Startnoden er a, med key 0. Alle andre noder har key ∞, siden vi ikke har sett noen kant til dem ennå.</div>}
      varNotes={[["key", "lettest kant fra treet til noden. ∞ = ikke nådd"], ["π", "forelderen: noden i treet med den kanten"], ["Q", "noder utenfor treet, minst key først"], ["vekt", "summen av vektene i treet"], ["u, v", "u tas ut (blå ring), v er nabo (rosa ring)"]]}
      varNotesCols dense
      render={st => (
        <div>
          <GraphBoard nodes={MST_NODES} edges={MST_EDGES} fills={primFills(st.state)} tags={st.tags} tree={st.tree} rings={primRings(st)} curEdge={st.curEdge} h={260} />
          <PrQueue pq={st.pq} />
          <div style={{ overflowX: "auto" }}><PrTable keys={st.keys} pi={st.pi} /></div>
        </div>
      )} />
  );
}

// Tre figurer for «graf, vilkårlig spenntre og minimalt spenntre» (grafen er MST_EDGES).
export const MST_ARB_TREE = ["a-b", "b-c", "c-d", "d-e", "e-f", "f-g", "g-h", "h-i"]; // et spenntre, vekt 48
export const MST_ALT_TREE = ["g-h", "c-i", "f-g", "a-b", "c-f", "c-d", "b-c", "d-e"]; // et annet minimalt spenntre, vekt 37
// Trekant: korteste-vei-treet fra s (s–a og s–b) er ikke et minimalt spenntre (a–b og s–a).
export const TRI_NODES = { s: [60, 130], a: [230, 50], b: [230, 210] };
export const TRI_EDGES = [["s", "a", 2], ["s", "b", 2], ["a", "b", 1]];
export const TRI_MST = ["a-b", "s-a"];
export const TRI_SPT = ["s-a", "s-b"];

// Kruskal og Prim på samme graf: samme tre, samme vekt.
export const MST_FINAL_TREE = KR_STEPS[KR_STEPS.length - 1].tree;
export const MST_PRIM_TREE = PR_STEPS[PR_STEPS.length - 1].tree;
export function SimCompare() {
  const same = mstSame(MST_FINAL_TREE, MST_PRIM_TREE);
  const wk = mstWeight(MST_FINAL_TREE), wp = mstWeight(MST_PRIM_TREE);
  return (
    <section aria-label="Prim og Kruskal side om side" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
          <div className="small" style={{ fontWeight: 800 }}>MST-Kruskal: kantene sortert, den letteste som ikke lager sykel</div>
          <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_FINAL_TREE} h={240} />
          <div className="small">Vekt: {wk}</div>
        </div>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
          <div className="small" style={{ fontWeight: 800 }}>MST-Prim fra a: ett tre som vokser ut fra a</div>
          <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_PRIM_TREE} h={240} />
          <div className="small">Vekt: {wp}</div>
        </div>
      </div>
      <div className="rule" style={{ marginTop: 6 }}>
        {same ? <span><b>Samme tre:</b> begge algoritmene gir de samme 8 kantene, med total vekt {wk}.</span>
          : <span><b>Ulike tre:</b> begge er minimale, med vekt {wk} og {wp}. Når vektene er like, kan de gi ulike tre.</span>}
      </div>
    </section>
  );
}

// ---------- Disjunkte mengder som skog ----------
// Node-posisjoner er faste. Pilene går fra barn til forelder (x.p).
export const DS_NAMES = ["a", "b", "c", "d", "e", "f", "g", "h"];
export const DS_POS = { d: [180, 36], b: [60, 118], c: [130, 118], f: [230, 118], h: [306, 118], a: [60, 210], e: [230, 210], g: [306, 210] };
export const DS_CODE = [
  { hdr: true, t: "Make-Set(x)" },
  { n: "1", ln: 1, t: "x.p = x", m: "Noden peker på seg selv, så den er representant for sin egen mengde." },
  { n: "2", ln: 2, t: "x.rank = 0", m: "Rangen er en øvre grense for høyden til treet." },
  { hdr: true, t: "Union(x, y)" },
  { n: "U1", ln: 1, t: "Link(Find-Set(x), Find-Set(y))", m: "Finn representantene for x og y, og koble rotene sammen." },
  { hdr: true, t: "Link(x, y)" },
  { n: "L1", ln: 1, t: "if x.rank > y.rank", m: "Har x høyere rang enn y?" },
  { n: "L2", ln: 2, t: "  y.p = x", m: "Da henger det lave treet y under det høye treet x. Rangen til x endres ikke." },
  { n: "L3", ln: 3, t: "else x.p = y", m: "Ellers henger x under y." },
  { n: "L4", ln: 4, t: "  if x.rank == y.rank", m: "Er rangene like?" },
  { n: "L5", ln: 5, t: "    y.rank = y.rank + 1", m: "Ved lik rang blir treet ett nivå høyere, så roten får +1." },
  { hdr: true, t: "Find-Set(x)" },
  { n: "F1", ln: 1, t: "if x ≠ x.p", m: "Er x ikke roten? Da må vi gå oppover." },
  { n: "F2", ln: 2, t: "  x.p = Find-Set(x.p)", m: "Path compression: alle på stien får peker direkte til roten." },
  { n: "F3", ln: 3, t: "return x.p", m: "Representanten er roten." }
];

export function dsRun() {
  const out = [], p = {}, rk = {};
  DS_NAMES.forEach(x => { p[x] = x; rk[x] = 0; });
  const snap = o => {
    const s = Object.assign({ cur: null, path: [], changed: [], line: null, banner: "", what: "", why: "", vars: [], cond: "" }, o);
    s.p = { ...p };
    s.rk = { ...rk };
    out.push(s);
  };
  // FIND-SET: går oppover til roten, og peker alle på stien direkte til roten.
  const find = x => {
    const path = []; let r = x;
    while (p[r] !== r) { path.push(r); r = p[r]; }
    if (!path.length) snap({ line: "F1", cur: x, path: [], banner: `FIND-SET(${x}): ${x} er selv roten`, what: `Roten er representanten for mengden, så vi returnerer ${x}.`, why: "Har x en forelder som ikke er x selv, må vi gå oppover. Her er det ikke nødvendig.", vars: [["x", x, "v-i"], ["x.p", x, "v-ptr"]] });
    else snap({ line: "F1", cur: x, path: path.slice(), banner: `FIND-SET(${x}): gå oppover fra ${x} til roten ${r}`, what: `Stien er ${path.concat([r]).join(" → ")}. Roten ${r} er representanten for mengden.`, why: "Vi må finne roten, fordi roten er det som identifiserer hele mengden.", vars: [["x", x, "v-i"], ["x.p", p[x], "v-ptr"]] });
    const changed = path.filter(q => p[q] !== r);
    changed.forEach(q => { p[q] = r; });
    if (changed.length) snap({ line: "F2", cur: x, path: path.slice(), changed, banner: `Path compression: ${changed.join(" og ")} peker nå direkte på ${r}`, what: "Neste søk langs samme sti blir kortere, fordi nodene nå er nærmere roten.", why: "Rangen endres ikke ved komprimering. Den er bare en øvre grense for høyden, og den kan bli for høy etter at vi har flyttet pekere.", vars: [["x", x, "v-i"], ["x.p", r, "v-ptr"]] });
    else if (path.length) snap({ line: "F3", cur: x, path: path.slice(), banner: `Ingen endring: ${x} peker allerede på roten ${r}`, what: `Representanten for ${x} er ${r}.`, why: "Path compression trenger bare å endre noder som ikke allerede peker på roten.", vars: [["x", x, "v-i"], ["x.p", r, "v-ptr"]] });
    return r;
  };
  // LINK: den lave roten henger under den høye. Ved lik rang øker rangen til den nye roten.
  const link = (rx, ry) => {
    const ja = rk[rx] > rk[ry];
    snap({ line: "L1", banner: `LINK(${rx}, ${ry}): har ${rx} høyere rang enn ${ry}?`, cond: `Rang ${rx} = ${rk[rx]}, rang ${ry} = ${rk[ry]}. Er ${rx} høyest? ${ja ? "Ja" : "Nei"}`, what: ja ? `${rx} er høyere, så ${ry} henger under ${rx}.` : `${ry} er minst lik eller høyere, så ${rx} henger under ${ry}.`, why: "Vi vil at det lave treet henger under det høye, så trærne holder seg lave.", vars: [["x", rx, "v-i"], ["y", ry, "v-n"], ["rang x", rk[rx], "v-m"], ["rang y", rk[ry], "v-m"]] });
    if (ja) {
      p[ry] = rx;
      snap({ line: "L2", changed: [ry], banner: `${ry} henger under ${rx}. Den lave roten peker på den høye.`, what: `Rangen til ${rx} er uendret, fordi ${rx} er den høyeste.`, why: `Høyden til ${rx}-treet øker ikke, fordi ${ry}-treet bare henger under.`, vars: [["x", rx, "v-i"], ["y", ry, "v-n"], ["y.p", rx, "v-ptr"]] });
    } else {
      p[rx] = ry;
      snap({ line: "L3", changed: [rx], banner: `${rx} henger under ${ry}`, what: rk[rx] === rk[ry] ? `Rangene er like, så rangen til ${ry} må økes.` : `${ry} har høyere rang, så rangen til ${ry} endres ikke.`, why: "Det holder å sjekke om rangene er like.", vars: [["x", rx, "v-i"], ["y", ry, "v-n"], ["x.p", ry, "v-ptr"]] });
      if (rk[rx] === rk[ry]) {
        rk[ry] += 1;
        snap({ line: ["L4", "L5"], banner: `Lik rang: rangen til ${ry} øker til ${rk[ry]}`, what: `${ry} er nå ett nivå høyere, fordi ett tre ble hengt under det.`, why: "Rangen er en øvre grense for høyden, så den må økes når treet blir høyere.", vars: [["y", ry, "v-n"], ["rang y", rk[ry], "v-m"]] });
      }
    }
  };
  const union = (x, y) => {
    snap({ line: "U1", banner: `UNION(${x}, ${y}): finn representantene først`, what: `UNION slår sammen mengden til ${x} med mengden til ${y}. Først finner vi rotene.`, why: "Vi kobler rotene sammen, ikke nodene selv.", vars: [["x", x, "v-i"], ["y", y, "v-n"]] });
    const rx = find(x), ry = find(y);
    if (rx === ry) { snap({ line: "U1", banner: `${x} og ${y} er allerede i samme mengde`, what: "Da skal vi ikke koble dem sammen igjen.", why: "Ellers ville vi laget en sykel i treet.", vars: [["x", x, "v-i"], ["y", y, "v-n"]] }); return; }
    link(rx, ry);
  };
  DS_NAMES.forEach(x => snap({ line: ["1", "2"], cur: x, banner: `MAKE-SET(${x}): ${x} blir en egen mengde`, what: `${x}.p = ${x}, og ${x}.rank = 0.`, why: "Hver node starter som en egen mengde, med seg selv som representant.", vars: [["x", x, "v-i"], ["x.p", x, "v-ptr"], ["x.rank", 0, "v-m"]] }));
  union("a", "b");
  union("c", "d");
  union("b", "d");
  union("e", "f");
  union("f", "d");
  union("g", "h");
  union("h", "d");
  find("a");
  find("g");
  snap({ line: null, banner: "Ett tre med rot d. Alle åtte nodene har d som representant.", what: "Høyden er 2, og rangen til d er også 2. Rangen er en øvre grense for høyden, og her er den lik høyden.", why: "Path compression gjorde at søket fra a og g nå bare går ett steg til, uten at rangene endret seg.", vars: [["representant", "d", "v-ptr"]] });
  return out;
}
export const DS_STEPS = dsRun();

export function ForestBoard({ p, rk, cur, path, changed }) {
  const pa = path || [], ch = changed || [];
  const edges = DS_NAMES.filter(x => p[x] !== x);
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 4, marginBottom: 10 }}>
      <svg viewBox="0 0 360 260" width="100%" style={{ display: "block", maxHeight: 300 }} role="img" aria-label="Skog av disjunkte mengder">
        <defs>
          <marker id="dsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
          <marker id="dsArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={CL.ok} /></marker>
        </defs>
        {edges.map(x => {
          const [x1, y1] = DS_POS[x], [x2, y2] = DS_POS[p[x]];
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
          const hit = ch.indexOf(x) >= 0;
          return <line key={x} x1={x1 + ux * GR_R} y1={y1 + uy * GR_R} x2={x2 - ux * (GR_R + 4)} y2={y2 - uy * (GR_R + 4)} stroke={hit ? CL.ok : "#64748b"} strokeWidth={hit ? 4 : 2} markerEnd={hit ? "url(#dsArrOk)" : "url(#dsArr)"} />;
        })}
        {DS_NAMES.map(x => {
          const [xx, yy] = DS_POS[x];
          const onPath = pa.indexOf(x) >= 0;
          const fill = cur === x ? CL.cur : onPath ? CL.cmp : "var(--surface)";
          const txt = cur === x || onPath ? "#ffffff" : "var(--fg)";
          const isRoot = p[x] === x;
          return (
            <g key={x}>
              <circle cx={xx} cy={yy} r={GR_R} style={{ fill, stroke: cur === x ? CL.ptr : isRoot ? CL.ptr : "#64748b", strokeWidth: cur === x || isRoot ? 4 : 2 }} />
              <text x={xx} y={yy + 5} textAnchor="middle" style={{ fill: txt, fontWeight: 800, fontSize: 15 }}>{x}</text>
              <text x={xx + GR_R + 4} y={yy + 4} style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>r={rk[x]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export const DS_LEG = [["var(--surface)", "Hvit: egen mengde eller ikke berørt"], [CL.cmp, "Blå: på stien FIND-SET går gjennom"], [CL.cur, "Gul: noden vi jobber med"], [CL.ok, "Grønn: peker som nettopp ble endret"], [CL.ptr, "Lilla ring: representant (rot)"]];
export function SimForestDS() {
  return (
    <AlgoPlayer fit varsOpen codeMaxH="none" title="Disjunkte mengder som skog: MAKE-SET, UNION og FIND-SET" steps={DS_STEPS} codeLines={DS_CODE} legend={DS_LEG}
      intro="Hver mengde er et tre. Roten er representanten, og alle nodene peker oppover til den. UNION kobler sammen to trær, og lav rang henger under høy rang. FIND-SET går oppover og komprimerer stien."
      start={<div className="small">Start: åtte mengder {"{a}, {b}, {c}, {d}, {e}, {f}, {g}, {h}"}, der hver node peker på seg selv og har rang 0.</div>}
      varNotes={[["x.p", "forelderen (roten peker på seg selv)"], ["r", "rangen til noden: en øvre grense for høyden i treet"]]}
      render={st => <ForestBoard p={st.p} rk={st.rk} cur={st.cur} path={st.path} changed={st.changed} />} />
  );
}

// ---------- Snitt, respekterer A, lett kant og trygg kant ----------
export const CUT_A = ["g-h", "c-i", "f-g", "a-b", "c-f"];
export const CUT_S1 = ["c", "f", "g", "h", "i"];
export const CUT_S2 = ["g", "h"];
export function cutCross(S) { return MST_EDGES.filter(([u, v]) => (S.indexOf(u) >= 0) !== (S.indexOf(v) >= 0)).map(([u, v]) => u + "-" + v); }
export function cutFills(S) { const f = {}; MST_NAMES.forEach(n => { f[n] = { bg: S.indexOf(n) >= 0 ? "rgba(20,184,166,0.45)" : "rgba(236,72,153,0.35)" }; }); return f; }
export const CUT_STEPS = [
  { tree: CUT_A, fills: {}, rej: [], curEdge: null, banner: "A er de grønne kantene. Vi har valgt dem så langt, og de er en del av et minimalt spenntre.", what: "Et snitt deler nodene i to mengder, $S$ og $V - S$. En kant krysser snittet hvis endene ligger på hver sin side.", why: "Vi velger et snitt som ingen kant i A krysser. Da sier vi at snittet respekterer A." },
  { tree: CUT_A, fills: cutFills(CUT_S1), rej: cutCross(CUT_S1).filter(k => k !== "c-d"), curEdge: "c-d", banner: "Snitt 1: $S = \\{c, f, g, h, i\\}$. Ingen kant i A krysser snittet, så snittet respekterer A.", what: "Kantene som krysser snittet er stiplet. Den letteste er c–d (7), og den er en lett kant over snittet.", why: "En lett kant over et snitt som respekterer A, er trygg. Vi kan legge den til uten å bryte at A er del av et minimalt spenntre." },
  { tree: CUT_A.concat(["c-d"]), fills: {}, rej: [], curEdge: "c-d", banner: "Vi legger til c–d. A har nå 6 kanter, og er fortsatt en del av et minimalt spenntre.", what: "Snittet vi brukte, krysses nå av c–d, som er i A. Det er lov: snittet var bare grunnlaget for valget.", why: "Hver trygg kant finnes med et nytt snitt som respekterer den A vi har akkurat nå." },
  { tree: CUT_A, fills: cutFills(CUT_S2), rej: cutCross(CUT_S2).filter(k => k !== "g-i"), curEdge: "g-i", banner: "Snitt 2: $S = \\{g, h\\}$. Kanten f–g i A krysser snittet, så snittet respekterer ikke A.", what: "Den letteste kanten som krysser snittet og ikke er i A, er g–i (6). Men g–i er ikke trygg.", why: "Snittet krysser A, så g–i kan lage en sykel: g–f–c–i–g. Å være lett er ikke nok. Kanten må også respektere A." }
];
export function SimCutLight() {
  return (
    <AlgoPlayer fit varsOpen codeMaxH="none" title="Lett kant og trygg kant: snittet må respektere A" steps={CUT_STEPS}
      legend={[[CL.ok, "Grønn: kant i A"], [CL.cur, "Gul: den lette kanten vi vurderer"], [CL.bad, "Stiplet rød: krysser snittet"], ["rgba(20,184,166,0.45)", "Blågrønn: S"], ["rgba(236,72,153,0.35)", "Rosa: V − S"]]}
      intro="Et snitt deler grafen i to. Ingen kant i A må krysse snittet. Da er den letteste kanten over snittet trygg for A."
      start={<div className="small">Grafen er den samme som i Kruskal og Prim. A er de fem første kantene som Kruskal velger.</div>}
      render={st => <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={st.tree} rej={st.rej} curEdge={st.curEdge} fills={st.fills} h={260} />} />
  );
}

