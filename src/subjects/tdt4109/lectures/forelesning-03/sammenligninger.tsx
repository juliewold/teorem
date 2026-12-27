import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, les: string) => [<code>{uttrykk}</code>, les, <Svar uttrykk={uttrykk} utenType />];

// Tema 3.1: sammenligninger gir en sannhetsverdi.
export function TemaSammenligninger() {
  return (
    <div className="itgk-tema">
      <p>Et program må kunne svare på spørsmål: Er kunden over 18? Er det tomt på lager? En <b>sammenligning</b> er et slikt spørsmål. Svaret er alltid <code>True</code> eller <code>False</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.spor} />
      <p>Python har seks tegn for å sammenligne:</p>
      <Tabell
        kolonner={["Uttrykk", "Les det som", "Svar"]}
        rader={[
          rad("5 == 5", "er lik"),
          rad("5 != 5", "er ikke lik"),
          rad("5 < 5", "er mindre enn"),
          rad("5 <= 5", "er mindre enn eller lik"),
          rad("5 > 5", "er større enn"),
          rad("5 >= 5", "er større enn eller lik"),
        ]}
      />
      <p>Alle radene sammenligner 5 med 5. Slik ser du hva likhetstegnet i <code>&lt;=</code> og <code>&gt;=</code> gjør: Da er selve grensen med.</p>

      <h3><code>=</code> gir verdi, <code>==</code> spør</h3>
      <Sporing kode={PROGRAM.likhet} />
      <p>Linje 1 og 3 er ordrer: «<code>x</code> skal være …». Linje 2 og 4 er spørsmål: «er <code>x</code> lik 5?». Et spørsmål endrer aldri variabelen.</p>
      <Husk>Ett likhetstegn gir en variabel verdi. To likhetstegn sammenligner.</Husk>

      <h3>Regnestykker går først</h3>
      <p>Python regner ut begge sidene før den sammenligner. Du trenger derfor ingen parenteser her:</p>
      <Utregning uttrykk="3 + 4 > 2 * 3" />
      <p>Et nyttig eksempel er å spørre om et tall er et partall. Da er resten 0 når du deler på 2:</p>
      <KodeMedUtskrift kode={PROGRAM.partall} />

      <h3>Svaret kan lagres</h3>
      <Sporing kode={PROGRAM.lagre} />
      <p><code>frost</code> får verdien <code>True</code>. Gi slike variabler navn som kan leses som en påstand, for eksempel <code>frost</code>, <code>er_medlem</code> eller <code>ferdig</code>.</p>

      <h3>To grenser på en gang</h3>
      <p>Du kan skrive to sammenligninger etter hverandre, som i matematikk. Hele kjeden er sann bare når begge er det:</p>
      <Utregning uttrykk="13 <= alder < 20" med="alder = 16" />
      <Utregning uttrykk="13 <= alder < 20" med="alder = 20" />

      <h3>Tegnene må skrives riktig</h3>
      <KodeMedUtskrift kode={PROGRAM.galtTegn} />
      <p>Likhetstegnet skal stå sist: <code>&gt;=</code> og <code>&lt;=</code>. Det kan heller ikke være mellomrom mellom tegnene. Matematikktegnene ≤, ≥ og ≠ finnes ikke i Python.</p>

      <h3>Ulike typer</h3>
      <KodeMedUtskrift kode={PROGRAM.tekstTall} />
      <p>Du kan alltid spørre om to verdier er like. Teksten <code>"5"</code> og tallet 5 er ikke det, så svaret er <code>False</code>. Men Python kan ikke avgjøre hvem av dem som er <i>størst</i>, så linje 2 gir TypeError.</p>
      <VanligFeil>Tall fra <code>input()</code> er tekst. Glemmer du <code>int()</code>, er <code>svar == 5</code> alltid <code>False</code>, også når brukeren skriver 5.</VanligFeil>

      <ProvSelv svar={<>
        <p>På linje 3 regnes <code>a + 5</code> ut først, så sammenlignes 9 med 9, og til slutt får <code>c</code> svaret.</p>
        <SporingSvar kode={PROGRAM.prov1} />
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
