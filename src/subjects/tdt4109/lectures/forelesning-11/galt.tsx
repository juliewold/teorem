import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 11.7: vanlige feil i rekursive funksjoner.
export function TemaGalt() {
  return (
    <div className="itgk-tema">
      <p>Det er fire vanlige feil i rekursive funksjoner. Alle kan ses i koden uten å kjøre den.</p>

      <h3>1. Grunntilfellet mangler</h3>
      <KodeMedUtskrift kode={PROGRAM.utenGrunn} />
      <p>3, 2, 1, 0, −1, −2 … Ingenting stopper den. Python gir opp etter omtrent tusen kall inni hverandre og sier <b>RecursionError</b>.</p>
      <p>Med lister får du som regel en annen feil først. Når listen er tom, finnes ikke <code>tall[0]</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.utenGrunnListe} />
      <p>Får du IndexError i en rekursiv funksjon, så sjekk grunntilfellet.</p>

      <h3>2. Grunntilfellet blir hoppet over</h3>
      <KodeMedUtskrift kode={PROGRAM.hopperOver} />
      <p>Fra 6 går det 6, 4, 2, 0. Fra 5 går det 5, 3, 1, −1, og null blir aldri truffet. <code>n &lt;= 0</code> hadde fanget begge.</p>

      <h3>3. Problemet blir ikke mindre</h3>
      <KodeMedUtskrift kode={PROGRAM.sammeStorrelse} />
      <p>Grunntilfellet er riktig, men hvert kall får den samme listen. Det mangler <code>[1:]</code>.</p>

      <h3>4. <code>return</code> mangler foran det rekursive kallet</h3>
      <KodeMedUtskrift kode={PROGRAM.utenReturn} />
      <p>Linje 4 regner ut summen og kaster den. Det innerste kallet gir 0, men det neste gir <code>None</code>, og det går ikke an å legge sammen. I denne funksjonen er feilen vanskeligere å se:</p>
      <KodeMedUtskrift kode={PROGRAM.mistet} />
      <p>Det første kallet er riktig, for tallet står først. I det andre finner det <i>indre</i> kallet tallet og returnerer True, men bare til den som spurte. Den må sende svaret videre med sin egen <code>return</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.mistetRiktig} />
      <Tabell
        kolonner={["Sjekk", "Spør deg selv"]}
        rader={[
          ["Finnes et grunntilfelle?", "Hvilken linje returnerer uten å kalle seg selv?"],
          ["Nås det alltid?", "Hva skjer med oddetall, tom liste og negative tall?"],
          ["Blir det mindre?", "Er argumentet i det indre kallet nærmere grunntilfellet?"],
          ["Kommer svaret ut?", "Har alle veiene gjennom funksjonen en return?"],
        ]}
      />
      <VanligFeil><code>return</code> avslutter bare <i>ett</i> kall. Det hopper ikke rett ut til hovedprogrammet.</VanligFeil>
      <Husk>Grunntilfelle, mindre problem, og <code>return</code> foran begge.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov7} />
        <p>Funksjonen snur teksten ved å ta det siste tegnet først. Tom tekst har lengde 0, ikke 1, så den kommer forbi grunntilfellet. Med <code>len(tekst) &lt;= 1</code> virker begge.</p>
      </>}>
        <p>Hva gir de to kallene? Hvordan retter du feilen?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
