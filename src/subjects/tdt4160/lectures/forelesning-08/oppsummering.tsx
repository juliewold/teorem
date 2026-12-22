import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurFireStrategier, FigurHoppstrategier } from "./lec8-visuelt";

// Oppsummering for forelesning 8: farer, datafarer, videresending, stans, kontrollfarer, prediksjon og unntak.
export function OppsummeringF8() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Avhengighet", "En instruksjon skriver et register, og en senere leser det. Den finnes i programmet."],
          ["Datafare", "Samlebåndet leser registeret før verdien er skrevet. Bare en fare når avstanden er for kort."],
          ["Videresending", "Verdien tas direkte fra EX/MEM eller MEM/WB, i stedet for fra registerfila."],
          ["Stans (boble)", "Samlebåndet venter én sykel. Trengs etter lw, når neste instruksjon bruker resultatet."],
          ["Strukturfare", "To instruksjoner trenger samme enhet i samme sykel. Løses med en ekstra enhet eller ved å stanse."],
          ["Kontrollfare", "Vi vet ikke hvilken instruksjon som skal hentes før et hopp er avgjort."],
          ["Prediksjon og flush", "Hopp forutsies. Ved feil fjernes de feilaktige instruksjonene fra samlebåndet (flush)."],
          ["Unntak og avbrudd", "Unntak kommer fra instruksjonen selv. Avbrudd kommer fra utenfor prosessoren. Adressen lagres i SEPC og årsaken i SCAUSE."],
          ["Presist unntak", "Alle eldre instruksjoner er ferdige, og alle nyere er tømt. Programmet kan startes på nytt fra SEPC."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>ForwardA = 10 når EX/MEM skriver rs1, og rd ≠ x0. ForwardA = 01 når MEM/WB skriver rs1, og EX/MEM ikke gjelder. 00 betyr registerfila.</>,
          <>ForwardB følger samme regler for rs2.</>,
        ]}
      />

      <h3>Løsninger</h3>
      <OppsummeringTabell
        kolonner={["Fare", "Løsning", "Kostnad"]}
        rader={[
          ["Datafare fra ALU-resultat", "Videresending", "Ingen stans"],
          ["Load-use", "Stans i én sykel, og så videresending", "1 sykel"],
          ["Kontrollfare", "Predict-not-taken og flush ved tatt hopp", "2 sykler per tatt hopp"],
          ["Kontrollfare", "Stans på alle hopp", "2 sykler per hopp"],
          ["Kontrollfare", "Avgjør hoppet i ID", "1 sykel per tatt hopp"],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurFireStrategier />
        <FigurHoppstrategier />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "K25 oppgave 3.1–3.3", kunne: "Samlebånd uten farehåndtering: finn hva som blir feil." },
          { kilde: "K25 oppgave 3.4 og 3.5", kunne: "Videresendingsenheten og faredeteksjonsenheten." },
          { kilde: "D24 oppgave 4.1–4.3", kunne: "Dataavhengigheter, datafarer og videresending." },
          { kilde: "K24 oppgave 3.1 og 3.3", kunne: "Verdier og avhengigheter i en instruksjonssekvens." },
          { kilde: "K26 oppgave 5.1–5.5", kunne: "Lenket liste, løkke på samlebåndet, og optimalisering med farer." },
          { kilde: "23D oppgave 4b og 4c", kunne: "Samlebåndsdiagram med videresending og stans." },
        ]}
      />
    </div>
  );
}
