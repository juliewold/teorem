import { OppsummeringBegreper, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal } from "../shared/oppsummering";
import { FigurFemKomponenter, FigurPrefiks } from "./lec1-figurer";

// Oppsummering for forelesning 1: det viktigste å kunne til eksamen, med figurer.
export function OppsummeringF1() {
  return (
    <div>
      <OppsummeringMal lec="f1" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Sju store ideer", "Abstraksjon, hierarki, parallellitet, prediksjon, redundans, samlebånd og vanlig tilfelle først."],
          ["Fem hovedkomponenter", "Inndata, utdata, minne, kontrollenhet og datasti."],
          ["Lagrede program", "Program og data ligger i minnet som bit. Instruksjoner og data skiller seg bare i hvordan de tolkes."],
          ["Integrert krets", "Brikker lages av silisium i 20 til 40 prosesstrinn. Skiva kuttes i brikker, og defekte brikker sendes ikke videre."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>1 GB = 10⁹ byte, og 1 GiB = 2³⁰ byte. Standard prefiks er 10-er-potenser. Binære prefiks (Ki, Mi, Gi) er 2-er-potenser.</>,
          <>4 KiB = 4 · 2¹⁰ = 4096 byte. 4 GiB = 2³² byte.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurFemKomponenter />
        <FigurPrefiks />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <p>Dette må du kunne gjøre på eksamen:</p>
      <ul className="t4160-opps-eksamen">
        <li>Omregne mellom KB, GB, KiB og GiB, og si hvilket prefiks som er 2-er-potens.</li>
        <li>Regne mellom byte og bit, for eksempel 2 GB = 16 · 10⁹ bit.</li>
        <li>Nevne de fem hovedkomponentene, og forklare prinsippet om lagrede program.</li>
        <li>Gi to eksempler på parallellitet i en CPU.</li>
        <li>Beskrive produksjonen av integrerte kretser i hovedtrekk.</li>
      </ul>
    </div>
  );
}
