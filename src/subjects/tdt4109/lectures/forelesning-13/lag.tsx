import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

// Tema 13.2: arange, linspace, zeros og ones.
export function TemaLag() {
  return (
    <div className="itgk-tema">
      <p>Du trenger sjelden å skrive inn alle tallene selv. <code>np.arange</code> virker som <code>range</code>, men gir en array, og steget kan være et desimaltall:</p>
      <KodeMedUtskrift kode={PROGRAM.arange} />
      <p>Stoppverdien er ikke med, akkurat som i <code>range</code>. Vanlig <code>range</code> tar bare heltall:</p>
      <KodeMedUtskrift kode={PROGRAM.rangeFlyt} />

      <h3>Når du vet antallet, ikke steget</h3>
      <p><code>np.linspace(0, 1, 5)</code> gir fem tall med lik avstand fra 0 til 1. Her er stoppverdien <b>med</b>:</p>
      <KodeMedUtskrift kode={PROGRAM.linspace} />
      <p>Det tredje tallet er altså antallet, ikke steget. Fem tall har fire mellomrom, så avstanden blir 1/4 = 0,25.</p>
      <Tabell
        kolonner={["", <code>np.arange(a, b, c)</code>, <code>np.linspace(a, b, c)</code>]}
        rader={[["Tallet c er", "steget", "antallet"], ["Stoppverdien b", "er ikke med", "er med"], ["Passer når", "avstanden er gitt", "du skal tegne en graf"]]}
      />

      <h3>Arrays med bare nuller eller enere</h3>
      <KodeMedUtskrift kode={PROGRAM.zeros} />
      <p>Tallene blir <code>float</code> hvis du ikke sier noe annet. Med <code>dtype=int</code> får du heltall. En array med nuller er et godt startpunkt når du skal telle eller fylle inn verdier senere.</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("np.arange(3, 6)", "Fra og med 3, til 6"),
          rad("np.arange(10, 0, -4)", "Nedover med negativt steg"),
          rad("np.linspace(0, 10, 3)", "Tre tall, begge endene med"),
          rad("np.linspace(5, 6, 2)", "Bare endene"),
          rad("np.zeros(3) + 7", "Alle like"),
        ]}
      />
      <VanligFeil><code>np.linspace(0, 10, 2)</code> gir ikke steg på 2. Det gir to tall: 0 og 10.</VanligFeil>
      <Husk><code>arange</code>: steg, uten stopp. <code>linspace</code>: antall, med stopp.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov2} />}>
        <p>To av linjene gir de samme tallene. Hva er likevel forskjellen i utskriften?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>

      <h3>Et tomt rutenett</h3>
      <p><code>np.zeros</code> tar formen som <i>én</i> tuppel. Derfor blir det to par parenteser:</p>
      <KodeMedUtskrift kode={PROGRAM.tomRutenett} />
    </div>
  );
}
