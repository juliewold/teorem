import { MATRIX_COLORS } from "../../korteste-vei-alle-par/farger";
import { MatrixFigure, NumberedGraph } from "../../korteste-vei-alle-par/Figur";
import { bendOf, FIGURE, ROLES } from "../../korteste-vei-alle-par/markering";
import type { Matrix } from "../../korteste-vei-alle-par/matriser";
import { FLOYD_EXAMPLE } from "../floyd-warshall/eksempler";
import type { PrintAllPairsStep } from "./kjoring";

const text = { fontSize: 15, fontWeight: 600, style: { fill: "var(--fg)" } };

/** The path so far in the graph, above Π, the calls that have not returned and the output. */
export function PrintAllPairsFigure({ step: { i, j, calls, path, output }, Pi }: { step: PrintAllPairsStep; Pi: Matrix<number | null> }) {
  const { n, edges, layout, curved } = FLOYD_EXAMPLE;
  const arcs = path.map(([from, to]) => ({ from, to, color: MATRIX_COLORS.pi, bend: bendOf(curved, from, to), marker: "pi" }));
  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} width={FIGURE.width} height={FIGURE.height} role="img" aria-label="Grafen, forgjengermatrisen Π og utskriften">
      <NumberedGraph id="prg" W={560} H={270} nodes={layout} edges={edges} arcs={arcs} roles={{ [i]: [ROLES.i], [j]: [ROLES.j] }} curved={curved} noLabels />
      <MatrixFigure M={Pi} n={n} y0={296} title="Π" titleColor={MATRIX_COLORS.pi} cell={34} cur={{ i, j }} used={calls.slice(0, -1)} rowRole={{ [i]: [MATRIX_COLORS.i] }} colRole={{ [j]: [MATRIX_COLORS.j] }} usedColor={MATRIX_COLORS.pi} />
      <text x={300} y={312} {...text}>Kallstakken</text>
      {calls.map(([from, to], depth) => {
        const current = depth === calls.length - 1;
        return <text key={depth} x={300} y={336 + depth * 22} fontSize={15} fontWeight={current ? 600 : 400} style={{ fill: current ? "var(--fg)" : "var(--muted)" }}>{`Print(Π, ${from}, ${to})`}</text>;
      })}
      <text x={300} y={448} {...text}>Utskrift</text>
      {output.map((node, index) => (
        <g key={index} transform={`translate(${300 + index * 48},462)`}>
          <rect x={0} y={0} width={38} height={38} rx={19} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />
          <text x={19} y={26} textAnchor="middle" fontSize={18} fontWeight={600} style={{ fill: "var(--fg)" }}>{node}</text>
        </g>
      ))}
    </svg>
  );
}
