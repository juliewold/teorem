import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { ANTALL_PAR } from "./oppgaver";

// Tema 5.7: en løkke inni en annen.
export function TemaNostedeLokker() {
  return (
    <div className="itgk-tema">
      <p>En løkke kan stå inni en annen. Da kjøres <b>hele den indre løkken i hver runde av den ytre</b>:</p>
      <Runder kode={PROGRAM.par} linje={2} variabler={["i", "j"]} utskrift />
      <p><code>i</code> står stille mens <code>j</code> går gjennom alle verdiene sine. Så øker <code>i</code>, og <code>j</code> begynner på nytt. Tenk på en klokke: Minuttviseren går hele runden før timeviseren flytter seg ett hakk.</p>
      <p>Den ytre løkken har tre runder, og den indre har to. Linje 3 kjøres derfor 3 · 2 = 6 ganger. Tabellen viser i hvilken rekkefølge parene skrives ut. Hver rad er én runde av den ytre løkken, og den indre går gjennom sine to verdier før neste rad begynner:</p>
      <Tabell
        kolonner={["Ytre runde", "Indre runde 1", "Indre runde 2"]}
        rader={[["i = 0", <code>(0, 0)</code>, <code>(0, 1)</code>], ["i = 1", <code>(1, 0)</code>, <code>(1, 1)</code>], ["i = 2", <code>(2, 0)</code>, <code>(2, 1)</code>]]}
      />

      <h3>Rader og kolonner</h3>
      <p>Den ytre løkken lager radene, og den indre lager det som står i hver rad:</p>
      <KodeMedUtskrift kode={PROGRAM.gangetabell} />
      <p><code>end=" "</code> holder tallene på samme linje. Den tomme <code>print()</code> på linje 4 gir linjeskift. Den står på samme innrykk som den indre <code>for</code>, så den kjøres én gang per rad.</p>

      <h3>Når den indre avhenger av den ytre</h3>
      <KodeMedUtskrift kode={PROGRAM.trekant} />
      <p>I første rad er <code>range(rad)</code> det samme som <code>range(1)</code>, altså én stjerne. I siste rad er det <code>range(4)</code>. Totalt blir det 1 + 2 + 3 + 4 = 10 stjerner.</p>

      <h3>Hvor skal startverdien stå?</h3>
      <p>En liste kan inneholde andre lister. Her er hver indre liste kastene i én runde av et spill, og vi vil ha summen per runde:</p>
      <Runder kode={PROGRAM.delsummer} linje={2} variabler={["runde", "delsum"]} utskrift />
      <p><code>delsum = 0</code> står inne i den ytre løkken, men før den indre. Dermed starter hver runde på nytt. Flytter du linjen helt øverst, fortsetter summen fra forrige runde:</p>
      <KodeMedUtskrift kode={PROGRAM.delsummerFeil} />
      <Husk>En sum som skal gjelde én rad, nullstilles rett før den indre løkken. En sum som skal gjelde alt, nullstilles før den ytre.</Husk>

      <h3><code>break</code> gjelder bare den innerste</h3>
      <KodeMedUtskrift kode={PROGRAM.innerBreak} />
      <p>Den indre løkken stopper når <code>j</code> er 2, men den ytre fortsetter med neste <code>i</code>. Skal du ut av begge, kan du legge løkkene i en funksjon og bruke <code>return</code>.</p>
      <VanligFeil>Bruk ulike navn på de to løkkevariablene. Heter begge <code>i</code>, skriver den indre over verdien til den ytre, og da blir resten av runden feil.</VanligFeil>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov8} linje={3} variabler={["i", "j", "x"]} />
        <p>Når <code>i</code> er 0, er <code>range(0)</code> tom, og den indre løkken har ingen runder. Derfor starter tabellen med <code>i</code> = 1.</p>
      </>}>
        <p>Hva skrives ut? Lag en tabell med kolonnene <code>i</code>, <code>j</code> og <code>x</code>.</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Nå har du to løkker, den ene inni den andre. Tenk gjennom hva den indre løkken gjør i hver runde av den ytre, før du kjører koden.</p>
      <KodeOppgave oppgave={ANTALL_PAR} />
    </div>
  );
}
