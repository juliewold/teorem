import { useMemo } from "react";
import type { AnimationViewProps } from ".";
import { shortestPathEdges, shortestPathNodes, shortestPathPositions, traversalGraph, traversalPositions } from "../../data/curriculum/lessons/exampleGraphs";
import { AlgorithmLayout, GraphCanvas, type GraphEdge, type GraphNode } from "./graphCanvas";
import { traceBfs } from "./bfs";
import { StablePreviewSize } from "./StablePreviewSize";
import { traceDijkstra, type DijkstraFrame } from "./dijkstra";

// Views for breadth-first search and Dijkstra's algorithm, used on the home page. Each one draws the frame for the
// current step: the graph with the state of its nodes and edges, the variables, and the pseudocode.

const show = (value: number) => (value === Infinity ? "∞" : String(value));
const same = (edge: [string, string] | null, u: string, v: string) => edge !== null && edge[0] === u && edge[1] === v;

export function BfsView({ block, step }: AnimationViewProps) {
  const frames = useMemo(() => traceBfs(), []);
  const frame = frames[Math.min(step, frames.length - 1)];
  const nodes = Object.keys(traversalGraph);
  const edges = nodes.flatMap(u => traversalGraph[u].map((v): GraphEdge => ({
    from: u, to: v, tone: same(frame.edge, u, v) ? "active" : frame.pi[v] === u ? "tree" : "plain",
  })));
  return <AlgorithmLayout block={block} line={frame.line} caption={frame.caption}>
    <GraphCanvas at={traversalPositions} label="BFS på eksempelgrafen" edges={edges} nodes={nodes.map((u): GraphNode => ({
      id: u, tone: frame.current === u ? "current" : frame.color[u], text: `d = ${show(frame.d[u])}`,
    }))} />
    <div className="lp-anim-vars" aria-live="off">
      <span>u = {frame.current ?? "–"}</span>
      <span className="is-key">Kø Q = ⟨{frame.queue.join(", ")}⟩</span>
    </div>
  </AlgorithmLayout>;
}

function renderDijkstraVariables(frame: DijkstraFrame) {
  const open = shortestPathNodes.filter(node => !frame.done.includes(node));
  return <div className="lp-anim-vars" aria-live="off">
    <span className="is-key">S = {"{"}{frame.done.join(", ")}{"}"}</span>
    <span>Q = {"{"}{open.join(", ")}{"}"}</span>
  </div>;
}

export function DijkstraView({ block, step, stableLayout = false }: AnimationViewProps & { stableLayout?: boolean }) {
  const frames = useMemo(() => traceDijkstra(), []);
  const sizes = useMemo(() => stableLayout ? { variables: frames.map(renderDijkstraVariables), captions: frames.map(item => item.caption) } : null, [frames, stableLayout]);
  const frame = frames[Math.min(step, frames.length - 1)];
  const nodes = shortestPathNodes;
  const edges = shortestPathEdges.map(([a, b, w]): GraphEdge => ({
    from: a, to: b, weight: w,
    tone: same(frame.edge, a, b) ? "active" : frame.pi[b] === a ? "tree" : "plain",
  }));
  return <AlgorithmLayout block={block} line={frame.line} caption={frame.caption} captionAlternatives={sizes?.captions}>
    <GraphCanvas at={shortestPathPositions} label="Dijkstra på eksempelgrafen" edges={edges} nodes={nodes.map((v): GraphNode => ({
      id: v,
      tone: frame.current === v ? "current" : frame.done.includes(v) ? "black" : frame.d[v] < Infinity ? "gray" : "white",
      text: `d = ${show(frame.d[v])}`,
    }))} />
    <table className="lp-anim-table" aria-label="Estimater v.d">
      <thead><tr><th scope="col">Node</th>{nodes.map(v => <th key={v} scope="col">{v}</th>)}</tr></thead>
      <tbody><tr>
        <th scope="row">v.d</th>
        {nodes.map(v => <td key={v} className={frame.lowered && frame.edge?.[1] === v ? "is-changed" : undefined}>{show(frame.d[v])}</td>)}
      </tr></tbody>
    </table>
    {sizes ? <StablePreviewSize alternatives={sizes.variables}>
      {renderDijkstraVariables(frame)}
    </StablePreviewSize> : renderDijkstraVariables(frame)}
  </AlgorithmLayout>;
}
