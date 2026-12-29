import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { SporingSvar } from "../shared/kodesporing";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";
import { FORSTE_LANGE } from "./oppgaver";

// Tema 6.9: tidlig return, return i løkker og grener uten return.
export function TemaNarSlutter() {
  return (
    <div className="itgk-tema">
      <p>En funksjon er ferdig når Python når en <code>return</code>, eller når det ikke er flere linjer igjen. Du kan bruke dette til å bli ferdig med spesialtilfellene først:</p>
      <KodeMedUtskrift kode={PROGRAM.tidlig} />
      <p>Er tiden 0, returnerer funksjonen på linje 3. Python kommer aldri til delingen på linje 4. Du trenger ikke <code>else</code>, for alle som kommer til linje 4, har en gyldig tid.</p>

      <h3>En gren uten <code>return</code> gir <code>None</code></h3>
      <KodeMedUtskrift kode={PROGRAM.glemtGren} />
      <p>En person på 40 passer ikke i noen av grenene. Funksjonen når slutten uten <code>return</code>, og svaret blir <code>None</code>. Feilen dukker først opp når noen prøver å regne med svaret. Rettelsen er å legge til <code>return 0</code> nederst.</p>

      <h3>Innrykket til <code>return</code> avgjør alt</h3>
      <p>Alle tre versjonene skal telle ord med mer enn fire bokstaver. De har de samme linjene, og bare innrykket på siste linje er ulikt.</p>
      <p>Innrykket under <code>if</code>:</p>
      <Kode kode={PROGRAM.inniIf} />
      <Testtabell kode={PROGRAM.inniIf} tester={TESTER.lange} />
      <p>Funksjonen slutter ved det <i>første</i> lange ordet, og svaret blir 1. Finnes ingen lange ord, blir svaret <code>None</code>, fordi <code>return</code> aldri kjøres.</p>
      <p>Innrykket under <code>for</code>:</p>
      <Kode kode={PROGRAM.inniFor} />
      <Testtabell kode={PROGRAM.inniFor} tester={TESTER.lange} />
      <p>Nå slutter funksjonen etter første <i>runde</i>. Den ser bare på det første ordet, og svaret er 0 eller 1, uansett hvor mange lange ord som finnes.</p>
      <p>På samme innrykk som <code>for</code>:</p>
      <Kode kode={PROGRAM.etterFor} />
      <Testtabell kode={PROGRAM.etterFor} tester={TESTER.lange} />
      <p>Først her får løkken gjøre seg ferdig før svaret returneres.</p>
      <Husk>Skal svaret bygge på alle verdiene, må <code>return</code> stå etter løkken, på samme innrykk som <code>for</code>.</Husk>
      <VanligFeil>De to første versjonene gir riktig svar for noen av testene. Én vellykket prøve er derfor ikke nok til å si at en funksjon er riktig.</VanligFeil>

      <h3>Returner svaret, skriv det ikke ut</h3>
      <p>En funksjon som regner ut noe, bør returnere svaret. Da kan den som kaller funksjonen bruke svaret videre, skrive det ut, eller teste det. En funksjon som bare skriver ut, gir ingenting tilbake:</p>
      <KodeMedUtskrift kode={PROGRAM.skrivUt} />
      <p>Tallet 8 blir skrevet ut, men <code>svar</code> blir <code>None</code>. Da kan du ikke regne videre med det. Skriv ut der funksjonen kalles, for der vet du hva som skal vises.</p>
      <Husk>En funksjon som regner ut noe, skal returnere det. Bare en funksjon som skal skrive ut noe, skal skrive det ut.</Husk>

      <h3>Returner betingelsen direkte</h3>
      <p>Skal funksjonen svare ja eller nei, kan du ofte klare deg uten <code>if</code>:</p>
      <Kode kode={PROGRAM.omvei} />
      <Kode kode={PROGRAM.direkte} />
      <p><code>alder &gt;= 18</code> er allerede <code>True</code> eller <code>False</code>. De to funksjonene gjør nøyaktig det samme.</p>

      <Tabell
        kolonner={["Funksjonen når", "Svaret blir"]}
        rader={[
          [<code>return 5</code>, "5"],
          [<code>return a, b</code>, "et tuppel med begge verdiene"],
          [<><code>return</code> uten verdi</>, <code>None</code>],
          ["slutten uten return", <code>None</code>],
        ]}
      />

      <ProvSelv svar={<>
        <p>7 blir til 12 på linje 4 og gir «middels». 2 blir til 7, som ikke er over 10, og da er det ingen <code>return</code> igjen.</p>
        <SporingSvar kode={PROGRAM.narslutterProv} />
      </>}>
        <p>Hvilke tre linjer skrives ut?</p>
        <Kode kode={PROGRAM.narslutterProv} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her skal return avslutte funksjonen midt i løkken. Tenk også på hva som skjer når ingen ord passer. Bruk hintene om du står fast.</p>
      <KodeOppgave oppgave={FORSTE_LANGE} />
    </div>
  );
}
