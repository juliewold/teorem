// Figurene til begrepene i korteste vei fra alle til alle. Forelesning 11 og pensumoppsummeringen bruker de samme.
import { FLOYD_EXAMPLE } from "../algoritmer/floyd-warshall/eksempler";
import { MATRIX_COLORS } from "./farger";
import { MatrixFigure, NumberedGraph } from "./Figur";
import type { LabelOptions, Layout } from "./markering";
import { weightMatrix } from "./matriser";

// The graph beside W is smaller, and two of its labels need other places.
const SMALL_LAYOUT: Layout = Object.fromEntries(Object.entries(FLOYD_EXAMPLE.layout).map(([node, [x, y]]) => [node, [x * 0.75 - 37, y * 0.75]]));
const SMALL_LABELS: LabelOptions = { ...FLOYD_EXAMPLE.labels, "1-3": { side: 1, t: 0.45 }, "4-3": { side: 1, t: 0.6 } };

/** The graph and its weights W: 0 on the diagonal, and ∞ where there is no edge. */
export function WeightMatrixFigure() {
  const { n, edges } = FLOYD_EXAMPLE;
  const every = (color: string) => Object.fromEntries(Array.from({ length: n }, (_, index) => [index + 1, [color]]));
  return (
    <svg viewBox="0 0 600 236" width={600} height={236} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Graf og vektmatrisen W">
      <NumberedGraph id="gm" W={370} H={236} nodes={SMALL_LAYOUT} edges={edges} curved={{ "4-1": 150 }} labelOpts={SMALL_LABELS} />
      <MatrixFigure M={weightMatrix(n, edges)} n={n} x0={380} y0={20} title="W" cell={34} rowRole={every(MATRIX_COLORS.i)} colRole={every(MATRIX_COLORS.j)} />
    </svg>
  );
}
