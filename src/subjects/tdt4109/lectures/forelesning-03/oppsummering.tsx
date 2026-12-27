import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF3() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En sammenligning gir <code>True</code> eller <code>False</code>. <code>=</code> gir verdi, og <code>==</code> sammenligner.</li>
        <li>Blokken under <code>if</code> kjøres bare når betingelsen er sann. Innrykket viser hva som hører til.</li>
        <li>I en kjede med <code>if</code>, <code>elif</code> og <code>else</code> vinner den første sanne betingelsen. Flere <code>if</code>-er etter hverandre sjekkes hver for seg.</li>
        <li><code>and</code> krever at begge er sanne, <code>or</code> at minst én er det, og <code>not</code> snur svaret.</li>
        <li>Rekkefølgen er regning, sammenligning, <code>not</code>, <code>and</code>, <code>or</code>.</li>
        <li>Python stopper så snart svaret er klart. Høyre side av <code>and</code> og <code>or</code> blir ikke alltid regnet ut.</li>
        <li>Indeksene i en tekst går fra 0 til <code>len(tekst) - 1</code>. Negative tall teller bakfra.</li>
        <li>Tekst sammenlignes tegn for tegn, etter tegnets Unicode-nummer. Store bokstaver kommer før små, og æ, ø og å kommer etter z, ikke i norsk alfabetrekkefølge.</li>
        <li>En funksjon trenger en <code>return</code> for alle tilfeller. Ellers gir den noen ganger <code>None</code>.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("5 >= 5", "Grensen er med"),
          rad("5 =< 6", "Likhetstegnet skal stå sist"),
          rad("'5' == 5", "Tekst og tall er aldri like"),
          rad("'5' < 5", "Tekst og tall har ingen rekkefølge"),
          rad("1 < 3 < 2", "Begge sammenligningene må være sanne"),
          rad("True or True and False", "and går før or"),
          rad("not 1 == 2", "Sammenligning går før not"),
          rad("False and 1 / 0 > 1", "Høyre side blir ikke regnet ut"),
          rad("'ja' == 'Ja'", "Store og små bokstaver er ulike"),
          rad("'10' < '9'", "Tekst sammenlignes tegn for tegn"),
          rad("'data'[4]", "Den siste indeksen er 3"),
        ]}
      />

      <h3>Er du klar for forelesning 4?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Oversette en regel med ord til en <code>if</code>-kjede, og velge riktig rekkefølge.</li>
        <li>Finne verdien til et uttrykk med <code>and</code>, <code>or</code> og <code>not</code>.</li>
        <li>Si hvilket tegn <code>s[2]</code> og <code>s[-2]</code> er i et ord.</li>
        <li>Finne verdier som avslører at en <code>if</code>-kjede er feil.</li>
      </ul>
    </div>
  );
}
