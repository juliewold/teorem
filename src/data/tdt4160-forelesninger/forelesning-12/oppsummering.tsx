import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurCpuGpu, FigurMsi, FigurParallellitetTyper } from "./lec12-visuelt";

// Oppsummering for forelesning 12: parallelle arkitekturer, Amdahl, koherens, GPU, akseleratorer og Roofline.
export function OppsummeringF12() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Flynns taksonomi", "SISD: én instruksjon på ett datum. SIMD: én instruksjon på mange data. MIMD: flere prosessorer med egne instruksjoner."],
          ["Sterk skalering", "Problemet er like stort, og vi øker bare antall prosessorer. Amdahl gjelder."],
          ["Svak skalering", "Problemet vokser med antall prosessorer, og hver får like mye arbeid."],
          ["Delt og distribuert minne", "Delt: alle prosessorer ser samme minne (UMA eller NUMA). Distribuert: hver har sitt eget minne, og kommuniserer med meldinger."],
          ["Synkronisering", "Låser og atomære operasjoner. I RISC-V brukes load reserved og store conditional."],
          ["GPU", "Mange enkle kjerner som kjører SIMT. Instruksjonene kjøres i grupper (warper)."],
          ["Akselerator", "Maskinvare som gjør én type oppgave raskt. Brukes sammen med en generell prosessor."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Speedup = 1 / ((1 − f) + f / p), der f er parallell andel (0 til 1) og p er antall prosessorer. Største speedup, når p går mot uendelig, er 1 / (1 − f).</>,
          <>Oppnåelig ytelse = min(topp, båndbredde · operasjonsintensitet). Roofline bruker 1 GFLOP = 10⁹ operasjoner.</>,
        ]}
      />

      <h3>Cachekoherens (MSI)</h3>
      <OppsummeringTabell
        kolonner={["Tilstand", "Betydning"]}
        rader={[
          ["M (modified)", "Kopien er endret, og er den eneste gyldige. Minnet er utdatert."],
          ["S (shared)", "Kopien er lesbar, og er lik minnet. Flere kan ha den samtidig."],
          ["I (invalid)", "Kopien er ugyldig, og må hentes på nytt før den kan brukes."],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurParallellitetTyper />
        <FigurMsi />
        <FigurCpuGpu />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D25 oppgave 8.2", kunne: "Forskjellen mellom SISD og SIMD, en fordel og en utfordring med forgrening i SIMD." },
          { kilde: "K25 oppgave 5.1", kunne: "Flynns taksonomi, og klassifisering av en GPU som SIMD." },
          { kilde: "K25 oppgave 5.2", kunne: "En utfordring i flerkjerneprosessorer, og hvordan den løses." },
          { kilde: "K25 oppgave 5.3 og 5.4", kunne: "Heterogen datamaskin, og to strategier for domenespesifikke akseleratorer." },
          { kilde: "K24 oppgave 5.1 og 5.2", kunne: "Akselerator for program C og program D, med overføringstid i regnestykket." },
          { kilde: "22D oppgave 1.4", kunne: "Hvorfor kjerner kan se ulike verdier for samme adresse, og hva som løser det." },
          { kilde: "22K oppgave 9", kunne: "CPI for én kjerne, og hvor lav CPI flerkjerneprosessoren må ha." },
        ]}
      />
    </div>
  );
}
