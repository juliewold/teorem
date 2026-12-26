import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, PROGRAM, TESTER, TILFELDIG } from "./eksempler";

// Tema 6.12: oppgaver med lister.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Oppgavene bruker lister på de måtene du har lært i denne forelesningen.</p>

      <h3>Oppgave 1: Hvilken type?</h3>
      <p>Hvilken type har hvert uttrykk? Velg Error hvis det gir feil. Hvert uttrykk starter med den samme listen:</p>
      <Kode kode="c = [1, 2]" />
      <Kryssoppgave svar="type" uttrykk={EKSAMEN.typer} med="c = [1, 2]" valg={["int", "list", "tuple", "NoneType", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 2: Slicing</h3>
      <Kode kode={'s = "python"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.utdrag} med="s = 'python'" valg={["'pyt'", "'hon'", "'pto'", "'nohtyp'", "''"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 3: Hva er igjen i listene?</h3>
      <Kode kode={PROGRAM.metoder} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.metoder} />
        <p><code>z</code> er en egen liste fra <code>sorted</code>. <code>z[0]</code> er 1 og <code>z[-1]</code> er 3, og de legges bakerst i <code>x</code>.</p>
      </>}>
        <p>Hvilke tre linjer skrives ut?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 4: Lister i funksjoner</h3>
      <Kode kode={PROGRAM.funksjon} />
      <ProvSelv svar={<>
        <Sporing kode={PROGRAM.funksjon} />
        <p><code>a.append(4)</code> endrer listen <code>x</code>. <code>b = b + [5]</code> lager en ny liste og flytter bare det lokale navnet, så <code>y</code> er urørt.</p>
      </>}>
        <p>Hva skrives ut? Hva ville skjedd med <code>b += [5]</code>?</p>
      </ProvSelv>
      <p>Med <code>b += [5]</code> ville også <code>y</code> blitt <code>[2, 5]</code>.</p>

      <h3>Oppgave 5: Hvilket forslag er riktig?</h3>
      <p><code>topp(tall, n)</code> skal returnere de <code>n</code> største tallene, med det største først. Listen som sendes inn, skal ikke endres.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.topp1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.topp2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.topp3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.topp4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> returnerer riktig svar, men sorterer listen til den som kaller:</p>
        <KodeMedUtskrift kode={PROGRAM.topp1Bruk} />
        <p><b>Forslag 2</b> gir <code>ny</code> verdien <code>None</code>, for <code>sort</code> har ikke noe svar.</p>
        <Testtabell kode={PROGRAM.topp2} tester={TESTER.topp} />
        <p><b>Forslag 3</b> tar med ett tall for mye. <code>ny[:n]</code> gir allerede <code>n</code> tall.</p>
        <Testtabell kode={PROGRAM.topp3} tester={TESTER.topp} />
        <p><b>Forslag 4</b> er riktig.</p>
        <Testtabell kode={PROGRAM.topp4} tester={TESTER.topp} />
      </>}>
        <p>Ett forslag gir riktig returverdi, men bryter likevel kravet. Hvilket?</p>
      </ProvSelv>

      <h3>Oppgave 6: Finn feilene</h3>
      <p><code>trekk(n, hoyeste)</code> skal returnere <code>n</code> <i>ulike</i> tilfeldige tall fra 1 til og med <code>hoyeste</code>. Her er det tre feil:</p>
      <Kode kode={TILFELDIG.feil} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Feil", "Hvorfor"]}
          rader={[
            [<code>range(n + 1)</code>, "Gir ett tall for mye"],
            [<code>randint(0, hoyeste)</code>, "0 skal ikke være med. randint har med begge grensene"],
            ["Ingen sjekk", "Samme tall kan bli trukket flere ganger"],
          ]}
        />
        <Kode kode={TILFELDIG.riktig} />
        <p>Vi vet ikke hvor mange trekninger som trengs, fordi noen blir forkastet. Derfor er <code>while</code> riktig. Løkken stopper aldri hvis <code>n</code> er større enn <code>hoyeste</code>.</p>
      </>}>
        <p>Rett koden. Må du bytte ut <code>for</code> med <code>while</code>?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 7: Gjennomsnitt per person</h3>
      <p>Hver rad i <code>data</code> er et navn fulgt av minst ett tall, for eksempel <code>["Ali", 4, 6]</code>. Skriv <code>snittliste(data)</code>, som returnerer en liste med tupler på formen <code>(navn, gjennomsnitt)</code>.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.snittliste} />
        <Testtabell kode={PROGRAM.snittliste} tester={TESTER.snittliste} />
        <p>Tre ting gir ofte trekk: å ta med navnet i summen, å glemme de doble parentesene i <code>append</code>, og å rykke <code>return</code> for langt inn.</p>
      </>}>
        <p>Hva skal funksjonen returnere for en tom liste?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 8: Jevn ut en måling</h3>
      <p><code>glatt(tall)</code> skal returnere en ny liste der hvert tall er byttet ut med gjennomsnittet av seg selv og de to naboene. Det første og det siste tallet skal stå uendret.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.glatt} />
        <Testtabell kode={PROGRAM.glatt} tester={TESTER.glatt} />
        <p>Løkken går fra 1 til <code>len(tall) - 1</code>, så begge naboene finnes alltid. Verdiene leses fra <code>tall</code> og skrives til <code>ny</code>. Skriver du rett i <code>tall</code>, bruker neste runde en nabo som allerede er endret:</p>
        <Kode kode={PROGRAM.glattFeil} />
        <Testtabell kode={PROGRAM.glattFeil} tester={TESTER.glatt} />
      </>}>
        <p>Regn ut <code>glatt([0, 3, 9, 0])</code> for hånd først. Hvorfor trenger du en kopi?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>
      <h3>Oppgave 9: Hvor er de høye?</h3>
      <p><code>hoye_plasser(tall, grense)</code> skal returnere plassene der tallet er større enn <code>grense</code>, i stigende rekkefølge. Verdiene skal ikke endres. Skriv funksjonen uten å kjøre den først.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.hoyePlasser} />
        <p>Løkken går over både plassen og verdien med <code>enumerate</code>. Plassen legges i <code>ut</code>, ikke verdien. Testen er <code>&gt;</code>, ikke <code>&gt;=</code>, fordi grensen ikke skal være med.</p>
      </>}>
        <p>Hva er forskjellen mellom å legge til <code>i</code> og å legge til <code>t</code>? Hva blir svaret for <code>[4, 9, 2, 7]</code> med grense 5?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>
      <Husk>Still tre spørsmål til hver listeoppgave: Trenger jeg verdien eller plassen? Skal listen endres, eller skal jeg lage en ny? Hva skjer med en tom liste?</Husk>
    </div>
  );
}
