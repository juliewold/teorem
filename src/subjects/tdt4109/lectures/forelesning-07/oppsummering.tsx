import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF7() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Tekst har plasser og utdrag som en liste, men kan ikke endres.</li>
        <li>En tekstmetode gir et nytt svar. Ta vare på det: <code>s = s.replace("a", "b")</code>.</li>
        <li><code>find</code> gir −1 når teksten ikke finnes. <code>index</code> gir ValueError.</li>
        <li><code>s[:i]</code> er det foran plass i, og <code>s[i + 1:]</code> er det bak.</li>
        <li><code>isdigit</code> krever at alle tegnene er siffer. Minus og punktum er ikke siffer.</li>
        <li><code>split</code> gir en liste med tekster. <code>join</code> gir én tekst.</li>
        <li><code>split()</code> fjerner all luft. <code>split(" ")</code> kan gi tomme tekster.</li>
        <li>Klipp ut tallet, gjør det om med <code>int</code> eller <code>float</code>, og regn til slutt.</li>
        <li>Bygg en ny tekst med <code>ny = ""</code> før løkken og <code>ny += tegn</code> inne i den.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("'abc'.find('x')", "Ikke en feil, men −1"),
          rad("'abc'.index('x')", "Dette er en feil"),
          rad("len('a\\nb')", "Linjeskiftet er ett tegn"),
          rad("'-5'.isdigit()", "Minustegnet er ikke et siffer"),
          rad("''.isdigit()", "Tom tekst gir False"),
          rad("'a--b'.split('-')", "Tom tekst mellom to skilletegn"),
          rad("'abc'.split(',')", "Alltid en liste, også uten treff"),
          rad("'-'.join(['a', 'b'])", "Limet står først"),
          rad("'-'.join([1, 2])", "Bare tekst kan settes sammen"),
          rad("'xaxbx'.strip('x')", "Bare i endene"),
          rad("'xaxbx'.replace('x', '')", "Overalt"),
          rad("'5' * 3", "Gjentar teksten"),
          rad("int('5') * 3", "Regner med tallet"),
          rad("int('')", "Tom tekst er ikke 0"),
          rad("float('2,5')", "Python bruker punktum"),
        ]}
      />

      <h3>Er du klar for forelesning 8?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Skrive opp resultatet av utdrag som <code>s[1:4]</code>, <code>s[-3:]</code> og <code>s[5:0:-1]</code>.</li>
        <li>Klippe en tekst i to ved et bestemt tegn, både med <code>split</code> og med <code>find</code>.</li>
        <li>Gjøre en linje med tall om til en liste med heltall.</li>
        <li>Skrive en løkke som bygger en ny tekst tegn for tegn.</li>
      </ul>
    </div>
  );
}
