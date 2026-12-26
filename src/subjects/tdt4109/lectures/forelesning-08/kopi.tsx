import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Navnefigur } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";

// Tema 8.9: utdrag av arrays deler data, og lister med lister kopieres grunt.
export function TemaKopi() {
  return (
    <div className="itgk-tema">
      <p>Et utdrag av en liste er en kopi. Endrer du kopien, er originalen den samme:</p>
      <KodeMedUtskrift kode={PROGRAM.listeUtdrag} />
      <p>Et utdrag av en <i>array</i> er et vindu inn i de samme tallene. Her merkes endringen begge steder:</p>
      <KodeMedUtskrift kode={PROGRAM.arrayUtdrag} />
      <p>Det samme gjelder rader og kolonner:</p>
      <KodeMedUtskrift kode={PROGRAM.deler} />
      <p>Vil du ha en egen utgave, skriver du <code>.copy()</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.medKopi} />

      <h3>Bytte to rader</h3>
      <p>For to vanlige variabler virker <code>a, b = b, a</code>. For rader i en array går det galt:</p>
      <KodeMedUtskrift kode={PROGRAM.byttFeil} />
      <p>Rad 0 får innholdet fra rad 1 først. Når rad 1 skal få den gamle rad 0, er den allerede skrevet over. Ta vare på en kopi:</p>
      <KodeMedUtskrift kode={PROGRAM.byttRiktig} />

      <h3>Kopi av en liste med lister</h3>
      <p><code>copy()</code> på en liste kopierer bare den ytterste listen. De indre listene er fortsatt felles:</p>
      <KodeMedUtskrift kode={PROGRAM.grunnKopi} />
      <Navnefigur kode={PROGRAM.grunnKopi} linjer={[2, 3]} />
      <p><code>copy.deepcopy</code> kopierer alle nivåene:</p>
      <KodeMedUtskrift kode={PROGRAM.dypKopi} />
      <Tabell
        kolonner={["Du skriver", "Liste med lister", "Array"]}
        rader={[
          [<code>b = a</code>, "samme objekt", "samme objekt"],
          [<code>b = a[:]</code>, "ny ytre liste, felles rader", "samme tall"],
          [<code>b = a.copy()</code>, "ny ytre liste, felles rader", "helt egen kopi"],
          [<code>b = copy.deepcopy(a)</code>, "helt egen kopi", "helt egen kopi"],
          [<code>b = a.reshape(…)</code>, "gjelder ikke", "ny form, samme tall"],
        ]}
      />
      <VanligFeil><code>[[0] * 3] * 2</code> gir to navn på den samme raden, som i forelesning 6. <code>np.zeros((2, 3))</code> har ikke det problemet.</VanligFeil>
      <Husk>Utdrag av liste: kopi. Utdrag og reshape av array: samme tall. Er du i tvil, bruk <code>.copy()</code>.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov9} />}>
        <p>Hvilke av navnene deler tall med <code>m</code>? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov9} />
      </ProvSelv>
    </div>
  );
}
