import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER_GRENSER } from "./eksempler";

// Tema 14.3: kontroller en løsning uten å kjøre den.
export function TemaKontroll() {
  return (
    <div className="itgk-tema">
      <p>I den delen av eksamen der du skriver egen kode, kan du ikke kjøre koden. Du må gjøre tolkens jobb selv. Det trenger ikke ta lang tid, hvis du leser koden tre ganger og ser etter én ting hver gang.</p>

      <h3>Første gang: bare formen</h3>
      <p>Les uten å tenke på om svaret er riktig:</p>
      <ul>
        <li>Er navnet og parametrene slik oppgaven sier?</li>
        <li>Er alle variabler laget før de brukes?</li>
        <li>Er det kolon etter <code>def</code>, <code>if</code>, <code>else</code>, <code>for</code> og <code>while</code>?</li>
        <li>Står <code>return</code> riktig langt inn, og gir alle veier et svar?</li>
      </ul>

      <h3>Andre gang: følg et lite eksempel</h3>
      <p>Funksjonen skal gi navnet med flest poeng. Ved likt skal den som står først, vinne:</p>
      <Kode kode={PROGRAM.kontroll} />
      <p>Lag en kolonne for hver variabel, og en rad for hver runde. Velg data der to er like, for det er der feilen pleier å være:</p>
      <Runder kode={PROGRAM.kontrollSpor} linje={3} variabler={["navn", "best"]} utenKode />
      <p>Cam har like mange poeng som Ada, men <code>5 &gt; 5</code> er usant, og Ada beholder plassen. Hadde det stått <code>&gt;=</code>, ville Cam vunnet. Bruk verdiene som står i tabellen, ikke dem du <i>mener</i> skal stå der.</p>

      <h3>Tredje gang: typer og grenser</h3>
      <p>Pek på hvert navn og spør hva slags verdi det er. Er <code>navn</code> en tekst eller en ordbok? Er <code>fag[kode]</code> et tall eller en liste? Prøv til slutt med en tom liste.</p>

      <h3>Finn feilene</h3>
      <p>Funksjonen skal gi snittet i hvert fag. <code>resultater</code> er en liste med <code>[navn, fagkode, poeng]</code>.</p>
      <Kode kode={PROGRAM.medFeil} />
      <Tabell
        kolonner={["Lesing", "Det du ser"]}
        rader={[
          ["formen", <><code>return fag</code> på linje 9 står inne i løkken. Bare det første faget blir regnet ut</>],
          ["typene", <>linje 8 deler på <code>len(fag)</code>, som er antall fag. Det skal være antall poeng, <code>len(fag[kode])</code></>],
          ["grensene", "med en tom liste blir det ingen runder, og funksjonen gir None i stedet for en tom ordbok"],
        ]}
      />
      <Testtabell kode={PROGRAM.medFeil} tester={TESTER_GRENSER.fag} />
      <p>Med feilene rettet:</p>
      <Kode kode={PROGRAM.utenFeil} />
      <Testtabell kode={PROGRAM.utenFeil} tester={TESTER_GRENSER.fag} />
      <VanligFeil>Å lese det du mente å skrive. Følg linjene med fingeren, og skriv ned verdiene. Når du bare ser over koden, finner du nesten aldri egne feil.</VanligFeil>
      <Husk>Form, eksempel, grenser. Tre raske lesinger er bedre enn én lang.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov8} />
        <p>Løkken går etter plassnummer. Når «på» fjernes fra plass 0, flytter «av» seg dit, men løkken går videre til plass 1. Du møtte dette i forelesning 8. Lag en ny liste i stedet:</p>
        <KodeMedUtskrift kode={PROGRAM.prov8Riktig} />
      </>}>
        <p>Følg koden med papir og blyant. Hva skrives ut, og hvorfor er det feil?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
