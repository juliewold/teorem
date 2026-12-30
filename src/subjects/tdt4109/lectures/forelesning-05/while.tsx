import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { EVIG, PROGRAM } from "./eksempler";
import { SUMMER_TIL } from "./oppgaver";

// Tema 5.1: while, når betingelsen sjekkes, og løkker som aldri stopper.
export function TemaWhile() {
  return (
    <div className="itgk-tema">
      <p><code>while</code> ligner på <code>if</code>. Forskjellen er at Python går <b>tilbake og sjekker betingelsen på nytt</b> når blokken er ferdig:</p>
      <Sporing kode={PROGRAM.nedtelling} />
      <p>Følg linjenumrene i tabellen. Etter linje 4 kommer linje 2 igjen. Først når <code>n &gt; 0</code> er usann, går Python videre til linje 5, som ikke er rykket inn.</p>
      <p>Hver gang blokken kjøres, kaller vi det en <b>runde</b>. En tabell med én rad per runde er kortere å skrive og lettere å lese:</p>
      <Runder kode={PROGRAM.nedtelling} linje={2} variabler={["n"]} utskrift utenKode />
      <p>Raden viser verdien <i>etter</i> runden. Betingelsen ble sann tre ganger, men den ble sjekket fire ganger. Den siste sjekken er den som stopper løkken.</p>

      <h3>Når du ikke vet antall runder</h3>
      <p>1000 kroner vokser med 25 % i året. Hvor mange år tar det før beløpet er doblet? Du trenger ikke vite svaret for å skrive løkken. Du må bare vite når den skal fortsette:</p>
      <Runder kode={PROGRAM.sparing} linje={3} variabler={["saldo", "aar"]} />
      <p>Løkken skal stoppe når saldoen er <i>minst</i> 2000. Betingelsen er det motsatte: Fortsett så lenge saldoen er <i>under</i> 2000.</p>
      <Husk>Betingelsen i <code>while</code> sier når løkken skal <b>fortsette</b>. Står det «til» i oppgaven, må du snu betingelsen.</Husk>

      <h3>Betingelsen sjekkes bare i toppen</h3>
      <KodeMedUtskrift kode={PROGRAM.midtI} />
      <p>Hvorfor skrives 16 ut når <code>x</code> skal være under 10? Betingelsen ble sjekket da <code>x</code> var 4, og den var sann. Blokken kjøres da én gang til, så <code>x</code> blir 16 og skrives ut. Betingelsen sjekkes ikke igjen før blokken er ferdig.</p>
      <p>Betingelsen sjekkes også <i>før</i> første runde. Er den usann med en gang, blir det ingen runder:</p>
      <KodeMedUtskrift kode={PROGRAM.ingenRunder} />

      <h3>Rekkefølgen i blokken betyr noe</h3>
      <p>De to programmene har de samme linjene. Bare rekkefølgen på de to siste er byttet:</p>
      <KodeMedUtskrift kode={PROGRAM.utskriftForst} />
      <KodeMedUtskrift kode={PROGRAM.okningForst} />
      <p>Begge har tre runder. I det første brukes <code>i</code> før den øker, og i det andre etterpå. Når du følger en løkke, må du derfor se nøye på hvor i blokken variabelen endres.</p>

      <h3>Løkker som aldri stopper</h3>
      <p>Noe i blokken må gjøre at betingelsen blir usann til slutt. Her er <code>i</code> alltid 0:</p>
      <Kode kode={EVIG.glemt} />
      <p>Dette kalles en <b>evig løkke</b>. Programmet skriver ut 0 til du stopper det selv. Her har noen husket å øke <code>i</code>, men på feil sted:</p>
      <Kode kode={EVIG.innrykk} />
      <p>Linje 4 er utenfor blokken. Den kjøres først når løkken er ferdig, og det blir den aldri.</p>
      <Tabell
        kolonner={["Betingelse", "Endring i blokken", "Hva skjer når x starter på 5?"]}
        rader={[
          [<code>x &gt; 0</code>, <code>x -= 1</code>, "Fem runder. x ender på 0"],
          [<code>x &gt; 0</code>, <code>x += 1</code>, "Evig. x går feil vei"],
          [<code>x != 0</code>, <code>x -= 2</code>, "Evig. x blir 3, 1, −1 og hopper over 0"],
          [<code>x &gt; 0</code>, <code>x //= 2</code>, "Tre runder: 2, 1, 0"],
          [<code>x &gt;= 0</code>, <code>x //= 2</code>, "Evig. x blir 0, og 0 // 2 er fortsatt 0"],
        ]}
      />
      <VanligFeil>Bruk <code>&lt;</code> eller <code>&gt;</code> i stedet for <code>!=</code> når en verdi kan hoppe over målet. Det gjelder særlig desimaltall: Starter <code>x</code> på 0 og øker med 0.1, blir den aldri nøyaktig 1.</VanligFeil>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov2} linje={3} variabler={["n", "runder"]} />
        <p>Betingelsen er <code>n &gt; 2</code>, så 2 er ikke stor nok til en ny runde.</p>
      </>}>
        <p>Hva skrives ut? Lag en tabell med én rad per runde.</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Nå skriver du løkken selv. Testene sjekker svaret ditt. Bruk hintene om du står fast, og åpne løsningsforslaget først når du har prøvd selv.</p>
      <KodeOppgave oppgave={SUMMER_TIL} />
    </div>
  );
}
