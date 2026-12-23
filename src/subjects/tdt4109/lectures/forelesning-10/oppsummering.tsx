import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF10() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>with open(navn) as fil:</code> åpner filen, og lukker den når blokken er ferdig.</li>
        <li><code>for linje in fil</code> gir én linje om gangen, med <code>\n</code> på slutten. Start med <code>strip()</code>.</li>
        <li>Alt i en fil er tekst. Bruk <code>int</code> eller <code>float</code> før du regner.</li>
        <li><code>"w"</code> sletter det gamle innholdet. <code>"a"</code> legger til. <code>write</code> legger ikke til linjeskift.</li>
        <li>Ved en feil hopper Python over resten av <code>try</code> og går til den første <code>except</code> som passer.</li>
        <li><code>try</code> inne i løkken: bare denne runden avbrytes. Utenfor: hele løkken avbrytes.</li>
        <li><code>raise ValueError("…")</code> avslutter funksjonen og sier fra til den som kalte.</li>
        <li><code>requests.get(adresse)</code> gir et svar med <code>status_code</code>, <code>text</code> og <code>json()</code>.</li>
        <li>404 gir ingen feilmelding. Sjekk statuskoden med <code>if</code>. Manglende kontakt gir et unntak.</li>
        <li>Hent, sjekk, tolk, bruk.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("'Bo\\n' == 'Bo'", "Linjeskiftet teller med"),
          rad("len('Bo\\n')", "\\n er ett tegn"),
          rad("'a;b\\n'.split(';')", "Linjeskiftet blir med i den siste delen"),
          rad("int('7\\n')", "int ser bort fra mellomrom og linjeskift"),
          rad("int('7.0')", "int leser bare heltall fra tekst"),
          rad("float('3,5')", "Desimaltall må ha punktum"),
          rad("'\\n'.strip().split(';')", "En tom linje gir én tom del"),
          rad("'Cam'.split(';')[1]", "Den andre delen finnes ikke"),
          rad("int([1])", "Feil type gir TypeError"),
          rad("json.loads('21') * 2", "JSON kan være bare et tall"),
          rad("'21' * 2", "Teksten fra svar.text gjentas"),
          rad("json.loads('<html>')", "Ikke JSON"),
        ]}
      />

      <h3>Er du klar for forelesning 11?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Lese en CSV-fil til en liste med lister, og hoppe over overskriften og dårlige linjer.</li>
        <li>Skrive en ordbok til en fil med én linje per nøkkel.</li>
        <li>Si nøyaktig hvilke linjer som kjøres når noe feiler midt i en <code>try</code>.</li>
        <li>Skrive en funksjon som bruker <code>raise</code>, og kalle den fra en løkke som hopper over feil.</li>
        <li>Forklare forskjellen på <code>svar.text</code> og <code>svar.json()</code>, og på 404 og ConnectionError.</li>
      </ul>
    </div>
  );
}
