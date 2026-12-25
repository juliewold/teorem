import { ColouredGraph } from "../../np-kompletthet/FargetGraf";
import { NODE_COLOURS, pageColour } from "../../np-kompletthet/farger";
import { SIX_NODES } from "../../np-kompletthet/grafkanter";
import { HAM_CYCLE, HAM_GRAPH } from "./eksempler";

/** A Hamiltonian cycle, a cycle that misses nodes, and a Hamiltonian path. */
export function CycleComparison() {
  const panels = [
    { t: "Hamiltonsykel", note: "alle 6 noder, og tilbake til start", edges: HAM_CYCLE, col: NODE_COLOURS.ok, tekst: pageColour("ok"), dash: false },
    { t: "Sykel, ikke Hamilton", note: "bare 1, 4 og 5. Nodene 2, 3 og 6 mangler", edges: ["1|4", "4|5", "1|5"], col: NODE_COLOURS.bad, tekst: pageColour("bad"), dash: false },
    { t: "Hamiltonsti", note: "alle noder, men ingen kant tilbake til start", edges: ["3|4", "4|6", "2|6", "2|5", "1|5"], col: NODE_COLOURS.slate, tekst: pageColour("n"), dash: true }
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
      {panels.map((p, i) => {
        const he: Record<string, string> = {};
        p.edges.forEach(k => { he[k] = p.col; });
        const hi: Record<string, string> = {};
        p.edges.forEach(k => { const [a, b] = k.split("|"); hi[a] = p.col; hi[b] = p.col; });
        return (
          <div key={i} style={{ width: 200, textAlign: "center" }}>
            <div className="small" style={{ fontWeight: 600, color: p.tekst }}>{p.t}</div>
            <ColouredGraph nodes={SIX_NODES} edges={HAM_GRAPH} hi={hi} he={he} stiplet={p.dash ? p.edges : []} w={300} h={250} />
            <div className="small muted">{p.note}</div>
          </div>
        );
      })}
    </div>
  );
}
