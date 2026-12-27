import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF11() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En algoritme er en oppskrift med tydelige steg. Den er riktig først når den virker for alle inndata.</li>
        <li>Binærsøk halverer området i hver runde, men listen må være sortert.</li>
        <li><code>a[i], a[j] = a[j], a[i]</code> bytter to plasser i en liste.</li>
        <li>En rekursiv funksjon trenger et grunntilfelle og et kall på noe mindre.</li>
        <li>Hvert kall har sine egne variabler, og venter til det indre kallet er ferdig.</li>
        <li>Skriv kallene nedover, og fyll inn svarene nedenfra.</li>
        <li>Husk <code>return</code> foran det rekursive kallet når svaret skal ut.</li>
        <li><code>f</code> er funksjonen. <code>f(x)</code> er svaret.</li>
        <li>Når naboer sammenlignes, må løkken stoppe ett hakk før slutten.</li>
        <li><code>key</code> får en funksjon som sier hva hvert element skal sammenlignes med.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("[2][1:]", "Resten av ett element er en tom liste"),
          rad("''[1:]", "Utdrag av tom tekst gir ingen feil"),
          rad("[][0]", "En tom liste har ingen første plass"),
          rad("sum([])", "Grunntilfellet for en sum"),
          rad("(0 + 3) // 2", "Midten må være et heltall"),
          rad("472 % 10", "Det siste sifferet"),
          rad("472 // 10", "Tallet uten det siste sifferet"),
          rad("isinstance([1], list)", "Er verdien en liste?"),
          rad("isinstance('ab', list)", "Tekst er ikke en liste"),
          rad("sorted(['bil', 'is'], key=len)", "Svaret er ordene, ikke lengdene"),
          rad("max([2, -9, 5], key=abs)", "Elementet med størst absoluttverdi"),
          rad("sorted([1, 2, 3], key=lambda x: -x)", "Størst først"),
          rad("sorted([1, 2], key=5)", "key må være en funksjon"),
          rad("(True) != (False)", "Ulikt svar i to punkter"),
        ]}
      />

      <h3>Er du klar for forelesning 12?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Skrive en rekursiv funksjon som teller noe i en liste.</li>
        <li>Finne ut hva en rekursiv funksjon gir, med ett kall per linje på papir.</li>
        <li>Se hvilken av de fire vanlige feilene en rekursiv funksjon har.</li>
        <li>Skrive en funksjon som tar inn <code>f</code> og en liste med x-verdier, og sammenligner naboer.</li>
        <li>Sortere en liste med ordbøker etter en av nøklene.</li>
      </ul>
    </div>
  );
}
