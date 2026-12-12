import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurLokalitet, FigurMinnehierarki } from "./lec9-visuelt";

// Oppsummering for forelesning 9: parallellitet, avhengigheter, renaming, ROB og minnehierarki.
export function OppsummeringF9() {
  return (
    <div>
      <OppsummeringMal lec="f9" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Parallellitet i tid", "Samlebåndet deles i flere steg, og hvert steg jobber med en ny instruksjon."],
          ["Parallellitet i rom", "Flere enheter jobber samtidig, og flere instruksjoner starter i samme syklus (superskalar)."],
          ["Static multi-issue", "Kompilatoren setter instruksjonene sammen i pakker. Prosessoren følger pakkene."],
          ["Dynamic multi-issue", "Prosessoren velger selv hvilke instruksjoner som kan starte. Mer maskinvare, men mer fleksibelt."],
          ["Issue buffer", "Instruksjonen venter her til operandene er klare og enheten er ledig."],
          ["ROB", "Reorder buffer. Holder programrekkefølgen, og instruksjonene skriver registrene i den rekkefølgen."],
          ["Spekulasjon", "Instruksjoner kjøres før vi vet at de skal fullføres. Resultatet blir først skrevet når det er bekreftet."],
          ["Lokalitet", "I tid: det som er brukt nylig, brukes igjen snart. I rom: nabodata brukes sammen."],
        ]}
      />

      <h3>Avhengigheter og renaming</h3>
      <OppsummeringTabell
        kolonner={["Avhengighet", "Ekte?", "Fjernes med renaming?"]}
        rader={[
          ["RAW (lest etter skriving)", "Ja, den må respekteres", "Nei"],
          ["WAR (skriving etter lesing)", "Nei, bare et navnekonflikt", "Ja"],
          ["WAW (skriving etter skriving)", "Nei, bare et navnekonflikt", "Ja"],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>IPC = instruksjoner / sykler = 1 / CPI. Verdiene er hverandres inverse.</>,
          <>To instruksjoner per syklus gir ca. n / 2 sykler, pluss oppstart og den siste fullføringen.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurMinnehierarki />
        <FigurLokalitet />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "23D oppgave 1 g", kunne: "Parallellitet i tid og i rom." },
          { kilde: "November 2021 oppgave 1", kunne: "Avhengigheter mellom instruksjoner: RAW, WAR og WAW." },
          { kilde: "D25 oppgave 8.1", kunne: "Register renaming, og hvilke avhengigheter som forsvinner." },
        ]}
      />
    </div>
  );
}
