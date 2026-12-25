import { Latex } from "../../../../components/common/MathText/Latex";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { EgetUttrykk, Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";

// Tema 1.4: rekkefølgen i sammensatte uttrykk.
export function TemaRekkefolge() {
  return (
    <div className="itgk-tema">
      <p>Et <b>uttrykk</b> er noe Python kan regne ut til én verdi. Med flere operatorer regner Python ut én om gangen. Den understrekede delen regnes ut, og svaret settes inn på neste linje:</p>
      <Utregning uttrykk="2 + 3 * 4" />
      <p>Gange går før pluss, som i matematikk. Skriv det på samme måte når du regner for hånd: én operasjon på hver linje.</p>

      <h3>Parenteser går først</h3>
      <Utregning uttrykk="(2 + 3) * 4" />

      <h3>På samme nivå går du fra venstre</h3>
      <p>Gange og deling er på samme nivå. Da går den som står lengst til venstre, først.</p>
      <Utregning uttrykk="12 / 2 * 3" />
      <VanligFeil>Mange regner ut <code>2 * 3</code> først og får 2. Gange går ikke foran deling.</VanligFeil>

      <h3>Hele rekkefølgen</h3>
      <Tabell
        kolonner={["Nivå", "Operator", "Merk"]}
        rader={[
          ["1", <code>( )</code>, "Innerste parentes først"],
          ["2", <code>**</code>, "Potens"],
          ["3", <code>-x</code>, "Minustegn foran en verdi"],
          ["4", <code>* / // %</code>, "Fra venstre mot høyre"],
          ["5", <code>+ -</code>, "Fra venstre mot høyre"],
          ["6", <code>== != &lt; &gt; &lt;= &gt;=</code>, "Sammenligning, se tema 1.6"],
        ]}
      />

      <h3>Potens går før minustegnet</h3>
      <Utregning uttrykk="-3 ** 2" />
      <p>Python regner ut <code>3 ** 2</code> og setter minus foran etterpå. Mener du «minus tre, opphøyd i to», må du skrive <code>(-3) ** 2</code>. Da blir svaret <Svar uttrykk="(-3) ** 2" />.</p>

      <h3>Alt sammen</h3>
      <Utregning uttrykk="20 - 2 * (1 + 3) ** 2 // 5" />

      <h3>Fra matematikk til Python</h3>
      <p>En brøkstrek samler det som står over og under den. Det samme gjør en hevet eksponent. I Python må du skrive den parentesen selv.</p>
      <Tabell
        kolonner={["Matematikk", "Python", "Hvorfor"]}
        rader={[
          [<Latex latex="\dfrac{3 + 5}{2}" display={false} />, <code>(3 + 5) / 2</code>, "Hele telleren skal deles"],
          [<Latex latex="\dfrac{12}{2 \cdot 3}" display={false} />, <code>12 / (2 * 3)</code>, "Hele nevneren hører sammen"],
          [<Latex latex="2^{1 + 3}" display={false} />, <code>2 ** (1 + 3)</code>, "Hele eksponenten hører sammen"],
          [<Latex latex="4[9 - (2 + 1)]" display={false} />, <code>4 * (9 - (2 + 1))</code>, "Klammene blir vanlige parenteser, og gangetegnet må skrives"],
        ]}
      />
      <Husk>Er du i tvil, setter du parentes. Det endrer ikke svaret når rekkefølgen allerede var riktig, og koden blir lettere å lese.</Husk>

      <ProvSelv svar={<Utregning uttrykk="18 - 2 * 3 ** 2 / 6" />}>
        <p>Regn ut <code>18 - 2 * 3 ** 2 / 6</code> på papir, med én linje for hver operasjon.</p>
      </ProvSelv>

      <h3>Kontroller dine egne utregninger</h3>
      <p>Lag et uttrykk, regn det ut på papir, og skriv det inn her for å sammenligne.</p>
      <EgetUttrykk start="7 + 17 % 5 - 2" />
    </div>
  );
}
