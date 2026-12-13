import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurFarer, FigurStegRekke, FigurTidSammenligning } from "./lec7-visuelt";

// Oppsummering for forelesning 7: samlebåndet, de fem stegene, klokkeperiode, CPI og farer.
export function OppsummeringF7() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Fem steg", "IF (hent), ID (dekod og les registre), EX (ALU), MEM (minne) og WB (skriv registeret)."],
          ["Samlebåndsregistre", "IF/ID, ID/EX, EX/MEM og MEM/WB. De holder verdiene mellom stegene."],
          ["Oppstart og tømming", "Fire sykler for å fylle samlebåndet, og fire sykler for å tømme det. Totalt n + 4 sykler."],
          ["Balanse", "Klokkeperioden er lik det tregeste steget. Et tregt steg bremser hele samlebåndet."],
          ["Farer", "Strukturfare, datafare og kontrollfare. Se forelesning 8 for løsningene."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Klokkeperiode = tiden for det tregeste steget.</>,
          <>Sykler = n + 4 for n instruksjoner. CPI = sykler / n.</>,
          <>Speedup = tid enkeltsyklus / tid samlebånd.</>,
        ]}
      />

      <h3>Sammenligning</h3>
      <OppsummeringTabell
        kolonner={["Prosessor", "Klokkeperiode", "Svakhet"]}
        rader={[
          ["Enkeltsyklus", "Lang, for den lengste instruksjonen", "De andre instruksjonene venter."],
          ["Flersykel", "Kort", "Én instruksjon av gangen gir dårlig ytelse."],
          ["Samlebånd", "Kort, lik det tregeste steget", "Ekstra registre, og farer som må håndteres."],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurStegRekke />
        <FigurTidSammenligning />
        <FigurFarer />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "August 2022 oppgave 1", kunne: "Klokkeperioden i samlebåndet." },
          { kilde: "Kontinuasjonseksamen 2025 oppgave 3.1", kunne: "Antall klokkesykler for n instruksjoner, med n + 4." },
          { kilde: "D25 oppgave 6.1 og 6.2", kunne: "Kontrollsignalene for hvert steg, og hva hvert signal gjør." },
          { kilde: "Desember 2023 oppgave 4a", kunne: "Avhengigheter og farer i en instruksjonssekvens." },
          { kilde: "Kontinuasjonseksamen 2024 oppgave 3.2", kunne: "Avhengigheter og farer i en instruksjonssekvens." },
        ]}
      />
    </div>
  );
}
