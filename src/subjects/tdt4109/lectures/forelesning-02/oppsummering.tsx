import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

export function OppsummeringF2() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>print</code> tar flere argumenter og setter mellomrom mellom dem. <code>sep</code> og <code>end</code> endrer det som står mellom og bak.</li>
        <li><code>input</code> tar én ledetekst og gir alltid <b>str</b>. Bruk <code>int(input(…))</code> eller <code>float(input(…))</code> når du trenger et tall.</li>
        <li>En f-streng trenger både <code>f</code> foran og krøllparenteser rundt det som skal regnes ut. Resultatet er tekst.</li>
        <li><code>:.2f</code> viser to desimaler. Verdien i variabelen endres ikke.</li>
        <li>Et kall byttes ut med returverdien. Det innerste kallet regnes ut først.</li>
        <li><code>def</code> lager funksjonen, men den kjører ikke før den blir kalt. Argumentene fordeles til parametrene etter rekkefølge.</li>
        <li><code>return</code> gir svaret til den som kalte, og avslutter funksjonen. Uten <code>return</code> blir svaret <code>None</code>.</li>
        <li>Variabler i en funksjon er lokale. De påvirker ikke variabler med samme navn utenfor.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("'7' * 2", "Slik går det når du glemmer int rundt input"),
          rad("int('7') * 2", "Gjør om før du regner"),
          rad("'{3 + 4}'", "Uten f er krøllparentesene vanlige tegn"),
          rad("f'{3 + 4}'", "Resultatet er tekst, ikke et tall"),
          rad("round(12.5, 2)", "round gir et tall uten ekstra nuller"),
          rad("f'{12.5:.2f}'", "Formateringen viser alltid to desimaler"),
          rad("len(4500)", "Et tall har ingen lengde"),
          rad("round(abs(-2.6))", "Innerst først"),
        ]}
      />

      <h3>Er du klar for forelesning 3?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Skrive et program som leser inn to tall, regner med dem og viser svaret med to desimaler.</li>
        <li>Skrive en funksjon med to parametre som returnerer et svar.</li>
        <li>Forklare forskjellen på <code>return</code> og <code>print</code> med et eget eksempel.</li>
        <li>Lage en sporingstabell for et program der en funksjon kaller en annen.</li>
      </ul>
    </div>
  );
}
