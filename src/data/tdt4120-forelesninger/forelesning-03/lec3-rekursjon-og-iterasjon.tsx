import * as React from "react";

// Interaktiv kallstakk for F(3) i forelesning 3. Programlogikken ligger her. Teksten rundt ligger i notatet i databasen.
const STACK_STEPS = [
  ["Kall F(3)", "–", "Ingen returverdi ennå"],
  ["Kall F(2)", "3", "3 venter på å gange med returverdien"],
  ["Kall F(1)", "3, 2", "2 venter på å gange med returverdien"],
  ["Treff grunntilfellet", "3, 2", "F(1) returnerer 1"],
  ["Ta av rammen for 2", "3", "2 · 1 = 2"],
  ["Ta av rammen for 3", "–", "3 · 2 = 6"],
];

export function StakkSimulering() {
  const [step, setStep] = React.useState(0);
  const [action, stack, result] = STACK_STEPS[step];
  return (
    <>
      <table className="tab">
        <thead><tr><th>Handling for F(3)</th><th>Stakk fra bunn til topp</th><th>Resultat</th></tr></thead>
        <tbody><tr><td>{action}</td><td>{stack}</td><td>{result}</td></tr></tbody>
      </table>
      <div aria-label="Steg i kallstakken">
        <button type="button" className="navbtn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Forrige</button>{" "}
        <span aria-live="polite">Steg {step + 1} av {STACK_STEPS.length}</span>{" "}
        <button type="button" className="navbtn" disabled={step === STACK_STEPS.length - 1} onClick={() => setStep(step + 1)}>Neste →</button>
      </div>
    </>
  );
}
