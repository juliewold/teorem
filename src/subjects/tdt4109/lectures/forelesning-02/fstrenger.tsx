import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 2.3: f-strenger setter verdier inn i tekst.
export function TemaFStrenger() {
  return (
    <div className="itgk-tema">
      <p>En <b>f-streng</b> er en tekst med hull i. Python fyller hullene med verdier:</p>
      <KodeMedUtskrift kode={PROGRAM.fForst} />
      <Deler deler={[{ kode: "f", navn: "gjør det til en f-streng" }, { kode: "\"Hei, ", navn: "fast tekst", type: "str" }, { kode: "{navn}", navn: "hull med en variabel" }, { kode: "!\"", navn: "fast tekst", type: "str" }]} />
      <p>Alt utenfor krøllparentesene vises som det står. Innholdet i <code>{"{ }"}</code> leser Python som vanlig kode.</p>

      <h3>Tre måter å skrive det samme på</h3>
      <KodeMedUtskrift kode={PROGRAM.treMater} />
      <p>De tre linjene gir samme utskrift. Med <code>+</code> må du gjøre om tallet og passe på hvert mellomrom selv. I f-strengen ser koden nesten ut som resultatet, og tallet gjøres om til tekst for deg.</p>

      <h3>Uttrykk i krøllparentesene</h3>
      <p>Der kan det stå et helt uttrykk, ikke bare en variabel:</p>
      <KodeMedUtskrift kode={PROGRAM.fUttrykk} />
      <Utregning uttrykk={'f"Areal: {bredde * lengde}"'} med="bredde = 4; lengde = 6" />
      <p>Python regner ut hvert uttrykk og setter svaret inn i teksten. Er regnestykket langt, er det ryddigere å lagre svaret i en variabel først.</p>

      <h3>Resultatet er en vanlig tekst</h3>
      <p>En f-streng kan lagres i en variabel. Verdiene settes inn når linjen kjøres, og teksten følger ikke med hvis variabelen endrer seg senere:</p>
      <Sporing kode={PROGRAM.fLagre} />
      <p>Siden resultatet er tekst, regner Python ikke videre med det som et tall:</p>
      <KodeMedUtskrift kode={PROGRAM.fIkkeTall} />

      <h3>Hvis noe mangler</h3>
      <KodeMedUtskrift kode={PROGRAM.utenF} />
      <p>Uten <code>f</code> er krøllparentesene vanlige tegn. Uten krøllparenteser er <code>navn</code> bare et ord. Ingen av delene gir feilmelding.</p>
      <Tabell
        kolonner={["Du ser i utskriften", "Du har trolig glemt"]}
        rader={[
          [<code>{"Hei, {navn}!"}</code>, <>bokstaven <code>f</code> foran teksten</>],
          [<code>Hei, navn!</code>, "krøllparentesene"],
        ]}
      />
      <Husk>f foran teksten, og krøllparenteser rundt det Python skal regne ut. Du trenger begge.</Husk>

      <h3>Anførselstegn inni</h3>
      <p>Skal det stå anførselstegn i teksten, bruker du den andre typen ytterst:</p>
      <KodeMedUtskrift kode={PROGRAM.fAnforsel} />
      <VanligFeil>Ikke sett <code>str()</code> eller <code>+</code> inn i en f-streng for å skjøte. <code>{'f"Alder: {alder}"'}</code> gjør hele jobben, uansett hvilken type <code>alder</code> har.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov3} />
        <p>På linje 3 regnes alle tre hullene ut, mens <code>+</code> og <code>=</code> utenfor er vanlige tegn. Linje 4 mangler <code>f</code>, så teksten står urørt. Etter kommaet kommer tallet 7.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
    </div>
  );
}
