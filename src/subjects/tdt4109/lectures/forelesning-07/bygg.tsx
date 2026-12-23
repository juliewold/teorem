import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { Utregning } from "../shared/utregning";
import { PROGRAM } from "./eksempler";

// Tema 7.6: gå gjennom en tekst og bygg en ny.
export function TemaBygg() {
  return (
    <div className="itgk-tema">
      <p>En <code>for</code>-løkke går gjennom teksten tegn for tegn. Her telles vokalene:</p>
      <Runder kode={PROGRAM.tell} linje={3} variabler={["tegn", "vokaler"]} />

      <h3>Bygg en ny tekst</h3>
      <p>Siden en tekst ikke kan endres, bygger du en ny. Start med en tom tekst, og legg til tegnene du vil ha med:</p>
      <Runder kode={PROGRAM.fjernVokaler} linje={3} variabler={["tegn", "ny"]} />
      <p>Det er det samme mønsteret som å bygge en liste med <code>append</code>. Forskjellen er at <code>ny += tegn</code> lager en ny tekst hver gang.</p>

      <h3>Rekkefølgen avgjør</h3>
      <p>Setter du det nye tegnet <i>foran</i>, blir teksten snudd:</p>
      <Runder kode={PROGRAM.snu} linje={3} variabler={["tegn", "ny"]} />
      <p><code>ordet[::-1]</code> gir det samme. Du skal kunne begge, for på eksamen kan det stå at slicing ikke er lov.</p>

      <h3>Når plassen betyr noe</h3>
      <p>Alle sifrene i et kortnummer skal skjules, bortsett fra de fire siste. Da må du vite hvor du er, og bruker <code>range(len(…))</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.bytt} />

      <h3>Regn med tegn</h3>
      <p>Hvert tegn har et nummer. <code>ord</code> gir nummeret, og <code>chr</code> går tilbake. Bokstavene a til z har numre etter hverandre, så du kan flytte en bokstav bortover i alfabetet:</p>
      <Utregning uttrykk="chr(ord('c') + 2)" />
      <p>Hva kommer etter z? Regn om til 0–25, og bruk <code>% 26</code> for å begynne forfra igjen:</p>
      <KodeMedUtskrift kode={PROGRAM.flytt} />
      <VanligFeil>Å glemme <code>ny = ""</code> før løkken, eller å skrive den inne i løkken. Da starter den på nytt i hver runde.</VanligFeil>
      <Husk>Tom tekst før løkken, legg til i løkken, bruk resultatet etter løkken.</Husk>

      <ProvSelv svar={<Kodesporing kode={PROGRAM.prov6} />}>
        <p>Lag en tabell med <code>i</code> og <code>ny</code>. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
