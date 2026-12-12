import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { KritiskStiFigur } from "./lec6-kritisk";
import { FigurTallinje } from "./lec6-visuelt";

// Oppsummering for forelesning 6: flyttall (IEEE 754), flersykelprosessoren og kritisk sti.
export function OppsummeringF6() {
  return (
    <div>
      <OppsummeringMal lec="f6" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Flyttall", "Tre felt: fortegn, eksponent og mantisse (brøkdelen). Verdien er normalisert, med 1 foran kommaet."],
          ["Spesialverdier", "0, uendelig og NaN (ikke et tall). Har egne bitmønstre i eksponenten."],
          ["Flersykelprosessor", "Én instruksjon bruker flere sykler. Enhetene gjenbrukes, og kontrollen er en tilstandsmaskin."],
          ["Kontrollord", "Kontrollsignalene for en tilstand. Hver tilstand har sitt eget kontrollord."],
          ["Kritisk sti", "Den lengste tiden i ett steg bestemmer klokkeperioden."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Verdi = (−1)<sup>S</sup> · (1 + F) · 2<sup>E − bias</sup></>,
          <>Bias = 127 for single (32 bit), og 1023 for double (64 bit).</>,
          <>Tid = I · CPI · P. Flersykel har høyere CPI, men kortere klokkeperiode enn enkeltsyklus.</>,
        ]}
      />

      <h3>Sammenligning</h3>
      <OppsummeringTabell
        kolonner={["Format", "Fortegn", "Eksponent", "Mantisse"]}
        rader={[
          ["Single (32 bit)", "1 bit", "8 bit, bias 127", "23 bit"],
          ["Double (64 bit)", "1 bit", "11 bit, bias 1023", "52 bit"],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurTallinje />
        <KritiskStiFigur />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D25 oppgave 5.1–5.2", kunne: "Gjøre om et desimaltall til flyttall, og tilbake." },
          { kilde: "K26 oppgave 3.1–3.4", kunne: "Flyttall: kode, normalisering og regning." },
          { kilde: "K26 oppgave 4.1–4.2", kunne: "Flersykelprosessoren: tilstander, kontrollord og sykler." },
          { kilde: "D24 oppgave 3", kunne: "Flersykelprosessoren og kontrollen." },
        ]}
      />
    </div>
  );
}
