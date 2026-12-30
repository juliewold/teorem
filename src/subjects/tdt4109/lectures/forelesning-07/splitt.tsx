import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Splitt } from "../shared/arrays";
import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { SUM_KOMMA } from "./oppgaver";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

// Tema 7.10: split.
export function TemaSplitt() {
  return (
    <div className="itgk-tema">
      <p>Data kommer ofte som én linje med tekst, der et bestemt tegn skiller delene. <code>split</code> deler teksten på skilletegnet og gir en <b>liste</b> med tekster:</p>
      <SlaOpp><code>split</code> er en <PyDok sti="library/stdtypes.html#str.split">strengmetode</PyDok>. Der står hva <code>sep</code> og <code>maxsplit</code> gjør, og hva som skjer når du ikke gir noe.</SlaOpp>
      <KodeMedUtskrift kode={PROGRAM.del} />
      <Splitt uttrykk="'Ada;21;Oslo'" skille=";" />
      <p>Skilletegnet blir borte. Merk at <code>'21'</code> fortsatt er tekst. Skal du regne med den, må du gjøre den om:</p>
      <KodeMedUtskrift kode={PROGRAM.pakkUt} />
      <p>Vet du hvor mange deler det blir, kan du pakke ut listen til flere navn. Stemmer ikke antallet, får du ValueError:</p>
      <KodeMedUtskrift kode={PROGRAM.forFaa} />

      <h3>Med og uten skilletegn</h3>
      <p><code>split()</code> uten noe i parentesen deler på luft: ett eller flere mellomrom, og linjeskift. <code>split(" ")</code> deler på <i>hvert eneste</i> mellomrom:</p>
      <KodeMedUtskrift kode={PROGRAM.ordene} />
      <p>To skilletegn på rad har ingenting mellom seg. Da blir det en tom tekst i listen:</p>
      <Splitt uttrykk="'a--b'" skille="-" />
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("'a,b,c'.split(',')", "To skilletegn gir tre deler"),
          rad("'a,,c'.split(',')", "Ingenting mellom to komma er en tom tekst"),
          rad("',a'.split(',')", "Skilletegn først gir en tom tekst først"),
          rad("'abc'.split(',')", "Uten treff får du hele teksten, men i en liste"),
          rad("'a, b'.split(',')", "Mellomrommet blir med"),
          rad("'a, b'.split(', ')", "Skilletegnet kan ha flere tegn"),
          rad("' a  b '.split()", "All luft forsvinner"),
          rad("'abc'.split('')", "Et tomt skilletegn er ikke lov"),
        ]}
      />
      <p>Vil du ha hvert tegn for seg, bruker du <code>list("abc")</code>.</p>

      <h3>En linje med tall</h3>
      <KodeMedUtskrift kode={PROGRAM.tallListe} />
      <p>Kommer det et fast antall tall, kan de gå rett i hver sin variabel. <code>map(int, liste)</code> bruker <code>int</code> på hvert element, og så pakkes svarene ut:</p>
      <KodeMedUtskrift kode={PROGRAM.mapTall} />
      <p>Skriv <code>int</code> uten parenteser. Du skal gi fra deg selve funksjonen, og <code>map</code> kaller den. Vil du ha en liste, skriver du <code>list(map(int, deler))</code>. Løkken over gjør det samme, så bruk den du husker.</p>
      <p>Tider og datoer har samme form: to eller tre tall med et skilletegn mellom. Pakk dem ut med <code>map</code> på samme måte:</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.mapProv} />
        <p><code>tid.split(":")</code> gir <code>['08', '30']</code>, og <code>map(int, ...)</code> gjør dem om til tallene 8 og 30. Da er det <code>8 · 60 + 30</code>, altså 510 minutter.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.mapProv} />
      </ProvSelv>

      <h3>Skriv selv</h3>
      <p>Del linjen, gjør hvert element om til et tall, og legg sammen.</p>
      <KodeOppgave oppgave={SUM_KOMMA} />
      <h3>Først linjer, så deler</h3>
      <p>Har du flere linjer, deler du to ganger. Først på linjeskift, og så hver linje på skilletegnet. Slik leses de fleste datafiler, og du møter det igjen i forelesning 11.</p>
      <KodeMedUtskrift kode={PROGRAM.linjer} />
      <VanligFeil><code>int(linje.split(","))</code> gir TypeError. <code>int</code> tar én tekst, ikke en hel liste.</VanligFeil>
      <Husk><code>split</code> gir alltid en liste med tekster, også når delene ser ut som tall.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov8} />
        <p>Den ytre delingen gir <code>['2 kg mel', '5 dl melk']</code>. Den indre deler hver post i mengde, enhet og vare.</p>
      </>}>
        <p>Skriv opp listen som den ytre <code>split</code> gir, og så <code>ordene</code> i hver runde. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
