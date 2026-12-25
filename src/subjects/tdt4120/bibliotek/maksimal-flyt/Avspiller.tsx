import type { ReactNode } from "react";
import { medNotasjon } from "../../../../components/lesson/notation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { roleColour, type FlowRole } from "./farger";
import { FlowCode } from "./Kodevindu";
import { GAP, PANEL } from "./tegning";
import { flowText } from "./tekst";

export type FlowVariable = readonly [name: string, value: string | number, role: FlowRole];
/** What a step says. The heading and the text can have markup for roles and nodes. */
export type FlowStep = { lines?: string[]; phase?: string; startsRound?: boolean; vars: readonly FlowVariable[]; heading: string; text: string };

function FlowVariables({ vars }: { vars: readonly FlowVariable[] }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignItems: "center" }}>
      {vars.map(([name, value, role]) => (
        <span key={name} style={{ display: "inline-flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: roleColour(role) }}>{medNotasjon(name)}</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: roleColour(role), fontVariantNumeric: "tabular-nums" }}>{value}</span>
        </span>
      ))}
    </div>
  );
}

// Avspilleren skriver «Ferdig!» i grønt, men her er grønn restkapasitet. Derfor har maksimal flyt sin egen, i tekstfargen.
const finished = <span style={{ marginRight: 8 }}>✓ Ferdig!</span>;

type Props<S extends FlowStep> = { title: string; steps: readonly S[]; panels: 1 | 2; code?: readonly CodeLine[]; codeTitle?: string; figure: (step: S) => ReactNode };
/** The simulations of maximum flow. `panels` is the number of networks side by side in the figure. */
export function FlowPlayer<S extends FlowStep>({ title, steps, panels, code, codeTitle, figure }: Props<S>) {
  const size = panels === 2 ? { w: 2 * PANEL.width + GAP, h: PANEL.height + 6, maxScale: 1.2 } : { w: PANEL.width + 20, h: PANEL.height + 10, maxScale: 1.9 };
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="wide"
      rounds={{ startsAt: step => Boolean(step.startsRound) }}
      phase={steps.some(step => step.phase) ? step => step.phase : undefined}
      figure={step => <FitFig {...size}>{figure(step)}</FitFig>}
      code={code && (step => <FlowCode lines={code} active={step.lines} title={codeTitle} fontSize={14} />)}
      variables={step => <FlowVariables vars={step.vars} />}
      explanation={step => ({ heading: <>{step === steps.at(-1) && finished}{flowText(step.heading)}</>, text: flowText(step.text) })}
    />
  );
}
