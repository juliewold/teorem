import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

const M = "[[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]]";

// Tema 9.2: rutenett som en liste med lister. Rad først, så kolonne.
export function TemaRutenett() {
  return (
    <div className="itgk-tema">
      <p>Et regneark, et sjakkbrett eller et bilde har rader og kolonner. I Python er et rutenett en liste med lister, der hver indre liste er én rad:</p>
      <KodeMedUtskrift kode={PROGRAM.rutenett} />
      <p>Rad først, så kolonne. <code>m[1][2]</code> er rad 1, kolonne 2. Første rad og første kolonne har nummer 0.</p>
      <Rutenett navn="m" uttrykk={M} valg={["m[1][2]", "m[2][0]", "m[-1][-1]"]} />
      <p>Negative tall teller bakfra, også her. <code>m[-1]</code> er den siste raden.</p>

      <h3>Hent en kolonne</h3>
      <p>En rad er bare <code>m[rad]</code>. En kolonne må du sette sammen selv: ta verdien på samme plass fra hver rad.</p>
      <KodeMedUtskrift kode={PROGRAM.kolonne} />

      <h3>Størrelsen</h3>
      <p><code>len(m)</code> er antall rader. <code>len(m[0])</code> er antall kolonner, fordi alle radene har like mange verdier.</p>
      <Tabell
        kolonner={["Uttrykk", "Gir"]}
        rader={[
          [<code>len(m)</code>, "antall rader"],
          [<code>len(m[0])</code>, "antall kolonner"],
          [<code>len(m) * len(m[0])</code>, "antall verdier til sammen"],
        ]}
      />
      <VanligFeil>Å bytte om rad og kolonne. Tenk «ned, så bort».</VanligFeil>
      <Husk><code>m[rad][kolonne]</code>. Rad først, og begge tallene starter på 0.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov} />}>
        <p>Tegn rutenettet med rad- og kolonnenumre. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov} />
      </ProvSelv>
    </div>
  );
}
