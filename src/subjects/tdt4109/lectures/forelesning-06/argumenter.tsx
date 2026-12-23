import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 6.7: lister som argumenter til funksjoner.
export function TemaArgumenter() {
  return (
    <div className="itgk-tema">
      <p>I forelesning 5 så du at en funksjon ikke kan endre et tall i hovedprogrammet. Med en liste er det annerledes:</p>
      <Sporing kode={PROGRAM.endrer} />
      <p>Når du kaller <code>legg_til(handel, "egg")</code>, blir <code>kurv</code> et nytt navn på den samme listen. Det er det samme som <code>kurv = handel</code>. Når funksjonen endrer listen, ser hovedprogrammet det. Den trenger verken <code>return</code> eller <code>global</code>.</p>

      <h3>En ny verdi til parameteren gjør ingenting utenfor</h3>
      <p>Funksjonen skal tømme listen. Dette virker ikke:</p>
      <Sporing kode={PROGRAM.bytterNavn} />
      <p><code>kurv = []</code> flytter bare det lokale navnet til en ny, tom liste. <code>handel</code> viser fortsatt til den gamle. For å tømme listen må du endre selve listen:</p>
      <KodeMedUtskrift kode={PROGRAM.tommer} />
      <Husk>Spør deg selv: Står parameteren alene til venstre for <code>=</code>? Da merkes det ikke utenfor. Endres listen med en metode eller en plass? Da merkes det.</Husk>

      <h3>Endre listen, eller returner en ny?</h3>
      <p>De to funksjonene returnerer det samme, men se på <code>a</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.returnererNy} />
      <KodeMedUtskrift kode={PROGRAM.returnererSamme} />
      <p>Den andre endrer listen til den som kalte. Kanskje trengte de den. Sier ikke oppgaven at listen skal endres, er det tryggest å lage en ny.</p>
      <Tabell
        kolonner={["", "Endrer listen", "Returnerer en ny"]}
        rader={[
          ["Oppgaven sier", "«endre», «oppdater», «fjern fra listen»", "«returner en liste med …»"],
          ["Funksjonen bruker", <><code>tall[i] = …</code>, <code>append</code>, <code>pop</code></>, <><code>ny = []</code> og <code>ny.append(…)</code></>],
          ["Kallet ser slik ut", <code>dobbelt(a)</code>, <code>b = dobbelt(a)</code>],
        ]}
      />
      <VanligFeil><code>a = legg_til(a, "egg")</code> ødelegger listen når funksjonen ikke har <code>return</code>. Da får <code>a</code> verdien <code>None</code>, akkurat som med <code>append</code>.</VanligFeil>

      <ProvSelv svar={<>
        <Sporing kode={PROGRAM.prov7} />
        <p>Etter <code>q = p</code> viser begge til listen <code>a</code>. Derfor endrer <code>q[0] = 0</code> listen <code>a</code>, og <code>b</code> blir aldri rørt. <code>c</code> er samme liste som <code>a</code>.</p>
      </>}>
        <p>Hvilke tre lister skrives ut?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
