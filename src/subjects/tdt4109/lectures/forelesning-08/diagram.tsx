import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Plott } from "../shared/plott";
import { PLOTT } from "./eksempler";

// Tema 8.13: søylediagram, kakediagram og histogram.
export function TemaDiagram() {
  return (
    <div className="itgk-tema">
      <p>En strek mellom to punkter betyr at det finnes verdier imellom. Mellom eple og pære finnes det ingenting. Da passer søyler bedre:</p>
      <Kode kode={PLOTT.soyler} />
      <Plott kode={PLOTT.soyler} slag="soyler" navn="frukt" verdier="antall" y="Antall solgt" />
      <p><code>barh</code> gir de samme søylene liggende. Det er nyttig når navnene er lange. Den første verdien havner nederst.</p>
      <Plott kode={PLOTT.liggende} slag="liggende" navn="frukt" verdier="antall" />

      <h3>Andeler av en helhet</h3>
      <p>Et kakediagram viser hvor stor del hver verdi er av summen. <code>labels</code> gir navnene, og <code>autopct</code> skriver prosenten. Koden <code>"%1.0f%%"</code> betyr «ingen desimaler, og et prosenttegn». Den kan du slå opp.</p>
      <Kode kode={PLOTT.kake} />
      <Plott kode={PLOTT.kake} slag="kake" navn="transport" verdier="antall" />

      <h3>Fordelingen av mange tall</h3>
      <p>Et histogram deler tallene i intervaller og teller hvor mange som havner i hvert. Du gir det alle tallene, og <code>bins</code> er antall intervaller:</p>
      <Kode kode={PLOTT.histogram} />
      <Plott kode={PLOTT.histogram} slag="histogram" verdier="alder" antall={5} x="Alder" y="Antall" />
      <p>Forskjellen fra søylediagrammet er hvem som teller. I <code>bar</code> har du telt selv. I <code>hist</code> teller Matplotlib.</p>
      <Tabell
        kolonner={["Du vil vise", "Bruk"]}
        rader={[["noe som endrer seg jevnt, for eksempel over tid", <code>ax.plot(x, y)</code>], ["tall for ulike grupper", <code>ax.bar(navn, tall)</code>], ["andeler av en helhet", <code>ax.pie(tall, labels=navn)</code>], ["hvordan mange tall fordeler seg", <code>ax.hist(tall, bins=5)</code>]]}
      />

      <h3>Tell i en liste, og tegn den</h3>
      <p>Her kastes to terninger 5000 ganger. Summen er mellom 2 og 12. <code>antall[7]</code> teller hvor ofte summen ble 7:</p>
      <Kode kode={PLOTT.terninger} />
      <p>Listen har 13 plasser, så plass 12 finnes. Plass 0 og 1 blir aldri brukt, og derfor tegnes <code>antall[2:]</code>. <code>range(2, 13)</code> har elleve tall, akkurat som <code>antall[2:]</code>. Den høyeste søylen blir vanligvis 7, for den summen kan bli til på flest måter.</p>
      <VanligFeil>Ulik lengde på x og y gir ValueError. Skriv ut <code>len(x)</code> og <code>len(y)</code> når du får den.</VanligFeil>
      <Husk><code>bar</code> trenger navn og ferdige tall. <code>hist</code> trenger bare rådataene.</Husk>

      <ProvSelv svar={<>
        <p>1: <code>plot</code>, for temperaturen endrer seg jevnt. 2: <code>bar</code>, med ett navn per by. 3: <code>hist</code>, for du har 300 enkelttall og vil se fordelingen. 4: <code>pie</code>, for delene utgjør en helhet.</p>
      </>}>
        <p>Hvilken funksjon passer? 1) Temperaturen time for time. 2) Folketallet i fem byer. 3) Høyden til 300 studenter. 4) Hvordan et døgn er delt mellom søvn, studier og fritid.</p>
      </ProvSelv>
    </div>
  );
}
