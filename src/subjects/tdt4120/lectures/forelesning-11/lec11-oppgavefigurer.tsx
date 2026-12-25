// Forelesning 11: figurene i eksamensoppgavene, gjenskapt med samme tall og kanter som i oppgaven.
// Tallene er lest av figurene i oppgavene (2016 des. figur 3, 2017 aug. figur 4, 2017 des. figur 1).
import { MatrixFigure, NumberedGraph } from "../../bibliotek/korteste-vei-alle-par/Figur";
import type { Layout } from "../../bibliotek/korteste-vei-alle-par/markering";

const N = null;
const INF = Infinity;

// 2016 des., figur 3: D(2) og Π(2) under Floyd-Warshall.
const D2_2016 = [[0, 0, 0, 0, 0], [0, 0, 3, INF, 7], [0, INF, 0, INF, 4], [0, 1, 2, 0, 6], [0, INF, INF, -1, 0]];
const P2_2016 = [[0, 0, 0, 0, 0], [0, N, 1, N, 2], [0, N, N, N, 2], [0, 3, 3, N, 2], [0, N, N, 4, N]];

export function OppgFigD2Pi16() {
  return (
    <svg viewBox="0 0 560 220" style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="D(2) og Π(2) fra 2016 des. figur 3">
      <MatrixFigure M={D2_2016} n={4} x0={0} y0={30} title="D(2)" cell={40} />
      <MatrixFigure M={P2_2016} n={4} x0={290} y0={30} title="Π(2)" cell={40} />
    </svg>
  );
}

// 2017 aug., figur 4: D(3) og Π(3) under Floyd-Warshall.
const D3_2017 = [[0, 0, 0, 0, 0], [0, 0, -3, 5, -1], [0, INF, 0, INF, 2], [0, INF, -8, 0, -6], [0, INF, -5, 3, -3]];
const P3_2017 = [[0, 0, 0, 0, 0], [0, N, 3, 1, 2], [0, N, N, N, 2], [0, N, 3, N, 2], [0, N, 3, 4, 2]];

export function OppgFigD3Pi17() {
  return (
    <svg viewBox="0 0 560 220" style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="D(3) og Π(3) fra 2017 aug. figur 4">
      <MatrixFigure M={D3_2017} n={4} x0={0} y0={30} title="D(3)" cell={40} />
      <MatrixFigure M={P3_2017} n={4} x0={290} y0={30} title="Π(3)" cell={40} />
    </svg>
  );
}

// 2017 des., figur 1: T(3), den rettede grafen med kantene 6→1, 6→2, 1→2, 5→4, 4→1, 4→2 og 4→3.
const T3_POS: Layout = { 1: [260, 40], 6: [60, 90], 2: [460, 90], 5: [60, 220], 4: [260, 220], 3: [460, 220] };
const T3_EDGES = [[6, 1], [6, 2], [1, 2], [5, 4], [4, 1], [4, 2], [4, 3]];

export function OppgFigT3() {
  const arcs = T3_EDGES.map(([u, v]) => ({ from: u, to: v, color: "var(--fg)" }));
  return (
    <svg viewBox="0 0 520 260" style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Figur 1 fra 2017 des.: T(3)">
      <NumberedGraph id="t3" W={520} H={260} nodes={T3_POS} arcs={arcs} />
    </svg>
  );
}
