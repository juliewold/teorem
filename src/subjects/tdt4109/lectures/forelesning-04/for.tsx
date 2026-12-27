import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { ANTALL_VOKALER } from "./oppgaver";

// Tema 4.3: gå gjennom verdiene i en tekst eller en liste.
export function TemaFor() {
  return (
    <div className="itgk-tema">
      <p>En <code>for</code>-løkke tar én og én verdi fra en samling. En tekst er en samling av tegn:</p>
      <Sporing kode={PROGRAM.forTekst} />
      <p>Variabelen <code>tegn</code> får det første tegnet i første runde, det neste i andre runde, og så videre. Du trenger verken startverdi, betingelse eller <code>+= 1</code>. Python stopper selv når det ikke er flere tegn igjen.</p>
      <Deler deler={[{ kode: "for", navn: "nøkkelord" }, { kode: "tegn", navn: "navn du velger" }, { kode: "in", navn: "nøkkelord" }, { kode: '"sol"', navn: "samlingen", type: "str" }, { kode: ":", navn: "åpner blokken" }]} />

      <h3>Gå gjennom en liste</h3>
      <p>En <b>liste</b> er flere verdier etter hverandre, med hakeparenteser rundt og komma mellom. Lister får en egen forelesning senere. Her trenger du bare å kunne gå gjennom dem:</p>
      <KodeMedUtskrift kode={PROGRAM.forListe} />
      <p>Første linje i blokken kjøres én gang for hver by. Linje 3 er ikke rykket inn, så den venter til løkken er ferdig. Rykker du den inn, blir den en del av hver runde:</p>
      <KodeMedUtskrift kode={PROGRAM.altInni} />
      <Husk>Innrykket bestemmer om en linje kjøres i hver runde eller bare én gang etterpå.</Husk>

      <h3>Velg hva som skal skje med hver verdi</h3>
      <KodeMedUtskrift kode={PROGRAM.medIf} />
      <p>Løkken går gjennom alle fire. <code>if</code> avgjør hvilke som gir utskrift. Denne kombinasjonen, en løkke med en betingelse inni, går igjen i mange oppgaver.</p>

      <h3>Hva skjer med variabelen?</h3>
      <p>Den er en vanlig variabel, og den finnes fortsatt når løkken er ferdig. Da har den den siste verdien:</p>
      <KodeMedUtskrift kode={PROGRAM.etterLokken} />
      <p>Du kan gi den en ny verdi inne i runden, men det påvirker ikke neste runde:</p>
      <Runder kode={PROGRAM.endreVariabel} linje={1} variabler={["x"]} utskrift />
      <p>Når runde 2 starter, henter Python 2 fra listen, uansett hva <code>x</code> var. Listen er også uendret. <code>x</code> er bare et navn på verdien du har hentet ut.</p>

      <h3>Det må være noe å gå gjennom</h3>
      <KodeMedUtskrift kode={PROGRAM.ikkeSamling} />
      <p>5 er én verdi, ikke en samling. Feilmeldingen sier <code>'int' object is not iterable</code>. Det betyr at en <code>int</code> ikke kan gås gjennom. Skal noe gjøres fem ganger, bruker du <code>range(5)</code>, som kommer i neste tema.</p>
      <VanligFeil>Gi variabelen et navn som passer til <i>én</i> verdi: <code>for by in byer</code>. Heter begge det samme, som i <code>for byer in byer</code>, mister du listen.</VanligFeil>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov3} linje={2} variabler={["t", "svar"]} utskrift />
        <p>Det nye tegnet settes <i>foran</i> det som er der fra før. Derfor blir teksten snudd. Med <code>svar += t</code> ble tegnene lagt til bakerst, og teksten hadde kommet ut som <code>abc</code>.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her skal du gå gjennom tegnene i en tekst og telle. Kjør koden for å se hvilke tester som feiler, og les feilmeldingen hvis den kommer.</p>
      <KodeOppgave oppgave={ANTALL_VOKALER} />
    </div>
  );
}
