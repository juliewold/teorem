// The player for the NP-completeness simulations in lectures 13 and 14.
import type { ReactNode } from "react";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { ROLE_COLOURS } from "./farger";
import type { NpStep } from "./steg";
import { stepText } from "./tekst";
import { VariablePanel } from "./Variabelpanel";

/** The answer to a test: green for yes and red for no. */
function YesNo({ q, ans }: { q: string; ans: string }) {
  const ja = ans === "Ja";
  const col = ja ? ROLE_COLOURS.ok.c : ROLE_COLOURS.bad.c;
  const bg = ja ? ROLE_COLOURS.ok.bg : ROLE_COLOURS.bad.bg;
  return (
    <div role="status" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "6px 10px", borderRadius: 10, border: "2px solid " + col, background: bg, marginTop: 8, boxSizing: "border-box" }}>
      <span style={{ fontWeight: 600, fontSize: 15, color: "#1c1917" }}>{stepText(q)}</span>
      <span style={{ padding: "3px 14px", borderRadius: 999, background: col, color: "#fff", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}>{ja ? "Ja, sant" : "Nei, falsk"}</span>
    </div>
  );
}

/** «✓ Ferdig!» comes first in the last step, in green. */
function heading({ eq = "", final }: NpStep) {
  return <>{final && <span style={{ color: ROLE_COLOURS.ok.c }}>✓ Ferdig! </span>}{stepText(final ? eq.replace(/^Ferdig!\s*/, "") : eq)}</>;
}

export function NpPlayer<S extends NpStep>({ title, steps, render }: { title: string; steps: readonly S[]; render: (step: S) => ReactNode }) {
  const hasVariables = steps.some(step => step.vars);
  return (
    <StepPlayer
      title={title}
      steps={steps}
      figure={step => <div style={{ width: "100%" }}>{render(step)}</div>}
      variables={hasVariables ? step => <VariablePanel items={step.vars ?? []} /> : undefined}
      question={step => step.q && step.cond && <YesNo q={step.q} ans={step.cond} />}
      explanation={step => ({ heading: heading(step), text: stepText(step.txt ?? "") })}
    />
  );
}
