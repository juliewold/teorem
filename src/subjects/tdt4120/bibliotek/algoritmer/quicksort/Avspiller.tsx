import { useMemo } from "react";
import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { StepCounters } from "../../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { markedText } from "../../sortering/tekst";
import { VariablePanel } from "../../sortering/Variabelpanel";
import { ROLE_FILL, VALUES } from "./farger";
import { QuicksortFigure } from "./Figur";
import { QuicksortCode } from "./Kodevindu";
import { treeSize } from "./plassering";
import type { QuicksortStep } from "./steg";

const text = (content: string) => markedText(content, { values: VALUES, fills: ROLE_FILL, compact: true });

/** Shows Quicksort, Randomized-Quicksort, or only the partition. */
export function QuicksortPlayer({ title, steps, code, codeTitle }: { title: string; steps: readonly QuicksortStep[]; code: readonly CodeLine[]; codeTitle: string }) {
  const size = useMemo(() => treeSize(steps), [steps]);
  return (
    <StepPlayer
      title={title}
      steps={steps}
      figure={step => <div className="step-player-centered" style={{ maxWidth: size.width }}><QuicksortFigure step={step} {...size} /></div>}
      code={step => <QuicksortCode code={code} active={step.lines} title={codeTitle} />}
      variables={step => <VariablePanel vars={step.vars} fills={ROLE_FILL} />}
      explanation={step => ({ heading: text(step.heading), text: text(step.text) })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
