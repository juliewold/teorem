import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Husk, ProvSelv } from "../shared/innhold";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 1.1: hva som skjer når et program kjører. Variabler kommer først i tema 1.5.
export function TemaKjoring() {
  return (
    <div className="itgk-tema">
      <p>Et program er en liste med instruksjoner som datamaskinen utfører. Det minste nyttige programmet har én linje:</p>
      <KodeMedUtskrift kode={PROGRAM.hei} />
      <p>Øverst står koden. Nederst står utskriften, altså det brukeren ser. Linjen er bygget opp slik:</p>
      <Deler deler={[{ kode: "print", navn: "funksjonen" }, { kode: "(", navn: "start" }, { kode: "\"Hei!\"", navn: "det som skal vises", type: "str" }, { kode: ")", navn: "slutt" }]} />
      <p><code>print</code> er en <b>funksjon</b>: en ferdig handling med et navn. Parentesene betyr «utfør handlingen», og inni dem står det handlingen skal bruke.</p>

      <h3>Python går ovenfra og ned</h3>
      <p>Python utfører én instruksjon om gangen, i den rekkefølgen de står.</p>
      <KodeMedUtskrift kode={PROGRAM.rekkefolge} />
      <p>Bytter du om to linjer i koden, bytter også utskriften rekkefølge.</p>

      <h3>Tekst eller regnestykke?</h3>
      <p>Anførselstegn gjør innholdet til tekst. Uten dem regner Python.</p>
      <KodeMedUtskrift kode={PROGRAM.regning} />
      <p>Linje 1 er et regnestykke, så Python regner ut 7 og viser svaret. Linje 2 er tekst, og den vises akkurat slik den står.</p>

      <h3>Å regne ut er ikke å vise</h3>
      <KodeMedUtskrift kode={PROGRAM.utenPrint} />
      <p>Linje 1 er gyldig, og Python regner ut 7. Ingen har bedt om å få se svaret, så det blir borte.</p>
      <p>Øvingene gjøres i Jupyter. Der vises verdien av det siste uttrykket i en celle også uten <code>print</code>. I et vanlig program må du bruke <code>print</code>. Hvis Jupyter ikke fungerer, kan du bruke Thonny eller VS Code.</p>

      <h3>Vis flere ting på samme linje</h3>
      <p>Skill dem med komma. <code>print</code> setter ett mellomrom mellom dem.</p>
      <KodeMedUtskrift kode={PROGRAM.komma} />

      <h3>Kommentarer</h3>
      <p>Python hopper over alt fra <code>#</code> og ut linjen. Kommentarer er til dem som skal lese koden. Inne i en tekst er <code>#</code> et vanlig tegn.</p>
      <KodeMedUtskrift kode={PROGRAM.kommentar} />

      <h3>Syntaksfeil: Python forstår ikke koden</h3>
      <KodeMedUtskrift kode={PROGRAM.syntaksfeil} />
      <p>Her mangler <code>)</code> til slutt. Python leser hele filen før den starter. Derfor blir <b>ingen</b> linjer utført, heller ikke linje 1.</p>

      <h3>Kjørefeil: Python forstår koden, men får det ikke til</h3>
      <KodeMedUtskrift kode={PROGRAM.kjorefeil} />
      <p>Tegnet <code>/</code> betyr deling, og det går ikke an å dele på 0. Linje 1 er allerede utført. Programmet stopper på linje 2, så linje 3 blir aldri utført.</p>
      <p>Feilmeldingen forteller to ting: hvilken linje som feilet, og hva som gikk galt. Her er det linje 2 og <code>ZeroDivisionError</code>.</p>

      <h3>Logisk feil: svaret er galt</h3>
      <p>Dette programmet skal vise snittet av 4 og 6:</p>
      <KodeMedUtskrift kode={PROGRAM.logiskFeil} />
      <p>Riktig svar er 5. Python deler 6 på 2 først, akkurat som i matematikk, og legger så til 4. Du får ingen feilmelding, for Python vet ikke hva du mente.</p>
      <Husk>Ved syntaksfeil kjører ingenting. Ved kjørefeil kjører alt frem til feilen. Ved logisk feil kjører alt, men svaret er galt.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p>Linje 2 er tekst og vises som den står. Linje 3 regnes ut. Linje 4 er en kommentar, så Python hopper over den.</p>
      </>}>
        <p>Hva skrives ut? Noter svaret før du ser etter.</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
