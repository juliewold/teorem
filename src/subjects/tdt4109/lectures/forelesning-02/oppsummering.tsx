import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

// Kompakt repetisjon av forelesning 2. Introduserer ikke noe nytt.
export function OppsummeringF2() {
  return (
    <div className="itgk-tema">
      <h3>Verdier og typer</h3>
      <ul>
        <li>Fire grunnleggende typer: <b>int</b>, <b>float</b>, <b>str</b> og <b>bool</b>. Skrivemåten avgjør typen. <code>2</code> er int, <code>2.0</code> er float og <code>"2"</code> er str.</li>
        <li>Typen bestemmer hva en operator gjør. <code>7 * 3</code> gir 21, men <code>"7" * 3</code> gir teksten 777.</li>
      </ul>

      <h3>Regneoperatorene</h3>
      <ul>
        <li><code>/</code> gir alltid float. <code>//</code> gir antall hele grupper, og <code>%</code> gir resten.</li>
        <li>Parentes, <code>**</code>, minustegn foran, <code>* / // %</code>, <code>+ -</code>. På samme nivå går du fra venstre.</li>
      </ul>

      <h3>Konvertering og input</h3>
      <ul>
        <li><code>int()</code>, <code>float()</code>, <code>str()</code> og <code>bool()</code> lager en ny verdi. Den gamle endres ikke, og den nye må lagres.</li>
        <li><code>int()</code> kutter desimalene. Tekst med punktum gir <code>ValueError</code> i <code>int()</code>, så den må gjøres om med <code>float()</code> først.</li>
        <li><code>input()</code> gir alltid tekst. Gjør den om før du regner med den.</li>
      </ul>

      <h3>Utskrift</h3>
      <ul>
        <li><code>print</code> med flere argumenter skriver dem med mellomrom mellom. f-strenger setter verdier inn i tekst.</li>
        <li><code>:.2f</code> viser to desimaler. Verdien i variabelen endres ikke av formatteringen.</li>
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
          rad("1 == 1.0", "Samme tallverdi, ulik type"),
        ]}
      />

      <h3>Er du klar for forelesning 3?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Regne ut et uttrykk med fire operasjoner, og si typen til svaret.</li>
        <li>Si om en konvertering gir en verdi eller en feil, og hvorfor.</li>
        <li>Lese inn et tall med <code>input</code>, og regne med det.</li>
      </ul>
    </div>
  );
}
