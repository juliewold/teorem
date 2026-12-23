import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 11.4: en funksjon som kaller seg selv.
export function TemaVenter() {
  return (
    <div className="itgk-tema">
      <p>Når en funksjon kaller en annen, stopper den opp og venter på svaret:</p>
      <KodeMedUtskrift kode={PROGRAM.venter} />
      <p><code>med_frakt</code> kan ikke legge til 99 før <code>pris</code> er ferdig. Du så dette i forelesning 5: Hvert kall har <b>sine egne variabler</b>, og det siste kallet blir ferdig først.</p>
      <p>Nå kommer det nye. En funksjon kan også kalle <i>seg selv</i>:</p>
      <KodeMedUtskrift kode={PROGRAM.ned} />
      <p>Det heter <b>rekursjon</b>. Det er ingen ny regel i Python. Hvert kall er et helt vanlig kall, med sin egen <code>n</code>. Å telle ned fra 3 er å skrive 3 og så telle ned fra 2.</p>
      <Sporing kode={PROGRAM.ned} utenKode />
      <p>Når <code>n</code> er 0, gjør funksjonen ikke noe nytt kall. Det kalles <b>grunntilfellet</b>, og det er det som får alt til å stoppe.</p>

      <h3>Før eller etter kallet</h3>
      <p>Her står <code>print</code> <i>etter</i> kallet. Da snur rekkefølgen:</p>
      <KodeMedUtskrift kode={PROGRAM.opp} />
      <p><code>tell(3)</code> må vente på <code>tell(2)</code>, som må vente på <code>tell(1)</code>. Ingen av dem får skrevet noe før den innerste er ferdig. Med en linje på hver side ser du begge retningene:</p>
      <KodeMedUtskrift kode={PROGRAM.begge} />
      <Tabell
        kolonner={["Koden står", "Kjøres", "Rekkefølge"]}
        rader={[
          ["før kallet", "på vei ned", "det ytterste kallet først"],
          ["etter kallet", "på vei opp igjen", "det innerste kallet først"],
        ]}
      />
      <p>«hjem 1» skrives av kallet der <code>n</code> er 1. Variabelen har ligget der urørt mens de andre kallene holdt på. Følg det selv, og se på <code>n</code> når Python går tilbake:</p>
      <Kodesporing kode={PROGRAM.begge} />
      <VanligFeil>Å tro at det finnes bare én <code>n</code> som telles ned. Det finnes én for hvert kall. Derfor kan <code>n</code> være 1 og 2 igjen etterpå.</VanligFeil>
      <Husk>Koden etter kallet venter til det indre kallet er helt ferdig.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <p><code>f(5)</code> kaller <code>f(3)</code>, som kaller <code>f(1)</code>. Der er <code>n &gt; 1</code> usant, så 1 skrives først. Deretter fortsetter de andre der de slapp.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
    </div>
  );
}
