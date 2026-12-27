import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { POS_MAKS } from "./oppgaver";

const M = "np.array([[1, 0, 1], [1, 0, 0]])";

// Tema 8.8: søk i rutenett, radvis og kolonnevis.
export function TemaSok() {
  return (
    <div className="itgk-tema">
      <p>Hvor i rutenettet står tallet 2? Gå gjennom alle rutene, og svar med en gang du finner det:</p>
      <KodeMedUtskrift kode={PROGRAM.finn} />
      <p><code>return</code> avslutter begge løkkene samtidig. <code>break</code> ville bare ha avsluttet den indre.</p>

      <h3>Tell rader som oppfyller noe</h3>
      <p>En rad er full når ingen av rutene er 0. For hver rad antar du at den er full, og endrer mening hvis du finner en 0:</p>
      <KodeMedUtskrift kode={PROGRAM.tellRader} />
      <p><code>full = True</code> må stå inne i den ytre løkken. Hver rad skal få en ny sjanse.</p>

      <h3>To like ved siden av hverandre</h3>
      <p>Sammenlign hver rute med naboen til høyre. Den siste kolonnen har ingen nabo, så løkken stopper ett hakk før:</p>
      <KodeMedUtskrift kode={PROGRAM.paaRad} />
      <Rutenett navn="m" uttrykk={M} valg={["m[1, 1:3]"]} utenSvar />

      <h3>To like under hverandre</h3>
      <p>Nå er naboen <code>m[r + 1][k]</code>, og det er radene som må stoppe ett hakk før:</p>
      <KodeMedUtskrift kode={PROGRAM.paaKolonne} />
      <Rutenett navn="m" uttrykk={M} valg={["m[0:2, 0]"]} utenSvar />
      <Tabell
        kolonner={["Søk", "Naboen", "Løkken som stopper før"]}
        rader={[["bortover", <code>m[r][k + 1]</code>, <code>range(len(m[0]) - 1)</code>], ["nedover", <code>m[r + 1][k]</code>, <code>range(len(m) - 1)</code>]]}
      />

      <h3>Naboene rundt en rute</h3>
      <p>En rute midt i rutenettet har åtte naboer. En rute i hjørnet har tre. Gå gjennom alle ni rutene i kvadratet, og hopp over dem som er utenfor, og ruten selv:</p>
      <KodeMedUtskrift kode={PROGRAM.naboer} />
      <VanligFeil>Å glemme sjekken for negative tall. <code>m[-1][0]</code> gir ingen feil, men henter et tall fra den nederste raden.</VanligFeil>
      <Husk>«Finnes»: <code>return True</code> inne i løkkene, <code>return False</code> helt til slutt.</Husk>

      <h3>Skriv selv</h3>
      <p>Gå gjennom rutenettet, og husk både verdien og plassen den står på.</p>
      <KodeOppgave oppgave={POS_MAKS} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov8} />
        <p>Funksjonen finner den første kolonnen med sum over 10, og gir −1 når ingen har det.</p>
      </>}>
        <p>Går den ytre løkken over rader eller kolonner? Hva gjør funksjonen?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
      <h3>Diagonaler</h3>
      <p>En diagonal følger både rad og kolonne samtidig. Den øverste til venstre er på plass <code>[i][i]</code>. Den andre diagonalen går motsatt vei, og der er kolonnen <code>len(m) - 1 - i</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.diagonal} />
      <p>Bare én løkke trengs. Den tar én rad per runde, og kolonnene følger av samme <code>i</code>.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.diagonalProv} />
        <p>Den nederste høyre er ikke med i den andre diagonalen, bare i den første. Derfor endres bare <code>hoved</code>: 1 + 5 + 9 gir 15. <code>bak</code> er fortsatt 3 + 5 + 7 = 15.</p>
      </>}>
        <p>Hva skrives ut når nederste høyre hjørne er 9 i stedet for 0?</p>
        <Kode kode={PROGRAM.diagonalProv} />
      </ProvSelv>
      <Husk>Diagonaler er en løkke over <code>i</code>, med én rad og én kolonne per runde. Det er ikke to løkker.</Husk>
    </div>
  );
}
