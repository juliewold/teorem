import { SlaOpp, PyDok, Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { Fil, Kjor } from "./kjor";

// Tema 11.1: åpne en fil og les alt.
export function TemaLesFil() {
  return (
    <div className="itgk-tema">
      <p>Variablene dine forsvinner når programmet er ferdig. Det som skal vare lenger, må ligge i en fil. I samme mappe som programmet ligger <code>dikt.txt</code>:</p>
      <Fil navn="les" />
      <p>Slik henter du innholdet inn i programmet:</p>
      <Kjor navn="les" />
      <p>Den første linjen <b>åpner</b> filen og gir den navnet <code>fil</code>. Den neste <b>leser</b> alt som står i den. <code>read()</code> gir én lang tekst, med linjeskiftene inni. De teller med i lengden, så 34 er 32 synlige tegn og mellomrom og to linjeskift.</p>
      <SlaOpp><code>open</code> står under <PyDok sti="library/functions.html#open">innebygde funksjoner</PyDok>. Lesing og skriving av filer er forklart i <PyDok sti="tutorial/inputoutput.html#reading-and-writing-files">Tutorial</PyDok>.</SlaOpp>
      <Deler deler={[{ kode: "with", navn: "lukk etterpå" }, { kode: "open(", navn: "åpne" }, { kode: '"dikt.txt"', navn: "filnavnet", type: "str" }, { kode: ")", navn: "" }, { kode: "as fil:", navn: "kall den fil" }]} />
      <p><code>encoding="utf-8"</code> sier hvordan bokstavene er lagret. På Mac og Linux er det valgt fra før. På Windows kan æ, ø og å bli feil uten. Du kan slå det opp.</p>

      <h3>Hvorfor <code>with</code>?</h3>
      <p>En åpen fil må lukkes igjen. <code>with</code> gjør det for deg når den innrykkede blokken er ferdig, også når noe går galt. Du kan bruke <i>innholdet</i> etterpå, men ikke <i>filen</i>:</p>
      <Kjor navn="lukket" />
      <p>Du kan møte kode uten <code>with</code>. Da må filen lukkes med <code>close()</code>:</p>
      <Kjor navn="utenWith" />
      <p>Bruk <code>with</code> i din egen kode. Da kan du ikke glemme å lukke.</p>

      <h3>Filen må finnes</h3>
      <p>Er navnet skrevet feil, eller ligger filen i en annen mappe, stopper programmet:</p>
      <Kjor navn="mangler" />
      <p>I tema 11.5 lærer du å gjøre noe annet enn å stoppe.</p>

      <h3>Alt i en fil er tekst</h3>
      <p>Filen <code>antall.txt</code> inneholder bare <code>12</code>. Se hva som skjer når vi regner med innholdet:</p>
      <Kjor navn="tallTekst" />
      <p>Det samme skjer med <code>input()</code>: Du får tekst, også når den ser ut som et tall. Gjør om med <code>int</code> eller <code>float</code> før du regner.</p>
      <VanligFeil>Å skrive <code>"dikt.txt".read()</code>. Filnavnet er bare en tekst. Først når <code>open</code> har åpnet filen, kan du lese.</VanligFeil>
      <Husk><code>with open(navn) as fil:</code> åpner, og <code>fil.read()</code> gir alt som én tekst.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov1" />
        <p><code>* 2</code> gjentar teksten. Den har tre tegn, for filen har ikke noe linjeskift. Tekst og tall kan ikke legges sammen.</p>
      </>}>
        <p>Filen <code>kode.txt</code> inneholder <code>307</code>. Hva skjer på hver av de tre siste linjene?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
