// Migrert fra TDT4120-artifacten (33-lec8-topologisk.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoPlayer, StartArray } from "../shared/felles-simuleringer-clrs";
import { GR_LEG_STATE, GraphBoard } from "./lec8-tegning";

// ---------- Topologisk sortering: DFS med avslutningstider, og listen bygges fremst inn ----------
// DAG fra øving 8, oppgave 24: kanter 1→2, 1→3, 3→4, 4→5, 3→5 og 4→2. Den viser alle kanttypene.
export const TP2_NODES = { "1": [50, 60], "2": [190, 60], "3": [50, 170], "4": [190, 170], "5": [330, 170] };
export const TP2_EDGES = [["1", "2"], ["1", "3"], ["3", "4"], ["4", "5"], ["3", "5"], ["4", "2"]];
export const TP2_ADJ = { "1": ["2", "3"], "2": [], "3": ["4", "5"], "4": ["2", "5"], "5": [] };
export const TP2_CODE = [
  { hdr: true, t: "TOPOLOGICAL-SORT(G)" },
  { n: "1", ln: 1, t: "kall DFS(G) for å finne f for alle noder", m: "DFS gir hver node et sluttidspunkt f." },
  { n: "2", ln: 2, t: "når en node avsluttes, sett den først i listen", m: "Noden som avsluttes sist, kommer først. Alle nodene den peker på er da ferdige, så de kommer etter den." },
  { n: "3", ln: 3, t: "return listen", m: "Listen er en topologisk sortering." },
  { hdr: true, t: "DFS-VISIT(G, u)" },
  { n: "5", ln: 5, t: "time = time + 1; u.d = time; u.color = GRÅ", m: "Vi går inn i u." },
  { n: "6", ln: 6, t: "for each v in G.Adj[u]", m: "Gå gjennom naboene til u." },
  { n: "7", ln: 7, t: "  if v.color == HVIT: DFS-VISIT(G, v)", m: "Er v hvit, besøker vi v nå." },
  { n: "8", ln: 8, t: "u.color = SVART; time = time + 1; u.f = time", m: "u er ferdig. Sett u først i listen (linje 2)." }
];
export function tp2Run() {
  const names = Object.keys(TP2_NODES), out = [];
  const color = {}, D = {}, F = {}, tree = [], order = [];
  let time = 0;
  names.forEach(n => { color[n] = "w"; D[n] = null; F[n] = null; });
  const tags = () => { const t = {}; names.forEach(n => { t[n] = (D[n] == null ? "" : String(D[n])) + (F[n] == null ? "" : "/" + F[n]); }); return t; };
  const snap = o => {
    const s = Object.assign({ state: { ...color }, tags: tags(), tree: [...tree], cur: null, curEdge: null, order: [...order], vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.state, s.tags, s.tree, s.curEdge, s.cur, s.order]), op: 1 }];
    out.push(s);
  };
  const visit = u => {
    time++; D[u] = time; color[u] = "g";
    snap({ line: "5", cur: u, banner: `Gå inn i ${u}: d[${u}] = ${time}`, what: `${u} blir gul, og er påbegynt men ikke ferdig.`, why: "Vi går til en hvit nabo før vi avslutter u.", vars: [["u", u, "v-i"], ["time", time, "v-m"]] });
    for (const v of TP2_ADJ[u]) {
      const hvit = color[v] === "w";
      snap({ line: "6", cur: u, curEdge: u + "-" + v, banner: `Sjekk kanten ${u} → ${v}`, cond: `${v} er hvit? ${hvit ? "Ja" : "Nei"}`, what: hvit ? `${v} er hvit, så vi har ikke besøkt den. Vi går dit.` : `${v} er ${color[v] === "g" ? "gul" : "svart"}, så vi går ikke dit på nytt.`, why: "Hver kant sjekkes én gang fra noden den går ut av.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
      if (hvit) {
        tree.push(u + "-" + v);
        snap({ line: "7", cur: u, curEdge: u + "-" + v, banner: `${v} blir et barn av ${u}`, what: `Kanten ${u} → ${v} er en trekant.`, why: "Trekanter bygger DFS-treet.", vars: [["u", u, "v-i"], ["v", v, "v-j"]] });
        visit(v);
      } else {
        const kind = color[v] === "g" ? "bakoverkant" : (D[u] < D[v] ? "forover-kant" : "kryss-kant");
        snap({ line: "7", cur: u, curEdge: u + "-" + v, banner: `Kanten ${u} → ${v} er en ${kind}`, what: kind === "forover-kant" ? `${v} er svart og ble besøkt etter ${u}. Kanten går forover.` : kind === "kryss-kant" ? `${v} er svart, men ble besøkt før ${u}. Kanten går mellom to grener.` : `${v} er gul, så den er forfar til ${u}. Det betyr en sykel.`, why: "En DAG har ingen bakoverkanter, så sykel-sjekken er en test på om grafen er en DAG." });
      }
    }
    color[u] = "b"; time++; F[u] = time; order.unshift(u);
    snap({ line: ["8", "2"], cur: u, banner: `${u} er ferdig: f[${u}] = ${time}. Sett ${u} først i listen`, what: `Listen er nå ${order.join(", ")}.`, why: "Alle nodene u peker på er allerede ferdige, og står derfor etter u i listen." , vars: [["u", u, "v-i"], ["f", time, "v-m"]] });
  };
  snap({ line: "1", banner: "Kall DFS(G). Vi bygger listen når nodene avsluttes", what: "Startnoden er den første hvite noden i rekkefølgen 1, 2, 3, 4, 5.", why: "Listen starter tom." });
  for (const u of names) {
    if (color[u] === "w") visit(u);
  }
  snap({ line: "3", banner: `Topologisk sortering: ${order.join(", ")}`, what: "Vi leser listen fra venstre til høyre. Hver kant peker fra en node til en node lenger til høyre.", why: "Sjekk: 1→2, 1→3, 3→4, 4→5, 3→5 og 4→2 går alle fremover i listen." });
  return out;
}
export const TP2_STEPS = tp2Run();

export function SimTopoV2() {
  return (
    <AlgoPlayer fit title="Topologisk sortering: DFS, og listen bygges når nodene avsluttes" steps={TP2_STEPS} codeLines={TP2_CODE} legend={GR_LEG_STATE}
      render={st => (
        <div>
          <GraphBoard nodes={TP2_NODES} edges={TP2_EDGES} directed state={st.state} tags={st.tags} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={240} />
          <div style={{ marginTop: 6 }}><span className="small muted">Listen (fremst først): </span>{st.order.length ? <StartArray values={st.order} /> : <span className="small">Tom. Noder settes inn når de avsluttes.</span>}</div>
        </div>
      )} />
  );
}

