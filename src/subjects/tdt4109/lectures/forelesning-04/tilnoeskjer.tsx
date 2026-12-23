import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM, SVAR } from "./eksempler";

// Tema 4.6: løkker som fortsetter til brukeren eller en betingelse stopper dem, og valget mellom for og while.
export function TemaTilNoeSkjer() {
  return (
    <div className="itgk-tema">
      <p>Brukeren skal skrive inn tall, og −1 betyr «jeg er ferdig». Du kan ikke vite hvor mange tall som kommer. Da er <code>while</code> riktig valg:</p>
      <Sporing kode={PROGRAM.tilMinusEn} svar={SVAR.tilMinusEn} />
      <p><code>input</code> står to steder. Den første gir løkken et tall å sjekke. Den andre står <i>sist</i> i blokken, slik at det nye tallet sjekkes før det blir lagt til. Derfor kommer −1 aldri med i summen.</p>

      <h3>Hva hvis <code>input</code> står først i blokken?</h3>
      <KodeMedUtskrift kode={PROGRAM.medSluttverdi} svar={SVAR.medSluttverdi} />
      <p>Summen ble 12. Her legges −1 til før betingelsen sjekkes. Startverdien <code>tall = 0</code> er dessuten bare et triks for å komme inn i løkken.</p>

      <h3>Be om et gyldig svar</h3>
      <p>Samme mønster passer når brukeren skal prøve på nytt til svaret er lov:</p>
      <KodeMedUtskrift kode={PROGRAM.gyldig} svar={SVAR.gyldig} />
      <p>Betingelsen beskriver det <b>ugyldige</b>: Fortsett å spørre så lenge alderen er for lav <i>eller</i> for høy. Med <code>and</code> ville løkken aldri startet, for ingen tall er både under 0 og over 120.</p>

      <h3><code>while True</code> og <code>break</code></h3>
      <p>Du kan også la løkken gå evig og hoppe ut når du er ferdig. <code>break</code> avslutter løkken med en gang:</p>
      <KodeMedUtskrift kode={PROGRAM.whileTrue} svar={SVAR.whileTrue} />
      <p>Nå står <code>input</code> bare ett sted. Sjekken må komme mellom innlesingen og summeringen. Begge formene er vanlige på eksamen, så du må kunne lese begge.</p>
      <Husk>Fortsett så lenge svaret er galt: Betingelsen i <code>while</code> er det motsatte av målet ditt.</Husk>

      <h3>Et lite spill</h3>
      <KodeMedUtskrift kode={PROGRAM.gjett} svar={SVAR.gjett} />
      <p>Løkken teller forsøk samtidig som den gir hint. <code>forsok</code> starter på 1, fordi brukeren allerede har gjettet én gang før løkken.</p>

      <h3><code>for</code> eller <code>while</code>?</h3>
      <Tabell
        kolonner={["Spør deg selv", "Velg", "Eksempel"]}
        rader={[
          ["Skal jeg gå gjennom noe jeg har?", <code>for x in samling</code>, "alle tegnene i et ord"],
          ["Vet jeg antall runder på forhånd?", <code>for i in range(n)</code>, "ti kast med en terning"],
          ["Skal jeg fortsette til noe skjer?", <code>while betingelse</code>, "til brukeren skriver 0, eller til gjelden er betalt"],
        ]}
      />
      <p>Alt du kan gjøre med <code>for</code>, kan også gjøres med <code>while</code>. Men <code>for</code> har færre steder å gjøre feil, så velg den når du kan.</p>
      <VanligFeil>Glemmer du <code>int()</code> rundt <code>input()</code>, er svaret tekst. Da er <code>"-1" != -1</code> alltid sant, og løkken stopper aldri på den måten du tenkte.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov6} svar={SVAR.prov6} />
        <p>0 skal ikke telles som en vare. Derfor leses neste pris sist i blokken.</p>
      </>}>
        <p>Skriv et kasseprogram. Det leser priser til brukeren skriver 0. Til slutt skriver det ut antall varer og summen med to desimaler.</p>
      </ProvSelv>
    </div>
  );
}
