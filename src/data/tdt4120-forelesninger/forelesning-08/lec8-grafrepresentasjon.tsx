// Migrert fra TDT4120-artifacten (34-lec8-grafrepresentasjon.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { DFS_ADJ, DFS_EDGES, DFS_NODES, GR_LEG_STATE, GraphBoard, cv } from "./lec8-tegning";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";

// ---------- Grafrepresentasjoner: samme graf som tegning, nabomatrise og nabolister ----------
// Grafen er den samme som i DFS-simuleringen (6 noder, 8 kanter). Fargen på kanten viser samme kant i alle tre.
export const RP_NAMES = ["u", "v", "w", "x", "y", "z"];
export const RP_CODE = [
  { hdr: true, t: "Gå gjennom grafen rad for rad" },
  { n: "1", ln: 1, t: "for each u in G.V", m: "Velg en node u. Raden i matrisen og listen for u hører sammen." },
  { n: "2", ln: 2, t: "  for each v in G.Adj[u]", m: "Hver v i listen er en kant u → v. I matrisen er A[u, v] = 1." }
];
export function rpSteps() {
  const out = [];
  let cur = null, curEdge = null, done = [];
  const snap = o => {
    const s = Object.assign({ cur, curEdge, done: [...done], vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.cur = o.cur !== undefined ? o.cur : cur; s.curEdge = o.curEdge !== undefined ? o.curEdge : curEdge;
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.cur, s.curEdge, s.done]), op: 1 }];
    out.push(s);
  };
  snap({ banner: "Samme graf på tre måter: tegning, nabomatrise og nabolister", what: "Tegningen viser kantene. Matrisen har en rad og en kolonne for hver node. Listene har en liste for hver node.", why: "Alt vi trenger, står i begge datastrukturene, men de er organisert ulikt." });
  for (const u of RP_NAMES) {
    cur = u; curEdge = null;
    snap({ line: "1", banner: `Rad ${u} i matrisen og listen for ${u}`, what: `${u} har ${DFS_ADJ[u].length} utgående kanter: ${DFS_ADJ[u].length ? DFS_ADJ[u].map(v => u + " → " + v).join(", ") : "ingen"}.`, why: "Vi tar radene én og én, slik at vi ser hvordan hver kant står i begge strukturene." });
    for (const v of DFS_ADJ[u]) {
      curEdge = u + "-" + v;
      snap({ line: "2", banner: `Kanten ${u} → ${v}: A[${u}, ${v}] = 1, og ${v} står i listen for ${u}`, what: `Matrisen har 1 i rad ${u}, kolonne ${v}. Listen for ${u} har ${v} med.`, why: "Samme kant er 1 i matrisen og et element i listen. Den er bare lagret to steder." });
    }
    curEdge = null; done.push(u);
    snap({ banner: `${u} er ferdig: ${DFS_ADJ[u].length} ${DFS_ADJ[u].length === 1 ? "kant" : "kanter"} i listen, og ${DFS_ADJ[u].length} ${DFS_ADJ[u].length === 1 ? "ener" : "enere"} i raden`, what: "Vi går videre til neste node.", why: "" });
  }
  cur = null;
  snap({ banner: "8 kanter: 8 enere i matrisen (36 celler) og 8 elementer i listene", what: "Matrisen bruker |V|² = 36 celler, uansett hvor mange kanter grafen har. Listene bruker |V| + |E| = 14 plasser.", why: "Matrisen gir rask oppslag av én kant. Listene gir rask gjennomgang av naboene til en node." });
  return out;
}
export const RP_STEPS = rpSteps();

export function RpMatrix({ cur, curEdge }) {
  const [cu, cv] = curEdge ? curEdge.split("-") : [null, null];
  return (
    <table className="tab" style={{ fontSize: 14, textAlign: "center", width: "auto" }}>
      <thead><tr><th></th>{RP_NAMES.map(n => <th key={n} style={{ color: n === cu ? "#b45309" : undefined }}>{n}</th>)}</tr></thead>
      <tbody>
        {RP_NAMES.map(r => (
          <tr key={r} style={{ background: r === cur ? "#fef3c7" : undefined }}>
            <th style={{ color: r === cu ? "#b45309" : undefined }}>{r}</th>
            {RP_NAMES.map(c => {
              const on = DFS_EDGES.some(e => e[0] === r && e[1] === c);
              const hi = r === cu && c === cv;
              return <td key={c} style={{ padding: "4px 8px", background: hi ? "#bbf7d0" : undefined, fontWeight: on ? 800 : 400, color: on ? "var(--fg)" : "var(--muted)" }}>{on ? 1 : 0}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RpLists({ cur, curEdge }) {
  const [cu, cv] = curEdge ? curEdge.split("-") : [null, null];
  return (
    <table className="tab" style={{ fontSize: 14, width: "auto" }}>
      <tbody>
        {RP_NAMES.map(r => (
          <tr key={r} style={{ background: r === cur ? "#fef3c7" : undefined }}>
            <th style={{ padding: "4px 8px", color: r === cu ? "#b45309" : undefined }}>{r}</th>
            <td style={{ padding: "4px 8px" }}>
              {DFS_ADJ[r].length === 0 ? <span className="muted">tom</span> : DFS_ADJ[r].map(v => (
                <span key={v} style={{ display: "inline-block", minWidth: 24, textAlign: "center", margin: "0 3px", padding: "2px 6px", borderRadius: 6, border: "2px solid var(--muted)", background: (r === cu && v === cv) ? "#bbf7d0" : "var(--surface)", fontWeight: 800 }}>{v}</span>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SimRepr() {
  return (
    <AlgoPlayer fit title="Samme graf: tegning, nabomatrise og nabolister" steps={RP_STEPS} codeLines={RP_CODE} legend={GR_LEG_STATE}
      render={st => (
        <div>
          <GraphBoard nodes={DFS_NODES} edges={DFS_EDGES} directed state={{}} tags={{}} tree={[]} cur={st.cur} curEdge={st.curEdge} h={220} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 6 }}>
            <div><b className="small">Nabomatrise A</b><RpMatrix cur={st.cur} curEdge={st.curEdge} /></div>
            <div><b className="small">Nabolister Adj</b><RpLists cur={st.cur} curEdge={st.curEdge} /></div>
          </div>
        </div>
      )} />
  );
}

