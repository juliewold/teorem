import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { Husk, ProvSelv } from "../shared/innhold";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { EKSAMEN, PROGRAM } from "./eksempler";

// Tema 1.8: følge kode for hånd og løse oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>I kodeforståelsesoppgavene på eksamen må du finne svaret uten å kjøre koden. Da gjør du jobben til Python selv. En <b>sporingstabell</b> husker verdiene for deg.</p>

      <h3>Slik lager du tabellen</h3>
      <ol>
        <li>Lag én kolonne for hver variabel.</li>
        <li>Gå gjennom koden linje for linje, og lag én rad for hver.</li>
        <li>Regn ut høyre side med verdiene fra raden over. Skriv inn den nye verdien.</li>
      </ol>
      <Sporing kode={PROGRAM.sporing1} />
      <p>På papir holder det å skrive verdiene som endrer seg. Her står de andre i grått.</p>

      <h3>Skriv typen slik at du ser den</h3>
      <p>Skriv anførselstegn rundt tekst og <code>.0</code> på flyttall. Da ser du hva operatorene kommer til å gjøre.</p>
      <Sporing kode={PROGRAM.sporing2} />
      <p>På linje 4 gjør <code>str()</code> tallene om til tekst, så pluss skjøter dem til <code>'43'</code>. På linje 5 gjentar <code>*</code> teksten, mens <code>+</code> legger sammen to tall.</p>

      <ProvSelv svar={<>
        <p>Gå gjennom linje for linje, og sammenlign med din egen tabell.</p>
        <Kodesporing kode={PROGRAM.sporing3} />
        <p>På linje 3 blir <code>x</code> et flyttall, fordi <code>y</code> er det. Til slutt er <code>5.0 == 5</code> sant, siden tallverdien er den samme.</p>
      </>}>
        <p>Lag en sporingstabell for denne koden. Hva skrives ut?</p>
        <Kode kode={PROGRAM.sporing3} />
      </ProvSelv>

      <h3>Oppgave 1: Regn ut</h3>
      <p>Velg verdien til hvert uttrykk. Legg merke til hvilke svar som er int, og hvilke som er float.</p>
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.uttrykk} valg={["3", "3.0", "6", "14", "17"]} />

      <h3>Oppgave 2: Typekonvertering</h3>
      <p>Hva blir resultatet? Velg Error hvis uttrykket gir feil. Et valg kan være riktig flere ganger, eller ikke i det hele tatt.</p>
      <Kode kode={'num = 6.85\ntext = "6.85"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.konvertering} valg={["6", "'6'", "6.0", "6.85", "'6.85'", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som «Typekonvertering» høsten 2025 og august 2026, som ga 4 %. Verdiene er våre egne.</p>

      <h3>Oppgave 3: Hvilken type?</h3>
      <p>Hvilken type får resultatet?</p>
      <Kode kode={'i = 6\nx = 2.0\ns = "kode"'} />
      <Kryssoppgave svar="type" uttrykk={EKSAMEN.typer} valg={["int", "float", "str", "bool", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som «Operatorer og typer» i august 2023 og type-oppgaven høsten 2024. Verdiene er våre egne.</p>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.handleFeil} />
        <p><code>pris</code> er tekst, så <code>* 3</code> gjentar den. Python sier ikke fra, fordi dette er en logisk feil. Gjør prisen om til int før du ganger, og summen om til str før du skjøter:</p>
        <KodeMedUtskrift kode={PROGRAM.handleRiktig} />
      </>}>
        <p>Programmet skal skrive ut <code>Sum: 147</code>. Hva skriver det ut nå, og hvordan retter du det?</p>
        <Kode kode={PROGRAM.handleFeil} />
      </ProvSelv>
      <Husk>Se på typen før du regner. De fleste fellene i denne forelesningen handler om type.</Husk>
    </div>
  );
}
