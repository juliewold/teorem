// Figurene til begrepene i korteste vei fra én node. Forelesning 10 og pensumoppsummeringen bruker de samme.
import type { ReactNode } from "react";
import { DIJKSTRA_EXAMPLE } from "../algoritmer/dijkstra/eksempler";
import { runDijkstra } from "../algoritmer/dijkstra/kjoring";
import { pathText } from "./formler";
import { GraphFigure, ShortestPathFigure } from "./GrafFigur";
import { markedText } from "./tekst";

/** A figure with a title above it. It fills the width up to 600 px. */
export function FigureBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure style={{ margin: "10px auto", maxWidth: 600, minWidth: 0, width: "100%" }}>
      <figcaption style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{markedText(title)}</figcaption>
      {children}
    </figure>
  );
}

/** s → b → a → t gives 2 + 1 + 5 = 8, and s → a → t gives 4 + 5 = 9. The fastest way does not have the fewest edges. */
export function FastestWayFigure() {
  return (
    <FigureBox title="Raskeste vei fra s til t. Den tykke veien har lavest total vekt, 2 + 1 + 5 = 8.">
      <GraphFigure W={340} H={270} showD={false} showPi={false}
        nodes={[{ id: "s", x: 50, y: 135, st: "b" }, { id: "a", x: 175, y: 45 }, { id: "b", x: 175, y: 225 }, { id: "t", x: 300, y: 135 }]}
        edges={[{ u: "s", v: "a", w: 4 }, { u: "s", v: "b", w: 2, kind: "cur" }, { u: "b", v: "a", w: 1, kind: "cur" }, { u: "a", v: "t", w: 5, kind: "cur" }, { u: "b", v: "t", w: 9 }]} />
      <div className="small" style={{ textAlign: "center", marginTop: 4 }}>{pathText("s → a → t: 4 + 5 = 9 · s → b → a → t: 2 + 1 + 5 = 8")}</div>
    </FigureBox>
  );
}

/** A negative cycle that can be reached from s, and one that cannot. */
export function NegativeCyclesFigure() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
      <FigureBox title="Nåbar: s → a → b → a gir en sykel med vekt 3 − 4 = −1">
        <GraphFigure W={300} H={230} showD={false} showPi={false}
          nodes={[{ id: "s", x: 50, y: 110, st: "b" }, { id: "a", x: 150, y: 50 }, { id: "b", x: 150, y: 170 }]}
          edges={[{ u: "s", v: "a", w: 2 }, { u: "a", v: "b", w: 3 }, { u: "b", v: "a", w: -4 }]} />
        <div className="small" style={{ textAlign: "center" }}>{pathText("Korteste vei til a og b er −∞. Bellman-Ford svarer FALSE.")}</div>
      </FigureBox>
      <FigureBox title="Ikke nåbar: sykelen c ↔ d kan ikke nås fra s">
        <GraphFigure W={300} H={230} showD={false} showPi={false}
          nodes={[{ id: "s", x: 50, y: 110, st: "b" }, { id: "a", x: 150, y: 60 }, { id: "c", x: 60, y: 200 }, { id: "d", x: 170, y: 200 }]}
          edges={[{ u: "s", v: "a", w: 2 }, { u: "c", v: "d", w: 3 }, { u: "d", v: "c", w: -4 }]} />
        <div className="small" style={{ textAlign: "center" }}>{pathText("Sykelen skaper ingen problemer. Bellman-Ford svarer TRUE.")}</div>
      </FigureBox>
    </div>
  );
}

/** The predecessor edges of every node, after Dijkstra. */
export function ShortestPathTreeFigure() {
  const { graph, source } = DIJKSTRA_EXAMPLE;
  const { d, pi } = runDijkstra(graph, source).at(-1)!;
  return (
    <FigureBox title="Korteste-vei-tre fra s på graf C. De brune kantene viser forgjengerne. Tallet er d, avstanden fra s.">
      <ShortestPathFigure graph={graph} d={d} pi={pi} finished={graph.V} showPi={false} />
    </FigureBox>
  );
}

/** In a DAG, v.d is the minimum over the edges into v. */
export function MinimumFigure() {
  return (
    <FigureBox title="Den tykke kanten gir minimum.">
      <GraphFigure W={340} H={270} showPi={false}
        nodes={[{ id: "u1", x: 50, y: 45, st: "g", d: 2 }, { id: "u2", x: 50, y: 135, st: "g", d: 4 }, { id: "u3", x: 50, y: 225, st: "g", d: 3 }, { id: "v", x: 260, y: 135, d: "∞" }]}
        edges={[{ u: "u1", v: "v", w: 5 }, { u: "u2", v: "v", w: 1, kind: "cur" }, { u: "u3", v: "v", w: 4 }]} />
      <table className="tab" style={{ marginTop: 4 }}>
        <thead><tr><th>Kant</th><th>u.d + w(u,v)</th><th></th></tr></thead>
        <tbody>
          <tr><td>u1 → v</td><td>2 + 5 = 7</td><td></td></tr>
          <tr><td><b>u2 → v</b></td><td><b>4 + 1 = 5</b></td><td><b>minst</b></td></tr>
          <tr><td>u3 → v</td><td>3 + 4 = 7</td><td></td></tr>
        </tbody>
      </table>
    </FigureBox>
  );
}
