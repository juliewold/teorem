import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";

// Tema 5.8: test en funksjon, og finn feilen når svaret er galt.
export function TemaTestOgFinn() {
  return (
    <div className="itgk-tema">
      <p>En funksjon er lett å prøve: Kall den med verdier der du vet svaret. På eksamen gjør du det samme i hodet. Spørsmålet er hvilke verdier du skal velge.</p>
      <Tabell
        kolonner={["Slags verdi", "For parkeringsprisen", "Avslører"]}
        rader={[
          ["En vanlig", "125 minutter", "feil i selve regningen"],
          ["Rett på grensen", "60 minutter", "feil i < og <="],
          ["Rett over grensen", "61 minutter", "feil i avrunding"],
          ["Den minste", "0 minutter", "feil i startverdier"],
          ["En stor", "900 minutter", "glemt maksgrense"],
        ]}
      />
      <p>Her er et forslag til <code>pris</code> som er kortere enn det forrige:</p>
      <Kode kode={PROGRAM.prisFeil} />
      <Testtabell kode={PROGRAM.prisFeil} tester={TESTER.pris} />
      <p>Fire av fem er riktige. Bare grensen på nøyaktig 60 minutter avslører feilen: <code>60 // 60 + 1</code> er 2, men det er bare én påbegynt time.</p>
      <Husk>Bestem hva svaret skal være <i>før</i> du ser hva funksjonen gir. Ellers er det lett å godta et galt svar.</Husk>

      <h3>Finn ut hvor det går galt</h3>
      <p>Gjennomsnittet av 4, 6 og 8 er 6, men denne funksjonen er uenig:</p>
      <KodeMedUtskrift kode={PROGRAM.feilsok} />
      <p>Når du har Python tilgjengelig, kan du sette inn en <code>print</code> i løkken og se på verdiene underveis:</p>
      <KodeMedUtskrift kode={PROGRAM.feilsokPrint} />
      <p><code>total</code> skulle vært 4, 10 og 18. I stedet blir den byttet ut i hver runde. Linje 4 mangler et plusstegn: <code>total += t</code>. For hånd er det sporingstabellen som gir deg det samme bildet.</p>

      <h3>Les feilmeldingen</h3>
      <p>Den nederste linjen i en feilmelding sier hva som er galt. Linjen over sier hvor. Disse er vanlige når du skriver funksjoner:</p>
      <Tabell
        kolonner={["Melding", "Vanlig årsak"]}
        rader={[
          [<><code>TypeError</code>: missing 1 required positional argument</>, "Kallet har for få argumenter"],
          [<><code>NameError</code>: name … is not defined</>, "Skrivefeil, eller en lokal variabel brukt utenfor funksjonen"],
          [<><code>UnboundLocalError</code></>, "En global variabel får verdi inne i funksjonen"],
          [<><code>TypeError</code>: … and 'NoneType'</>, "Funksjonen mangler return"],
          [<><code>ValueError</code>: not enough values to unpack</>, "Flere navn enn returverdier"],
        ]}
      />
      <VanligFeil>Feilen er ikke alltid på linjen Python peker på. En funksjon som mangler <code>return</code>, gir først feil når svaret brukes, gjerne langt unna.</VanligFeil>

      <ProvSelv svar={<>
        <Testtabell kode={PROGRAM.lengstFeil} tester={TESTER.lengst} />
        <p>Betingelsen sammenligner tekstene i alfabetet, ikke lengden. «trikk» kommer sist i alfabetet, så den første testen gikk bra ved en tilfeldighet. Det skal stå <code>len(o) &gt; len(beste)</code>:</p>
        <Testtabell kode={PROGRAM.lengst} tester={TESTER.lengst} />
      </>}>
        <p>Funksjonen skal returnere det lengste ordet. Kallet <code>lengst(["bil", "trikk", "buss"])</code> gir riktig svar. Finn en liste med to ord som avslører feilen.</p>
        <Kode kode={PROGRAM.lengstFeil} />
      </ProvSelv>
    </div>
  );
}
