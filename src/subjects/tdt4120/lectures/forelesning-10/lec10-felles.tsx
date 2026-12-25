// @ts-nocheck
// Forelesning 10: RELAX, Bellman-Ford, DAG-Shortest-Paths og PRINT-PATH i den felles avspilleren. Dijkstra ligger i fagbiblioteket.
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { EXPLANATION_COLORS, PATH_CODE_VARS, PATH_COLORS } from "../../bibliotek/korteste-vei/farger";
import { EstimateTable, VariablePanel } from "../../bibliotek/korteste-vei/Paneler";
import { markedText } from "../../bibliotek/korteste-vei/tekst";

// steps: [{ line, phase, roundStart, banner, what, why, vars: [[navn, verdi]] }]. figure(st) returnerer SVG for steget.
export function Sim10({ steps, code, title, macTitle, figure, extra, nodeIds }) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      rounds={{ startsAt: st => st.roundStart }}
      phase={st => st.phase}
      figure={figure}
      besideFigure={st => <EstimateTable nodes={nodeIds} d={st.f.d} pi={st.f.pi} marked={[st.f.u, st.f.v]} />}
      belowFigure={extra}
      code={st => <PseudocodeWindow lines={code} active={st.line} title={macTitle} colors={PATH_COLORS} colorVars={PATH_CODE_VARS} />}
      variables={st => <VariablePanel vars={st.vars} />}
      explanation={st => ({
        heading: markedText(st.banner, EXPLANATION_COLORS),
        text: markedText(st.what, EXPLANATION_COLORS),
        extra: st.why && <div className="step-player-note">{markedText(st.why, EXPLANATION_COLORS)}</div>,
        finished: st === steps.at(-1),
      })}
    />
  );
}
