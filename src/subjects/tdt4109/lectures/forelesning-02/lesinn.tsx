import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kjorflyt } from "../shared/figurer";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Deler } from "../shared/verdier";
import { PROGRAM, SVAR } from "./eksempler";

// Tema 2.2: input gir alltid tekst.
export function TemaLeseInn() {
  return (
    <div className="itgk-tema">
      <p>Til nå har verdiene stått i koden. Med <code>input</code> kan brukeren skrive dem selv, mens programmet kjører:</p>
      <KodeMedUtskrift kode={PROGRAM.forsteInput} svar={SVAR.forsteInput} />
      <p>Det brukeren skrev, er blått i utskriften. <code>input</code> gjør tre ting i rekkefølge:</p>
      <Kjorflyt kode={PROGRAM.forsteInput} tolk="Viser ledeteksten, venter på at brukeren trykker Enter, og gir teksten tilbake til navn" />
      <Deler deler={[{ kode: "navn", navn: "husker svaret" }, { kode: "=", navn: "tilordning" }, { kode: "input", navn: "funksjonen" }, { kode: "(\"Hva heter du? \")", navn: "ledeteksten", type: "str" }]} />
      <p>Mellomrommet sist i ledeteksten gjør at svaret ikke havner helt inntil spørsmålstegnet.</p>

      <h3>Ta vare på svaret</h3>
      <p><code>input</code> husker ikke svaret av seg selv. Uten en variabel som tar imot det, er svaret borte:</p>
      <KodeMedUtskrift kode={PROGRAM.inputGlemt} svar={SVAR.inputGlemt} />
      <p>Brukeren skrev «rev», men ingen variabel tok imot det. Å spørre på nytt hjelper ikke, for da må brukeren skrive det en gang til.</p>
      <p>Du kan sende <code>input</code> rett inn i en <code>print</code>, men da er svaret borte etter den linjen. Her må brukeren svare to ganger:</p>
      <KodeMedUtskrift kode={PROGRAM.inputInlinje} svar={SVAR.inputInlinje} />
      <p>Lagres svaret i <code>navn</code>, kan du bruke det så mange ganger du vil:</p>
      <KodeMedUtskrift kode={PROGRAM.inputNavn} svar={SVAR.inputNavn} />

      <h3>Svaret er alltid tekst</h3>
      <p>Programmet skal doble et tall. Brukeren skriver 7:</p>
      <Sporing kode={PROGRAM.inputTekst} svar={SVAR.inputTekst} />
      <p><code>input</code> gir deg tegnene brukeren skrev, altså teksten <code>'7'</code>. Tekst ganger 2 gjentar teksten, så svaret blir 77. Python sier ikke fra.</p>
      <p>Med pluss stopper programmet i stedet:</p>
      <KodeMedUtskrift kode={PROGRAM.inputPluss} svar={SVAR.inputPluss} />
      <Husk><code>input()</code> gir alltid <b>str</b>, også når brukeren skriver et tall.</Husk>

      <h3>Gjør teksten om til tall</h3>
      <p>Du kjenner <code>int()</code> og <code>float()</code> fra forelesning 1. Sett <code>input</code> inni dem:</p>
      <Sporing kode={PROGRAM.inputInt} svar={SVAR.inputInt} />
      <p>Python regner ut den innerste parentesen først. <code>input</code> må være ferdig før <code>int</code> har noe å gjøre om. Deretter har <code>tall</code> verdien 7, som nå er et heltall.</p>
      <p>Velg typen etter hva tallet betyr. Et antall er et heltall, så bruk <code>int</code>. En avstand eller en pris kan ha desimaler, så bruk <code>float</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.inputFloat} svar={SVAR.inputFloat} />

      <h3>Når brukeren skriver noe annet</h3>
      <KodeMedUtskrift kode={PROGRAM.inputFeil} svar={SVAR.inputFeil} />
      <p><code>int</code> klarer bare tekst som er et heltall. <code>2.5</code> gir samme feil. <code>float</code> klarer desimaltall, men bare med punktum og ikke komma. Hvordan et program kan tåle slike svar, lærer du i forelesning 10.</p>

      <h3>Les inn, regn ut, skriv ut</h3>
      <p>De fleste små programmer har tre deler. Skriv dem i denne rekkefølgen, så blir koden lett å lese og feilsøke:</p>
      <KodeMedUtskrift kode={PROGRAM.innRegnUt} svar={SVAR.innRegnUt} />
      <ul>
        <li><b>Les inn:</b> <code>input</code>, og konvertering med en gang. Typisk feil: å glemme <code>int</code> eller <code>float</code>.</li>
        <li><b>Regn ut:</b> bare variabler og operatorer. Typisk feil: feil formel eller parentes.</li>
        <li><b>Skriv ut:</b> <code>print</code> med en forklarende tekst. Typisk feil: å skrive ut feil variabel.</li>
      </ul>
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
