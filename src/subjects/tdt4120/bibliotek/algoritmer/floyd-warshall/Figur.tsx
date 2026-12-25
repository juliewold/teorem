import { MATRIX_COLORS } from "../../korteste-vei-alle-par/farger";
import { MatrixFigure, NumberedGraph } from "../../korteste-vei-alle-par/Figur";
import { comparisonMarks, FIGURE } from "../../korteste-vei-alle-par/markering";
import { FLOYD_EXAMPLE } from "./eksempler";
import type { FloydStep } from "./kjoring";

/** The graph above D and Π. The ways that are compared are green, as are the cells they are read from. */
export function FloydFigure({ step: { compared, D, Pi } }: { step: FloydStep }) {
  const { n, edges, layout, curved, labels } = FLOYD_EXAMPLE;
  // d_ij is shown as it was before the comparison.
  const marks = compared && comparisonMarks(FLOYD_EXAMPLE, compared,
    (from, to) => (from === compared.i && to === compared.j ? compared.old : D[from][to]) < Infinity, "d");
  const shared = { ...marks?.cells, n, y0: 296, cell: 34, upd: compared?.updated ? [compared.i, compared.j] as const : null, okAll: !compared };
  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} width={FIGURE.width} height={FIGURE.height} role="img" aria-label="Graf og matriser for Floyd-Warshall">
      <NumberedGraph id="fwg" W={560} H={270} nodes={layout} edges={edges} arcs={marks?.arcs} roles={marks?.roles} curved={curved} labelOpts={labels} />
      <MatrixFigure {...shared} M={D} x0={0} title="D" titleColor={MATRIX_COLORS.d} />
      <MatrixFigure {...shared} M={Pi} x0={300} title="Π" titleColor={MATRIX_COLORS.pi} used={compared ? [[compared.k, compared.j]] : []} usedColor={MATRIX_COLORS.pi} updColor="color-mix(in srgb, var(--c11-pi) 22%, var(--surface))" />
    </svg>
  );
}
