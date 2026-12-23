import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 5.3: returnere flere verdier og pakke dem ut.
export function TemaFlereVerdier() {
  return (
    <div className="itgk-tema">
      <p>Noen ganger har en funksjon to svar. Skriv dem etter hverandre med komma mellom, og ta imot med like mange navn:</p>
      <Sporing kode={PROGRAM.toVerdier} />
      <p>Den første verdien går til det første navnet, og den andre til det andre. Å fordele verdiene på flere navn kalles å <b>pakke ut</b>.</p>

      <h3>Verdiene kommer som én pakke</h3>
      <p>Hva skjer hvis du bare har ett navn på venstre side?</p>
      <KodeMedUtskrift kode={PROGRAM.ettNavn} />
      <p>Funksjonen returnerer egentlig <i>én</i> verdi: et <b>tuppel</b>. Det er flere verdier i vanlige parenteser. Du kan hente ut én av dem med plassnummeret, slik du gjør med tekst. Mer om tupler kommer i forelesning 6.</p>
      <Husk><code>return a, b</code> gir ett tuppel med to verdier. <code>x, y = f()</code> pakker det ut.</Husk>

      <h3>Antallet må stemme</h3>
      <KodeMedUtskrift kode={PROGRAM.feilAntall} />
      <p>Tre navn kan ikke dele to verdier. Python fyller ikke ut med <code>None</code>, men stopper.</p>

      <h3>To <code>return</code> gir ikke to verdier</h3>
      <KodeMedUtskrift kode={PROGRAM.toReturn} />
      <p>Den første <code>return</code> avslutter funksjonen. Linje 3 blir aldri kjørt. Begge verdiene må stå på samme linje.</p>

      <h3>Bytt om to variabler</h3>
      <p>Utpakking kan brukes uten funksjoner også. Her er et triks som er nyttig når du skal bytte to verdier:</p>
      <Sporing kode={PROGRAM.bytt} />
      <p>Hele høyre side regnes ut først, til (8, 3). Først da får navnene nye verdier. Uten dette trikset går det galt:</p>
      <KodeMedUtskrift kode={PROGRAM.byttFeil} />
      <p>Etter linje 3 er 3-tallet borte. Da må du enten lagre det i en egen variabel først, eller bytte på én linje.</p>
      <VanligFeil>Du kan ikke regne med hele svaret når det er et tuppel. <code>timer_og_min(135) + 1</code> gir <code>TypeError</code>. Pakk ut verdiene først.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov3} />
        <p>De to <code>if</code>-ene er uavhengige, for den første verdien kan være både lavest og høyest. Begge svarene finnes i samme løkke.</p>
      </>}>
        <p>Skriv <code>grenser(tall)</code>, som returnerer både det laveste og det høyeste tallet i en liste. Bruk én løkke, og ikke <code>min</code> og <code>max</code>. Bruk så funksjonen til å skrive ut forskjellen i <code>[12, 4, 31, 9]</code>.</p>
        <Kode kode={`def grenser(tall):
    lavest = tall[0]
    hoyest = tall[0]
    ...`} />
      </ProvSelv>
    </div>
  );
}
