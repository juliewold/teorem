import { SlaOpp, PyDok, Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 10.1: nøkkel og verdi.
export function TemaOppslag() {
  return (
    <div className="itgk-tema">
      <p>Hvilket rom bor Bo på? Med lister må du finne plassen i den ene listen og bruke den i den andre:</p>
      <KodeMedUtskrift kode={PROGRAM.toLister} />
      <p>I en <b>ordbok</b> hører navnet og rommet sammen. Du slår opp direkte på navnet:</p>
      <KodeMedUtskrift kode={PROGRAM.forste} />
      <Ordbokfigur uttrykk="{'Ada': 214, 'Bo': 108, 'Cam': 305}" sti={["'Bo'"]} nokler="Nøkkel" verdier="Verdi" />
      <p>Det du slår opp på, heter <b>nøkkel</b>. Det du får tilbake, heter <b>verdi</b>. En ordbok er altså en samling par.</p>
      <Deler deler={[{ kode: "{", navn: "" }, { kode: '"Ada"', navn: "nøkkel" }, { kode: ": ", navn: "gir" }, { kode: "214", navn: "verdi" }, { kode: ", ", navn: "neste par" }, { kode: '"Bo"', navn: "nøkkel" }, { kode: ": ", navn: "gir" }, { kode: "108", navn: "verdi" }, { kode: "}", navn: "" }]} />
      <p>Typen heter <code>dict</code>. Klammene i <code>rom["Bo"]</code> er de samme som for lister, men inni står en nøkkel, ikke et plassnummer.</p>
      <SlaOpp>Ordboken er en <PyDok sti="library/stdtypes.html#dict">dict</PyDok>. Metodene for å hente, sjekke og endre står under <PyDok sti="library/stdtypes.html#typesmapping">Mapping Types</PyDok>.</SlaOpp>

      <h3>Nøkkelen må finnes</h3>
      <KodeMedUtskrift kode={PROGRAM.keyError} />
      <p>KeyError betyr at nøkkelen ikke finnes. Meldingen viser hvilken nøkkel du prøvde.</p>
      <p>Med <code>in</code> kan du sjekke først. Den leter blant <i>nøklene</i>, ikke verdiene:</p>
      <KodeMedUtskrift kode={PROGRAM.verdiNokkel} />
      <VanligFeil>Å tro at <code>214 in rom</code> finner romnummeret. For å lete blant verdiene må du skrive <code>rom.values()</code>.</VanligFeil>

      <h3>Hver nøkkel finnes bare én gang</h3>
      <p>Skriver du den samme nøkkelen to ganger, gjelder den siste verdien:</p>
      <KodeMedUtskrift kode={PROGRAM.dobbel} />
      <p>Verdiene kan derimot være like. To personer kan bo på samme rom.</p>
      <Husk>Fra nøkkel til verdi går det direkte. Den andre veien må du lete.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p>En ordbok har ikke plassnumre. <code>alder[0]</code> leter etter nøkkelen 0, og den finnes ikke.</p>
      </>}>
        <p>Hva skrives ut, og hvilken linje stopper?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
