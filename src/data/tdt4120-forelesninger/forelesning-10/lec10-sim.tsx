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

export function relaxRun() {
  const out = [];
  const base = o => spSnap(out, Object.assign({ state: {}, tags: {}, tree: [] }, o));
  base({ banner: "Start: s.d = 0, og alle andre har d = ∞", what: "d er vårt beste estimat. ∞ betyr at vi ikke har funnet noen vei ennå.", why: "Vi vet bare at avstanden fra s til s er 0.", tags: { s: "d=0", u: "d=∞", v: "d=∞" }, tree: [] });
  base({ curEdge: "s-u", cur: "u", tags: { s: "d=0", u: "d=5", v: "d=∞" }, tree: ["s-u"], banner: "RELAX(s, u, 5): er s.d + 5 mindre enn u.d?", cond: "d[u] > d[s] + 5? Ja", then: "0 + 5 = 5. Det er mindre enn ∞, så u.d = 5, og u.π = s.", what: "Tallet 0 kommer fra s.d i start. Tallet 5 er vekten på kanten s → u.", why: "Ny vei funnet: s → u gir 5.", vars: [["s.d", "0", "v-n"], ["w", "5", "v-w"], ["u.d", "5", "v-m"]] });
  base({ curEdge: "s-v", cur: "v", tags: { s: "d=0", u: "d=5", v: "d=10" }, tree: ["s-u", "s-v"], banner: "RELAX(s, v, 10): er s.d + 10 mindre enn v.d?", cond: "d[v] > d[s] + 10? Ja", then: "0 + 10 = 10. Det er mindre enn ∞, så v.d = 10, og v.π = s.", what: "Direkte kant s → v med vekt 10. Dette er bare et estimat, ikke den korteste veien ennå.", why: "Vi har nå to veier inn til v. Den ene er ikke optimal.", vars: [["s.d", "0", "v-n"], ["w", "10", "v-w"], ["v.d", "10", "v-m"]] });
  base({ curEdge: "u-v", cur: "v", tags: { s: "d=0", u: "d=5", v: "d=7" }, tree: ["s-u", "u-v"], banner: "RELAX(u, v, 2): er u.d + 2 mindre enn v.d?", cond: "d[v] > d[u] + 2? Ja", then: "5 + 2 = 7, og 7 < 10. Derfor: v.d = 7, og v.π = u. Pilen s → v er borte.", what: "u.d = 5 fra steg 2. Vekten 2 er kanten u → v. 7 er kortere enn 10, så vi bytter forgjenger.", why: "Nå går den korteste veien til v gjennom u: s → u → v med vekt 7.", vars: [["u.d", "5", "v-m"], ["w", "2", "v-w"], ["v.d", "7", "v-m"], ["v.π", "u", "v-ptr"]] });
  base({ curEdge: "s-v", cur: "v", tags: { s: "d=0", u: "d=5", v: "d=7" }, tree: ["s-u", "u-v"], banner: "RELAX(s, v, 10) igjen: er s.d + 10 mindre enn v.d?", cond: "d[v] > d[s] + 10? Nei", then: "0 + 10 = 10. Er 10 mindre enn 7? Nei. Ingen endring.", what: "Når vi relaxer kanten igjen, sjekker vi om vi har fått en kortere vei. Det har vi ikke.", why: "d kan bare bli mindre, aldri større.", vars: [["s.d", "0", "v-n"], ["w", "10", "v-w"], ["v.d", "7", "v-m"]] });
  base({ tags: { s: "d=0", u: "d=5", v: "d=7" }, tree: ["s-u", "u-v"], banner: "Oppsummert: 0 → 5 → 7 er korteste vei fra s til v", what: "d-verdiene er 0, 5 og 7. π-pilene viser treet: s → u → v.", why: "Tre tall, alle med en kjent kilde, og da kan vi sjekke dem.", vars: [] });
  return out;
}
export const RLX_STEPS = relaxRun();

