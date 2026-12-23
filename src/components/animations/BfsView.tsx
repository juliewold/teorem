import "./animations.css";
import { traversalGraph, traversalPositions } from "../../data/exampleGraphs";
import { GraphCanvas, type GraphEdge, type GraphNode } from "./graphCanvas";
import { bfsFrames as frames } from "./bfs";
import { AnimationCaption, StablePreviewSize } from "./StablePreviewSize";

const nodes = Object.keys(traversalGraph);
const show = (value: number) => (value === Infinity ? "∞" : String(value));
const queueText = (queue: string[]) => `Kø: ${queue.length ? queue.join(", ") : "tom"}`;
const queueTexts = frames.map(frame => queueText(frame.queue));
const captions = frames.map(frame => frame.caption);

/** Breadth-first search on the example graph from the lectures, drawn for one step of the algorithm. */
export function BfsView({ step }: { step: number }) {
  const frame = frames[Math.min(step, frames.length - 1)];
  const edges = nodes.flatMap(u => traversalGraph[u].map((v): GraphEdge => ({
    from: u, to: v,
    tone: frame.edge?.[0] === u && frame.edge[1] === v ? "active" : frame.pi[v] === u ? "tree" : "plain",
  })));
  return <div className="lp-anim">
    <GraphCanvas at={traversalPositions} label="Bredde-først-søk på eksempelgrafen" edges={edges} nodes={nodes.map((u): GraphNode => ({
      id: u, tone: frame.color[u], current: frame.current === u, text: `d = ${show(frame.d[u])}`, textBelow: u === "8",
    }))} />
    <StablePreviewSize alternatives={queueTexts.map(text => <p className="lp-anim-queue">{text}</p>)}>
      <p className="lp-anim-queue">{queueText(frame.queue)}</p>
    </StablePreviewSize>
    <AnimationCaption caption={frame.caption} alternatives={captions} />
  </div>;
}
