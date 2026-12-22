import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler } from "../shared/oppsummering";
import { FigurAlu32, FigurFixedPoint, FigurOverflyt, FigurSlt } from "./lec5-visuelt";

// Oppsummering for forelesning 5: ALU-en, addisjon, subtraksjon, overflyt og multiplikasjon i maskinvare.
export function OppsummeringF5() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Halvadder", "Summen er A XOR B, og bærtallet er A · B."],
          ["Fulladder", "Legger til også et bærtall inn. Hver bit i en 32-bit ALU er en fulladder."],
          ["Ripple carry", "Bærtallet ripler gjennom alle bitene. Kjeden gir forsinkelse."],
          ["ALU-kontroll", "Ainvert og Bnegate velger inngangsverdiene, og Operation velger AND, OR, add eller slt. Subtract er 0110."],
          ["Multiplikasjon", "Skift og addisjon. Den minste bit i multiplier avgjør om multiplicand legges til."],
          ["Divisjon", "Trekk fra divisoren så lenge resten ikke blir negativ. Hvert steg gir én kvotientbit."],
          ["Bærtall ut og overflyt", "Ikke det samme. Bærtall ut kan være 1 uten overflyt, for eksempel i subtraksjon med to's komplement."],
          ["Zero", "Utgang som er 1 når resultatet er 0. Brukes av beq."],
          ["slt", "Sett registeret til 1 hvis a < b, og til 0 ellers. Sammenligningen gjøres med fortegn."],
          ["Fixed point", "Heltallsformat med et fast desimalpunkt. Enkelt, men området er begrenset."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>a − b = a + ¬b + 1. Inverter alle bit i b, og legg til 1 med bærtallet inn.</>,
          <>Utbytte = kvotient · divisor + rest.</>,
          <>Overflyt i to's komplement: to positive tall gir negativt svar, eller to negative gir positivt.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurAlu32 />
        <FigurOverflyt />
        <FigurSlt />
        <FigurFixedPoint />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D25 oppgave 3.1 og 3.2", kunne: "ALU-kontroll for a − b." },
          { kilde: "D25 oppgave 4.1 og 4.2", kunne: "Multiplikasjon 1010 × 1001 i maskinvare." },
          { kilde: "D24 oppgave 2.4", kunne: "Multiplikasjon i ALU-en." },
        ]}
      />
    </div>
  );
}
