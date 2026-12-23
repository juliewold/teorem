import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

const M = "np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])";

// Tema 8.6: rader, kolonner og blokker.
export function TemaRader() {
  return (
    <div className="itgk-tema">
      <p>Slicing virker i begge retninger. Før kommaet velger du rader, og etter kommaet velger du kolonner. Et kolon alene betyr «alle».</p>
      <Rutenett navn="m" uttrykk={M} valg={["m[1]", "m[1, :]", "m[:, 2]", "m[0:2, 1:3]"]} />
      <KodeMedUtskrift kode={PROGRAM.radKolonne} />
      <p><code>m[:, 2]</code> leses «alle radene, kolonne 2». Svaret er en array med én dimensjon, så den skrives bortover selv om tallene sto under hverandre.</p>

      <h3>Flere utdrag</h3>
      <Rutenett navn="m" uttrykk={M} valg={["m[1:]", "m[:, :2]", "m[0, 1:]", "m[::2]", "m[:, -1]", "m[:, 1:2]"]} />
      <p>Se på de to siste. Ett tall tar bort en dimensjon: <code>m[:, -1]</code> har formen <code>(3,)</code>. Et utdrag beholder den: <code>m[:, 1:2]</code> er fortsatt et rutenett, men med bare én kolonne.</p>

      <h3>Uten kommaet blir det rader begge ganger</h3>
      <KodeMedUtskrift kode={PROGRAM.dobbelFelle} />
      <p><code>m[:]</code> er alle radene. <code>[0]</code> etterpå tar den første av dem. Derfor gir <code>m[:][0]</code> rad 0, ikke kolonne 0.</p>
      <VanligFeil>Å skrive <code>m[:][0]</code> når du vil ha en kolonne. Skriv <code>m[:, 0]</code>.</VanligFeil>

      <h3>Endre et helt utdrag</h3>
      <p>Du kan gi en hel rad, kolonne eller blokk ny verdi på en gang. Følg rekkefølgen: Senere linjer skriver over tidligere.</p>
      <KodeMedUtskrift kode={PROGRAM.settUtdrag} />
      <p>Du kan også regne på en rad eller kolonne:</p>
      <KodeMedUtskrift kode={PROGRAM.radKolonneRegning} />

      <h3>Kolonnen i en liste med lister</h3>
      <p>En vanlig liste har ikke kolonner. Da må du gå gjennom radene og plukke ut ett element fra hver:</p>
      <KodeMedUtskrift kode={PROGRAM.kolonneListe} />
      <Husk>Før kommaet: rader. Etter kommaet: kolonner. <code>:</code> betyr alle.</Husk>

      <ProvSelv svar={<>
        <Rutenett navn="m" uttrykk="np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])" valg={["m[2]", "m[:, 0]", "m[1:, :2]", "m[0, ::-1]"]} />
        <KodeMedUtskrift kode={PROGRAM.prov6} />
      </>}>
        <p>Tegn rutenettet, og ring inn det hver linje henter. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
