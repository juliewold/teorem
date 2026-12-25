import { Fragment, type ReactNode } from "react";
import { medNotasjon } from "../../../../components/lesson/notation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { MatrixVariables, type MatrixVariable } from "./Brikker";
import { MATRIX_CODE_VARS, MATRIX_COLORS } from "./farger";
import { FIGURE } from "./markering";

// Variablene i kodevinduet får variabelfarge (også med indeks, som d_ij og π_ij).
const KEYWORDS = new Set(["if", "else", "elseif", "for", "to", "return", "print", "initialize", "then", "or", "and"]);
const COLORS: Record<string, string> = { ...MATRIX_COLORS, π: MATRIX_COLORS.pi };
const VARIABLES = new Set(["i", "j", "k", "d", "w", "π", "t"]);
const styleOf = (name: string) => (VARIABLES.has(name) ? { color: COLORS[name], fontWeight: 600 } : undefined);
function colourLine(line: string) {
  return medNotasjon(line, (text, key) => (
    <Fragment key={key}>{(text.match(/[A-Za-zπ]+|\s+|[^A-Za-zπ\s]/g) || []).map((part, n) => (
      <span key={n} style={KEYWORDS.has(part) ? { fontWeight: 600, color: "#e2e8f0" } : styleOf(part)}>{part}</span>
    ))}</Fragment>
  ), styleOf);
}

type Props<S extends object> = {
  title: string;
  code: readonly CodeLine[];
  codeTitle: string;
  steps: readonly S[];
  /** The first step of each round of k. */
  startsRound?: (step: S) => boolean;
  /** The figure is drawn in the size of FIGURE. */
  figure: (step: S) => ReactNode;
  variables: (step: S) => readonly MatrixVariable[] | null;
  explain: (step: S) => { heading: ReactNode; text: ReactNode };
};

/** The simulations of shortest paths between all pairs: the graph, the matrices, the code and the explanation. */
export function MatrixPlayer<S extends { lines: readonly string[] }>({ title, code, codeTitle, steps, startsRound, figure, variables, explain }: Props<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      rounds={startsRound && { startsAt: startsRound, label: "k-runde" }}
      figure={step => <FitFig w={FIGURE.width} h={FIGURE.height} maxScale={1.1}>{figure(step)}</FitFig>}
      code={step => <PseudocodeWindow title={codeTitle} lines={code} active={step.lines} colorVars={MATRIX_CODE_VARS} colorLine={colourLine} />}
      variables={step => {
        const vars = variables(step);
        return vars && <MatrixVariables vars={vars} />;
      }}
      explanation={step => ({ ...explain(step), finished: step === steps.at(-1) })}
    />
  );
}
