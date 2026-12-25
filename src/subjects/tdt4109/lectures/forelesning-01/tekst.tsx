import type { ReactNode } from "react";
import { KodeMedUtskrift } from "../shared/kode";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { EgetUttrykk, Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

// Tema 1.6: operatorer på tekst, blandede typer og sannhetsverdier.
export function TemaTekst() {
  return (
    <div className="itgk-tema">
      <p>Samme tegn kan gjøre ulike ting. Python ser på typene på begge sider av operatoren før den bestemmer seg.</p>

      <h3>Pluss skjøter tekst</h3>
      <Tabell kolonner={["Uttrykk", "Svar", ""]} rader={[rad("4 + 5", "To tall legges sammen"), rad("\"4\" + \"5\"", "To tekster skjøtes")]} />
      <p>Pluss legger ikke til mellomrom. Vil du ha det, må det stå i en av tekstene. <code>"sol" + "skinn"</code> gir <Svar uttrykk={'"sol" + "skinn"'} />, og <code>"god " + "jul"</code> gir <Svar uttrykk={'"god " + "jul"'} />.</p>

      <h3>Gange gjentar tekst</h3>
      <p>En tekst kan ganges med et heltall. <code>"ha" * 3</code> gir <Svar uttrykk={'"ha" * 3'} />.</p>

      <h3>Resten gir TypeError</h3>
      <p>Når operatoren ikke er laget for typene, stopper programmet med kjørefeilen <code>TypeError</code>. Feilmeldingen sier hvilke typer som ikke passer sammen:</p>
      <KodeMedUtskrift kode={PROGRAM.rom} />
      <p>Løsningen er å gjøre den ene verdien om til den andre typen. Det viser vi i tema 1.7.</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hvorfor"]}
        rader={[
          rad("\"rom\" + 4", "Python gjetter ikke om du vil skjøte eller regne"),
          rad("\"rom\" - \"r\"", "Minus finnes ikke for tekst"),
          rad("\"ha\" * 3.0", "Antallet må være et heltall, ikke et flyttall"),
          rad("\"ha\" * \"3\"", "Tekst kan ikke ganges med tekst"),
        ]}
      />
      <VanligFeil><code>print("Sum: " + 40)</code> gir TypeError, mens <code>print("Sum:", 40)</code> virker. Med komma får <code>print</code> to verdier å vise. Med pluss prøver Python å lage én verdi av dem først.</VanligFeil>

      <h3>Er de like?</h3>
      <p>To likhetstegn, <code>==</code>, spør om verdiene er like. Svaret er alltid <code>True</code> eller <code>False</code>. Ett likhetstegn er tilordning, som du lærte i tema 1.5.</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("5 == 5", "Samme tall"),
        rad("5 == 5.0", "Samme tallverdi, selv om typene er ulike"),
        rad("5 == \"5\"", "Et tall er aldri lik en tekst"),
      ]} />
      <p>Python regner ferdig på begge sider før den sammenligner:</p>
      <Utregning uttrykk="6 - 1 == 5.0" />

      <h3>True og False i regnestykker</h3>
      <p>Når du regner med sannhetsverdier, teller <code>True</code> som 1 og <code>False</code> som 0. <code>True + True</code> gir <Svar uttrykk="True + True" />.</p>

      <h3>Slik finner du typen til et helt uttrykk</h3>
      <ol>
        <li>Finn operasjonen som går først.</li>
        <li>Er operatoren lov for de to typene? Hvis ikke, gir uttrykket feil.</li>
        <li>Skriv ned svaret med riktig type, og gå videre til neste operasjon.</li>
      </ol>
      <p>Her er metoden brukt på tre uttrykk:</p>
      <Utregning uttrykk="9 // 2 * 1.0" />
      <Utregning uttrykk="10 / 5 == 2" />
      <Utregning uttrykk={'"7" * 2 + 7'} />
      <p>Først blir <code>"7" * 2</code> til teksten <code>"77"</code>. Så prøver Python å legge teksten og tallet 7 sammen, og det går ikke. Feilen ligner på den i tema 1.7.</p>
      <Husk>Den <b>siste</b> operasjonen bestemmer typen til svaret.</Husk>

      <ProvSelv svar={<Utregning uttrykk={'"1" * 2 + "0"'} />}>
        <p>Hva blir <code>"1" * 2 + "0"</code>, og hvilken type har svaret?</p>
      </ProvSelv>

      <h3>Kontroller dine egne utregninger</h3>
      <p>Bland gjerne typer, og forutsi svaret før du leser utregningen.</p>
      <EgetUttrykk start={'"ab" * 2 + "c"'} />
    </div>
  );
}
