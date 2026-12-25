// Avspilleren til datastrukturene.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_COLOURS, ROLE_COLOURS } from "./farger";
import type { DataStructureStep } from "./steg";
import { stepText } from "./tekst";

type DataStructurePlayerProps<S extends DataStructureStep> = {
  title: string; steps: readonly S[]; code: readonly CodeLine[]; codeTitle: string;
  figure: (step: S) => ReactNode; figureWidth: number; figureHeight: number;
};
export function DataStructurePlayer<S extends DataStructureStep>({ title, steps, code, codeTitle, figure, figureWidth, figureHeight }: DataStructurePlayerProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      figure={step => <div className="step-player-fixed-figure"><div style={{ width: figureWidth, height: figureHeight }}>{figure(step)}</div></div>}
      code={step => <PseudocodeWindow title={codeTitle} lines={code} active={step.line ? [step.line] : []} next={step.next} colors={CODE_COLOURS} fontSize={14} />}
      variables={step => (
        <div className="step-player-values">
          {step.vars.map(([name, value, role]) => <div key={name} style={{ color: ROLE_COLOURS[role] }}>{name} = {value ?? "–"}</div>)}
        </div>
      )}
      explanation={step => ({ heading: stepText(step.heading), text: stepText(step.text), extra: step.answer && <div className="small"><b>Svar: {step.answer}</b></div> })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
