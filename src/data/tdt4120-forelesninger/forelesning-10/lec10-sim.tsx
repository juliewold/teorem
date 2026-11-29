// Migrert fra TDT4120-artifacten (39-lec10-sim.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { CL } from "../shared/felles-algoritmefigurer";
import { AlgoPlayer, CL2 } from "../shared/felles-simuleringer-clrs";
import { GraphBoard, cv } from "../forelesning-08/lec8-tegning";
import { rt } from "../shared/felles-komponenter";

// ---------- Korteste vei fra én node: forelesning 10 (Dijkstra, Bellman-Ford, DAG, RELAX, sti og negative sykler) ----------
// d[v] er avstandsestimatet til v, og π[v] er forelderen. d = ∞ betyr at vi ikke har nådd v ennå.
// Variabelfarger hentes automatisk i cv(): u blå, v rosa, s turkis, d gul, π himmelblå.

export const SP_LEG = [["var(--surface)", "Hvit: ikke nådd (d = ∞)"], [CL.cur, "Gul: i Q, har fått et estimat"], [CL2.val, "Svart: ferdig, i S"], [CL.ok, "Grønn kant: i treet (π)"]];

// Felles hjelpere for alle simuleringene i denne forelesningen.
// cv() gjør enkeltbokstaven s om til turkis. Ordet "så" skal ikke få farge, så vi skjermer det.
// Mellomrom rundt fargemarkører må være hardt (nbsp), fordi .banner er flex og ellers forsvinner de.
export function spCv(t) {
  if (typeof t !== "string") return t;
  return cv(t.replace(/\bså\b/g, "SAATMP")).replace(/SAATMP/g, "så").replace(/ (?=\[\[)/g, "\u00A0").replace(/\]\] /g, "]]\u00A0");
}
export function spSnap(out, o) {
  const s = Object.assign({ state: {}, tags: {}, tree: [], rej: [], cur: null, curEdge: null, vars: [], cond: "", then: null, line: null, banner: null, what: "", why: "", pq: null, tab: null, hist: null }, o);
  s.banner = spCv(s.banner); s.what = spCv(s.what); s.why = spCv(s.why); s.cond = spCv(s.cond);
  if (s.then) s.then = spCv(s.then);
  s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.state, s.tags, s.tree, s.curEdge, s.cur]), op: 1 }];
  out.push(s);
}
export function spDt(v) { return v === Infinity ? "∞" : String(v); }
export function spW(a, b, edges) { const e = edges.find(x => x[0] === a && x[1] === b); return e ? e[2] : null; }

// Kantene i den rekkefølgen algoritmen sjekker dem. Den gjeldende kanten er uthevet.
export function SpEdgeChips({ edges, cur }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, margin: "6px 0", fontSize: 13, alignItems: "center" }}>
      <b style={{ marginRight: 2 }}>Kantrekkefølge:</b>
      {edges.map((e, k) => {
        const on = cur === e[0] + "-" + e[1];
        return (
          <span key={k} style={{ padding: "1px 7px", borderRadius: 8, border: "2px solid " + (on ? "var(--amber)" : "var(--line)"), background: on ? "var(--amber-soft)" : "var(--surface)", fontWeight: on ? 800 : 500 }}>
            {k + 1}. {e[0]}→{e[1]} ({e[2]})
          </span>
        );
      })}
    </div>
  );
}

// Prioritetskøen Q: minst d først. Den neste noden som tas ut, er den første.
export function SpPQ({ items }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", margin: "6px 0", fontSize: 14 }}>
      <b>{rt("[[orange:Q]] (prioritetskø, minst d først):")}</b>
      {items.length === 0 ? <span className="small muted">tom</span> : items.map((it, k) => (
        <span key={it.n} style={{ padding: "2px 10px", borderRadius: 999, border: "2px solid " + (k === 0 ? "var(--amber)" : "var(--line)"), background: k === 0 ? "var(--amber-soft)" : "var(--surface)", fontWeight: 700 }}>
          {it.n}: <span className="c-amber">{it.d}</span>
        </span>
      ))}
    </div>
  );
}

// Tabell med nåværende d, π og status for alle noder.
export function SpTab({ names, tab }) {
  return (
    <table className="tab" style={{ fontSize: 14, marginTop: 4 }}>
      <thead><tr><th>Node</th>{names.map(n => <th key={n} style={{ textAlign: "center" }}>{n}</th>)}</tr></thead>
      <tbody>
        <tr><td><b>{rt("[[amber:d]]")}</b></td>{tab.d.map((x, k) => <td key={k} style={{ textAlign: "center" }}><span className="c-amber">{x}</span></td>)}</tr>
        <tr><td><b>{rt("[[sky:π]]")}</b></td>{tab.pi.map((x, k) => <td key={k} style={{ textAlign: "center" }}><span className="c-sky">{x}</span></td>)}</tr>
        <tr><td><b>Status</b></td>{tab.st.map((x, k) => <td key={k} style={{ textAlign: "center" }}>{x}</td>)}</tr>
      </tbody>
    </table>
  );
}

