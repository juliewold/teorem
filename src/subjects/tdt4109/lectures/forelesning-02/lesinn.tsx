import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Deler } from "../shared/verdier";
import { PROGRAM, SVAR } from "./eksempler";

// Tema 2.2: input gir alltid tekst.
export function TemaLeseInn() {
  return (
    <div className="itgk-tema">
      <p>Til nå har verdiene stått i koden. Med <code>input</code> kan den som bruker programmet, skrive dem inn:</p>
      <KodeMedUtskrift kode={PROGRAM.forsteInput} svar={SVAR.forsteInput} />
      <p>Det brukeren skrev, er blått i utskriften. Slik går det til:</p>
      <ol>
        <li>Python viser <b>ledeteksten</b>, «Hva heter du? ».</li>
        <li>Programmet stopper og venter til brukeren trykker Enter.</li>
        <li><code>input</code> gir tilbake det brukeren skrev. Her blir det verdien til <code>navn</code>.</li>
      </ol>
      <Deler deler={[{ kode: "navn", navn: "husker svaret" }, { kode: "=", navn: "tilordning" }, { kode: "input", navn: "funksjonen" }, { kode: "(\"Hva heter du? \")", navn: "ledeteksten", type: "str" }]} />
      <p>Mellomrommet sist i ledeteksten gjør at svaret ikke havner helt inntil spørsmålstegnet.</p>

      <h3>Ta vare på svaret</h3>
      <KodeMedUtskrift kode={PROGRAM.inputGlemt} svar={SVAR.inputGlemt} />
      <p>Brukeren skrev «rev», men ingen variabel tok imot det. Da er svaret borte. Å spørre på nytt hjelper ikke, for da må brukeren skrive det en gang til.</p>

      <h3>Svaret er alltid tekst</h3>
      <p>Dette programmet skal doble et tall. Brukeren skriver 7:</p>
      <Sporing kode={PROGRAM.inputTekst} svar={SVAR.inputTekst} />
      <p><code>input</code> vet ikke om du ønsker et tall. Den gir deg tegnene brukeren skrev, altså teksten <code>'7'</code>. Tekst ganger 2 gjentar teksten, så svaret blir 77. Python sier ikke fra.</p>
      <p>Med pluss stopper programmet i stedet:</p>
      <KodeMedUtskrift kode={PROGRAM.inputPluss} svar={SVAR.inputPluss} />
      <Husk><code>input()</code> gir alltid str, også når brukeren skriver et tall.</Husk>

      <h3>Gjør teksten om til tall</h3>
      <p>Du kjenner <code>int()</code> og <code>float()</code> fra forelesning 1. Sett <code>input</code> inni:</p>
      <Sporing kode={PROGRAM.inputInt} svar={SVAR.inputInt} />
      <p>Python regner ut den innerste parentesen først. <code>input</code> må være ferdig før <code>int</code> har noe å gjøre om. Deretter får <code>tall</code> verdien 7, som nå er et heltall.</p>
      <p>Velg typen ut fra hva tallet betyr. Et antall er helt, så bruk <code>int</code>. En lengde eller pris kan ha desimaler, så bruk <code>float</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.inputFloat} svar={SVAR.inputFloat} />

      <h3>Når brukeren skriver noe annet</h3>
      <KodeMedUtskrift kode={PROGRAM.inputFeil} svar={SVAR.inputFeil} />
      <p><code>int</code> klarer bare tekst som er skrevet som et heltall. Det samme skjer med <code>2.5</code>. Med <code>float</code> må desimaltallet skrives med punktum, ikke komma. Hvordan et program kan tåle slike svar, lærer du i forelesning 10.</p>

      <h3>Les inn, regn ut, skriv ut</h3>
      <p>De fleste små programmer har tre deler. Skriv dem i denne rekkefølgen, så blir koden lett å lese og lett å feilsøke:</p>
      <KodeMedUtskrift kode={PROGRAM.innRegnUt} svar={SVAR.innRegnUt} />
      <Tabell
        kolonner={["Del", "Hva som skjer", "Typisk feil"]}
        rader={[
          ["Les inn", "input, og konvertering med en gang", "Glemmer int eller float"],
          ["Regn ut", "Bare variabler og operatorer", "Feil formel eller parentes"],
          ["Skriv ut", "print med en forklarende tekst", "Skriver ut feil variabel"],
        ]}
      />
      <VanligFeil><code>print</code> tar mange argumenter, men <code>input</code> tar bare ett. <code>input("Du er", alder)</code> gir TypeError: input expected at most 1 argument, got 2. Sett sammen ledeteksten til én tekst først.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov2} svar={SVAR.prov2} />
        <p>Begge svarene er tekst, så <code>+</code> skjøter dem:</p>
        <Utregning uttrykk="a + b" med="a = '12'; b = '30'" />
        <p>Rettelsen er å gjøre om hvert svar når det leses inn:</p>
        <KodeMedUtskrift kode={PROGRAM.prov2Riktig} svar={SVAR.prov2Riktig} />
        <p><code>int(a + b)</code> på siste linje gir 1230, ikke 42. Tekstene er allerede skjøtet før <code>int</code> får dem. Svaret blir riktig først når hvert svar gjøres om til tall når det leses inn.</p>
      </>}>
        <p>Brukeren skriver 12 og 30. Hva skrives ut, og hvordan retter du programmet?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
