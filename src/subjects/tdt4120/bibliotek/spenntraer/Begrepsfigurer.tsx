import { EXAMPLE_NODES, withTree, type Pair } from "./eksempelgraf";
import { WeightedGraphFigure } from "./GrafFigur";
import { stepText } from "./tekst";

/** The example graph, a spanning tree in it, and the minimum spanning tree. */
export function SpanningTreeExamples() {
  const T1: Pair[] = [["A", "B"], ["B", "D"], ["A", "C"], ["D", "E"]];
  const T2: Pair[] = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"]];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={withTree([])} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Grafen: 5 noder og 7 kanter")}</div>
      </div>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={withTree(T1)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Et spenntre: 4 kanter, vekt 2 + 5 + 6 + 7 = 20")}</div>
      </div>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={withTree(T2)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Minimalt spenntre: vekt 2 + 3 + 4 + 7 = 16")}</div>
      </div>
    </div>
  );
}
