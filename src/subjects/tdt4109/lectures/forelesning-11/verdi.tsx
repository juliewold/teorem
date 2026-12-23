import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 11.10: en funksjon er en verdi.
export function TemaVerdi() {
  return (
    <div className="itgk-tema">
      <p>Et navn kan vise til et tall, en tekst eller en liste. Det kan også vise til en funksjon:</p>
      <KodeMedUtskrift kode={PROGRAM.verdi} />
      <p>Linje 4 har <b>ingen parenteser</b>. Da blir funksjonen ikke kalt. <code>f</code> blir bare et navn til på den samme funksjonen, og begge kan kalles etterpå.</p>
      <Tabell
        kolonner={["Skriver du", "Får du"]}
        rader={[
          [<code>dobbel</code>, "selve funksjonen, uten å kjøre den"],
          [<code>dobbel(5)</code>, "svaret når den kjøres, altså 10"],
        ]}
      />
      <p>Tenk på en oppskrift og en kake. <code>dobbel</code> er oppskriften, og den kan du gi til noen. <code>dobbel(5)</code> er en ferdig kake.</p>

      <h3>Parenteser som mangler</h3>
      <p>Det forklarer en feil du kanskje har sett:</p>
      <KodeMedUtskrift kode={PROGRAM.glemtParentes} />
      <p>Python prøver å legge 1 til funksjonen, ikke til svaret. Skriver du <code>print(snitt)</code>, får du noe som ligner på <code>{"<function snitt at 0x104a2c>"}</code>. Det betyr at parentesene mangler.</p>

      <h3>Funksjoner i en liste</h3>
      <p>Når en funksjon er en verdi, kan den ligge i en liste. Også de ferdige funksjonene kan brukes slik:</p>
      <KodeMedUtskrift kode={PROGRAM.liste} />
      <p>I hver runde er <code>f</code> en ny funksjon, og <code>f(-3)</code> kaller den. I en ordbok kan du velge funksjon med en nøkkel:</p>
      <KodeMedUtskrift kode={PROGRAM.ordbok} />
      <VanligFeil><code>f = dobbel()</code> prøver å <i>kalle</i> funksjonen uten argument og gir TypeError. Skal du ha funksjonen selv, dropper du parentesene.</VanligFeil>
      <Husk>Uten parentes: funksjonen. Med parentes: svaret.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov10} />
        <p><code>f = g</code> gjør at <code>f</code> viser til samme funksjon som <code>g</code>, altså <code>b</code>. <code>a</code> er uendret.</p>
      </>}>
        <p>Hvilken funksjon viser <code>f</code> til på siste linje? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10} />
      </ProvSelv>
    </div>
  );
}
