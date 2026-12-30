import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 10.7: mengder.
export function TemaMengder() {
  return (
    <div className="itgk-tema">
      <p>En <b>mengde</b> er en samling der hver verdi finnes høyst én gang. Den skrives med krøllparenteser, men uten kolon:</p>
      <KodeMedUtskrift kode={PROGRAM.mengde} />
      <p>De like verdiene slås sammen av seg selv. Typen heter <code>set</code>.</p>

      <h3>Fjern like verdier fra en liste</h3>
      <p>Dette er det vanligste en mengde brukes til. <code>set(liste)</code> lager en mengde av elementene:</p>
      <KodeMedUtskrift kode={PROGRAM.unike} />
      <p>Er mengden kortere enn listen, fantes det like verdier. En mengde har ingen fast rekkefølge, så bruk <code>sorted</code> når du skal skrive den ut.</p>

      <h3>Ingen rekkefølge betyr ingen plassnumre</h3>
      <KodeMedUtskrift kode={PROGRAM.ikkeIndeks} />
      <p>Du kan bruke <code>in</code>, <code>len</code> og <code>for</code>, men ikke indeks eller slicing.</p>

      <h3>Legg til og fjern</h3>
      <p><code>add</code> tar én verdi, og <code>update</code> tar en hel samling. Finnes verdien fra før, skjer det ingenting:</p>
      <KodeMedUtskrift kode={PROGRAM.leggTil} />
      <p><code>remove</code> krever at verdien finnes. <code>discard</code> gjør ikke det:</p>
      <KodeMedUtskrift kode={PROGRAM.fjern} />
      <p>Alle fire endrer mengden og gir <code>None</code>, som <code>append</code> på en liste.</p>

      <h3>Samle til du har nok</h3>
      <p>I forelesning 8 sjekket du om en verdi fantes i en liste med <code>not in</code>. Med en mengde trenger du ikke sjekken. Trekkes et tall om igjen, vokser ikke mengden, og løkken tar en runde til:</p>
      <KodeMedUtskrift kode={PROGRAM.trekk} />
      <p>Både 3 og 5 ble trukket to ganger, så det tok fem runder å få tre ulike. Derfor kan du ikke bruke <code>for i in range(3)</code>. Be aldri om flere tall enn det finnes, for da stopper løkken ikke.</p>

      <h3>Den tomme mengden</h3>
      <p><code>{"{}"}</code> er allerede tatt av ordbøker. En tom mengde skrives <code>set()</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.tom} />

      <h3>Hva kan ligge i en mengde?</h3>
      <p>Regelen er den samme som for nøkler. Verdiene må være av en type som ikke kan endres:</p>
      <KodeMedUtskrift kode={PROGRAM.ikkeListe} />
      <Tabell
        kolonner={["Du vil", "Liste", "Mengde"]}
        rader={[["legge til én", <code>append(x)</code>, <code>add(x)</code>], ["legge til flere", <code>extend(…)</code>, <code>update(…)</code>], ["fjerne", <code>remove(x)</code>, <><code>remove(x)</code> eller <code>discard(x)</code></>], ["ha like verdier", "ja", "nei"], ["bruke plassnummer", "ja", "nei"]]}
      />
      <VanligFeil><code>s = s.add(3)</code> gjør <code>s</code> til <code>None</code>.</VanligFeil>
      <Husk><code>{"{1, 2}"}</code> er en mengde. <code>{"{1: 2}"}</code> er en ordbok. <code>{"{}"}</code> er en tom ordbok.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov7} />
        <p><code>set("banan")</code> har bokstavene a, b og n. Så kommer x inn, og n går ut. <code>b</code> blir ikke brukt til noe.</p>
      </>}>
        <p>Hva inneholder <code>a</code> etter hver linje? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
