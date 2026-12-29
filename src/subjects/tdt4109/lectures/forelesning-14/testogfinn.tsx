import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, KunnskapsTag, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";
import { FINN_FEILEN } from "./oppgaver";

// Tema 14.1: test en funksjon, og finn feilen når svaret er galt.
export function TemaTestOgFinn() {
  return (
    <div className="itgk-tema">
      <p>En funksjon er lett å prøve: Kall den med verdier der du vet svaret. Du kan gjøre det samme i hodet. Spørsmålet er hvilke verdier du skal velge.</p>
      <Tabell
        kolonner={["Slags verdi", "For prisen på en pakke", "Avslører"]}
        rader={[
          ["En vanlig", "7400 gram", "feil i selve regningen"],
          ["Rett på grensen", "5000 gram", "feil i < og <="],
          ["Rett over grensen", "5001 gram", "feil i avrunding"],
          ["Den minste", "1 gram", "feil i startverdier"],
          ["En stor", "30 000 gram", "glemt maksgrense"],
        ]}
      />
      <p>Her er et forslag til <code>pris</code> som er kortere enn det forrige:</p>
      <Kode kode={PROGRAM.prisFeil} />
      <Testtabell kode={PROGRAM.prisFeil} tester={TESTER.pris} />
      <p>Fire av fem er riktige. Bare grensen på nøyaktig 5000 gram avslører feilen: <code>5000 // 1000 + 1</code> er 6, men det er bare fem påbegynte kilo.</p>
      <Husk>Bestem hva svaret skal være <i>før</i> du ser hva funksjonen gir. Ellers er det lett å godta et galt svar.</Husk>

      <h3>Finn ut hvor det går galt</h3>
      <p>Gjennomsnittet av 4, 6 og 8 er 6, men denne funksjonen er uenig:</p>
      <KodeMedUtskrift kode={PROGRAM.feilsok} />
      <p>Når du har Python tilgjengelig, kan du sette inn en <code>print</code> i løkken og se på verdiene underveis:</p>
      <KodeMedUtskrift kode={PROGRAM.feilsokPrint} />
      <p><code>total</code> skulle vært 4, 10 og 18. I stedet blir den byttet ut i hver runde. Linje 4 skriver over <code>total</code> i stedet for å legge til: det skal stå <code>total += t</code>, ikke <code>total = t</code>. For hånd er det sporingstabellen som gir deg det samme bildet.</p>

      <h3>Stopp programmet underveis</h3>
      <p>Med en <b>debugger</b> slipper du å skrive ekstra <code>print</code>. Programmet stopper der du vil, og du ser verdien til alle variablene. Det er sporingstabellen igjen, men nå fyller datamaskinen den ut:</p>
      <Tabell
        kolonner={["Du vil", "I Thonny", "I VS Code"]}
        rader={[
          ["starte", "Run → Debug current script", "klikk til venstre for et linjenummer, og velg Run → Start Debugging"],
          ["kjøre én linje", "Step over", "Step Over"],
          ["gå inn i funksjonen som kalles", "Step into", "Step Into"],
          ["se verdiene", "View → Variables", "feltet Variables til venstre"],
        ]}
      />
      <p>Prøv det på <code>snitt</code>. Etter to runder er <code>total</code> 6 og ikke 10, og da vet du hvilken linje du skal lete på. <KunnskapsTag type="grunn" /> Dette er et arbeidsverktøy. Du trenger ikke debuggeren for å løse oppgavene.</p>

      <h3>Les feilmeldingen</h3>
      <p>Den nederste linjen i en feilmelding sier hva som er galt. Linjen over sier hvor. Disse er vanlige når du skriver funksjoner:</p>
      <Tabell
        kolonner={["Melding", "Vanlig årsak"]}
        rader={[
          [<><code>TypeError</code>: missing 1 required positional argument</>, "Kallet har for få argumenter"],
          [<><code>NameError</code>: name … is not defined</>, "Skrivefeil, eller en lokal variabel brukt utenfor funksjonen"],
          [<><code>UnboundLocalError</code></>, "En global variabel får verdi inne i funksjonen"],
          [<><code>TypeError</code>: … and 'NoneType'</>, "Funksjonen mangler return"],
          [<><code>ValueError</code>: not enough values to unpack</>, "Flere navn enn returverdier"],
        ]}
      />
      <VanligFeil>Feilen er ikke alltid på linjen Python peker på. En funksjon som mangler <code>return</code>, gir først feil når svaret brukes, gjerne langt unna.</VanligFeil>

      <ProvSelv svar={<>
        <Testtabell kode={PROGRAM.lengstFeil} tester={TESTER.lengst} />
        <p>Betingelsen sammenligner tekstene i alfabetet, ikke lengden. «trikk» kommer sist i alfabetet, så den første testen gikk bra ved en tilfeldighet. Det skal stå <code>len(o) &gt; len(beste)</code>:</p>
        <Testtabell kode={PROGRAM.lengst} tester={TESTER.lengst} />
      </>}>
        <p>Funksjonen skal returnere det lengste ordet. Kallet <code>lengst(["bil", "trikk", "buss"])</code> gir riktig svar. Finn en liste med to ord som avslører feilen.</p>
        <Kode kode={PROGRAM.lengstFeil} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Funksjonen er skrevet, men den er feil. Kjør testene, les hva de viser, og rett koden. Du skal ikke skrive funksjonen på nytt.</p>
      <KodeOppgave oppgave={FINN_FEILEN} />
    </div>
  );
}
