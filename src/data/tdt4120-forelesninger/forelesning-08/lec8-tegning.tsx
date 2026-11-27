// Migrert fra TDT4120-artifacten (32-lec8-tegning.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoPlayer, CL2, StartArray } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-algoritmefigurer";
import { VARC } from "../shared/felles-komponenter";

// ---------- Grafer: tegning og simuleringer (forelesning 8) ----------
// Noder er sirkler med en bokstav. Fargen viser tilstanden:
// hvit = ikke besøkt, gul = oppdaget (i kø eller på stakk), mørk = ferdig.
// Grønne kanter er med i traverseringstreet. Den gule kanten er den vi sjekker nå.

export const GR_R = 18;

// Fargekoder variabler i forklaringene, med samme farger som i koden (se PSEUDO_COL i p3-core).
export const CV_MAP = { u: "blue", v: "pink", Q: "orange", s: "teal", d: "amber", f: "brown", time: "green", "π": "sky", A: "teal", w: "cyan", key: "purple", S: "green" };
export function cv(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\b(u|v|Q|s|d|f|time|A|w|key|S)\b|π/g, m => "[[" + CV_MAP[m] + ":" + m + "]]");
}

export function GraphBoard({ nodes, edges, state, tags, tree, cur, curEdge, directed, h, rej, fills }) {
  const st = state || {}, tg = tags || {}, tr = tree || [], fl = fills || {};
  const isRej = (a, b) => (rej || []).indexOf(a + "-" + b) >= 0 || (rej || []).indexOf(b + "-" + a) >= 0;
  const isTree = (a, b) => tr.indexOf(a + "-" + b) >= 0 || tr.indexOf(b + "-" + a) >= 0;
  const isCurEdge = (a, b) => curEdge === a + "-" + b || curEdge === b + "-" + a;
  // x og y har variabelfarger (som i resten av forelesning 5). "g" er den gamle markeringen.
  // fills: egen farge per node (brukes for komponenter i SCC). Vinner over tilstandsfargene.
  const fillOf = id => fl[id] ? fl[id].bg : st[id] === "b" ? CL2.val : st[id] === "g" ? CL.cur : st[id] === "x" ? VARC.key : st[id] === "y" ? VARC.y : "var(--surface)";
  const textOf = id => fl[id] ? "var(--fg)" : (st[id] === "b" || st[id] === "x" || st[id] === "y") ? "#ffffff" : "var(--fg)";
  // Kanten starter og slutter på kanten av sirklene, så pilene ikke går inn i noden.
  // To kanter a→b og b→a legges litt til siden for hverandre, så begge synes.
  const hasRev = (a, b) => !!directed && edges.some(e => e[0] === b && e[1] === a);
  const ends = (a, b) => {
    const p = nodes[a], q = nodes[b];
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const off = hasRev(a, b) ? (a < b ? 7 : -7) : 0;
    const px = -uy * off, py = ux * off;
    return { x1: p[0] + ux * GR_R + px, y1: p[1] + uy * GR_R + py, x2: q[0] - ux * (GR_R + 3) + px, y2: q[1] - uy * (GR_R + 3) + py };
  };
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 4, marginBottom: 10 }}>
      <svg viewBox="0 0 360 260" width="100%" style={{ display: "block", maxHeight: h || 300 }} role="img" aria-label="Graf">
        <defs>
          <marker id="grA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
          <marker id="grAok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={CL.ok} /></marker>
          <marker id="grAcur" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={CL.cur} /></marker>
        </defs>
        {edges.map((e, k) => {
          const a = e[0], b = e[1], w = e[2];
          const ok = isTree(a, b), cu = isCurEdge(a, b);
          const rj = !ok && !cu && isRej(a, b);
          const stroke = cu ? CL.cur : ok ? CL.ok : rj ? CL.bad : "#64748b";
          const sw = cu || ok ? 4 : 2;
          const mk = !directed ? undefined : cu ? "url(#grAcur)" : ok ? "url(#grAok)" : "url(#grA)";
          if (a === b) {
            const [x, y] = nodes[a];
            return <path key={k} d={`M${x + 8},${y - GR_R} C${x + 46},${y - 78} ${x - 46},${y - 78} ${x - 8},${y - GR_R}`} fill="none" stroke={stroke} strokeWidth={sw} markerEnd={mk} />;
          }
          const p = ends(a, b);
          const mx = (p.x1 + p.x2) / 2, my = (p.y1 + p.y2) / 2;
          return (
            <g key={k}>
              <line x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={stroke} strokeWidth={sw} markerEnd={mk} strokeDasharray={rj ? "6 4" : undefined} />
              {w !== undefined && <text x={mx + 8} y={my - 6} style={{ fill: "var(--fg)", fontWeight: 800, fontSize: 14 }}>{w}</text>}
            </g>
          );
        })}
        {Object.keys(nodes).map(id => {
          const [x, y] = nodes[id];
          const sel = cur === id;
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={GR_R} style={{ fill: fillOf(id), stroke: sel ? CL.ptr : "#64748b", strokeWidth: sel ? 4 : 2 }} />
              <text x={x} y={y + 5} textAnchor="middle" style={{ fill: textOf(id), fontWeight: 800, fontSize: 14 }}>{id}</text>
              {tg[id] && <text x={x} y={y + GR_R + 14} textAnchor="middle" style={{ fill: "var(--fg)", fontWeight: 800, fontSize: 13 }}>{tg[id]}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export const GR_LEG_STATE = [["var(--surface)", "Hvit: ikke besøkt"], [CL.cur, "Gul (grå i pensum): oppdaget, i kø eller på stakk"], [CL2.val, "Svart: ferdig"], [CL.ok, "Grønn kant: i treet"]];

// ---- Bredde-først-søk: BFS (CLRS 20.2) ----
export const BFS_NODES = { r: [50, 50], v: [130, 50], s: [50, 140], w: [130, 140], t: [230, 140], x: [140, 210], u: [240, 210], y: [330, 140] };
export const BFS_EDGES = [["r", "v"], ["r", "s"], ["s", "w"], ["w", "t"], ["w", "x"], ["t", "u"], ["t", "x"], ["x", "u"], ["x", "y"], ["u", "y"]];
export const BFS_ADJ = { r: ["s", "v"], s: ["r", "w"], v: ["r"], w: ["s", "t", "x"], t: ["w", "x", "u"], x: ["w", "t", "u", "y"], u: ["t", "x", "y"], y: ["x", "u"] };
export const BFS_CODE = [
  { hdr: true, t: "BFS(G, s)" },
  { n: "1", ln: 1, t: "for each u in G.V − {s}", m: "Alle andre noder enn startnoden: ennå ikke besøkt, med avstand uendelig." },
  { n: "2", ln: 2, t: "  u.color = HVIT, u.d = ∞, u.π = NIL", m: "Hvit: ikke besøkt. d: avstand fra s. π: forelderen vår i treet." },
  { n: "3", ln: 3, t: "s.color = GRÅ, s.d = 0, s.π = NIL", m: "Startnoden er oppdaget, og har avstand 0 til seg selv." },
  { n: "4", ln: 4, t: "Q = ∅, ENQUEUE(Q, s)", m: "Køen Q starter med bare s. Første inn, første ut." },
  { n: "5", ln: 5, t: "while Q ≠ ∅", m: "Så lenge det finnes oppdagede noder som ikke er behandlet." },
  { n: "6", ln: 6, t: "  u = DEQUEUE(Q)", m: "Ta den eldste noden ut av køen. Den er nærmest av alle i køen." },
  { n: "7", ln: 7, t: "  for each v in G.Adj[u]", m: "Gå gjennom alle naboene til u." },
  { n: "8", ln: 8, t: "    if v.color == HVIT", m: "Er naboen ikke besøkt før? Da har vi funnet en ny node." },
  { n: "9", ln: 9, t: "    v.color = GRÅ, v.d = u.d+1, v.π = u, ENQUEUE(Q, v)", m: "Avstanden blir ett steg mer enn for u. Vi husker at vi kom fra u, og legger v bakerst i køen." },
  { n: "10", ln: 10, t: "  u.color = SVART", m: "Alle naboene til u er sjekket. u er ferdig." }
];

BFS_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function bfsRun() {
  const names = Object.keys(BFS_NODES), out = [];
  const color = {}, dist = {}, pi = {}, tree = [];
  let Q = [];
  names.forEach(n => { color[n] = "w"; dist[n] = null; pi[n] = null; });
  const tagsNow = () => { const t = {}; names.forEach(n => { t[n] = dist[n] == null ? "d=∞" : "d=" + dist[n]; }); return t; };
  const snap = o => {
    const s = Object.assign({ state: { ...color }, tags: tagsNow(), tree: [...tree], cur: null, curEdge: null, q: [...Q], vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.banner = cv(s.banner); s.what = cv(s.what); s.why = cv(s.why); s.cond = cv(s.cond);
    // Felt for "Handlinger"-visningen: endrer det seg, er det et handlingssteg.
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.state, s.tree, s.curEdge, s.cur, s.q]), op: 1 }];
    out.push(s);
  };
  const qTxt = () => Q.length ? "[" + Q.join(", ") + "]" : "tom";
  snap({ line: "1", banner: "Start: alle noder unntatt s er hvite, og har d = ∞", what: "Hvit betyr at vi ikke har besøkt noden. d = ∞ betyr at vi ikke vet avstanden ennå.", why: "Vi antar først at ingenting er nådd, og så begynner vi fra s.", vars: [["Q", "–", "v-m"]] });
  color.s = "g"; dist.s = 0;
  snap({ line: "3", banner: "s får d = 0 og blir gul: den er oppdaget", what: "s er startnoden. Den har avstand 0 til seg selv, og er den eneste noden i køen etter neste steg.", why: "Vi kjenner avstanden til s, og ingen andre ennå.", vars: [["d[s]", 0, "v-ptr"]] });
  Q = ["s"];
  snap({ line: "4", banner: "Køen Q starter med s", what: "Køen Q inneholder nodene vi har oppdaget, men ikke behandlet ennå.", why: "Køen er det som sørger for at vi går nivå for nivå.", vars: [["Q", qTxt(), "v-m"]] });
  while (Q.length) {
    snap({ line: "5", banner: "Er køen tom?", cond: "Q tom? Nei", what: "Køen har fortsatt noder, så vi fortsetter.", why: "Hver node blir tatt ut akkurat én gang.", vars: [["Q", qTxt(), "v-m"]] });
    const u = Q.shift();
    snap({ line: "6", cur: u, banner: `Ta ${u} ut fra fronten av køen`, what: `${u} er den eldste i køen, og den nærmeste av nodene som gjenstår. Avstanden er d = ${dist[u]}.`, why: `Køen er først inn, først ut. ${u} ble lagt inn før alle andre i køen, og noder med avstand ${dist[u]} er lagt inn før noder med avstand ${dist[u] + 1}. Derfor er ${u} den neste.`, vars: [["u", u, "v-i"], ["d[u]", dist[u], "v-m"], ["Q", qTxt(), "v-m"]] });
    for (const v of BFS_ADJ[u]) {
      snap({ line: "8", cur: u, curEdge: u + "-" + v, banner: `Sjekk nabo ${v} til ${u}`, cond: `${v} er hvit? ${color[v] === "w" ? "Ja" : "Nei"}`, what: color[v] === "w" ? `${v} er hvit, så vi har ikke besøkt den før.` : `${v} er ${color[v] === "g" ? "gul" : "svart"}, så den er allerede oppdaget. Vi hopper over den.`, why: "Vi oppdager hver node bare én gang. Det er det som gjør at vi ikke går i sirkel.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
      if (color[v] === "w") {
        color[v] = "g"; dist[v] = dist[u] + 1; pi[v] = u; tree.push(u + "-" + v); Q.push(v);
        snap({ line: "9", cur: u, curEdge: u + "-" + v, banner: `${v} får d = ${dist[v]} og π = ${u}, og settes bakerst i køen`, what: `${v} er ett steg lenger fra s enn ${u}, så d[${v}] = ${dist[v]}. Kanten ${u}–${v} blir en del av treet.`, why: "Derfor finner BFS korteste vei når alle kanter veier like mye.", vars: [["u", u, "v-i"], ["v", v, "v-j"], ["d[v]", dist[v], "v-ptr"], ["Q", qTxt(), "v-m"]] });
      }
    }
    color[u] = "b";
    snap({ line: "10", cur: u, banner: `${u} er ferdig og blir svart`, what: `Alle naboene til ${u} er sjekket. Vi går aldri tilbake til ${u}.`, why: "Svart betyr at vi har behandlet noden fullt ut.", vars: [["u", u, "v-i"], ["Q", qTxt(), "v-m"]] });
  }
  snap({ line: "5", banner: "Køen er tom: BFS er ferdig", cond: "Q tom? Ja", what: "Alle nodene som kan nås fra s er svarte. Hver har d-verdien sin, som er avstanden i antall kanter.", why: "Noder som ikke kan nås fra s, får aldri d-verdi og forblir hvite.", vars: [["Q", "tom", "v-m"]] });
  return out;
}
export const BFS_STEPS = bfsRun();

export function SimBFS() {
  return (
    <AlgoPlayer fit title="Bredde-først-søk (BFS) fra s" steps={BFS_STEPS} codeLines={BFS_CODE} legend={GR_LEG_STATE}
      intro={"Bredde-først-søk (breadth-first search, BFS) starter i én node s. Først besøker vi alle nodene ett steg unna, så de to steg unna, og så videre. Avstanden d er antall kanter fra s."}
      start={<div className="small">Grafen har 8 noder og 10 kanter. Vi starter i s, som har d = 0. Alle andre noder har d = ∞, og køen er Q = [s].</div>}
      varNotes={[["d", "antall kanter fra s, altså korteste vei når alle kantene veier like mye"], ["π", "forelderen: noden vi kom fra. Grønne kanter viser treet"], ["Q", "køen: oppdaget, men ikke behandlet ennå. Første inn, første ut"]]}
      render={st => (
        <div>
          <GraphBoard nodes={BFS_NODES} edges={BFS_EDGES} state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={260} />
          <div style={{ marginBottom: 6 }}><span className="small muted">Køen Q, fra venstre (først inn, først ut): </span>{st.q.length ? <StartArray values={st.q} /> : <span className="small">Køen er tom.</span>}</div>
        </div>
      )} />
  );
}

// ---- Dybde-først-søk: DFS (CLRS 20.3) med tidsstempler ----
// Rekkefølgen i objektet er rekkefølgen DFS starter fra nodene (u, v, w, x, y, z).
export const DFS_NODES = { u: [60, 60], v: [170, 60], w: [290, 60], x: [60, 190], y: [170, 190], z: [290, 190] };
export const DFS_EDGES = [["u", "v"], ["u", "x"], ["v", "y"], ["w", "y"], ["w", "z"], ["x", "v"], ["y", "x"], ["z", "z"]];
export const DFS_ADJ = { u: ["v", "x"], v: ["y"], w: ["y", "z"], x: ["v"], y: ["x"], z: ["z"] };
export const DFS_CODE = [
  { hdr: true, t: "DFS(G)" },
  { n: "1", ln: 1, t: "for each u in G.V", m: "Gjør alle nodene hvite og uten forelder." },
  { n: "2", ln: 2, t: "  u.color = HVIT, u.π = NIL", m: "Ingen er besøkt ennå." },
  { n: "3", ln: 3, t: "time = 0", m: "Tidsklokken starter på null. Den teller hver gang vi går inn i eller ut av en node." },
  { n: "4", ln: 4, t: "for each u in G.V: if u.color == HVIT", m: "Starter ny DFS-VISIT for hver hvit node. Da dekker vi også noder som ikke kan nås fra den første." },
  { hdr: true, t: "DFS-VISIT(G, u)" },
  { n: "5", ln: 5, t: "time = time + 1; u.d = time; u.color = GRÅ", m: "Vi går inn i u. Tidsstempelet d[u] er tidspunktet vi kom inn i u." },
  { n: "6", ln: 6, t: "for each v in G.Adj[u]", m: "Gå gjennom naboene til u, én og én. Gå dypere med en gang vi finner en hvit nabo." },
  { n: "7", ln: 7, t: "  if v.color == HVIT: v.π = u; DFS-VISIT(G, v)", m: "Er v hvit, besøker vi v nå, som et barn av u i treet." },
  { n: "8", ln: 8, t: "u.color = SVART; time = time + 1; u.f = time", m: "Alle naboene til u er ferdige. Vi går ut av u, og f[u] er tidspunktet vi gikk ut." }
];

DFS_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function dfsRun() {
  const names = Object.keys(DFS_NODES), out = [];
  const color = {}, pi = {}, D = {}, F = {}, tree = [], kinds = {};
  let time = 0;
  names.forEach(n => { color[n] = "w"; pi[n] = null; D[n] = null; F[n] = null; });
  const tagsNow = () => { const t = {}; names.forEach(n => { t[n] = (D[n] == null ? "" : String(D[n])) + (F[n] == null ? "" : "/" + F[n]); }); return t; };
  const snap = o => {
    const s = Object.assign({ state: { ...color }, tags: tagsNow(), tree: [...tree], cur: null, curEdge: null, vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.banner = cv(s.banner); s.what = cv(s.what); s.why = cv(s.why); s.cond = cv(s.cond);
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.state, s.tags, s.tree, s.curEdge, s.cur]), op: 1 }];
    out.push(s);
  };
  snap({ line: "1", banner: "Start: alle noder er hvite, og har ingen forelder", what: "Hvit betyr at vi ikke har besøkt noden. Under hver node skriver vi d/f, som er tidspunktet vi gikk inn i og ut av noden.", why: "Vi har ikke gått inn i noen node ennå, så ingen har tidsstempler.", vars: [["time", 0, "v-m"]] });
  snap({ line: "3", banner: "time = 0: klokken starter", what: "Klokken teller hver gang vi går inn i en node og hver gang vi går ut av den.", why: "Derfor er tidsstemplene d og f alltid forskjellige tall fra 1 og oppover.", vars: [["time", 0, "v-m"]] });
  const visit = u => {
    time++; D[u] = time; color[u] = "g";
    snap({ line: "5", cur: u, banner: `Gå inn i ${u}: d[${u}] = ${time}, og ${u} blir gul`, what: `${u} er nå på stakken av kall. Vi har ikke ferdig med ${u} før alle naboene er behandlet.`, why: "Vi går dypere før vi går bredt. Derfor heter det dybde-først.", vars: [["u", u, "v-i"], ["time", time, "v-m"]] });
    for (const v of DFS_ADJ[u]) {
      snap({ line: "6", cur: u, curEdge: u + "-" + v, banner: `Sjekk kanten ${u} → ${v}`, cond: `${v} er hvit? ${color[v] === "w" ? "Ja" : "Nei"}`, what: color[v] === "w" ? `${v} er hvit, så vi har ikke besøkt den. Vi går dit nå.` : `${v} er ${color[v] === "g" ? "gul" : "svart"}, så vi besøker den ikke på nytt.`, why: "Kantene vi følger på denne måten, blir treet. De andre kantene forteller oss om strukturen.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
      if (color[v] === "w") {
        pi[v] = u; tree.push(u + "-" + v); kinds[u + "-" + v] = "tre";
        snap({ line: "7", cur: u, curEdge: u + "-" + v, banner: `${v} blir et barn av ${u} i DFS-treet`, what: `Kanten ${u} → ${v} er en trekant. Vi går inn i ${v}.`, why: "Trekanter er kantene som bygger DFS-treet.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
        visit(v);
      } else {
        let kind;
        if (color[v] === "g") kind = "bakoverkant";
        else kind = D[u] < D[v] ? "forover-kant" : "kryss-kant";
        kinds[u + "-" + v] = kind;
        const forklar = kind === "bakoverkant" ? `${v} er gul, så ${v} er en forfar til ${u} på stakken. Kanten går bakover i treet, og det betyr en sykel.`
          : kind === "forover-kant" ? `${v} er svart og ble besøkt etter ${u}. Kanten går forover, til en etterkommer av ${u}.`
          : `${v} er svart, men ble besøkt før ${u}. Kanten går mellom to grener, og det kalles en kryss-kant.`;
        snap({ line: "7", cur: u, curEdge: u + "-" + v, banner: `Kanten ${u} → ${v} er en ${kind}`, what: forklar, why: kind === "bakoverkant" ? "En bakoverkant betyr at grafen har en sykel. Det er nyttig å vite når vi skal sortere topologisk." : "Kanttypene er bare en bevismetode. Ingen av dem påvirker treet.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
      }
    }
    color[u] = "b"; time++; F[u] = time;
    snap({ line: "8", cur: u, banner: `${u} er ferdig: f[${u}] = ${time}, og ${u} blir svart`, what: `Alle naboene til ${u} er behandlet. Vi går ut av ${u}, og klokken er ${time}.`, why: "Intervallet [d, f] for hver node forteller hvor lenge den var på stakken.", vars: [["u", u, "v-i"], ["time", time, "v-m"]] });
  };
  for (const u of names) {
    if (color[u] === "w") {
      snap({ line: "4", banner: `${u} er hvit: starter en ny DFS-VISIT fra ${u}`, what: `${u} er ikke nådd fra det vi har gjort så langt.`, why: "Hver startnode er et nytt tre i DFS-skogen.", vars: [["u", u, "v-i"], ["time", time, "v-m"]] });
      visit(u);
    }
  }
  snap({ line: null, banner: "DFS er ferdig: alle noder er svarte", what: "Hver node har tidsstempler d og f. For eksempel er u[1/8] det samme som d[u] = 1 og f[u] = 8.", why: "Tidsstemplene er grunnlaget for topologisk sortering og for sterkt sammenhengende komponenter.", vars: [["time", time, "v-m"]] });
  return out;
}
export const DFS_STEPS = dfsRun();

export function SimDFS() {
  return (
    <AlgoPlayer fit title="Dybde-først-søk (DFS) med tidsstempler" steps={DFS_STEPS} codeLines={DFS_CODE} legend={GR_LEG_STATE}
      intro={"Dybde-først-søk (depth-first search, DFS) går så langt den kan i én retning, og går tilbake først når den ikke kommer lenger. Hver node får to tidsstempler: d (når vi går inn) og f (når vi går ut)."}
      start={<div className="small">Grafen er rettet, med 6 noder og 8 kanter. Vi starter i u, og går deretter gjennom nodene i rekkefølgen u, v, w, x, y, z. Bare hvite noder starter en ny DFS-VISIT.</div>}
      varNotes={[["time", "klokken: teller hvert innsteg og utsteg"], ["d / f", "tidspunktet vi gikk inn i og ut av noden. Under noden: d/f"], ["Kanttype", "trekant, bakoverkant, forover-kant eller kryss-kant. Står i banneret"]]}
      render={st => <GraphBoard nodes={DFS_NODES} edges={DFS_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={260} />} />
  );
}

// ---- Traverseringstrær (H8): π-kantene fra BFS og DFS, tegnet som trær ----
// Gjenbruker GraphBoard. Bare treets kanter sendes inn, så alt som vises er med i treet.
export function TreeFig({ nodes, edges, directed, tags, h }) {
  return <GraphBoard nodes={nodes} edges={edges} directed={directed} state={{}} tags={tags} tree={edges.map(e => e[0] + "-" + e[1])} h={h || 230} />;
}
// BFS-treet fra simuleringen over: rot s, nivåene er d-verdiene.
export const BFS_TREE_NODES = { s: [180, 26], r: [90, 92], w: [270, 92], v: [40, 158], t: [200, 158], x: [330, 158], u: [200, 216], y: [330, 216] };
export const BFS_TREE_EDGES = [["s", "r"], ["s", "w"], ["r", "v"], ["w", "t"], ["w", "x"], ["t", "u"], ["x", "y"]];
export const BFS_TREE_TAGS = { s: "d=0", r: "d=1", w: "d=1", v: "d=2", t: "d=2", x: "d=2", u: "d=3", y: "d=3" };
export function SimBFSTree() {
  return <TreeFig nodes={BFS_TREE_NODES} edges={BFS_TREE_EDGES} tags={BFS_TREE_TAGS} h={240} />;
}
// DFS-skogen fra simuleringen: to trær, med rot u og w. Under hver node står d/f.
export const DFS_TREE_NODES = { u: [40, 50], v: [130, 50], y: [220, 50], x: [310, 50], w: [100, 180], z: [240, 180] };
export const DFS_TREE_EDGES = [["u", "v"], ["v", "y"], ["y", "x"], ["w", "z"]];
export const DFS_TREE_TAGS = { u: "1/8", v: "2/7", y: "3/6", x: "4/5", w: "9/12", z: "10/11" };
export function SimDFSTree() {
  return <TreeFig nodes={DFS_TREE_NODES} edges={DFS_TREE_EDGES} directed tags={DFS_TREE_TAGS} h={240} />;
}

