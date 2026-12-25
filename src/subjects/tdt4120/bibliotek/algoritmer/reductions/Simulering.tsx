import { StepCounters } from "../../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { ReductionFigure } from "./Figur";
import { K, REDUCTION_STEPS, type ReductionStep } from "./steg";

function Values({ step: { S } }: { step: ReductionStep }) {
  return (
    <div className="step-player-values">
      <div><span style={{ color: "var(--v-k)" }}>k</span> = {K}</div>
      <div><span style={{ color: "var(--v-key)" }}>S</span> = {S.length ? `{${S.join(", ")}}` : "–"}</div>
    </div>
  );
}

export function ReductionSimulation() {
  return (
    <StepPlayer
      title="Reduksjon: INDEPENDENT-SET → CLIQUE"
      steps={REDUCTION_STEPS}
      figure={step => <ReductionFigure step={step} />}
      variables={step => <Values step={step} />}
      explanation={step => ({ heading: step.eq, text: step.txt })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
