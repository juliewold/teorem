import { SpanningTreePlayer } from "../../spenntraer/Avspiller";
import { EXAMPLE_GRAPH, EXAMPLE_NODES } from "../../spenntraer/eksempelgraf";
import { COMPONENT_COLOURS, EDGE_COLOURS, MARK_COLOURS } from "../../spenntraer/farger";
import { WeightedGraphFigure } from "../../spenntraer/GrafFigur";
import { ForestFigure, ForestValues } from "../../spenntraer/SkogFigur";
import { KRUSKAL_CODE } from "./pseudokode";
import { kruskalSteps, type EdgeStates, type KruskalStep } from "./steg";

const { nodes, edges: EDGES } = EXAMPLE_GRAPH;
const STEPS = kruskalSteps(EXAMPLE_GRAPH);

/** Nodes in the same set have the same colour. A node alone in its set has none. */
function KruskalFigure({ rootOf, edges, edge, action }: KruskalStep) {
  return <WeightedGraphFigure W={340} H={280}
    nodes={EXAMPLE_NODES.map(node => {
      const root = rootOf[node.id];
      const colour = nodes.filter(x => rootOf[x] === root).length > 1 ? COMPONENT_COLOURS[nodes.indexOf(root) % COMPONENT_COLOURS.length] : undefined;
      return { ...node, fill: colour, stroke: colour, ring: action === "check" && edge?.includes(node.id) ? MARK_COLOURS.u : undefined };
    })}
    edges={EDGES.map(([u, v, w]) => ({ u, v, w, kind: edges[u + v] }))} />;
}

function SortedEdges({ edges }: { edges: EdgeStates }) {
  return (
    <div style={{ marginTop: 4 }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Kantene sortert etter vekt</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {Object.entries(edges).map(([edge, kind]) => {
          // Samme kantfarge som i figuren. Gul kant (vurderes) har mørk tekst, slik at den er lesbar i begge moduser.
          const colour = EDGE_COLOURS[kind];
          const text = kind === "cur" ? "#78350f" : kind === "plain" ? "var(--muted)" : colour;
          return (
            <span key={edge} style={{ border: "2px solid " + colour, borderRadius: 999, padding: "3px 10px", fontWeight: 600, fontSize: 14, color: text, background: kind === "cur" ? "#fef3c7" : "var(--surface)", textDecoration: kind === "rej" ? "line-through" : "none", whiteSpace: "nowrap" }}>{edge} = {EDGES.find(([u, v]) => u + v === edge)![2]}</span>
          );
        })}
      </div>
    </div>
  );
}

export function KruskalSimulation() {
  return (
    <SpanningTreePlayer
      title="MST-Kruskal på den vektede grafen A–E"
      codeTitle="MST-Kruskal(G, w)"
      steps={STEPS}
      code={KRUSKAL_CODE}
      figure={step => <KruskalFigure {...step} />}
      nodeValues={step => <ForestValues {...step.forest} />}
      extra={step => <>
        {step.action !== "prepare" && <SortedEdges edges={step.edges} />}
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>Skogen: hvilke noder som er i samme tre</div>
          <ForestFigure {...step.forest} />
        </div>
      </>}
    />
  );
}
