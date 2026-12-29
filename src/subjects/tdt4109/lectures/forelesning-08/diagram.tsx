import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Plott } from "../shared/plott";
import { PLOTT } from "./eksempler";

// Tema 8.13: søylediagram og linjediagram. Det er disse funksjonene formelarket viser.
export function TemaDiagram() {
  return (
    <div className="itgk-tema">
      <p>En strek mellom to punkter betyr at det finnes verdier imellom. Mellom eple og pære finnes det ingenting. Da passer søyler bedre:</p>
      <Kode kode={PLOTT.soyler} />
      <Plott kode={PLOTT.soyler} slag="soyler" navn="frukt" verdier="antall" y="Antall solgt" />
      <Tabell
        kolonner={["Du vil vise", "Bruk"]}
        rader={[["noe som endrer seg jevnt, for eksempel over tid", <code>ax.plot(x, y)</code>], ["tall for ulike grupper", <code>ax.bar(navn, tall)</code>]]}
      />

      <h3>Tell i en liste, og tegn den</h3>
      <p>Her kastes to terninger 5000 ganger. Summen er mellom 2 og 12. <code>antall[7]</code> teller hvor ofte summen ble 7:</p>
      <Kode kode={PLOTT.terninger} />
      <p>Listen har 13 plasser, så plass 12 finnes. Plass 0 og 1 blir aldri brukt, og derfor tegnes <code>antall[2:]</code>. <code>range(2, 13)</code> har elleve tall, akkurat som <code>antall[2:]</code>. Den høyeste søylen blir vanligvis 7, for den summen kan bli til på flest måter.</p>
      <VanligFeil>Ulik lengde på x og y gir ValueError. Skriv ut <code>len(x)</code> og <code>len(y)</code> når du får den.</VanligFeil>
      <Husk><code>bar</code> trenger navn og ferdige tall. Teller du selv, må du bygge listen først.</Husk>

      <ProvSelv svar={<>
        <p>1: <code>plot</code>, for temperaturen endrer seg jevnt. 2: <code>bar</code>, med ett navn per by.</p>
      </>}>
        <p>Hvilken funksjon passer? 1) Temperaturen time for time. 2) Folketallet i fem byer.</p>
      </ProvSelv>
    </div>
  );
}
