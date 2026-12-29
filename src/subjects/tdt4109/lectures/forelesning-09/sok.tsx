import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 9.4: søk og tell i et rutenett. Gå helt gjennom før du svarer.
export function TemaSok() {
  return (
    <div className="itgk-tema">
      <p>Å finne en verdi i et rutenett er som å lete i en bok: du må se på alle sidene, og du kan ikke stoppe før du har sett alt, med mindre du bare trenger den første treffen.</p>
      <KodeMedUtskrift kode={PROGRAM.sok} />
      <p>Flagget <code>funnet</code> blir <code>True</code> hvis verdien står et sted. Startverdien er <code>False</code>, og den settes bare til <code>True</code> der verdien finnes.</p>

      <h3>Finn plassen</h3>
      <p>Hvis du trenger hvor verdien står, lagrer du radnummeret og kolonnen når du finner den:</p>
      <KodeMedUtskrift kode={PROGRAM.plass} />
      <VanligFeil>Å skrive ut inne i løkken, slik at du ser bare den første treffen, og tror det er alle.</VanligFeil>
      <Husk>Start med en verdi som sier «ikke funnet», og endre den bare når du finner noe.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.provSok} />}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.provSok} />
      </ProvSelv>
    </div>
  );
}
