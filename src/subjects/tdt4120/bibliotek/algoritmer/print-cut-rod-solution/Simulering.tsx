import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { LENGTH_COLOURS } from "../../dynamisk-programmering/farger";
import { EXAMPLE_PRICES, ROD_VARIABLES, solveRod } from "../../dynamisk-programmering/stavkapping";
import { RodTables } from "../../dynamisk-programmering/Stavtabeller";
import { ROD_TABLES } from "../../dynamisk-programmering/stavtabellmaal";
import { PRINT_CUT_ROD_CODE } from "./pseudokode";
import { printCutRodSteps, type PrintCutRodStep } from "./steg";

const STEPS = printCutRodSteps(EXAMPLE_PRICES);
const { r, s } = solveRod(EXAMPLE_PRICES);

function PrintCutRodFigure({ pieces, n, reading }: PrintCutRodStep) {
  const { left, size, second } = ROD_TABLES, muted = { fontSize: 16, fontWeight: 600, fill: "var(--muted)" };
  const cells = s.map((piece, k) => (k === 0 ? { text: "" } : { text: piece, colour: LENGTH_COLOURS[piece], tinted: true, current: reading && k === n }));
  return (
    <RodTables r={r} name="s" cells={cells}>
      <text x={left} y={second + size + 34} style={muted}>n = {n}</text>
      <text x={360} y={300} style={{ fontSize: 18, fontWeight: 600, fill: "var(--fg)" }}>Utskrift: {pieces.map(piece => `${piece} cm`).join(" + ") || "–"}</text>
      {pieces.length > 0 && <text x={360} y={324} style={muted}>Til sammen {pieces.reduce((sum, piece) => sum + EXAMPLE_PRICES[piece], 0)} kr</text>}
    </RodTables>
  );
}

export function PrintCutRodSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Print-Cut-Rod-Solution: skriv ut bitene"
      codeTitle="PRINT-CUT-ROD-SOLUTION(p, n)"
      steps={STEPS}
      code={PRINT_CUT_ROD_CODE}
      meaning={ROD_VARIABLES}
      figureWidth={ROD_TABLES.width}
      figureHeight={ROD_TABLES.height}
      figure={step => <PrintCutRodFigure {...step} />}
    />
  );
}
