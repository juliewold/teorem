import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Rekursjon } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { SUMMER } from "./oppgaver";

// Tema 11.6: skriv en rekursiv funksjon, med lister og tekst.
export function TemaSkrivSelv() {
  return (
    <div className="itgk-tema">
      <p>Du skal skrive <code>summer(tall)</code>, som legger sammen tallene i en liste, med rekursjon. Svar på tre spørsmål:</p>
      <ol>
        <li><b>Når er svaret opplagt?</b> Summen av en tom liste er 0.</li>
        <li><b>Hvordan blir problemet mindre?</b> Ta bort det første tallet.</li>
        <li><b>Hva gjør jeg med svaret på det mindre problemet?</b> Legger til tallet jeg tok bort.</li>
      </ol>
      <p>Svarene er de tre delene av funksjonen, i samme rekkefølge:</p>
      <KodeMedUtskrift kode={PROGRAM.sumListe} />
      <p>Det tredje spørsmålet er det viktigste. Når du svarer på det, <b>later du som om funksjonen allerede virker</b>. Får du summen av <code>[7, 2]</code> servert, trenger du bare å legge til 4. Du skal ikke følge alle kallene i hodet mens du skriver.</p>
      <Rekursjon kode={PROGRAM.sumListe} />

      <KodeOppgave oppgave={SUMMER} />

      <h3>Den første, og resten</h3>
      <p>Lister og tekst deles nesten alltid slik:</p>
      <KodeMedUtskrift kode={PROGRAM.resten} />
      <p>Den nest siste linjen er viktig: Resten av en liste med ett element er en tom liste, og ingen feil. Derfor passer den tomme listen så godt som grunntilfelle.</p>

      <h3>Snu en tekst</h3>
      <p>Tom tekst er opplagt. Ellers: snu resten, og sett det første tegnet <i>bakerst</i>.</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />
      <Rekursjon kode={PROGRAM.snu} />
      <p>Bytter du om til <code>tekst[0] + snu(tekst[1:])</code>, får du den samme teksten tilbake. Rekkefølgen i siste linje er hele algoritmen.</p>

      <h3>Når du skal telle</h3>
      <p>Da er det to muligheter for det første tegnet. Resten av jobben er lik:</p>
      <KodeMedUtskrift kode={PROGRAM.antall} />
      <Rekursjon kode={PROGRAM.antall} />

      <h3>Når den tomme listen ikke har noe svar</h3>
      <p>Hva er det største tallet i en tom liste? Det finnes ikke. Da er en liste med ett tall det minste tilfellet:</p>
      <KodeMedUtskrift kode={PROGRAM.storst} />
      <p>Svaret fra det rekursive kallet brukes to ganger, så det får et navn. Skriver du <code>storst(tall[1:])</code> to steder, gjøres hele jobben to ganger på hvert nivå.</p>
      <Tabell
        kolonner={["Problem", "Grunntilfelle", "Svar der"]}
        rader={[["sum", "tom liste", "0"], ["produkt", "tom liste", "1"], ["antall", "tom liste eller tekst", "0"], ["bygg en liste", "tom liste", "[]"], ["bygg en tekst", "tom tekst", '""'], ["største", "ett element", "elementet"]]}
      />
      <VanligFeil>Grunntilfellet må gi samme <i>type</i> som resten av funksjonen. Skal den gi en liste, må det stå <code>return []</code>, ikke <code>return 0</code>.</VanligFeil>
      <Husk>Opplagt tilfelle. Mindre problem. Bruk svaret.</Husk>

      <h3>Samle i en ordbok gjennom kallene</h3>
      <p>Noen ganger skal svaret bygges opp av flere kall. Da sender du samlingen med som parameter, og hvert kall legger til sitt bidrag. Teksten telles her bokstav for bokstav:</p>
      <KodeMedUtskrift kode={PROGRAM.tellBokstaver} />
      <p>Grunntilfellet er en tom tekst: der er det ikke mer å telle, og svaret er den ordboken som er fylt opp. Hvert kall tar første bokstav, legger den inn i <code>teller</code>, og gir resten videre.</p>
      <p><b>Det er én ordbok</b> som alle kallene bruker. Hvert kall endrer den, og det er derfor du ikke trenger å lage en ny i hver runde.</p>
      <VanligFeil>Å skrive <code>teller = {"{}"}</code> inne i funksjonen. Da starter hvert kall med en tom ordbok, og tellingen forsvinner.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.tellProv} />
        <p>Begge <code>a</code>-ene telles i den samme ordboken, så <code>a</code> får verdien 2. Det som returneres og <code>minst</code> er samme ordbok, så begge utskriftene viser <code>{"{'a': 2}"}</code>.</p>
      </>}>
        <p>Hva skrives ut, og hva er <code>minst</code> etterpå?</p>
        <Kode kode={PROGRAM.tellProv} />
      </ProvSelv>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov6} />
        <p>Når det første tallet er positivt, settes det foran de positive fra resten. Ellers er svaret bare det resten gir. Legg merke til <code>[tall[0]]</code>: Bare en liste kan skjøtes med en liste.</p>
      </>}>
        <p>Skriv <code>bare_positive(tall)</code> med rekursjon. Den skal gi en ny liste med tallene som er større enn 0. Svar på de tre spørsmålene først.</p>
      </ProvSelv>
    </div>
  );
}
