// Migrert fra TDT4120-artifacten (25-lec1-ov1-steg.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, TemaPlan } from "../shared/felles-komponenter";

// ---------- Forelesning 1, tema 11: Øving 1 steg for steg ----------
// Oppgavene ligger som kort i p2f-ov1.js, i samme format som eksamenskortene.

export function OvT11() {
  return (
    <div>
      <TemaPlan hva="løse oppgavene i øving 1 steg for steg, med samme format som eksamensoppgavene." eks="logaritmer, modulo, kjøretidsklasser, asymptotisk notasjon, Insertion-Sort og Dual-Sort." hvorfor="Øving 1 viser hva som forventes av begrepene i temaene over." />
      <div className="rule"><b>Slik gjør du:</b> velg et svar, og les løsningen etterpå. Løsningen viser hvert steg.</div>
      <h3>Oppgave 10: bevis med induksjon</h3>
      <ol className="plain">
        <li><b>Invariant:</b> Etter runde i er de i første elementene sortert, og de i siste elementene er også sortert.</li>
        <li><b>Start:</b> Invarianten gjelder før første runde.</li>
        <li><b>Hver runde:</b> Hvis invarianten gjelder før runden, gjelder den etter runden.</li>
        <li><b>Slutt:</b> Etter halvparten av rundene er hele tabellen sortert.</li>
      </ol>
      <ExamSection ids={["ov1-2", "ov1-3", "ov1-4", "ov1-5", "ov1-6", "ov1-7", "ov1-9", "ov1-12", "ov1-13", "ov1-14", "ov1-17", "ov1-19", "ov1-20", "ov1-21", "ov1-15", "ov1-16", "ov1-18"]} />
    </div>
  );
}

// Temaet er satt inn i p4-lec.jsx (LECTURE1_THEMES, tema 5).

