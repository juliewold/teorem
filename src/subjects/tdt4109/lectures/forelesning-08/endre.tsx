import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { KVADRATER } from "./oppgaver";

// Tema 8.2: endre verdier på plass og legge til nye.
export function TemaEndre() {
  return (
    <div className="itgk-tema">
      <p>En liste kan endres etter at den er laget. Skriv plassen på venstre side av <code>=</code>:</p>
      <Sporing kode={PROGRAM.bytteVerdi} />
      <p>Det er den samme listen hele tiden. Bare innholdet er nytt. Vi sier at lister er <b>muterbare</b>, altså at de kan endres. En tekst kan ikke det:</p>
      <KodeMedUtskrift kode={PROGRAM.tekstKanIkke} />

      <h3>Legg til med <code>append</code></h3>
      <p><code>append</code> legger én verdi bakerst. Ofte starter du med en tom liste og fyller den i en løkke:</p>
      <Runder kode={PROGRAM.byggListe} linje={2} variabler={["i", "kvadrater"]} />
      <p>Dette er samme oppskrift som da du summerte i forelesning 5: startverdi før løkken, oppdatering i den, og svaret etterpå. Startverdien er bare en tom liste i stedet for 0.</p>
      <Husk>En ny plass lages med <code>append</code>. <code>liste[i] = verdi</code> virker bare når plassen finnes fra før.</Husk>
      <KodeMedUtskrift kode={PROGRAM.utenPlass} />
      <p>Vet du hvor lang listen skal bli, kan du lage alle plassene med en gang og fylle dem etterpå:</p>
      <KodeMedUtskrift kode={PROGRAM.ferdigLengde} />

      <h3>Bytt om to elementer</h3>
      <KodeMedUtskrift kode={PROGRAM.byttPlass} />
      <p>Dette er trikset fra tema 6.7. Høyre side regnes ut først, så ingen verdi går tapt.</p>
      <VanligFeil><code>append</code> kalles med parenteser på selve listen: <code>kvadrater.append(9)</code>. Skriver du <code>kvadrater = kvadrater.append(9)</code>, mister du listen. Neste tema forklarer hvorfor.</VanligFeil>

      <ProvSelv svar={<>
        <p>På linje 4 er lengden 3 når <code>len(a)</code> regnes ut. Først etterpå blir listen ett element lengre.</p>
        <SporingSvar kode={PROGRAM.prov2} />
      </>}>
        <p>Hvordan ser listen ut til slutt? Skriv den opp etter hver linje.</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Nå bygger du en liste i en løkke selv. Start med en tom liste, og husk at append legger til bakerst.</p>
      <KodeOppgave oppgave={KVADRATER} />
    </div>
  );
}
