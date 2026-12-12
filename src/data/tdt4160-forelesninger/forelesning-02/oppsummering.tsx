import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal } from "../shared/oppsummering";
import { FigurAmdahl, FigurIronLaw } from "./lec2-figurer";

// Oppsummering for forelesning 2: ytelse, Iron Law, Amdahls lov, RISC-V-tall og adresser.
export function OppsummeringF2() {
  return (
    <div>
      <OppsummeringMal lec="f2" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Kjøretid", "Tiden fra programmet starter til det er ferdig. Lavere er bedre."],
          ["Gjennomstrømning", "Arbeid per tidsenhet. Høyere er bedre. Velg metrikk etter oppgaven."],
          ["CPI", "Gjennomsnittlig antall sykler per instruksjon."],
          ["Speedup", "Forholdet mellom gammel og ny kjøretid. 20 % lavere kjøretid er ikke 20 % bedre ytelse."],
          ["Amdahls lov", "Den delen som ikke kan forbedres, setter en øvre grense for speedup."],
          ["Heltall i to's komplement", "Negative tall. Fortegnsutvidelse endrer ikke verdien."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>T = I · CPI · P, der P = 1 / f. Sykler = I · CPI, og tid = sykler / f.</>,
          <>Lavere er bedre: forbedring = u / n − 1. Høyere er bedre: forbedring = n / u − 1.</>,
          <>Speedup = 1 / ((1 − f) + f / s), der f er andelen som forbedres og s er forbedringsfaktoren.</>,
          <>P ∝ ½ · C · V² · f. Energi = effekt · tid.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurIronLaw />
        <FigurAmdahl />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "K26 oppgave 5.5", kunne: "Ny kjøretid etter optimalisering, og prosentvis forbedring (35 / 31 − 1 ≈ 12,9 %)." },
          { kilde: "D24 oppgave 1.3", kunne: "Adressen i lw." },
          { kilde: "D25 oppgave 1.2", kunne: "Verdien i andi, i binær og heksadesimal." },
          { kilde: "D25 oppgave 1.3", kunne: "Adressen i sw med negativ offset." },
          { kilde: "K26 oppgave 1.2 og 1.3", kunne: "Dekode 0xFF6A0293 til felt og instruksjon." },
        ]}
      />
    </div>
  );
}