// Historikk: d-verdiene etter hver runde eller hver node. Den siste raden er den nyeste.
export function SpHist({ names, hist, label }) {
  return (
    <table className="tab" style={{ fontSize: 14, marginTop: 4 }}>
      <thead><tr><th>{label}</th>{names.map(n => <th key={n} style={{ textAlign: "center" }}>{rt("[[amber:d]][" + n + "]")}</th>)}</tr></thead>
      <tbody>
        {hist.map((r, k) => (
          <tr key={k} style={{ background: k === hist.length - 1 ? "var(--amber-soft)" : undefined }}>
            <td><b>{r[0]}</b></td>
            {r[1].map((x, j) => <td key={j} style={{ textAlign: "center" }}><span className="c-amber">{x}</span></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---- Negativ sykel: summen rundt sykelen er −2, så vekten synker for hver runde ----
export const NEG_NODES = { s: [60, 130], a: [180, 60], b: [300, 130] };
export const NEG_EDGES = [["s", "a", 4], ["a", "b", 1], ["b", "a", -3]];

export function negRun() {
  const out = [];
  const base = o => spSnap(out, Object.assign({ state: {}, tags: {}, tree: [] }, o));
  base({ banner: "Vi vil finne korteste vei fra s til b", what: "Vekten på en vei er summen av kantvektene. Her har kanten b → a vekt −3.", why: "En negativ kant kan gjøre en lang vei billigere enn en kort." });
  base({ curEdge: "s-a", tree: ["s-a"], cur: "a", banner: "s → a: 0 + 4 = 4", what: "Vi er i a med vekt 4.", why: "Første kant på veien." , vars: [["vekt", "4", "v-m"]] });
  base({ curEdge: "a-b", tree: ["s-a", "a-b"], cur: "b", banner: "a → b: 4 + 1 = 5", what: "Vi er i b med vekt 5. Dette er en vei fra s til b.", why: "Er det den korteste?", vars: [["vekt", "5", "v-m"]] });
  base({ curEdge: "b-a", tree: ["s-a", "a-b"], cur: "a", banner: "b → a: 5 + (−3) = 2", what: "Vi er tilbake i a, med vekt 2 (4 + 1 − 3). Sykelen a → b → a har vekt 1 + (−3) = −2, så hver runde gjør veien kortere.", why: "Sykelen har negativ vekt, så den gjør veien kortere.", vars: [["vekt", "2", "v-m"]] });
  base({ curEdge: "a-b", tree: ["s-a", "a-b"], cur: "b", banner: "a → b: 2 + 1 = 3", what: "Vi er i b med vekt 3. Forrige gang var det 5.", why: "Vi kan fortsette å gå rundt sykelen.", vars: [["vekt", "3", "v-m"]] });
  base({ curEdge: "b-a", tree: ["s-a", "a-b"], cur: "a", banner: "b → a: 3 + (−3) = 0", what: "Vekten har gått ned igjen, til 0.", why: "Hver runde rundt sykelen gir −2.", vars: [["vekt", "0", "v-m"]] });
  base({ banner: "Hver runde gir −2, så vekten går mot −∞", what: "Det finnes ingen korteste vei til b, fordi vi kan gjøre veien kortere uten slutt.", why: "Korteste vei er bare veldefinert når det ikke finnes negative sykler på veien.", cond: "Finnes det en korteste vei til b? Nei", then: "δ(s, b) = −∞. Negativ sykel på en vei fra s til b.", vars: [["vekt", "→ −∞", "v-m"]] });
  return out;
}
export const NEG_STEPS = negRun();

export function SimNegSykel() {
  return (
    <AlgoPlayer fit title="Negativ sykel: korteste vei finnes ikke" steps={NEG_STEPS} legend={SP_LEG}
      intro={"Negative kanter er lov. Men hvis en sykel har negativ vekt, kan vi gå rundt den uten slutt, og da finnes ingen korteste vei."}
      start={<div className="small">Grafen har tre noder. Sykelen a → b → a har vekt 1 + (−3) = −2.</div>}
      varNotes={[["vekt", "summen av kantene vi har gått så langt"]]}
      render={st => <GraphBoard nodes={NEG_NODES} edges={NEG_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />} />
  );
}

// ---- RELAX: én kant om gangen, med full utregning. Tallene viser hvor de kommer fra. ----
export const RLX_NODES = { s: [50, 130], u: [180, 50], v: [300, 130] };
export const RLX_EDGES = [["s", "u", 5], ["u", "v", 2], ["s", "v", 10]];
export const RELAX_CODE = [
  { hdr: true, t: "RELAX(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)", m: "Er det kortere å komme til v via u?" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)", m: "Ja: ny, kortere avstand til v." },
  { n: "3", ln: 3, t: "  v.π = u", m: "Ja: u er nå forelderen til v." }
];
RELAX_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function relaxRun() {
  const out = [];
  const T = (s0, u0, v0) => ({ s: "d=" + s0, u: "d=" + u0, v: "d=" + v0 });
  const base = o => spSnap(out, Object.assign({ state: {}, tree: [] }, o));
  base({ tags: T(0, "∞", "∞"), banner: "Start: s.d = 0, og alle andre har d = ∞", what: "d er vårt beste estimat. ∞ betyr at vi ikke har funnet noen vei ennå.", why: "Vi vet bare at avstanden fra s til s er 0." });
  base({ line: "1", curEdge: "s-u", cur: "u", tags: T(0, "∞", "∞"), banner: "RELAX(s, u, 5): er 0 + 5 mindre enn u.d?", cond: "u.d > s.d + 5? Ja", then: "0 + 5 = 5, og 5 < ∞." });
  base({ line: ["2", "3"], curEdge: "s-u", cur: "u", tags: T(0, 5, "∞"), tree: ["s-u"], banner: "u.d = 5, og u.π = s", what: "u har nå et bedre estimat, og s er forelderen." });
  base({ line: "1", curEdge: "s-v", cur: "v", tags: T(0, 5, "∞"), tree: ["s-u"], banner: "RELAX(s, v, 10): er 0 + 10 mindre enn v.d?", cond: "v.d > s.d + 10? Ja", then: "0 + 10 = 10, og 10 < ∞." });
  base({ line: ["2", "3"], curEdge: "s-v", cur: "v", tags: T(0, 5, 10), tree: ["s-u", "s-v"], banner: "v.d = 10, og v.π = s", what: "Nå har v et estimat, men det kan bli bedre." });
  base({ line: "1", curEdge: "u-v", cur: "v", tags: T(0, 5, 10), tree: ["s-u", "s-v"], banner: "RELAX(u, v, 2): er u.d + 2 mindre enn v.d?", cond: "v.d > u.d + 2? Ja", then: "5 + 2 = 7, og 7 < 10. Derfor er u → v bedre." });
  base({ line: ["2", "3"], curEdge: "u-v", cur: "v", tags: T(0, 5, 7), tree: ["s-u", "u-v"], banner: "v.d = 7, og v.π = u", what: "Den gamle forelderen s er byttet ut med u. Kanten s → v er ikke lenger i treet." });
  base({ line: "1", curEdge: "s-v", cur: "v", tags: T(0, 5, 7), tree: ["s-u", "u-v"], banner: "RELAX(s, v, 10) igjen: er 0 + 10 mindre enn v.d?", cond: "v.d > s.d + 10? Nei", then: "0 + 10 = 10, og 10 er ikke mindre enn 7. Ingen endring." });
  base({ tags: T(0, 5, 7), tree: ["s-u", "u-v"], banner: "Oppsummert: 0 → 5 → 7 er korteste vei fra s til v", what: "d-verdiene er 0, 5 og 7. π-pilene viser treet: s → u → v.", why: "Tre tall, alle med en forklaring: hvilken kant som ga det." });
  return out;
}
export const RLX_STEPS = relaxRun();
export function SimRelax() {
  return (
    <AlgoPlayer fit title="RELAX: én kant om gangen, med tallene" steps={RLX_STEPS} codeLines={RELAX_CODE} legend={SP_LEG}
      intro={"RELAX sjekker én kant u → v. Er det kortere å komme til v via u, oppdaterer vi v.d og v.π. Vi gjør dette bare for kanter der u.d allerede er kjent."}
      varNotes={[["d", "beste estimat på avstanden fra s"], ["π", "forelderen i korteste-vei-treet"]]}
      render={st => <GraphBoard nodes={RLX_NODES} edges={RLX_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />} />
  );
}

// ---- Felles pseudokode-steg (lysark 133–136): INITIALIZE-SINGLE-SOURCE, RELAX og korteste vei ----
export const INIT_CODE = [
  { hdr: true, t: "INITIALIZE-SINGLE-SOURCE(G, s)" },
  { n: "1", ln: 1, t: "for each vertex v ∈ V", m: "Alle noder begynner med d = ∞." },
  { n: "2", ln: 2, t: "  v.d = ∞", m: "∞ betyr at vi ikke har funnet noen vei ennå." },
  { n: "3", ln: 3, t: "  v.π = NIL", m: "Ingen forelder ennå." },
  { n: "4", ln: 4, t: "s.d = 0", m: "Startnoden har avstand 0 til seg selv." }
];
INIT_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

// ---- Dijkstra-motor (lysark 127–131). Brukes også for negative kanter (DF-eksemplet). ----
export const SP_NODES = { s: [50, 60], t: [170, 60], x: [300, 60], y: [110, 170], z: [250, 200] };
export const SP_EDGES = [["s", "t", 10], ["s", "y", 5], ["t", "x", 1], ["t", "y", 2], ["y", "t", 3], ["x", "z", 4], ["y", "x", 9], ["y", "z", 2], ["z", "s", 7], ["z", "x", 6]];
export const SP_NAMES = ["s", "t", "x", "y", "z"];

export const DJ_CODE = [
  { hdr: true, t: "DIJKSTRA(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)", m: "Alle noder får d = ∞, og s får d = 0." },
  { n: "2", ln: 2, t: "S = ∅", m: "S er mengden av noder der avstanden er ferdig beregnet." },
  { n: "3", ln: 3, t: "Q = ∅", m: "Q er prioritetskøen. Den tomme køen fylles i neste linje." },
  { n: "4", ln: 4, t: "for each vertex u ∈ G.V", m: "Gå gjennom alle nodene." },
  { n: "5", ln: 5, t: "  INSERT(Q, u)", m: "Legg u i køen, med sin d-verdi som prioritet." },
  { n: "6", ln: 6, t: "while Q ≠ ∅", m: "Så lenge det finnes noder igjen i køen." },
  { n: "7", ln: 7, t: "  u = EXTRACT-MIN(Q)", m: "Ta ut u, noden med lavest d. Dens avstand er nå riktig." },
  { n: "8", ln: 8, t: "  S = S ∪ {u}", m: "Legg u i S, fordi avstanden er ferdig." },
  { n: "9", ln: 9, t: "  for each vertex v ∈ G.Adj[u]", m: "Sjekk alle kantene ut fra u." },
  { n: "10", ln: 10, t: "    RELAX(u, v, w)", m: "Er det kortere å komme til v via u?" },
  { n: "11", ln: 11, t: "    if RELAX decreased v.d", m: "Ble d-verdien til v mindre?" },
  { n: "12", ln: 12, t: "      DECR-KEY(Q, v, v.d)", m: "Oppdater prioriteten til v i køen." }
];
DJ_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function spDijkstra(names, edges, src, opts) {
  const out = [], d = {}, pi = {}, inS = {}, inQ = {};
  const adj = {};
  names.forEach(n => { adj[n] = []; });
  edges.forEach(([a, b, w]) => adj[a].push([b, w]));
  names.forEach(n => { d[n] = Infinity; pi[n] = null; inS[n] = false; inQ[n] = false; });
  const dT = n => spDt(d[n]);
  const stateNow = () => { const s = {}; names.forEach(n => { s[n] = inS[n] ? "b" : d[n] !== Infinity ? "g" : "w"; }); return s; };
  const tagsNow = () => { const t = {}; names.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const treeNow = () => names.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const qNow = () => names.filter(n => inQ[n]).sort((x, y) => (d[x] - d[y]) || (x < y ? -1 : 1)).map(n => ({ n: n, d: dT(n) }));
  const tabNow = () => ({ d: names.map(dT), pi: names.map(n => pi[n] || "–"), st: names.map(n => inS[n] ? "S" : inQ[n] ? "Q" : "–") });
  const sNow = () => names.filter(n => inS[n]);
  const snap = o => spSnap(out, Object.assign({ state: stateNow(), tags: tagsNow(), tree: treeNow(), pq: qNow(), tab: tabNow(), vars: [["S", sNow().join(", ") || "∅", "v-m"]] }, o));
  snap({ line: "1", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, unntatt startnoden", what: "d[v] er vårt beste estimat på avstanden fra s til v. ∞ betyr at vi ikke har funnet noen vei ennå.", why: "Vi starter med det vi vet: avstanden fra s til s er 0." });
  d[src] = 0;
  snap({ line: "1", banner: `${src}.d = 0`, what: `Avstanden fra ${src} til seg selv er 0. Alle andre har fortsatt ∞.`, why: "Dette er det eneste vi vet sikkert ennå." });
  snap({ line: "2", banner: "S = ∅", what: "Ingen noder er ferdige ennå." });
  snap({ line: "3", banner: "Q = ∅", what: "Køen er tom før vi fyller den." });
  names.forEach(n => { inQ[n] = true; });
  snap({ line: ["4", "5"], banner: "For hver node: INSERT(Q, u)", what: "Alle nodene settes i køen, med sin d-verdi som prioritet. Den med lavest d står først.", why: "Prioritetskøen gir oss den neste noden raskt." });
  for (let guard = 0; guard < 50; guard++) {
    const q = qNow();
    const nonEmpty = q.length > 0;
    snap({ line: "6", banner: nonEmpty ? "Q ≠ ∅" : "Q = ∅", cond: `Q ≠ ∅? ${nonEmpty ? "Ja" : "Nei"}`, what: nonEmpty ? "Det finnes noder igjen i køen." : "Alle noder er i S." });
    if (!nonEmpty) break;
    const u = q[0].n;
    if (d[u] === Infinity) {
      snap({ line: null, banner: "Resten av nodene kan ikke nås fra s", what: "Det gjenstår bare noder med d = ∞." });
      break;
    }
    snap({ line: "7", cur: u, banner: `u = EXTRACT-MIN(Q) = ${u}, med d = ${dT(u)}`, what: `${u} står først i Q, fordi d[${u}] = ${dT(u)} er den minste. Avstanden til ${u} er nå riktig.`, why: "Dijkstra fungerer fordi ingen senere node kan gi en kortere vei, når kantene er ikke-negative." });
    inQ[u] = false; inS[u] = true;
    snap({ line: "8", cur: u, banner: `S = S ∪ {${u}}`, what: `${u} er ferdig og er i S. Nå sjekker vi kantene ut fra ${u}.` });
    for (const [v, w] of adj[u]) {
      const bedre = d[u] !== Infinity && d[u] + w < d[v];
      const forSent = inS[v];
      snap({ line: ["9", "10"], cur: u, curEdge: u + "-" + v, banner: `RELAX(${u}, ${v}, ${w}): er ${dT(u)} + ${w} mindre enn ${dT(v)}?`, cond: `${v}.d > ${u}.d + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `${dT(u)} + ${w} = ${d[u] + w}, og ${d[u] + w} < ${dT(v)}.` : `${dT(u)} + ${w} = ${d[u] + w === Infinity ? "∞" : d[u] + w}, og det er ikke mindre enn ${dT(v)}.`, what: forSent ? `${v} er allerede i S. Dijkstra regner med at d[${v}] er riktig, men kanten gir en kortere vei.` : "" });
      if (bedre) {
        d[v] = d[u] + w; pi[v] = u;
        snap({ line: ["11", "12"], cur: u, curEdge: u + "-" + v, banner: forSent ? `${v}.d = ${d[v]}, men ${v} er ikke i Q` : `${v}.d = ${d[v]}, DECR-KEY(Q, ${v}, ${d[v]})`, what: forSent ? `${v} får ny d, men ${v} er ferdig og ligger ikke i Q. Kantene ut fra ${v} blir ikke sjekket på nytt, så feilen sprer seg ikke videre.` : `${v} får ${u} som forelder, og prioriteten i Q blir ${d[v]}.`, why: forSent ? "Dijkstra antar at en node i S aldri endres igjen. Det gjelder bare uten negative kanter." : "Den nye, kortere veien er lagret i v.π." });
      }
    }
  }
  snap({ line: null, banner: "Q = ∅: alle nodene som kan nås, har riktig d", what: "π-pilene danner treet av korteste veier fra s.", why: "Dijkstra gir korteste vei når alle kantene har vekt ≥ 0." });
  return out;
}

export const DJ_STEPS = spDijkstra(SP_NAMES, SP_EDGES, "s");
export function dijkstraTree(steps) { return steps[steps.length - 1].tree; }

export function SimDijkstra() {
  return (
    <AlgoPlayer fit title="Dijkstra: den neste noden er den med lavest d i Q (CLRS figur 22.6)" steps={DJ_STEPS} codeLines={DJ_CODE} legend={SP_LEG}
      intro={"Dijkstra tar alltid ut noden med lavest estimat fra Q. Den noden er ferdig, og vi slakker ut kantene fra den. Med ikke-negative kanter blir hver node ferdig første gang den tas ut."}
      varNotes={[["d", "beste estimat"], ["π", "forelderen"], ["S", "ferdige noder"], ["Q", "prioritetskøen, minst d først"]]}
      render={st => (
        <div>
          <GraphBoard nodes={SP_NODES} edges={SP_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={250} />
          {st.pq && <SpPQ items={st.pq} />}
          {st.tab && <SpTab names={SP_NAMES} tab={st.tab} />}
        </div>
      )} />
  );
}

// Dijkstra med negativ kant: kanten b → a har vekt −3, og a er allerede ferdig når den oppdages.
export const DF_NODES = { s: [50, 130], a: [170, 50], b: [170, 210], t: [300, 130] };
export const DF_EDGES = [["s", "a", 2], ["s", "b", 3], ["b", "a", -3], ["a", "t", 1]];
export const DF_NAMES = ["s", "a", "b", "t"];
export const DF_STEPS = spDijkstra(DF_NAMES, DF_EDGES, "s");
export function SimDijkFail() {
  return (
    <AlgoPlayer fit title="Dijkstra med negativ kant: a er ferdig, men får likevel en kortere vei" steps={DF_STEPS} codeLines={DJ_CODE} legend={SP_LEG}
      intro={"Kanten b → a har vekt −3. Når b tas ut, oppdager vi at a kan nås med 3 − 3 = 0. Men a er allerede ferdig og tatt ut av Q, så algoritmen rekker ikke å bruke det. Resultatet blir t = 3, men riktig avstand er 1, via s → b → a → t."}
      varNotes={[["d", "beste estimat"], ["S", "ferdige noder"]]}
      render={st => (
        <div>
          <GraphBoard nodes={DF_NODES} edges={DF_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />
          {st.pq && <SpPQ items={st.pq} />}
          {st.tab && <SpTab names={DF_NAMES} tab={st.tab} />}
        </div>
      )} />
  );
}

// ---- Bellman-Ford (lysark 205–210). Grafen er CLRS figur 22.4. ----
export const BF_NODES = { s: [50, 50], t: [180, 50], y: [50, 180], x: [180, 200], z: [300, 130] };
export const BF_EDGES = [["t", "x", 5], ["t", "y", 8], ["t", "z", -4], ["x", "t", -2], ["y", "x", -3], ["y", "z", 9], ["z", "x", 7], ["z", "s", 2], ["s", "t", 6], ["s", "y", 7]];
export const BF_NAMES = ["s", "t", "x", "y", "z"];
export const BF_CODE = [
  { hdr: true, t: "BELLMAN-FORD(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)", m: "Alle noder får d = ∞, og s får d = 0." },
  { n: "2", ln: 2, t: "for i = 1 to |G.V| − 1", m: "Gjør |V| − 1 runder. Hver runde må minst få én node riktig, så det er nok." },
  { n: "3", ln: 3, t: "  for each edge (u, v) ∈ G.E", m: "Gå gjennom alle kantene, i en fast rekkefølge." },
  { n: "4", ln: 4, t: "    RELAX(u, v, w)", m: "Sjekk om kanten gir en kortere vei til v." },
  { n: "5", ln: 5, t: "for each edge (u, v) ∈ G.E", m: "Én ekstra runde, bare for å sjekke om det finnes en negativ sykel." },
  { n: "6", ln: 6, t: "  if v.d > u.d + w(u, v)", m: "Fortsatt en kortere vei? Da finnes det en negativ sykel." },
  { n: "7", ln: 7, t: "    return false", m: "Negativ sykel: det finnes ingen korteste vei som er veldefinert." },
  { n: "8", ln: 8, t: "return true", m: "Ingen negativ sykel. d er riktig for alle noder." }
];
BF_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function bellmanFordSteps(names, edges, src) {
  const out = [], d = {}, pi = {};
  names.forEach(n => { d[n] = Infinity; pi[n] = null; });
  const dT = n => spDt(d[n]);
  const hist = [];
  const tagsNow = () => { const t = {}; names.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const stateNow = () => { const s = {}; names.forEach(n => { s[n] = d[n] !== Infinity ? "g" : "w"; }); return s; };
  const treeNow = () => names.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const snap = o => spSnap(out, Object.assign({ state: stateNow(), tags: tagsNow(), tree: treeNow(), hist: hist.map(r => [r[0], r[1].slice()]), vars: [["i", o.runde || "–", "v-i"]] }, o));
  const row = label => hist.push([label, names.map(dT)]);
  snap({ line: "1", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, unntatt startnoden", what: "Vi har ingen vei ennå, bortsett fra startnoden." });
  d[src] = 0;
  snap({ line: "1", banner: `${src}.d = 0`, what: "Startnoden har avstand 0." });
  row("Start");
  const n = names.length;
  let changed = false;
  for (let i = 1; i <= n - 1; i++) {
    snap({ line: "2", runde: i, banner: `Runde i = ${i}: gå gjennom alle kantene`, what: `Etter runde ${i} har alle stier med høyst ${i} kanter fått riktig d, hvis de ikke går via en negativ sykel.` });
    for (const [u, v, w] of edges) {
      const bedre = d[u] !== Infinity && d[u] + w < d[v];
      snap({ line: ["3", "4"], runde: i, cur: u, curEdge: u + "-" + v, banner: `RELAX(${u}, ${v}, ${w}): ${dT(u)} + (${w}) mindre enn ${dT(v)}?`, cond: `${v}.d > ${u}.d + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `${d[u] + w} < ${dT(v)}, så d[${v}] = ${d[u] + w}.` : "Nei, ingen endring." });
      if (bedre) { d[v] = d[u] + w; pi[v] = u; changed = true; snap({ line: "4", runde: i, cur: u, curEdge: u + "-" + v, banner: `${v}.d = ${d[v]}, ${v}.π = ${u}`, what: "d-verdien ble mindre, så vi oppdaterer den." }); }
    }
    row("Runde " + i);
  }
  snap({ line: "5", banner: "Kontrollrunde: går alle kantene fortsatt bedre?", what: "Hvis ingen kant kan bli bedre, finnes det ingen negativ sykel som er nåbar fra s.", cond: "" });
  let negativ = false;
  for (const [u, v, w] of edges) {
    const bedre = d[u] !== Infinity && d[u] + w < d[v];
    snap({ line: ["5", "6"], cur: u, curEdge: u + "-" + v, banner: `Sjekk ${u} → ${v}: ${dT(u)} + (${w}) < ${dT(v)}?`, cond: `${v}.d > ${u}.d + ${w}? ${bedre ? "Ja" : "Nei"}`, what: bedre ? "Den kan fortsatt bli mindre. Det betyr at det finnes en negativ sykel." : "" });
    if (bedre) { negativ = true; break; }
  }
  if (negativ) snap({ line: "7", banner: "return FALSE: det finnes en negativ sykel", what: "Korteste vei er ikke veldefinert for noder som kan nås via sykelen.", why: "Derfor kan vi ikke stole på d-verdiene." });
  else snap({ line: "8", banner: "return TRUE: d er riktig for alle noder", what: "Ingen kant kan forbedres lenger. Da er d-verdiene korteste avstander.", why: "Hver korteste enkle sti har høyst |V| − 1 kanter, så |V| − 1 runder er nok." });
  return out;
}
export const BF_STEPS = bellmanFordSteps(BF_NAMES, BF_EDGES, "s");

export function SimBellmanFord() {
  return (
    <AlgoPlayer fit title="Bellman-Ford: |V| − 1 runder med RELAX på alle kanter (CLRS figur 22.4)" steps={BF_STEPS} codeLines={BF_CODE} legend={SP_LEG}
      intro={"Bellman-Ford går gjennom alle kantene |V| − 1 ganger. Etter runde i er alle noder med korteste vei på høyst i kanter riktige. Med en ekstra runde sjekker vi om det finnes en negativ sykel."}
      varNotes={[["i", "nummer på runden"], ["d", "beste estimat"]]}
      render={st => (
        <div>
          <GraphBoard nodes={BF_NODES} edges={BF_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={250} />
          {st.hist && <SpHist names={BF_NAMES} hist={st.hist} label="Etter" />}
        </div>
      )} />
  );
}

// ---- DAG-Shortest-Paths (lysark 137–141). Grafen er et eget eksempel. ----
export const DAG_NODES = { s: [40, 130], a: [130, 50], b: [130, 210], c: [230, 130], e: [320, 130] };
export const DAG_EDGES = [["s", "a", 2], ["s", "b", 6], ["a", "c", 1], ["a", "b", 3], ["b", "c", 2], ["b", "e", 4], ["c", "e", 1]];
export const DAG_ORDER = ["s", "a", "b", "c", "e"];
export const DAG_NAMES = ["s", "a", "b", "c", "e"];
export const DAG_CODE = [
  { hdr: true, t: "DAG-SHORTEST-PATHS(G, w, s)" },
  { n: "1", ln: 1, t: "topologically sort G", m: "Sorter nodene så alle kanter peker framover." },
  { n: "2", ln: 2, t: "INITIALIZE-SINGLE-SOURCE(G, s)", m: "Alle d = ∞, og s.d = 0." },
  { n: "3", ln: 3, t: "for each vertex u, in topsort order", m: "Gå gjennom nodene i topologisk rekkefølge. Da er alle inn-kanter til u ferdig behandlet." },
  { n: "4", ln: 4, t: "  for each vertex v ∈ G.Adj[u]", m: "Sjekk alle ut-kantene til u." },
  { n: "5", ln: 5, t: "    RELAX(u, v, w)", m: "Oppdater d for v via u." }
];
DAG_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function dagSteps() {
  const out = [], d = {}, pi = {};
  DAG_NAMES.forEach(n => { d[n] = Infinity; pi[n] = null; });
  const dT = n => spDt(d[n]);
  const tagsNow = () => { const t = {}; DAG_NAMES.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const stateNow = (cur) => { const s = {}; DAG_NAMES.forEach(n => { s[n] = n === cur ? "g" : d[n] !== Infinity ? "b" : "w"; }); return s; };
  const treeNow = () => DAG_NAMES.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const tabNow = () => ({ d: DAG_NAMES.map(dT), pi: DAG_NAMES.map(n => pi[n] || "–"), st: DAG_NAMES.map(n => d[n] === Infinity ? "–" : "✓") });
  const snap = o => spSnap(out, Object.assign({ state: stateNow(o.cur), tags: tagsNow(), tree: treeNow(), tab: tabNow(), vars: [["u", o.cur || "–", "v-i"]] }, o));
  snap({ line: "1", banner: `Topologisk sortering: ${DAG_ORDER.join(" → ")}`, what: "Hver kant peker framover i denne rekkefølgen. Derfor er alle inn-kanter til en node behandlet før noden selv.", why: "Dette er grunnen til at vi kan bruke én gjennomgang i stedet for mange." });
  snap({ line: "2", banner: "INITIALIZE-SINGLE-SOURCE: alle d = ∞, s.d = 0", what: "Startnoden s har avstand 0. Alle andre er ∞." });
  d.s = 0;
  snap({ line: "2", banner: "s.d = 0", what: "Vi har nå en startverdi." });
  for (const u of DAG_ORDER) {
    snap({ line: "3", cur: u, banner: `u = ${u}, i topologisk rekkefølge`, what: `${u} har d = ${dT(u)}. Vi kan sende estimatet videre langs ut-kantene.`, why: "Når vi kommer til u, er d[u] allerede riktig." });
    for (const [a, v, w] of DAG_EDGES.filter(e => e[0] === u)) {
      const bedre = d[u] !== Infinity && d[u] + w < d[v];
      snap({ line: ["4", "5"], cur: u, curEdge: u + "-" + v, banner: `RELAX(${u}, ${v}, ${w}): ${dT(u)} + ${w} mindre enn ${dT(v)}?`, cond: `${v}.d > ${u}.d + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `${d[u] + w} < ${dT(v)}, så d[${v}] = ${d[u] + w}.` : `${dT(u)} + ${w} = ${d[u] + w === Infinity ? "∞" : d[u] + w}, ikke mindre enn ${dT(v)}.` });
      if (bedre) { d[v] = d[u] + w; pi[v] = u; snap({ line: "5", cur: u, curEdge: u + "-" + v, banner: `${v}.d = ${d[v]}, ${v}.π = ${u}`, what: "Vi husker hvilken kant som ga det beste estimatet." }); }
    }
  }
  snap({ line: null, banner: `Ferdig: ${DAG_NAMES.map(n => n + "=" + dT(n)).join(", ")}`, what: "Alle nodene har fått riktig d, med én gjennomgang.", why: "Kjøretiden er Θ(V + E), fordi sorteringen og én gjennomgang av kantene er alt som trengs." });
  return out;
}
export const DAG_STEPS = dagSteps();

export function SimDag() {
  return (
    <AlgoPlayer fit title="DAG-Shortest-Paths: topologisk sortering, deretter RELAX langs ut-kanter (lysark 137–141)" steps={DAG_STEPS} codeLines={DAG_CODE} legend={SP_LEG}
      intro={"I en DAG kan vi sortere nodene topologisk. Da er alle inn-kanter til en node behandlet før noden selv, så vi trenger bare én gjennomgang."}
      varNotes={[["u", "noden vi sender estimatet fra"], ["d", "beste estimat"]]}
      render={st => (
        <div>
          <GraphBoard nodes={DAG_NODES} edges={DAG_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />
          {st.tab && <SpTab names={DAG_NAMES} tab={st.tab} />}
        </div>
      )} />
  );
}

// ---- Korteste vei i treet: Print-Path (pseudokoden er fra forelesning 8, lysark 913–915) ----
export const PATH_CODE = [
  { hdr: true, t: "PRINT-PATH(G, s, v)" },
  { n: "1", ln: 1, t: "if v == s", m: "Er vi framme ved startnoden?" },
  { n: "2", ln: 2, t: "  print s", m: "Ja: skriv ut s, som første node i stien." },
  { n: "3", ln: 3, t: "elseif v.π == NIL", m: "Har v ingen forelder? Da finnes det ingen sti fra s til v." },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v", m: "Skriv ut at stien ikke finnes." },
  { n: "5", ln: 5, t: "else PRINT-PATH(G, s, v.π)", m: "Skriv først ut stien til forelderen, rekursivt." },
  { n: "6", ln: 6, t: "  print v", m: "Så skriver vi ut v, etter forelderen." }
];
PATH_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function pathSteps(target, pi) {
  const out = [];
  const chain = [target];
  while (pi[chain[chain.length - 1]] && pi[chain[chain.length - 1]] !== "s") chain.push(pi[chain[chain.length - 1]]);
  if (pi[chain[chain.length - 1]] === "s") chain.push("s");
  const tree = Object.keys(pi).filter(k => pi[k]).map(k => pi[k] + "-" + k);
  const printed = [];
  const base = o => spSnap(out, Object.assign({ state: {}, tree: tree, printed: printed.slice() }, o));
  base({ line: "1", banner: `PRINT-PATH(G, s, ${target}): er ${target} lik s?`, what: `Vi følger π-pilene bakover fra ${target}.`, why: "Stien skrives ut bakfra, men vises forfra." });
  for (let k = 0; k < chain.length - 1; k++) {
    const v = chain[k], p = chain[k + 1];
    base({ line: ["3", "5"], cur: v, curEdge: p + "-" + v, banner: `${v} ≠ s, og v.π = ${p}`, what: `Skriv først ut stien til ${p}, rekursivt. Så skriver vi ut ${v}.` });
  }
  base({ line: ["1", "2"], cur: "s", banner: "v == s: print s", what: "Vi er framme ved startnoden, så vi skriver den ut først.", why: "Nå kommer stien tilbake, fra s og framover." });
  printed.push("s");
  for (let k = chain.length - 2; k >= 0; k--) {
    const v = chain[k];
    printed.push(v);
    base({ line: "6", cur: v, curEdge: pi[v] + "-" + v, banner: `print ${v}`, what: `Stien er nå ${printed.join(" → ")}.`, why: "Hver node skrives ut etter forelderen sin." });
  }
  return out;
}
export const PATH_TARGET = "x";
export const PATH_STEPS = (() => {
  const steps = spDijkstra(SP_NAMES, SP_EDGES, "s");
  const last = steps[steps.length - 1].tree;
  const pi = {}; SP_NAMES.forEach(n => { pi[n] = null; });
  last.forEach(e => { const [a, b] = e.split("-"); pi[b] = a; });
  return pathSteps(PATH_TARGET, pi);
})();

export function SimPathRebuild() {
  return (
    <AlgoPlayer fit title="Korteste vei ut fra π: følg forgjengerne bakover, og skriv ut forfra" steps={PATH_STEPS} codeLines={PATH_CODE} legend={SP_LEG}
      intro={"π-pilene fra Dijkstra danner treet av korteste veier. For å skrive ut stien til x, følger vi π bakover til s, og skriver ut nodene forfra."}
      varNotes={[["v", "noden vi ser på"], ["π", "forelderen i treet"]]}
      render={st => (
        <div>
          <GraphBoard nodes={SP_NODES} edges={SP_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={250} />
          <div className="small" style={{ fontWeight: 700 }}>Utskrift: {st.printed && st.printed.length ? st.printed.join(" → ") : "–"}</div>
        </div>
      )} />
  );
}

// Forgjengerne fra den siste Dijkstra-tilstanden: "a-b" betyr π[b] = a.
export const SP_PI = (() => { const m = {}; DJ_STEPS[DJ_STEPS.length - 1].tree.forEach(e => { const p = e.split("-"); m[p[1]] = p[0]; }); return m; })();
export const SP_ADJ = {};
SP_NAMES.forEach(n => { SP_ADJ[n] = []; });
