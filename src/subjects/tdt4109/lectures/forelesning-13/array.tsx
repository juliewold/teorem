import { Elementvis } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 13.1: hva en array er, og hvordan den skiller seg fra en liste.
export function TemaArray() {
  return (
    <div className="itgk-tema">
      <p>Alle prisene i en liste skal opp 50 prosent. Med en liste trenger du en løkke:</p>
      <KodeMedUtskrift kode={PROGRAM.utenArray} />
      <p>Med en <b>array</b> regner du på alle tallene samtidig:</p>
      <KodeMedUtskrift kode={PROGRAM.forste} />
      <p>Arrays kommer fra biblioteket NumPy, som er laget for å regne på mange tall. <code>import numpy as np</code> henter biblioteket og gir det kortnavnet <code>np</code>. <code>np.array</code> gjør en liste om til en array.</p>
      <p>Utskriften ser nesten ut som en liste, men uten komma. Punktumet i <code>150.</code> betyr at tallet er en <code>float</code>.</p>

      <h3>De samme tegnene, ulik betydning</h3>
      <p>På en liste betyr <code>+</code> «sett sammen» og <code>*</code> «gjenta»:</p>
      <KodeMedUtskrift kode={PROGRAM.plussListe} />
      <p>På en array betyr de vanlig regning, element for element:</p>
      <KodeMedUtskrift kode={PROGRAM.plussArray} />
      <Elementvis med="b = np.array([1, 2, 3])" ledd={["b", "b"]} op="+" />
      <p>Minus og deling finnes ikke for lister i det hele tatt:</p>
      <KodeMedUtskrift kode={PROGRAM.listeMinus} />

      <h3>Alle elementene har samme type</h3>
      <p>En liste kan blande tall og tekst. En array har én type for alle elementene. Blander du, gjør NumPy om alt til en type som passer for alle:</p>
      <KodeMedUtskrift kode={PROGRAM.sammeType} />
      <p>Ett desimaltall gjør alle til <code>float</code>. Én tekst gjør alle til tekst, og da kan du ikke regne lenger.</p>

      <Tabell
        kolonner={["", "Liste", "Array"]}
        rader={[
          [<code>+</code>, "setter sammen", "legger sammen parvis"],
          [<code>* 2</code>, "gjentar", "ganger hvert element med 2"],
          [<><code>-</code> og <code>/</code></>, "TypeError", "regner på hvert element"],
          ["Typer", "kan blandes", "én type for alle"],
          ["Lengde", "kan vokse og krympe", "ligger fast"],
          ["Utskrift", <code>[1, 2, 3]</code>, <code>[1 2 3]</code>],
          ["Brukes til", "samle ting underveis", "regne på mange tall"],
        ]}
      />
      <VanligFeil>Å tro at <code>[1, 2, 3] * 2</code> ganger tallene. Se alltid etter om navnet viser til en liste eller en array før du regner.</VanligFeil>
      <Husk>Liste: <code>+</code> og <code>*</code> endrer lengden. Array: <code>+</code> og <code>*</code> regner på tallene.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p>I den siste linjen er den ene siden en array. Da blir listen <code>[10, 20]</code> også behandlet som en array.</p>
      </>}>
        <p>Hva skrives ut? Husk hvordan utskriften skiller en liste fra en array.</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
