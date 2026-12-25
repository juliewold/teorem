import { MATRIX_COLORS } from "../../korteste-vei-alle-par/farger";
import { MatrixFigure, NumberedGraph } from "../../korteste-vei-alle-par/Figur";
import { comparisonMarks, FIGURE } from "../../korteste-vei-alle-par/markering";
import { TRANSITIVE_EXAMPLE } from "./eksempler";
import type { ClosureStep } from "./kjoring";

/** The graph above T. The ways that are combined have the colour of t, as do the cells they are read from. */
export function TransitiveFigure({ step: { compared, T } }: { step: ClosureStep }) {
  const { n, edges, layout, curved } = TRANSITIVE_EXAMPLE;
  // t_ij is shown as it was before the cell was computed.
  const marks = compared && comparisonMarks(TRANSITIVE_EXAMPLE, compared,
    (from, to) => (from === compared.i && to === compared.j ? compared.old : T[from][to]) === 1, "t");
  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} width={FIGURE.width} height={FIGURE.height} role="img" aria-label="Graf og matrise for transitiv lukning">
      <NumberedGraph id="tcg" W={560} H={270} nodes={layout} edges={edges} arcs={marks?.arcs} roles={marks?.roles} curved={curved} noLabels />
      <MatrixFigure {...marks?.cells} M={T} n={n} x0={178} y0={296} title="T" titleColor={MATRIX_COLORS.t} cell={34} upd={compared?.updated ? [compared.i, compared.j] : null} neg={false} oneColor={MATRIX_COLORS.t} usedColor={MATRIX_COLORS.t} updColor="color-mix(in srgb, var(--c11-t) 22%, var(--surface))" okAll={!compared} />
    </svg>
  );
}
