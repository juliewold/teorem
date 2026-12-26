import { KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { Husk } from "../shared/innhold";
import { Flervalg, Forutsi } from "../shared/aktiv";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { EKSAMEN, PROGRAM } from "./eksempler";

// Tema 1.8: følge kode for hånd og løse oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Når du skal finne svaret uten å kjøre koden, gjør du jobben til Python selv. En <b>sporingstabell</b> husker verdiene for deg.</p>

      <h3>Slik lager du tabellen</h3>
      <ol>
        <li>Lag én kolonne for hver variabel.</li>
        <li>Gå gjennom koden linje for linje, og lag én rad for hver.</li>
        <li>Regn ut høyre side med verdiene fra raden over. Skriv inn den nye verdien.</li>
      </ol>
      <Sporing kode={PROGRAM.sporing1} />
      <p>Linje 2 gir <code>y</code> verdien 1, fordi <code>6 // 4</code> er 1. På linje 3 bruker <code>x</code> verdien 6 fra raden over, og får 7. Utskriften viser verdien til hver variabel etter siste linje.</p>

      <h3>Skriv typen slik at du ser den</h3>
      <p>Skriv anførselstegn rundt tekst og <code>.0</code> på flyttall. Da ser du hva operatorene kommer til å gjøre.</p>
      <Sporing kode={PROGRAM.sporing2} />
      <p>På linje 4 gjør <code>str()</code> tallene om til tekst, så pluss skjøter dem til <code>'43'</code>. På linje 5 gjentar <code>*</code> teksten, mens <code>+</code> legger sammen to tall.</p>

      <h3>Prøv selv: følg koden for hånd</h3>
      <p>Lag en sporingstabell for denne koden før du svarer. Hva skrives ut?</p>
      <Forutsi
        sporsmal="1. Hva skrives ut?"
        kode={PROGRAM.sporing3}
        valg={[
          { linjer: ["5.0 2 True"], forklaring: <>Riktig. Linje 2 gjør <code>y</code> til float. Linje 3 gjør <code>x</code> til float, så <code>x</code> er 5.0. <code>int(10.0) % 4</code> er 2. Til slutt er <code>5.0 == 5</code> sant.</> },
          { linjer: ["5 2 True"], forklaring: <><code>x</code> er float etter linje 3, fordi <code>y</code> er float. Den skrives ut som 5.0.</> },
          { linjer: ["5.0 0 True"], forklaring: <><code>int(y) % 4</code> er <code>10 % 4</code>, som er 2, ikke 0.</> },
          { linjer: ["5.0 2 False"], forklaring: <><code>5.0 == 5</code> er sant, fordi tallverdien er den samme. Typen endrer ikke likheten.</> },
        ]}
      />
      <p>Vil du se hvert steg, kan du gå gjennom programmet linje for linje:</p>
      <Kodesporing kode={PROGRAM.sporing3} />

      <h3>Oppgave 1: Regn ut</h3>
      <p>Velg verdien til hvert uttrykk. Legg merke til hvilke svar som er int, og hvilke som er float.</p>
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.uttrykk} valg={["3", "3.0", "6", "14", "17"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 2: Typekonvertering</h3>
      <p>Hva blir resultatet? Velg Error hvis uttrykket gir feil. Et valg kan være riktig flere ganger, eller ikke i det hele tatt.</p>
      <KodeMedUtskrift kode={'num = 6.85\ntext = "6.85"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.konvertering} valg={["6", "'6'", "6.0", "6.85", "'6.85'", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 3: Hvilken type?</h3>
      <p>Hvilken type får resultatet?</p>
      <KodeMedUtskrift kode={'i = 6\nx = 2.0\ns = "kode"'} />
      <Kryssoppgave svar="type" uttrykk={EKSAMEN.typer} valg={["int", "float", "str", "bool", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Ett siste eksempel: en logisk feil</h3>
      <p>Programmet skal skrive ut <code>Sum: 147</code>. Hva skriver det ut nå?</p>
      <Forutsi
        sporsmal="2. Hva skrives ut?"
        kode={PROGRAM.handleFeil}
        valg={[
          { linjer: ["Sum: 147"], forklaring: <>Det ville skjedd hvis <code>pris</code> var et tall. Men <code>"49"</code> er tekst.</> },
          { linjer: ["Sum: 494949"], forklaring: <>Riktig. <code>pris * antall</code> gjentar teksten tre ganger. Så skjøtes den på <code>"Sum: "</code>.</> },
          { linjer: ["Error"], forklaring: <>Det er ingen feilmelding. Python ser ikke noe galt med å gange tekst med et heltall. Feilen er logisk, altså at resultatet er feil.</> },
          { linjer: ["Sum: 49"], forklaring: <>Det er ingen tallregning her. Hele teksten gjentas tre ganger.</> },
        ]}
      />
      <KodeMedUtskrift kode={PROGRAM.handleRiktig} />
      <p>Her gjøres prisen om til int før du ganger, og summen om til str før du skjøter. Da er både typen og regnestykket riktig.</p>
      <Flervalg
        sporsmal="3. Hvilken linje gjør at summen blir feil?"
        valg={[
          { tekst: <code>pris = "49"</code>, riktig: true, forklaring: <>Prisen er lagret som tekst, så <code>*</code> gjentar den i stedet for å regne den ut.</> },
          { tekst: <code>antall = 3</code>, riktig: false, forklaring: <>Antallet er et heltall, og det er riktig.</> },
          { tekst: <code>print("Sum: " + pris * antall)</code>, riktig: false, forklaring: <>Skjøtingen med <code>"Sum: "</code> er riktig. Feilen ligger i gangen før, som får feil verdi.</> },
        ]}
      />
      <Husk>Se på typen før du regner. De fleste fellene i denne forelesningen handler om type.</Husk>
    </div>
  );
}
