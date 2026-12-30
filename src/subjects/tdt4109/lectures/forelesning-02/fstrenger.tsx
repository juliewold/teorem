import { Forutsi } from "../shared/aktiv";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 2.8: f-strenger setter verdier inn i tekst.
export function TemaFStrenger() {
  return (
    <div className="itgk-tema">
      <p>En <b>f-streng</b> er en tekst med hull i. Python fyller hullene med verdier:</p>
      <KodeMedUtskrift kode={PROGRAM.fForst} />
      <Deler deler={[{ kode: "f", navn: "gjør det til en f-streng" }, { kode: "\"Hei, ", navn: "fast tekst", type: "str" }, { kode: "{navn}", navn: "hull med en variabel" }, { kode: "!\"", navn: "fast tekst", type: "str" }]} />
      <p>Alt utenfor krøllparentesene vises som det står. Innholdet i <code>{"{ }"}</code> leser Python som vanlig kode.</p>

      <h3>Tre måter å skrive det samme på</h3>
      <KodeMedUtskrift kode={PROGRAM.treMater} />
      <p>De tre linjene gir samme utskrift. Med <code>+</code> må du gjøre om tallet til tekst og sette inn hvert mellomrom selv. I f-strengen står koden nesten slik teksten ser ut, og Python gjør tallet om til tekst for deg.</p>

      <h3>Uttrykk i krøllparentesene</h3>
      <p>Mellom krøllparentesene kan det stå et helt uttrykk:</p>
      <KodeMedUtskrift kode={PROGRAM.fUttrykk} />
      <Utregning uttrykk={'f"Areal: {bredde * lengde}"'} med="bredde = 4; lengde = 6" />
      <p>Python regner ut uttrykket og setter svaret inn i teksten. Er regnestykket langt, er det ryddigere å lagre svaret i en variabel først.</p>

      <h3>Resultatet er en vanlig tekst</h3>
      <p>En f-streng kan lagres i en variabel. Verdiene settes inn når linjen kjøres. Endrer du variabelen senere, endres ikke teksten:</p>
      <Sporing kode={PROGRAM.fLagre} />
      <p>Siden resultatet er tekst, regner Python ikke videre med det som et tall:</p>
      <KodeMedUtskrift kode={PROGRAM.fIkkeTall} />

      <h3>Hvis noe mangler</h3>
      <KodeMedUtskrift kode={PROGRAM.utenF} />
      <p>Uten <code>f</code> er krøllparentesene vanlige tegn. Uten krøllparenteser er <code>navn</code> bare et ord. Ingen av delene gir feilmelding, så du må se etter selv.</p>
      <Tabell
        kolonner={["Du ser i utskriften", "Du har trolig glemt"]}
        rader={[
          [<code>{"Hei, {navn}!"}</code>, <>bokstaven <code>f</code> foran teksten</>],
          [<code>Hei, navn!</code>, "krøllparentesene"],
        ]}
      />
      <Husk><code>f</code> foran teksten, og krøllparenteser rundt det Python skal regne ut. Du trenger begge.</Husk>

      <h3>Anførselstegn inni</h3>
      <p>Skal teksten inneholde anførselstegn, bruker du den andre typen ytterst:</p>
      <KodeMedUtskrift kode={PROGRAM.fAnforsel} />
      <VanligFeil>Ikke bruk <code>str()</code> eller <code>+</code> inne i en f-streng for å skjøte tekst. <code>{'f"Alder: {alder}"'}</code> gjør hele jobben, uansett hvilken type <code>alder</code> har.</VanligFeil>

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hva skrives ut?"
        kode={PROGRAM.prov3}
        valg={[
          { linjer: ["3 + 4 = 7", "{x} + {y} = 7"], forklaring: <>Linje 3 er en f-streng, så de tre hullene regnes ut. Linje 4 mangler <code>f</code>, så teksten står urørt. Etter kommaet kommer x + y, som er 7.</> },
          { linjer: ["3 + 4 = 7", "{x} + {y} = 3 4"], forklaring: <>Etter kommaet er <code>x + y</code> et uttrykk, så Python regner det ut til 7. Den skriver ikke ut x og y hver for seg.</> },
          { linjer: ["{x} + {y} = 7", "3 + 4 = 7"], forklaring: <>Hver <code>print</code> skriver ut sin linje i den rekkefølgen de står. Linje 3 er den med <code>f</code>, og den kommer først.</> },
          { linjer: ["3 + 4 = 7"], forklaring: <>Det står to <code>print</code>-kall, så det kommer to linjer. Linje 4 skriver ut <code>{"{x}"}</code> og <code>{"{y}"}</code> som vanlige tegn.</> },
        ]}
      />
    </div>
  );
}
