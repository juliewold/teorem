import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER_GRENSER } from "./eksempler";
import { SISTE_POSITIVE } from "./oppgaver";

// Tema 14.2: grensetilfeller.
export function TemaGrenser() {
  return (
    <div className="itgk-tema">
      <p>Funksjonen skal gi snittet av tallene over en grense. Den virker på det vanlige eksemplet, men prøv den på to til:</p>
      <Kode kode={PROGRAM.snittNaiv} />
      <Testtabell kode={PROGRAM.snittNaiv} tester={TESTER_GRENSER.snitt} />
      <p>Når ingen tall er over grensen, deles det på null. Slike tilfeller i utkanten av det vanlige heter <b>grensetilfeller</b>. Oppgaven sier som regel hva som skal skje, her at svaret skal være None:</p>
      <Kode kode={PROGRAM.snittOver} />
      <Testtabell kode={PROGRAM.snittOver} tester={TESTER_GRENSER.snitt} />
      <p>Sjekken er <code>antall == 0</code>, ikke <code>len(tall) == 0</code>. Listen kan ha mange tall uten at noen av dem er over grensen.</p>

      <h3>Tilfellene du alltid bør prøve</h3>
      <Tabell
        kolonner={["Tilfelle", "Hva kan gå galt"]}
        rader={[
          ["tom liste, tekst eller ordbok", "deling på null, plass 0 finnes ikke, max av ingenting"],
          ["ett element", "løkker som ser på naboen"],
          ["ingen treff", "variabelen fikk aldri en verdi"],
          ["det siste elementet", "noe som skulle vært lagret etter løkken"],
          ["akkurat på grensen", "> der det skulle vært >="],
          ["to like gode", "feil vinner"],
          ["negative tall", "startverdien 0 er større enn alle"],
          ["None, eller en nøkkel som mangler", "TypeError eller KeyError"],
        ]}
      />

      <h3>Startverdien</h3>
      <Kode kode={PROGRAM.storstNull} />
      <Testtabell kode={PROGRAM.storstNull} tester={TESTER_GRENSER.storst} />
      <p>0 er større enn −2, så ingen av tallene får bli best. Start med det første elementet, og ta den tomme listen for seg:</p>
      <Kode kode={PROGRAM.storstRiktig} />
      <Testtabell kode={PROGRAM.storstRiktig} tester={TESTER_GRENSER.storst} />

      <h3>Det siste elementet</h3>
      <p>Funksjonen skal finne den lengste rekken av samme tegn. En rekke blir lagret når den blir <i>brutt</i>:</p>
      <Kode kode={PROGRAM.rekkerFeil} />
      <Testtabell kode={PROGRAM.rekkerFeil} tester={TESTER_GRENSER.rekker} />
      <p>Går rekken helt til slutten av teksten, blir den aldri brutt, og da er den heller aldri lagret. En linje til etter løkken retter både det og den tomme teksten:</p>
      <Kode kode={PROGRAM.rekkerRiktig} />
      <Testtabell kode={PROGRAM.rekkerRiktig} tester={TESTER_GRENSER.rekker} />
      <KodeOppgave oppgave={SISTE_POSITIVE} />

      <VanligFeil>Å legge til sjekker for alt mulig. Står det «du kan anta at listen ikke er tom», trenger du ingen sjekk for det.</VanligFeil>
      <Husk>Tom, én, ingen, siste, like. Prøv alle fem.</Husk>

      <ProvSelv svar={<>
        <p>1: Tom ordbok, og ingen over 18. 2: Teksten har bare ett ord, eller ingen. 3: <code>n</code> er større enn lengden av listen, og <code>n</code> er 0. Utdraget <code>[:n]</code> tåler begge. 4: Filen finnes ikke, er tom, eller har en tom linje til slutt.</p>
      </>}>
        <p>Hvilke grensetilfeller ville du prøvd?</p>
        <ol>
          <li>Snittalderen til dem over 18 i en ordbok med navn og alder.</li>
          <li>Det nest siste ordet i en tekst.</li>
          <li>De <code>n</code> høyeste tallene i en liste.</li>
          <li>Summen av tallene i en fil.</li>
        </ol>
      </ProvSelv>
    </div>
  );
}
