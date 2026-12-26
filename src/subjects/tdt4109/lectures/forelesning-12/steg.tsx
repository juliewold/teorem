import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";
import { DAGER_UNDER } from "./oppgaver";

// Tema 12.3: skriv funksjonen i små steg.
export function TemaSteg() {
  return (
    <div className="itgk-tema">
      <p>Du trenger ikke skrive hele funksjonen ovenfra og ned. Begynn med det du er sikker på, og legg til én ting om gangen. Her er <code>dager_over</code> i fire versjoner.</p>

      <h3>1. Skjelettet</h3>
      <p>Svaret skal være en liste. Mer trenger du ikke vite for å skrive dette:</p>
      <KodeMedUtskrift kode={PROGRAM.skjelett} />
      <p>Svaret er galt, men det har riktig type. Skriv alltid <code>return</code> med en gang, så blir den ikke glemt.</p>

      <h3>2. Løkken</h3>
      <p>Gå gjennom alt, og ta med alt. Nå ser du at løkken gir dager og ikke tall:</p>
      <KodeMedUtskrift kode={PROGRAM.alleDager} />

      <h3>3. Regelen</h3>
      <KodeMedUtskrift kode={PROGRAM.medKrav} />
      <p>Regelen er riktig, men tirsdag har ikke noe tall. Feilen kom i det vi la til nå, så vi vet hvor vi skal lete.</p>

      <h3>4. Det spesielle</h3>
      <KodeMedUtskrift kode={PROGRAM.ferdig} />
      <p>Sammenlign med tabellen du laget for hånd. Radene er de samme:</p>
      <Runder kode={PROGRAM.runder} linje={4} variabler={["dag", "kwh", "svar"]} utenKode />
      <p>Til slutt prøver vi tilfellene som ikke var med i eksemplet:</p>
      <Testtabell kode={PROGRAM.ferdig.split("\n\n")[0]} tester={TESTER.dager} />
      <p>Den tomme ordboken krever ingen egen linje. Løkken får null runder, og <code>[]</code> er riktig svar.</p>

      <KodeOppgave oppgave={DAGER_UNDER} />

      <h3>Når du ikke kan kjøre koden</h3>
      <p>Når du skriver uten å kjøre koden, får du ingen utskrift. Stegene virker like godt. Skriv skjelettet, så løkken, så regelen, så det spesielle. Går du tom for tid etter steg 3, har du en funksjon som virker i de fleste tilfellene, og ikke et halvt svar.</p>
      <VanligFeil><code>return svar</code> inne i løkken. Da er funksjonen ferdig etter første runde. <code>return</code> skal stå like langt inn som <code>for</code>.</VanligFeil>
      <Husk>Skjelett, løkke, regel, spesielt.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov3} />
        <p><b>Skjelettet</b> er <code>best = None</code> og <code>return best</code>. <b>Løkken</b> går gjennom dagene. <b>Regelen</b> er «større enn den beste til nå». Det <b>spesielle</b> er None i dataene, og at det ikke finnes noen beste ennå. <code>best</code> er en <i>dag</i>, og derfor sammenlignes det med <code>forbruk[best]</code>.</p>
      </>}>
        <p>Skriv <code>mest(forbruk)</code> i fire steg. Den skal returnere dagen med høyest forbruk. Dager med None skal hoppes over, og er ingen dager målt, skal den returnere None.</p>
      </ProvSelv>
    </div>
  );
}
