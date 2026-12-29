import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { SporingSvar } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { RAD_SUMMER } from "./oppgaver";

// Tema 9.1: lister som inneholder lister.
export function TemaListerILister() {
  return (
    <div className="itgk-tema">
      <p>Elementene i en liste kan selv være lister. Slik lagrer du en tabell, med én indre liste per rad:</p>
      <KodeMedUtskrift kode={PROGRAM.tabell} />
      <p>Les hakeparentesene fra venstre. <code>tabell[1]</code> er hele den andre raden, <code>[4, 5, 6]</code>. <code>tabell[1][0]</code> er første element i <i>den</i> raden.</p>
      <Tabell
        kolonner={["Uttrykk", "Betyr", "Svar"]}
        rader={[
          [<code>tabell[0]</code>, "rad 0", <code>[1, 2, 3]</code>],
          [<code>tabell[0][2]</code>, "rad 0, plass 2", "3"],
          [<code>len(tabell)</code>, "antall rader", "2"],
          [<code>len(tabell[0])</code>, "antall verdier i rad 0", "3"],
        ]}
      />

      <h3>Rad for rad</h3>
      <KodeMedUtskrift kode={PROGRAM.hverRad} />
      <p>I hver runde er <code>rad</code> en vanlig liste. Alt du kan om lister, virker på den: <code>sum(rad)</code>, <code>rad[0]</code> og <code>len(rad)</code>.</p>

      <h3>Verdi for verdi</h3>
      <p>Trenger du hvert enkelt tall, må du ha en løkke til:</p>
      <Runder kode={PROGRAM.alleVerdier} linje={4} variabler={["rad", "k", "antall"]} />
      <Husk>Én løkke gir deg radene. To løkker gir deg verdiene. Spør først om oppgaven gjelder hele rader eller enkelte verdier.</Husk>

      <h3>Navn først, tall etterpå</h3>
      <p>Ofte er første plass i hver rad et navn, og resten er tall. Da er utdrag nyttig:</p>
      <Runder kode={PROGRAM.snittPerRad} linje={3} variabler={["navn", "tall", "ut"]} />
      <p><code>rad[1:]</code> er alt unntatt navnet. Radene kan ha ulik lengde, for <code>len(tall)</code> regnes ut på nytt i hver runde.</p>

      <h3>Bygg en tabell</h3>
      <KodeMedUtskrift kode={PROGRAM.byggTabell} />
      <p>Den indre løkken fyller én rad. Så legges hele raden til. <code>rad = []</code> må stå inne i den ytre løkken, slik at hver rad blir en ny liste.</p>

      <h3>Når alle radene er den samme</h3>
      <KodeMedUtskrift kode={PROGRAM.sammeRad} />
      <p>Vi endret bare én verdi, men begge radene ble endret. <code>[[0] * 2] * 2</code> gjentar ikke innholdet i raden. Det gir to navn på den <i>samme</i> raden, slik du så med navn på samme objekt i forelesning 1. Bygg tabellen med en løkke i stedet.</p>
      <VanligFeil><code>tabell[1, 0]</code> gir <code>TypeError</code>. For lister må det være to par med hakeparenteser: <code>tabell[1][0]</code>.</VanligFeil>
      <p>Regning med hele tabeller, med NumPy, kommer i forelesning 13.</p>

      <ProvSelv svar={<>
        <p>Etter linje 3 er rad 0 og rad 2 den samme listen. Når linje 4 endrer den ene, endres begge.</p>
        <SporingSvar kode={PROGRAM.prov10} />
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her er hvert element en rad, og radene er lister. Gå gjennom radene, og regn ut summen av hver.</p>
      <KodeOppgave oppgave={RAD_SUMMER} />
    </div>
  );
}
