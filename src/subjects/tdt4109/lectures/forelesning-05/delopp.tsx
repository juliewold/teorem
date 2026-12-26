import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";
import { PRIS_PAKKE } from "./oppgaver";

// Tema 5.7: del et problem i funksjoner.
export function TemaDelOpp() {
  return (
    <div className="itgk-tema">
      <p>Oppgaver er ofte beskrevet med noen setninger. Ta denne:</p>
      <p><i>En budtjeneste tar 60 kroner for pakker på opptil 5 kilo. Hvert påbegynte kilo over det koster 12 kroner ekstra, men ingen pakke koster mer enn 150 kroner. Skriv ut en linje med navn og pris for hver pakke.</i></p>
      <p>Det går an å skrive alt etter hverandre:</p>
      <KodeMedUtskrift kode={PROGRAM.altIEtt} />
      <p>Svaret er riktig, men de samme sju linjene med regning står to ganger. Endres prisen, må du huske å rette begge steder. Med ti pakker blir det ti steder.</p>

      <h3>1. Finn delene</h3>
      <p>Se etter det som kan være sitt eget lille spørsmål. Skriv ned hva hver del får inn, og hva den gir tilbake:</p>
      <Tabell
        kolonner={["Funksjon", "Inn", "Ut"]}
        rader={[
          [<code>startede_kilo</code>, "gram", "antall påbegynte kilo"],
          [<code>pris</code>, "gram", "pris i kroner"],
          [<code>kvittering</code>, "navn og gram", "ingenting, den skriver ut"],
        ]}
      />
      <p>Bare én av funksjonene skriver ut. De andre returnerer, slik at svarene kan brukes videre og testes.</p>

      <h3>2. Skriv den minste først</h3>
      <Kode kode={PROGRAM.kilo} />
      <p>Teksten i tre anførselstegn på linje 2 er en <b>dokstreng</b>. Den forklarer hva funksjonen gir tilbake, og den påvirker ikke kjøringen.</p>

      <h3>3. Bygg videre</h3>
      <Kode kode={PROGRAM.pris} />
      <p>«Ikke mer enn 150» blir <code>min(…, 150)</code>. <code>min</code> velger den minste, og derfor kan svaret aldri bli større enn 150. Det er lett å bruke <code>max</code> i farten, så prøv med et stort tall.</p>
      <Testtabell kode={PROGRAM.prisRiktig} tester={TESTER.pris} />

      <h3>4. Sett sammen</h3>
      <KodeMedUtskrift kode={PROGRAM.ferdig} />
      <p>Hovedprogrammet nederst er nå tre linjer, og hver linje sier hva som skjer. Endres prisen, retter du ett sted.</p>
      <Husk>Én funksjon, én oppgave. Klarer du ikke å beskrive den uten å si «og», er det kanskje to funksjoner.</Husk>

      <h3>Hva skal være en parameter?</h3>
      <p>Alt som kan variere fra kall til kall, skal inn som parameter. Lag ikke <code>gram = 3200</code> inne i funksjonen, og spør ikke med <code>input</code> der, med mindre oppgaven ber om det. Da ville funksjonen bare virket for én situasjon.</p>
      <VanligFeil>Når oppgaven sier «funksjonen tar inn vekten», kommer verdien fra kallet. Skriver du <code>gram = 3200</code> på første linje i funksjonen, overskriver du argumentet, og alle får samme svar.</VanligFeil>

      <h3>Skriv selv</h3>
      <p>Bruk startede_kilo, som er gitt. Skriv prisfunksjonen selv, og legg særlig merke til grensene: 5000 gram, 5001 gram og de tunge pakkene.</p>
      <KodeOppgave oppgave={PRIS_PAKKE} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Funksjon", "Inn", "Ut"]}
          rader={[
            [<code>poengsum</code>, "en liste med poeng", "summen uten det dårligste kastet"],
            [<code>beste_spiller</code>, "to navn og to lister", "navnet på den med høyest poengsum"],
            [<code>skriv_resultat</code>, "to navn og to lister", "ingenting, skriver ut vinneren"],
          ]}
        />
        <p>Andre oppdelinger kan være like gode. Det viktige er at utregningen av poengsummen står ett sted, og at utskriften er skilt fra regningen.</p>
      </>}>
        <p>To spillere har fem kast hver. Det dårligste kastet til hver spiller teller ikke. Programmet skal skrive ut hvem som vant. Hvilke funksjoner ville du laget, og hva får de inn og ut? Du trenger ikke skrive koden.</p>
      </ProvSelv>
    </div>
  );
}
