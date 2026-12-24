// Rekursjon og iterasjon i forelesning 3 (appendiks G). Stakksimuleringen brukes også i notatene.
import { useState } from "react";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { rt } from "../../../../components/lesson/teachingText";

const code = (lines: string[]): CodeLine[] => lines.map((t, k) => ({ n: String(k + 1), ln: k + 1, t }));
const SUM_CODE = code(["if i > n", "  return s", "return Sum(i + 1, n, s + i)"]);
const FACTORIAL_CODE = code(["S = tom stakk", "while n > 1", "  Push(S, n)", "  n = n − 1", "verdi = 1", "while S ikke er tom", "  verdi = Pop(S) · verdi", "return verdi"]);

const STACK_STEPS = [
  ["Kall F(3)", "–", "Ingen returverdi ennå"],
  ["Kall F(2)", "3", "3 venter på å gange med returverdien"],
  ["Kall F(1)", "3, 2", "2 venter på å gange med returverdien"],
  ["Treff grunntilfellet", "3, 2", "F(1) returnerer 1"],
  ["Ta av rammen for 2", "3", "2 · 1 = 2"],
  ["Ta av rammen for 3", "–", "3 · 2 = 6"],
];

export function StakkSimulering() {
  const [step, setStep] = useState(0);
  return (
    <>
      <LessonTable label="Kallstakken for F(3)" columns={["Handling for F(3)", "Stakk fra bunn til topp", "Resultat"]} rows={[STACK_STEPS[step]]} />
      <div aria-label="Steg i kallstakken">
        <button type="button" className="navbtn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Forrige</button>{" "}
        <span aria-live="polite">Steg {step + 1} av {STACK_STEPS.length}</span>{" "}
        <button type="button" className="navbtn" disabled={step === STACK_STEPS.length - 1} onClick={() => setStep(step + 1)}>Neste →</button>
      </div>
    </>
  );
}

export function RecursionAndIteration() {
  return (
    <>
      <h3>Rekursjon og iterasjon (appendiks G)</h3>
      <p>En løkkerunde kan bli ett rekursivt kall. Send med variablene som neste runde trenger. Sjekk en while-betingelse før arbeidet og en repeat-while-betingelse etter arbeidet.</p>
      <PseudocodeWindow title="Sum(i, n, s)" lines={SUM_CODE} fontSize={14} />
      <p>{rt("Start med $\\text{Sum}(1,n,0)$. Før hvert kall er $s$ summen av tallene før $i$. Returverdien fra det rekursive kallet sendes rett videre. Du kan erstatte halekallet med samtidige oppdateringer av $i$ og $s$ og gå tilbake til betingelsen.")}</p>
      <h4>Når det gjenstår arbeid etter returen</h4>
      <p>{rt("I $F(n)=n\\cdot F(n-1)$ med $F(1)=1$ venter hvert kall på en verdi det skal gange med. Legg verdien av $n$ på en eksplisitt stakk før du går videre. Her er ganging det eneste som kan gjenstå. I en generell algoritme lagrer en ramme de lokale variablene som trengs, hvor utførelsen skal fortsette og eventuelle ferdige delresultater.")}</p>
      <PseudocodeWindow title="F-Iterativ(n), n ≥ 1" lines={FACTORIAL_CODE} fontSize={14} />
      <StakkSimulering />
      <p>Pop gjenopptar det nyeste ventende kallet først. Det gjenskaper returrekkefølgen. Har et kall flere rekursive delkall, oppdaterer du rammen med delresultatet og neste instruksjon før du legger neste delkall på stakken.</p>
    </>
  );
}
