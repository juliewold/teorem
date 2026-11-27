// Migrert fra TDT4120-artifacten (35-lec8-dfs-stakk.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { DFS_ADJ, DFS_EDGES, DFS_NODES, GR_LEG_STATE, GraphBoard } from "./lec8-tegning";
import { AlgoPlayer, StartArray } from "../shared/felles-simuleringer-clrs";

// ---------- DFS med stakk (H7): samme graf som DFS-simuleringen ----------
// Stakken er listen over noder som venter. Nabonoder legges på i omvendt rekkefølge,
// slik at den første naboen i listen blir øverst. Da får vi samme besøksrekkefølge som rekursiv DFS.
export const SK_CODE = [
  { hdr: true, t: "DFS-MED-STAKK(G, s)" },
  { n: "1", ln: 1, t: "push(stakk, s)", m: "Startnoden legges på stakken." },
  { n: "2", ln: 2, t: "while stakken ikke er tom", m: "Så lenge det finnes noder som venter." },
  { n: "3", ln: 3, t: "  u = pop(stakk)", m: "Ta den øverste noden. Den ble lagt inn sist, og blir behandlet først. Det gir dybde først." },
  { n: "4", ln: 4, t: "  if u er hvit: u blir grå", m: "Hvit betyr ikke besøkt. Er u allerede besøkt, hopper vi over den. Naboene legges på stakken i omvendt rekkefølge." },
  { n: "5", ln: 5, t: "    push(stakk, v) for hver hvit nabo v", m: "Naboene venter på stakken. Den som er øverst, blir besøkt neste." }
];
export function skRun() {
  const out = [], names = Object.keys(DFS_ADJ);
  const color = {}, stack = [], order = [], tree = [], parent = {};
  names.forEach(n => { color[n] = "w"; });
  const snap = o => {
    const s = Object.assign({ state: { ...color }, tree: [...tree], cur: null, curEdge: null, stack: [...stack], order: [...order], vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.state, s.tree, s.cur, s.curEdge, s.stack, s.order]), op: 1 }];
    out.push(s);
  };
  snap({ banner: "Stakken er tom. Vi besøker alle nodene, én startnode om gangen", what: "Hver node er hvit til den blir besøkt. Stakken viser hvilke noder som venter.", why: "Vi bruker stakken i stedet for rekursjon, så vi kan se hva som venter." });
  for (const s0 of names) {
    if (color[s0] !== "w") continue;
    stack.push(s0);
    snap({ line: "1", banner: `Legg ${s0} på stakken`, what: `${s0} er hvit og ikke besøkt, så vi starter en ny søkerunde fra ${s0}.`, why: "Startnoden er den første som ligger på stakken." });
    while (stack.length) {
      snap({ line: "2", banner: `Stakken er ikke tom: ${stack.length} ${stack.length === 1 ? "node" : "noder"} venter`, what: `Øverst på stakken er ${stack[stack.length - 1]}.`, why: "Vi tar alltid den øverste noden neste." });
      const u = stack.pop();
      snap({ line: "3", cur: u, banner: `Ta ${u} fra toppen: pop`, what: `${u} ble lagt på stakken sist, så vi går dypt før vi tar de andre.`, why: "Det er derfor dette er dybde-først." });
      if (color[u] !== "w") {
        snap({ line: "4", cur: u, banner: `${u} er besøkt allerede. Hopp over den`, what: `${u} ligger på stakken to ganger, og vi har allerede besøkt den.`, why: "Ellers ville vi besøkt u to ganger." });
        continue;
      }
      color[u] = "g";
      if (parent[u]) { tree.push(parent[u] + "-" + u); }
      order.push(u);
      snap({ line: "4", cur: u, banner: `${u} er hvit: marker ${u} som gul og besøk den`, what: `${u} er nå besøkt. Vi ser på naboene.`, why: "Gul betyr at vi har besøkt noden." });
      const nbs = [...DFS_ADJ[u]].reverse();
      for (const v of nbs) {
        if (color[v] === "w") {
          stack.push(v); parent[v] = u;
          snap({ line: "5", cur: u, curEdge: u + "-" + v, banner: `Legg ${v} på stakken (kant ${u} → ${v})`, what: `${v} er hvit, så den venter på stakken. Den er nå øverst, hvis den er den siste som ble lagt inn.`, why: "Naboene legges på i omvendt rekkefølge, så den første naboen i listen blir øverst." });
        } else {
          snap({ line: "5", cur: u, curEdge: u + "-" + v, banner: `${v} er ${color[v] === "g" ? "gul" : "svart"}, så vi legger den ikke på stakken`, what: `Kanten ${u} → ${v} fører til en node som er med allerede.`, why: "Vi legger bare på hvite noder." });
        }
      }
      color[u] = "b";
      snap({ line: "4", cur: u, banner: `${u} er ferdig: alle naboene er lagt på stakken`, what: `${u} blir svart. Den vil ikke bli besøkt igjen.`, why: "Svart betyr ferdig." });
    }
  }
  snap({ banner: `Besøksrekkefølge: ${order.join(", ")}`, what: "Samme rekkefølge som rekursiv DFS, når naboene legges på i omvendt rekkefølge.", why: "Stakken gjør det som rekursjonen gjør med kallstakken." });
  return out;
}
export const SK_STEPS = skRun();

export function SimDFSStack() {
  return (
    <AlgoPlayer fit title="DFS med stakk: samme graf som over" steps={SK_STEPS} codeLines={SK_CODE} legend={GR_LEG_STATE}
      render={st => (
        <div>
          <GraphBoard nodes={DFS_NODES} edges={DFS_EDGES} directed state={st.state} tags={{}} tree={st.tree} cur={st.cur} curEdge={st.curEdge} h={240} />
          <div style={{ marginTop: 6 }}><span className="small muted">Stakken, øverst til høyre: </span>{st.stack.length ? <StartArray values={st.stack} /> : <span className="small">Tom</span>}</div>
          <div style={{ marginTop: 4 }}><span className="small muted">Besøkt, i rekkefølge: </span>{st.order.length ? <StartArray values={st.order} /> : <span className="small">ingen ennå</span>}</div>
        </div>
      )} />
  );
}

