import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

export function OppsummeringF1() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Python utfører én instruksjon om gangen, ovenfra og ned. En syntaksfeil stopper alt før første linje.</li>
        <li>Typene er <b>int</b> (heltall), <b>float</b> (punktum eller e), <b>str</b> (anførselstegn) og <b>bool</b> (<code>True</code> og <code>False</code>).</li>
        <li><code>=</code> regner ut høyre side først og gir så navnet verdien. Variabelen husker resultatet, ikke regnestykket.</li>
        <li>Rekkefølgen er parentes, <code>**</code>, minustegn foran, <code>* / // %</code>, <code>+ -</code> og til slutt sammenligning. På samme nivå går du fra venstre.</li>
        <li><code>/</code> gir alltid float. For de andre er svaret float når minst ett av tallene er float. Unntak: <code>**</code> med negativ eksponent gir float, også med to heltall.</li>
        <li><code>+</code> skjøter to tekster, og <code>*</code> gjentar en tekst et helt antall ganger. Tekst pluss tall gir feil.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("10 / 5", "/ gir alltid float"),
          rad("17.0 // 5", "Ett flyttall er nok til at svaret er float"),
          rad("3 % 8", "8 går 0 ganger opp i 3, så resten er 3"),
          rad("-3 ** 2", "Potensen går før minustegnet"),
          rad("12 / 2 * 3", "Samme nivå: fra venstre"),
          rad("\"4\" + \"5\"", "Tekst skjøtes"),
          rad("\"ha\" * 3.0", "Tekst må ganges med et heltall"),
          rad("int(8.99)", "int kutter desimalene"),
          rad("int(\"8.99\")", "Teksten er ikke skrevet som et heltall"),
          rad("bool(\"False\")", "Bare tom tekst er False"),
          rad("1 == 1.0", "Samme tallverdi, ulik type"),
        ]}
      />

      <h3>Er du klar for forelesning 2?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Regne ut et uttrykk med fire operasjoner, og si typen til svaret.</li>
        <li>Lage en sporingstabell for et program på fem linjer.</li>
        <li>Si om en konvertering gir en verdi eller en feil, og hvorfor.</li>
        <li>Forklare forskjellen på <code>/</code>, <code>//</code> og <code>%</code> med et eget eksempel.</li>
      </ul>
    </div>
  );
}
