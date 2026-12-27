import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 2.6: def, parametre og kall.
export function TemaEgne() {
  return (
    <div className="itgk-tema">
      <p>Her regnes tre temperaturer om fra celsius til fahrenheit:</p>
      <KodeMedUtskrift kode={PROGRAM.gjentatt} />
      <p>Formelen står tre ganger. Er den feil, må den rettes tre steder, og koden sier ikke hva den regner ut. En egen funksjon løser begge problemene:</p>
      <KodeMedUtskrift kode={PROGRAM.tilFahrenheit} />
      <p>Formelen står ett sted og har fått et navn. Nå kan <code>til_fahrenheit</code> brukes på samme måte som <code>round</code> og <code>len</code>.</p>
      <p>Linjen med <code>return</code> er svaret funksjonen gir tilbake. Kallet blir byttet ut med svaret, akkurat som for <code>round</code>. Du kan lagre svaret eller regne videre med det. Forskjellen mellom <code>return</code> og <code>print</code> tar vi i tema 2.7.</p>

      <h3>Slik er den bygget opp</h3>
      <Kode kode={PROGRAM.bareDef} />
      <Deler deler={[{ kode: "def", navn: "lag en funksjon" }, { kode: "dobbel", navn: "navnet" }, { kode: "(tall)", navn: "parameteren" }, { kode: ":", navn: "her kommer koden" }]} />
      <Deler deler={[{ kode: "····", navn: "innrykk" }, { kode: "return", navn: "send tilbake" }, { kode: "tall * 2", navn: "det som skal sendes" }]} />
      <p>En <b>parameter</b> er et navn på det funksjonen får inn. Når du skriver funksjonen, vet du ikke hvilket tall det blir. Du gir det et navn og bruker navnet i formelen.</p>
      <p>Linjene som hører til funksjonen, er rykket inn med fire mellomrom. Det er innrykket som forteller Python hvor funksjonen slutter.</p>

      <h3>Å lage er ikke å kjøre</h3>
      <p>Koden over gir ingen utskrift. <code>def</code> lærer bare Python oppskriften. Funksjonen kjører først når du kaller den:</p>
      <Sporing kode={PROGRAM.defOgKall} />
      <p>Følg linjenumrene: Python leser linje 1, går forbi linje 2 og fortsetter på linje 4. Kallet sender den til funksjonen. Der får <code>tall</code> verdien 7. Etter <code>return</code> er Python tilbake på linje 4, og kallet er byttet ut med 14.</p>
      <Husk><b>Parameteren</b> er navnet i definisjonen. <b>Argumentet</b> er verdien i kallet.</Husk>

      <h3>Flere linjer og flere parametre</h3>
      <p>En funksjon kan ha så mange linjer den trenger. Alle må ha samme innrykk:</p>
      <KodeMedUtskrift kode={PROGRAM.flereLinjer} />
      <p>Argumentene fordeles etter plass. Det første går til den første parameteren, og det andre til den andre:</p>
      <KodeMedUtskrift kode={PROGRAM.rekkefolgeParam} />
      <Tabell
        kolonner={["Kall", <code>penger</code>, <code>pris</code>, "Svar"]}
        rader={[
          [<code>igjen(200, 149)</code>, "200", "149", "51"],
          [<code>igjen(149, 200)</code>, "149", "200", "−51"],
        ]}
      />
      <p>Antallet må også stemme. Her mangler prisen:</p>
      <KodeMedUtskrift kode={PROGRAM.forFaArg} />
      <p>En funksjon kan også være uten parametre. Parentesene må være med likevel, både i definisjonen og i kallet:</p>
      <KodeMedUtskrift kode={PROGRAM.utenParam} />

      <h3>Feil du kommer til å møte</h3>
      <p>Funksjonen må være definert før den kalles, for Python går ovenfra og ned:</p>
      <KodeMedUtskrift kode={PROGRAM.forDef} />
      <p>Uten innrykk forstår ikke Python at linjen hører til funksjonen:</p>
      <KodeMedUtskrift kode={PROGRAM.innrykk} />
      <VanligFeil>Skriv ikke <code>input()</code> inne i funksjonen for å få tak i en parameter. Verdien kommer allerede fra kallet, og funksjonen bruker navnet til parameteren.</VanligFeil>

      <ProvSelv svar={<>
        <p>I det første kallet er <code>radius</code> 2. I det andre er den 10, fordi argumentene har byttet plass.</p>
        <SporingSvar kode={PROGRAM.prov6} />
      </>}>
        <p>Hva skrives ut? Skriv opp verdien til hver parameter for begge kallene.</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
