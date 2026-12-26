import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

// Kompakt repetisjon av hele forelesning 1, i samme rekkefølge som temaene.
export function OppsummeringF1() {
  return (
    <div className="itgk-tema">
      <h3>Kjøring og feil</h3>
      <ul>
        <li>Python kjører én linje om gangen, ovenfra og ned. Når et program ikke har løkker eller valg, kjøres hver linje én gang.</li>
        <li>Tekst i anførselstegn skrives ut som den står. Uten anførselstegn er det en verdi eller et navn.</li>
        <li>Feiltyper: <b>SyntaxError</b> er ugyldig skrivemåte, <b>NameError</b> er et navn Python ikke kjenner, <b>TypeError</b> er en operator som ikke passer typene, <b>ValueError</b> er riktig type med ugyldig innhold, og <b>ZeroDivisionError</b> er deling på 0.</li>
      </ul>

      <h3>Verdier og typer</h3>
      <ul>
        <li>De fire grunnleggende datatypene er <b>int</b>, <b>float</b>, <b>str</b> og <b>bool</b>. Python har flere typer, og du møter flere i senere forelesninger.</li>
        <li>Skrivemåten avgjør typen. <code>2</code> er int, <code>2.0</code> er float og <code>"2"</code> er str. <code>3e4</code> er float, mens <code>3 * 10 ** 4</code> er int.</li>
        <li><code>bool</code> har bare <code>True</code> og <code>False</code>, og de regnes som 1 og 0 i regnestykker.</li>
      </ul>

      <h3>Regneoperatorene</h3>
      <ul>
        <li><code>/</code> gir alltid float. <code>//</code> gir antall hele grupper, og <code>%</code> gir resten.</li>
        <li>For de andre operatorene er svaret float når minst ett av tallene er float. Unntak: <code>**</code> med negativ eksponent gir float, også med to heltall.</li>
      </ul>

      <h3>Rekkefølgen</h3>
      <ul>
        <li>Parentes, <code>**</code>, minustegn foran, <code>* / // %</code>, <code>+ -</code>, og til slutt sammenligning. På samme nivå går du fra venstre.</li>
      </ul>

      <h3>Variabler</h3>
      <ul>
        <li><code>=</code> regner ut høyre side først og gir så navnet verdien. Variabelen husker resultatet, ikke regnestykket.</li>
        <li>To navn kan vise til samme verdi. Når ett av navnene får ny verdi, endres ikke det andre.</li>
      </ul>

      <h3>Når typer møtes</h3>
      <ul>
        <li><code>+</code> skjøter to tekster, og <code>*</code> gjentar en tekst et helt antall ganger. Tekst pluss tall gir TypeError.</li>
        <li>Den siste operasjonen i et uttrykk bestemmer typen til svaret.</li>
      </ul>

      <h3>Konvertering</h3>
      <ul>
        <li><code>int()</code>, <code>float()</code>, <code>str()</code> og <code>bool()</code> lager en ny verdi. Den gamle endres ikke, og den nye må lagres.</li>
        <li><code>int()</code> kutter desimalene. <code>round()</code> runder av.</li>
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
          rad('"4" + "5"', "Tekst skjøtes"),
          rad('"ha" * 3.0', "Tekst må ganges med et heltall"),
          rad("int(8.99)", "int kutter desimalene"),
          rad('int("8.99")', "Teksten er ikke skrevet som et heltall"),
          rad('bool("False")', "Teksten har tegn, så den er True. Bare 0 og tom tekst er False"),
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
