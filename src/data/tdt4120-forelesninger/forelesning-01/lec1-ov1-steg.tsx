// Migrert fra TDT4120-artifacten (25-lec1-ov1-steg.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, TemaPlan, rt } from "../shared/felles-komponenter";

// Øving 1 (forelesning 1): beviset for Dual-Sort med løkkeinvariant (øving 1, spørsmål 10),
// og oppgavene som kort. Løsningsforslag: lf-01.pdf.
export function OvT11() {
  return (
    <div>
      <TemaPlan hva="bevise at en algoritme er riktig med en løkkeinvariant." eks="Dual-Sort: den plukker minste og største element i hver runde." hvorfor="læringsmål A7: øving 1 spør om dette, og beviset er det samme som for Insertion-Sort." />

      <p>{rt("Dual-Sort gjør $\\lfloor n/2 \\rfloor$ runder. I runde $i$ finner den det minste og største elementet i $A[i : n-i+1]$, og bytter dem til plass $i$ og $n-i+1$.")}</p>

      <h3>Løkkeinvarianten etter runde i</h3>
      <ol className="plain">
        <li>{rt("$A[1 : i]$ er sortert.")}</li>
        <li>{rt("$A[n-i+1 : n]$ er sortert.")}</li>
        <li>{rt("$A[i] \\le A[n-i+1]$.")}</li>
        <li>{rt("$A[i] \\le$ alle elementene i $A[i+1 : n-i]$, og alle er $\\le A[n-i+1]$.")}</li>
      </ol>

      <h3>Beviset i tre steg</h3>
      <ol className="plain">
        <li><b className="c-blue">Start (i = 1):</b> {rt("runde 1 plasserer det minste elementet først og det største sist. Da holder punktene 3 og 4.")}</li>
        <li><b className="c-purple">Hver runde:</b> {rt("hvis invarianten holder etter runde $i-1$, gir runde $i$ punktene 3 og 4. Punkt 1 og 2 følger av at $A[i-1] \\le A[i]$ og $A[n-i+1] \\le A[n-i+2]$.")}</li>
        <li><b className="c-green">Slutt:</b> {rt("etter $\\lfloor n/2 \\rfloor$ runder er hele tabellen sortert. For partall $n$ gir punkt 1 og 2 at hver halvdel er sortert, og punkt 3 knytter dem sammen. For oddetall $n$ gir punkt 4 at midtelementet også passer.")}</li>
      </ol>

      <ExamSection ids={["ov1-2", "ov1-3", "ov1-4", "ov1-5", "ov1-6", "ov1-7", "ov1-9", "ov1-12", "ov1-13", "ov1-14", "ov1-17", "ov1-19", "ov1-20", "ov1-21", "ov1-15", "ov1-16", "ov1-18"]} />
    </div>
  );
}