export function SimRelax() {
  return (
    <AlgoPlayer fit title="RELAX: én kant, full utregning" steps={RLX_STEPS}
      intro={"RELAX(u, v, w) sjekker om kanten u → v gir en kortere vei til v. Hvis ja, oppdateres v.d og v.π. Vi bruker bare én kant om gangen."}
      start={<div className="small">Grafen har tre noder og kantene s → u (5), u → v (2) og s → v (10). Alle d starter som ∞, unntatt s.</div>}
      varNotes={[["d", "beste estimat på avstanden (gul)"], ["π", "forelderen (himmelblå)"], ["w", "vekten på kanten (cyan)"]]}
      render={st => <GraphBoard nodes={RLX_NODES} edges={RLX_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />} />
  );
}

// Pseudokode for RELAX (CLRS 22.1 og 22.3). Brukes av algoritmebanken.
export const RELAX_CODE = [
  { hdr: true, t: "RELAX(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)", m: "Er det kortere å komme til v via u?" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)", m: "Ja: ny, kortere avstand til v." },
  { n: "3", ln: 3, t: "  v.π = u", m: "Ja: u er nå forelderen til v." }
];
RELAX_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

// ---- Dijkstra (CLRS 22.3): samme graf som CLRS figur 22.6 ----
export const SP_NODES = { s: [50, 60], t: [170, 60], x: [300, 60], y: [110, 170], z: [250, 200] };
export const SP_EDGES = [["s", "t", 10], ["s", "y", 5], ["t", "x", 1], ["t", "y", 2], ["y", "t", 3], ["x", "z", 4], ["y", "x", 9], ["y", "z", 2], ["z", "s", 7], ["z", "x", 6]];
export const SP_NAMES = ["s", "t", "x", "y", "z"];
export const SP_ADJ = {};
SP_NAMES.forEach(n => { SP_ADJ[n] = []; });
SP_EDGES.forEach(([a, b, w]) => { SP_ADJ[a].push([b, w]); });

export const DJ_CODE = [
  { hdr: true, t: "DIJKSTRA(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)", m: "Alle noder får d = ∞, og startnoden s får d = 0." },
  { n: "2", ln: 2, t: "S = ∅", m: "S er mengden av noder der avstanden er endelig og ferdig beregnet." },
  { n: "3", ln: 3, t: "Q = G.V", m: "Køen Q inneholder alle nodene som ikke er i S ennå." },
  { n: "4", ln: 4, t: "while Q ≠ ∅", m: "Så lenge det finnes noder igjen i køen." },
  { n: "5", ln: 5, t: "  u = EXTRACT-MIN(Q)", m: "Ta ut u, noden med lavest d. Dens avstand er nå riktig." },
  { n: "6", ln: 6, t: "  S = S ∪ {u}", m: "Legg u i S, fordi avstanden er ferdig." },
  { n: "7", ln: 7, t: "  for each v in G.Adj[u]", m: "Sjekk alle kantene ut fra u." },
  { n: "8", ln: 8, t: "    if v.d > u.d + w(u, v)", m: "Er det kortere å komme til v via u?" },
  { n: "9", ln: 9, t: "      v.d = u.d + w(u, v); v.π = u", m: "Ja: oppdater avstanden til v, og husk at u er forelderen." }
];
DJ_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function dijkstraRun() {
  const out = [], d = {}, pi = {}, done = {};
  SP_NAMES.forEach(n => { d[n] = Infinity; pi[n] = null; done[n] = false; });
  const dT = n => spDt(d[n]);
  const stateNow = () => { const s = {}; SP_NAMES.forEach(n => { s[n] = done[n] ? "b" : d[n] !== Infinity ? "g" : "w"; }); return s; };
  const tagsNow = () => { const t = {}; SP_NAMES.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const treeNow = () => SP_NAMES.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const qNow = () => SP_NAMES.filter(n => !done[n]).sort((x, y) => (d[x] - d[y]) || (x < y ? -1 : 1)).map(n => ({ n: n, d: dT(n) }));
  const tabNow = () => ({ d: SP_NAMES.map(dT), pi: SP_NAMES.map(n => pi[n] || "–"), st: SP_NAMES.map(n => done[n] ? "S" : d[n] !== Infinity ? "Q" : "–") });
  const snap = o => spSnap(out, Object.assign({ state: stateNow(), tags: tagsNow(), tree: treeNow(), pq: qNow(), tab: tabNow() }, o));
  snap({ line: "1", banner: "Alle noder har d = ∞, unntatt startnoden s", what: "d[v] er vårt beste estimat på avstanden fra s til v. ∞ betyr at vi ikke har funnet noen vei ennå.", why: "Vi starter med det vi vet: avstanden fra s til s er 0.", vars: [["S", "∅", "v-m"]] });
  d.s = 0;
  snap({ line: "1", banner: "s får d = 0", what: "Avstanden fra s til seg selv er 0. Alle andre har fortsatt ∞.", why: "Dette er det eneste vi vet sikkert.", vars: [["d[s]", "0", "v-m"]] });
  while (true) {
    const kand = qNow();
    const u = kand.length && kand[0].d !== "∞" ? kand[0].n : undefined;
    const finnes = u !== undefined;
    snap({ line: "4", banner: finnes ? "Q er ikke tom" : "Ingen gjenstående node er nådd", cond: `Q tom? ${finnes ? "Nei" : "Ja"}`, what: finnes ? "Det finnes noder vi kan nå, og som ikke er ferdige." : "De gjenstående nodene kan ikke nås fra s, så de forblir ∞.", why: finnes ? "Vi fortsetter med den første noden i køen." : "Algoritmen er ferdig.", vars: [["S", SP_NAMES.filter(n => done[n]).join(", ") || "∅", "v-m"]] });
    if (!finnes) break;
    done[u] = true;
    snap({ line: "5", cur: u, banner: `EXTRACT-MIN: ta ut ${u}, med d = ${dT(u)}`, what: `${u} står først i Q, fordi d[${u}] = ${dT(u)} er den minste. Avstanden til ${u} er riktig nå.`, why: "Dijkstra fungerer fordi ingen senere node kan gi en kortere vei til u, når alle kantene er ikke-negative.", vars: [["u", u, "v-i"], ["d[u]", dT(u), "v-n"]] });
    for (const [v, w] of SP_ADJ[u]) {
      const bedre = d[u] !== Infinity && d[u] + w < d[v];
      snap({ line: "8", cur: u, curEdge: u + "-" + v, banner: `Kanten ${u} → ${v} med vekt ${w}: er det kortere via ${u}?`, cond: `d[${v}] > d[${u}] + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `${d[u] + w} er mindre enn ${dT(v)}. Derfor: d[${v}] = ${d[u] + w}, π[${v}] = ${u}.` : null, what: bedre ? `Via ${u} blir avstanden ${dT(u)} + ${w} = ${d[u] + w}, og det er mindre enn ${dT(v)}.` : (d[u] === Infinity ? `${u} har d = ∞, så kanten gir ingen vei.` : `Via ${u} blir avstanden ${dT(u)} + ${w} = ${d[u] + w}, og det er ikke mindre enn ${dT(v)}. Vi beholder det vi har.`), why: "Å sjekke en kant kalles å relaxe den. En kant kan bare gjøre avstanden kortere.", vars: [["u", u, "v-i"], ["v", v, "v-key"], ["w", w, "v-w"]] });
      if (bedre) { d[v] = d[u] + w; pi[v] = u; }
    }
    snap({ line: "7", cur: u, banner: `${u} er ferdig: alle kanter ut er sjekket`, what: `Køen Q er nå ${qNow().map(x => x.n + ": " + x.d).join(", ") || "tom"}.`, why: "Neste node som tas ut, er den med lavest d blant de gjenstående." });
  }
  snap({ line: "4", banner: "Alle nodene som kan nås, har nå riktig d", cond: "Q tom? Ja", what: "π-pilene danner treet av korteste veier fra s.", why: "Dijkstra gir korteste vei når alle kantene har vekt ≥ 0.", vars: [["S", SP_NAMES.filter(n => done[n]).join(", ") || "∅", "v-m"]] });
  return out;
}
export const DJ_STEPS = dijkstraRun();

export function SimDijkstra() {
  return (
    <AlgoPlayer fit title="Dijkstra fra s: prioritetskø og neste node" steps={DJ_STEPS} codeLines={DJ_CODE} legend={SP_LEG}
      intro={"Dijkstra finner korteste vei fra s til alle andre noder, når alle kantene har vekt ≥ 0. Vi tar alltid ut noden med lavest d fra Q, og sjekker kantene ut fra den."}
      start={<div className="small">Grafen har 5 noder og 10 rettede kanter. s har d = 0, og alle andre har d = ∞.</div>}
      varNotes={[["d", "beste estimat på avstanden fra s (gul)"], ["π", "forelderen i treet av korteste veier (himmelblå)"], ["S", "nodene der d er ferdig beregnet"], ["Q", "nodene som gjenstår, minst d først"]]}
      render={st => (
        <div>
          <GraphBoard nodes={SP_NODES} edges={SP_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={250} />
          <SpPQ items={st.pq} />
          <SpTab names={SP_NAMES} tab={st.tab} />
        </div>
      )} />
  );
}

// ---- Bellman-Ford (CLRS 22.4): samme graf som CLRS figur 22.4, med negative kanter ----
export const BF_NODES = { s: [50, 50], t: [180, 50], y: [50, 180], x: [180, 200], z: [300, 130] };
export const BF_EDGES = [["t", "x", 5], ["t", "y", 8], ["t", "z", -4], ["x", "t", -2], ["y", "x", -3], ["y", "z", 9], ["z", "x", 7], ["z", "s", 2], ["s", "t", 6], ["s", "y", 7]];
export const BF_NAMES = ["s", "t", "x", "y", "z"];
export const BF_CODE = [
  { hdr: true, t: "BELLMAN-FORD(G, w, s)" },
  { n: "1", ln: 1, t: "INITIALIZE-SINGLE-SOURCE(G, s)", m: "Alle noder får d = ∞, og s får d = 0." },
  { n: "2", ln: 2, t: "for i = 1 to |G.V| − 1", m: "Gjør |V| − 1 runder. Hver runde må minst få én node riktig, så det er nok." },
  { n: "3", ln: 3, t: "  for each edge (u, v) in G.E", m: "Gå gjennom alle kantene, i en fast rekkefølge." },
  { n: "4", ln: 4, t: "    RELAX(u, v, w)", m: "Sjekk om kanten gir en kortere vei til v." },
  { n: "5", ln: 5, t: "for each edge (u, v) in G.E", m: "Én ekstra runde, bare for å sjekke om det finnes en negativ sykel." },
  { n: "6", ln: 6, t: "  if v.d > u.d + w(u, v)", m: "Fortsatt en kortere vei? Da finnes det en negativ sykel." },
  { n: "7", ln: 7, t: "    return FALSE", m: "Negativ sykel: det finnes ingen korteste vei som er veldefinert." },
  { n: "8", ln: 8, t: "return TRUE", m: "Ingen negativ sykel. d er riktig for alle noder." }
];
BF_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function bellmanFordRun() {
  const out = [], d = {}, pi = {}, hist = [];
  BF_NAMES.forEach(n => { d[n] = Infinity; pi[n] = null; });
  const dT = n => spDt(d[n]);
  const tagsNow = () => { const t = {}; BF_NAMES.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const treeNow = () => BF_NAMES.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const valsNow = () => BF_NAMES.map(dT);
  const snap = o => spSnap(out, Object.assign({ state: {}, tags: tagsNow(), tree: treeNow(), hist: hist.map(r => [r[0], r[1].slice()]) }, o));
  snap({ line: "1", banner: "Alle noder har d = ∞, unntatt s", what: "Bellman-Ford sjekker alle kantene gjentatte ganger. Det tåler negative kanter.", why: "Ingen kant er sjekket ennå.", vars: [["i", "–", "v-i"]] });
  d.s = 0;
  hist.push(["Start", valsNow()]);
  snap({ line: "1", banner: "s får d = 0", what: "Kantene sjekkes i rekkefølgen under. Rekkefølgen i raden er den vi bruker i hver runde.", why: "Hver runde går gjennom alle de 10 kantene én gang.", vars: [["d[s]", "0", "v-m"]] });
  const kant = (u, v, w, label, i) => {
    const bedre = d[u] !== Infinity && d[u] + w < d[v];
    spSnap(out, { line: "4", state: {}, tags: tagsNow(), tree: treeNow(), hist: hist.map(r => [r[0], r[1].slice()]), curEdge: u + "-" + v, cur: v, banner: `${label}: kanten ${u} → ${v}, vekt ${w}`, cond: `d[${v}] > d[${u}] + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `${dT(u)} + (${w}) = ${d[u] + w}. Derfor: d[${v}] = ${d[u] + w}, π[${v}] = ${u}.` : null, what: bedre ? `${dT(u)} + (${w}) = ${d[u] + w}, og det er mindre enn ${dT(v)}.` : (d[u] === Infinity ? `${u} har d = ∞, så kanten gir ingen vei ennå.` : `${dT(u)} + (${w}) = ${d[u] + w}, og det er ikke mindre enn ${dT(v)}.`), why: "Hver runde sjekker hver kant én gang. Når d ikke kan bli mindre, er den riktig.", vars: [["i", i, "v-i"], ["u", u, "v-i"], ["v", v, "v-key"], ["w", w, "v-w"]] });
    if (bedre) { d[v] = d[u] + w; pi[v] = u; }
  };
  for (let i = 1; i <= BF_NAMES.length - 1; i++) {
    snap({ line: "2", banner: `Runde i = ${i} av ${BF_NAMES.length - 1}`, what: `Nå går vi gjennom alle de ${BF_EDGES.length} kantene i rekkefølgen under.`, why: "Etter i runder er alle noder med en korteste vei på høyst i kanter riktige.", vars: [["i", i, "v-i"]] });
    for (const [u, v, w] of BF_EDGES) kant(u, v, w, `Runde ${i}`, i);
    hist.push([`Etter runde ${i}`, valsNow()]);
  }
  snap({ line: "5", banner: "Kontrollrunde: kan noen kant fortsatt forbedres?", what: "Vi sjekker alle kantene én gang til, uten å endre d.", why: "Hvis ingen kant kan forbedres, finnes det ingen negativ sykel.", vars: [] });
  let sykel = false;
  for (const [u, v, w] of BF_EDGES) {
    const bedre = d[u] !== Infinity && d[u] + w < d[v];
    if (bedre) sykel = true;
    spSnap(out, { line: "6", state: {}, tags: tagsNow(), tree: treeNow(), hist: hist.map(r => [r[0], r[1].slice()]), curEdge: u + "-" + v, cur: v, banner: `Kontroll: ${u} → ${v}, vekt ${w}`, cond: `d[${v}] > d[${u}] + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? "Kanten kan forbedres. Da finnes en negativ sykel." : null, what: bedre ? "Det finnes en kortere vei enn d-verdien, og det kan bare skje med en negativ sykel." : "d-verdien er riktig for denne kanten.", why: "En kant som ikke kan forbedres, er i orden.", vars: [["u", u, "v-i"], ["v", v, "v-key"]] });
  }
  spSnap(out, { line: sykel ? "7" : "8", state: {}, tags: tagsNow(), tree: treeNow(), hist: hist.map(r => [r[0], r[1].slice()]), banner: sykel ? "Negativ sykel funnet: returner FALSE" : "Ingen kant kan forbedres: returner TRUE", what: sykel ? "d-verdiene er ikke riktige, og korteste vei er ikke veldefinert." : "d-verdiene er de korteste avstandene fra s.", why: "Bellman-Ford finner korteste veier, og oppdager negative sykler.", vars: [["returner", sykel ? "FALSE" : "TRUE", "v-m"]] });
  return out;
}
export const BF_STEPS = bellmanFordRun();

export function SimBellmanFord() {
  return (
    <AlgoPlayer fit title="Bellman-Ford: edge-rekkefølge, runder og negativ sykel" steps={BF_STEPS} codeLines={BF_CODE} legend={SP_LEG}
      intro={"Bellman-Ford sjekker alle kantene gjentatte ganger, i samme rekkefølge. Etter |V| − 1 runder er alle avstandene riktige, så lenge det ikke finnes en negativ sykel."}
      start={<div className="small">Grafen har 5 noder og 10 rettede kanter. Kanten t → z har vekt −4. Vi starter med d[s] = 0 og alle andre d = ∞.</div>}
      varNotes={[["i", "rundenummer: 1 til |V| − 1 = 4, og en kontrollrunde til slutt"], ["d", "beste estimat på avstanden fra s (gul)"], ["π", "forelderen i treet (himmelblå)"]]}
      render={st => (
        <div>
          <GraphBoard nodes={BF_NODES} edges={BF_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={250} />
          <SpEdgeChips edges={BF_EDGES} cur={st.curEdge} />
          <SpHist names={BF_NAMES} hist={st.hist || []} label="Etter" />
        </div>
      )} />
  );
}

// ---- Korteste vei i en DAG (CLRS 22.5): topologisk rekkefølge, og én gjennomgang ----
export const DAG_NODES = { s: [40, 130], a: [130, 50], b: [130, 210], c: [230, 130], e: [320, 130] };
export const DAG_EDGES = [["s", "a", 2], ["s", "b", 6], ["a", "c", 1], ["a", "b", 3], ["b", "c", 2], ["b", "e", 4], ["c", "e", 1]];
export const DAG_ORDER = ["s", "a", "b", "c", "e"];
export const DAG_NAMES = ["s", "a", "b", "c", "e"];

export function dagRun() {
  const out = [], d = {}, pi = {}, done = {}, hist = [];
  DAG_NAMES.forEach(n => { d[n] = Infinity; pi[n] = null; done[n] = false; });
  const dT = n => spDt(d[n]);
  const tagsNow = () => { const t = {}; DAG_NAMES.forEach(n => { t[n] = "d=" + dT(n); }); return t; };
  const stateNow = () => { const s = {}; DAG_NAMES.forEach(n => { s[n] = done[n] ? "b" : d[n] !== Infinity ? "g" : "w"; }); return s; };
  const treeNow = () => DAG_NAMES.filter(n => pi[n] !== null).map(n => pi[n] + "-" + n);
  const histNow = () => hist.map(r => [r[0], r[1].slice()]);
  const snap = o => spSnap(out, Object.assign({ state: stateNow(), tags: tagsNow(), tree: treeNow(), hist: histNow() }, o));
  snap({ line: null, banner: "Først: topologisk rekkefølge s, a, b, c, e", what: "I en topologisk rekkefølge går alle kanter framover i listen. Da er alle kanter inn til en node sjekket før vi kommer til noden.", why: "Vi trenger ingen Dijkstra-kø og ingen gjentatte runder.", vars: [] });
  d.s = 0;
  hist.push(["Start", DAG_NAMES.map(dT)]);
  snap({ line: "2", banner: "s får d = 0", what: "s er den første i rekkefølgen, så d[s] er riktig med én gang.", why: "Alle andre noder har d = ∞ før vi har sjekket kantene inn til dem.", vars: [["d[s]", "0", "v-m"]] });
  for (const u of DAG_ORDER) {
    const outE = DAG_EDGES.filter(e => e[0] === u);
    snap({ line: "3", cur: u, banner: `Neste node i rekkefølgen: ${u}, med d = ${dT(u)}`, what: `Alle kanter inn til ${u} er sjekket, så d[${u}] er riktig nå.`, why: "Rekkefølgen gjør at ingen senere kant kan gjøre d[" + u + "] mindre.", vars: [["u", u, "v-i"], ["d[u]", dT(u), "v-n"]] });
    if (!outE.length) snap({ line: "3", cur: u, banner: `${u} har ingen kanter ut`, what: "Ingen kanter å relaxe herfra.", why: "Vi går videre til neste node." });
    for (const [a, v, w] of outE) {
      const bedre = d[a] !== Infinity && d[a] + w < d[v];
      spSnap(out, { line: "5", state: stateNow(), tags: tagsNow(), tree: treeNow(), hist: histNow(), cur: a, curEdge: a + "-" + v, banner: `RELAX ${a} → ${v}, vekt ${w}`, cond: `d[${v}] > d[${a}] + ${w}? ${bedre ? "Ja" : "Nei"}`, then: bedre ? `Derfor: d[${v}] = ${d[a] + w}, π[${v}] = ${a}.` : null, what: bedre ? `${dT(a)} + ${w} = ${d[a] + w}, og det er mindre enn ${dT(v)}.` : (d[a] === Infinity ? `${a} har d = ∞, så kanten gir ingen vei.` : `${dT(a)} + ${w} = ${d[a] + w}, og det er ikke mindre enn ${dT(v)}.`), why: "Hver kant ut fra u relakses én gang, og det er nok.", vars: [["u", a, "v-i"], ["v", v, "v-key"], ["w", w, "v-w"]] });
      if (bedre) { d[v] = d[a] + w; pi[v] = a; }
    }
    done[u] = true;
    hist.push(["Etter " + u, DAG_NAMES.map(dT)]);
  }
  snap({ line: null, banner: "Alle nodene er behandlet: d er riktig for alle", what: "Treet gjennom π-pilene viser de korteste veiene fra s.", why: "Hver kant ble sjekket én gang, i topologisk rekkefølge.", vars: [] });
  return out;
}
export const DAG_STEPS = dagRun();

export function SimDag() {
  return (
    <AlgoPlayer fit title="DAG-Shortest-Paths: topologisk rekkefølge, én gjennomgang" steps={DAG_STEPS}
      intro={"En DAG har ingen sykler. Vi sorterer nodene topologisk, og relaxer kantene ut fra hver node i den rekkefølgen. Negative kanter går bra her."}
      start={<div className="small">Grafen har 5 noder og 7 rettede kanter. Rekkefølgen s, a, b, c, e er en topologisk sortering.</div>}
      varNotes={[["u", "noden vi behandler nå (blå)"], ["d", "beste estimat fra s (gul)"], ["π", "forelderen (himmelblå)"]]}
      render={st => (
        <div>
          <GraphBoard nodes={DAG_NODES} edges={DAG_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />
          <SpHist names={DAG_NAMES} hist={st.hist || []} label="Etter" />
        </div>
      )} />
  );
}

// ---- Dijkstra feiler med negative kanter: a tas ut for tidlig ----
export const DF_NODES = { s: [50, 130], a: [170, 50], b: [170, 210], t: [300, 130] };
export const DF_EDGES = [["s", "a", 2], ["s", "b", 3], ["b", "a", -2], ["a", "t", 1]];

export function dfRun() {
  const out = [];
  const t0 = { s: "d=0", a: "d=∞", b: "d=∞", t: "d=∞" };
  const base = o => spSnap(out, Object.assign({ state: {}, tags: t0, tree: [] }, o));
  base({ banner: "Start: s.d = 0, de andre har d = ∞", what: "Vi kjører Dijkstra på grafen med en negativ kant b → a med vekt −2.", why: "Dijkstra antar at en node med lavest d er ferdig når den tas ut." });
  base({ cur: "s", state: { s: "b" }, tags: t0, tree: [], banner: "Ta ut s (d = 0). Dens avstand er riktig.", what: "Q er nå a: ∞, b: ∞, t: ∞. Vi tar s, fordi den har lavest d.", why: "Vi relaxer kantene ut fra s." });
  base({ curEdge: "s-a", cur: "s", state: { s: "b" }, tags: { s: "d=0", a: "d=2", b: "d=∞", t: "d=∞" }, tree: ["s-a"], banner: "RELAX(s, a, 2): 0 + 2 = 2 < ∞", cond: "d[a] > d[s] + 2? Ja", then: "Derfor: a.d = 2, a.π = s.", what: "Tallet 0 er s.d, tallet 2 er vekten på kanten s → a.", why: "Ny vei til a funnet." });
  base({ curEdge: "s-b", cur: "s", state: { s: "b" }, tags: { s: "d=0", a: "d=2", b: "d=3", t: "d=∞" }, tree: ["s-a", "s-b"], banner: "RELAX(s, b, 3): 0 + 3 = 3 < ∞", cond: "d[b] > d[s] + 3? Ja", then: "Derfor: b.d = 3, b.π = s.", what: "Nå har vi a med d = 2 og b med d = 3 i køen.", why: "Q er nå a: 2, b: 3." });
  base({ cur: "a", state: { s: "b", a: "b" }, tags: { s: "d=0", a: "d=2", b: "d=3", t: "d=∞" }, tree: ["s-a", "s-b"], banner: "Ta ut a (d = 2). Lavest d i Q, så vi antar at 2 er riktig.", what: "Men det finnes en vei s → b → a med vekt 3 − 2 = 1, som er kortere. Dijkstra ser ikke det ennå.", why: "Dijkstra antar at a er ferdig nå." });
  base({ curEdge: "a-t", cur: "a", state: { s: "b", a: "b" }, tags: { s: "d=0", a: "d=2", b: "d=3", t: "d=3" }, tree: ["s-b", "s-a", "a-t"], banner: "RELAX(a, t, 1): 2 + 1 = 3 < ∞", cond: "d[t] > d[a] + 1? Ja", then: "Derfor: t.d = 3, t.π = a.", what: "Tallene 2 og 1 kommer fra steget over: a.d = 2 og vekten på a → t.", why: "Nå er t.d = 3, basert på den gamle verdien 2 for a." });
  base({ cur: "b", state: { s: "b", a: "b", b: "b" }, tags: { s: "d=0", a: "d=2", b: "d=3", t: "d=3" }, tree: ["s-a", "s-b", "a-t"], banner: "Ta ut b (d = 3). Vi relaxer kanten b → a.", what: "a er allerede tatt ut og lagt i S. Vi relaxer likevel kanten b → a.", why: "Dijkstra sjekker kanten, selv om a ikke skal endres lenger." });
  base({ curEdge: "b-a", cur: "b", state: { s: "b", a: "b", b: "b" }, tags: { s: "d=0", a: "d=1", b: "d=3", t: "d=3" }, tree: ["s-b", "b-a", "a-t"], banner: "RELAX(b, a, −2): 3 + (−2) = 1 < 2", cond: "d[a] > d[b] + (−2)? Ja", then: "Derfor: a.d = 1, a.π = b. Men t fikk aldri vite om dette.", what: "Tallet 3 er b.d, og −2 er vekten på kanten b → a. Den nye verdien for a er 1, mindre enn 2.", why: "a har fått en bedre vei, men t er allerede relaxet med den gamle verdien 2." });
  base({ state: { s: "b", a: "b", b: "b", t: "b" }, tags: { s: "d=0", a: "d=1", b: "d=3", t: "d=3" }, tree: ["s-b", "b-a", "a-t"], banner: "Dijkstra gir t.d = 3. Riktig svar er 2.", what: "Riktig vei: s → b → a → t gir 3 + (−2) + 1 = 2. Dijkstra fant ikke den, fordi a ble tatt ut før b.", why: "Feilen kommer av negativ kant, ikke av køen. Bruk Bellman-Ford når grafen har negative kanter.", cond: "Er t.d riktig? Nei", then: "Dijkstra antar at en node med lavest d er ferdig. Med negativ kant gjelder ikke det." });
  return out;
}
export const DF_STEPS = dfRun();

export function SimDijkFail() {
  return (
    <AlgoPlayer fit title="Dijkstra med negativ kant: hvor det går galt" steps={DF_STEPS} legend={SP_LEG}
      intro={"Grafen: s → a (2), s → b (3), b → a (−2), a → t (1). Riktig korteste vei til t er s → b → a → t med vekt 2. Dijkstra tar ut den noden med lavest d, og antar at d er riktig. Med en negativ kant kan en node senere få en lavere verdi, etter at den er tatt ut."}
      varNotes={[["d", "beste estimat (gul)"], ["π", "forelderen (himmelblå)"]]}
      render={st => <GraphBoard nodes={DF_NODES} edges={DF_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />} />
  );
}

// ---- Sti fra forgjengerpekerne (π): PRINT-PATH bakover, så utskrift forover ----
export const PATH_CODE = [
  { hdr: true, t: "PRINT-PATH(π, s, v)" },
  { n: "1", ln: 1, t: "if v == s", m: "Er vi framme ved startnoden?" },
  { n: "2", ln: 2, t: "  print s", m: "Ja: skriv ut s, som første node i stien." },
  { n: "3", ln: 3, t: "elseif v.π == NIL", m: "Har v ingen forelder? Da finnes det ingen sti fra s til v." },
  { n: "4", ln: 4, t: "  print «ingen sti»", m: "Skriv ut at stien ikke finnes." },
  { n: "5", ln: 5, t: "else PRINT-PATH(π, s, v.π)", m: "Skriv først ut stien til forelderen, rekursivt." },
  { n: "6", ln: 6, t: "  print v", m: "Så skriver vi ut v, etter forelderen." }
];
PATH_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });
// Forgjengerne fra den siste Dijkstra-tilstanden: "a-b" betyr π[b] = a.
export const SP_PI = (() => { const m = {}; DJ_STEPS[DJ_STEPS.length - 1].tree.forEach(e => { const p = e.split("-"); m[p[1]] = p[0]; }); return m; })();

export function pathRun(target) {
  const out = [], walked = [], stack = [];
  const base = o => spSnap(out, Object.assign({ state: {}, tags: {}, tree: [...walked] }, o));
  base({ line: "1", cur: target, banner: `PRINT-PATH(π, s, ${target}): er ${target} = s?`, cond: `${target} = s? Nei`, then: `Vi går bakover fra ${target} til s ved å følge π-pilene.`, what: "π-pilene er forgjengerne vi lagret under Dijkstra.", why: "Den korteste veien snur vi først etterpå.", vars: [["v", target, "v-n"]] });
  let v = target;
  while (v !== "s") {
    const p = SP_PI[v];
    base({ line: "3", cur: v, curEdge: p + "-" + v, banner: `π[${v}] = ${p}, så forelderen til ${v} er ${p}`, cond: `π[${v}] = NIL? Nei`, then: `Vi finnes en forelder, så vi går til ${p}.`, what: `Pila viser: ${v} ← ${p}.`, why: "Vi skriver ut stien til forelderen først.", vars: [["v", v, "v-n"], ["π[v]", p, "v-ptr"]] });
    stack.push(v);
    walked.push(p + "-" + v);
    v = p;
    base({ line: "1", cur: v, banner: `${v} = s? ${v === "s" ? "Ja" : "Nei"}`, cond: `${v} = s? ${v === "s" ? "Ja" : "Nei"}`, then: v === "s" ? "Skriv ut s først." : `Vi følger π videre fra ${v}.`, what: "", why: "", vars: [["v", v, "v-n"]] });
  }
  const printed = ["s"];
  base({ line: "2", cur: "s", banner: "print s", what: "Første node i stien: s.", why: "Nå begynner vi å skrive ut i riktig rekkefølge.", vars: [["utskrift", "s", "v-m"]] });
  while (stack.length) {
    const x = stack.pop();
    printed.push(x);
    base({ line: "6", cur: x, curEdge: SP_PI[x] + "-" + x, banner: `print ${x}`, what: `Utskrift så langt: ${printed.join(" → ")}.`, why: "Stien skrives ut forover, fra s til målnoden.", vars: [["utskrift", printed.join(" → "), "v-m"]] });
  }
  let sum = 0; const path = printed;
  for (let k = 0; k < path.length - 1; k++) sum += spW(path[k], path[k + 1], SP_EDGES) || 0;
  base({ tree: [...walked], cur: target, banner: `Stien er ${path.join(" → ")}, med vekt ${path.slice(1).map((n, k) => spW(path[k], n, SP_EDGES)).join(" + ")} = ${sum}`, what: `Det er den korteste veien fra s til ${target}. d[${target}] = ${sum}, som Dijkstra fant.`, why: "Vi har bare brukt π-pilene. Ingen andre kanter trengs.", vars: [["d[v]", String(sum), "v-m"]] });
  return out;
}
export const PATH_STEPS = pathRun("x");

export function SimPathRebuild() {
  return (
    <AlgoPlayer fit title="Stien fra π: PRINT-PATH til x" steps={PATH_STEPS} codeLines={PATH_CODE}
      intro={"Vi har kjørt Dijkstra på grafen fra steg 1, og vil ha stien til x. Når vi kjenner forgjengerne π, følger vi pilene bakover til s, og skriver ut stien forover."}
      varNotes={[["v", "noden vi står i nå (rosa)"], ["π[v]", "forelderen til v (himmelblå)"], ["utskrift", "stien så langt"]]}
      render={st => <GraphBoard nodes={SP_NODES} edges={SP_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={230} />} />
  );
}

