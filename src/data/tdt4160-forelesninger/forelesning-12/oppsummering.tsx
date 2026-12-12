import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurCpuGpu, FigurMsi, FigurParallellitetTyper } from "./lec12-visuelt";

// Oppsummering for forelesning 12: parallelle arkitekturer, Amdahl, koherens, GPU, akseleratorer og Roofline.
export function OppsummeringF12() {
  return (
    <div>
      <OppsummeringMal lec="f12" />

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
          <>Speedup = 1 / ((1 − f) + f / s). Største speedup, når s går mot uendelig, er 1 / (1 − f).</>,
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
          { kilde: "D25 oppgave 8.2", kunne: "SISD og SIMD: hva som er parallellt i en gitt kode." },
          { kilde: "K25 oppgave 5.1", kunne: "Flynns taksonomi, med eksempler." },
          { kilde: "K25 oppgave 5.2", kunne: "Flerkjerneprosessorer." },
          { kilde: "K25 oppgave 5.3 og 5.4", kunne: "Heterogen datamaskin, og domenespesifikke akseleratorer." },
          { kilde: "K24 oppgave 5.1 og 5.2", kunne: "Akselerator for program C og program D." },
          { kilde: "22D oppgave 1.4", kunne: "Koherens. Oppgaven er ikke i læringsutbyttet, men er relevant." },
        ]}
      />
    </div>
  );
}
