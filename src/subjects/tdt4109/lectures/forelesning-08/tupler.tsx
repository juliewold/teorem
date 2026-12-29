import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

// Tema 8.9: tupler, og når de passer bedre enn lister.
export function TemaTupler() {
  return (
    <div className="itgk-tema">
      <p>Et <b>tuppel</b> er en samling i vanlige parenteser. Du kan lese fra det på samme måte som fra en liste:</p>
      <KodeMedUtskrift kode={PROGRAM.punkt} />
      <p>Forskjellen er at et tuppel er låst. Det kan ikke endres etter at det er laget:</p>
      <KodeMedUtskrift kode={PROGRAM.laast} />
      <p>Tupler har derfor heller ikke <code>append</code>, <code>pop</code> eller <code>sort</code>. Trenger du en annen verdi, lager du et nytt tuppel og gir navnet til det:</p>
      <KodeMedUtskrift kode={PROGRAM.nyttTuppel} />

      <h3>Det som virker som for lister</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Forklaring"]}
        rader={[
          rad("(4, 8, 15)[-1]", "Plassnummer"),
          rad("(4, 8, 15)[:2]", "Et utdrag av et tuppel er et tuppel"),
          rad("8 in (4, 8, 15)", "in"),
          rad("(1, 2) + (3,)", "+ lager et nytt tuppel"),
          rad("(1, 2) + [3]", "Tuppel og liste kan ikke skjøtes"),
          rad("(1, 2) == [1, 2]", "Ulike typer er aldri like"),
          rad("sorted((8, 4, 15))", "sorted gir alltid en liste"),
          rad("tuple([1, 2])", "Gjør om fra liste til tuppel"),
        ]}
      />

      <h3>Ett element krever komma</h3>
      <KodeMedUtskrift kode={PROGRAM.ettElement} />
      <p><code>(5)</code> er bare tallet 5 i parentes. Det er <b>kommaet</b> som lager tuppelet. Derfor virker også <code>return a, b</code> uten parenteser.</p>

      <h3>En liste med tupler</h3>
      <p>Verdier som hører sammen, for eksempel navn og poeng, passer godt i et tuppel. Så samler du tuplene i en liste:</p>
      <KodeMedUtskrift kode={PROGRAM.listeAvTupler} />
      <p>Se på de doble parentesene på linje 2 og 3. De innerste lager tuppelet, og de ytterste hører til <code>append</code>. Uten dem får <code>append</code> to argumenter:</p>
      <KodeMedUtskrift kode={PROGRAM.toArgumenter} />
      <p>I <code>for</code>-linjen pakkes hvert tuppel ut i to navn, slik du gjorde med flere returverdier.</p>
      <Husk>Legg til par i en liste med doble parenteser: <code>resultat.append((navn, poeng))</code>.</Husk>

      <h3>Liste eller tuppel?</h3>
      <Tabell
        kolonner={["", "Liste", "Tuppel"]}
        rader={[
          ["Skrives", <code>[1, 2]</code>, <code>(1, 2)</code>],
          ["Kan endres", "ja", "nei"],
          ["Passer til", "mange av samme slag, og antallet varierer", "noen få verdier som hører sammen"],
          ["Eksempel", "alle temperaturene i en uke", "et punkt (x, y), eller navn og alder"],
          ["Kan være nøkkel i en ordbok", "nei", "ja, så lenge innholdet også er låst"],
        ]}
      />
      <p>Den siste raden får du bruk for i forelesning 10. At et tuppel ikke kan endres, er også en trygghet: Ingen funksjon kan endre det ved et uhell.</p>
      <VanligFeil>Et tuppel kan inneholde en liste. Da er tuppelet låst, men listen inni kan fortsatt endres.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov9} />
        <p>Løkkevariabelen <code>p</code> er et helt tuppel, så alderen er <code>p[1]</code>. Vi husker hele tuppelet, og henter ut navnet til slutt.</p>
      </>}>
        <p>Skriv <code>eldste(personer)</code>. Den får en liste med tupler på formen <code>(navn, alder)</code> og returnerer navnet på den eldste.</p>
        <Kode kode={`eldste([("Ali", 21), ("Bo", 34), ("Cam", 28)])   # skal gi "Bo"`} />
      </ProvSelv>
    </div>
  );
}
