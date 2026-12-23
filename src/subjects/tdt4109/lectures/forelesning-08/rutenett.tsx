import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

const M = "np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])";

// Tema 8.5: to dimensjoner, form og oppslag.
export function TemaRutenett() {
  return (
    <div className="itgk-tema">
      <p>Et regneark, et bilde og et sjakkbrett har rader og kolonner. I Python lager du et slikt rutenett av en liste med lister. Hver indre liste er én rad:</p>
      <KodeMedUtskrift kode={PROGRAM.rutenett} />
      <p>Rader og kolonner nummereres fra 0. <b>Raden står alltid først</b>, så <code>m[1, 2]</code> er rad 1, kolonne 2:</p>
      <Rutenett navn="m" uttrykk={M} valg={["m[1, 2]", "m[2, 0]", "m[-1, -1]"]} />
      <p>Negative tall teller bakfra, også her. Den siste raden er rad −1, og den siste kolonnen er kolonne −1.</p>

      <h3>To måter å skrive det på</h3>
      <p><code>m[1][2]</code> tar to steg: først raden <code>m[1]</code>, så plass 2 i den raden. <code>m[1, 2]</code> gjør begge deler på en gang. For en array gir de samme svar.</p>
      <p>En vanlig liste med lister kjenner bare den første måten:</p>
      <KodeMedUtskrift kode={PROGRAM.listeKomma} />

      <h3>Formen</h3>
      <p><code>shape</code> gir antall rader og antall kolonner som en tuppel. Den er en egenskap, ikke en metode, så det skal ikke være parenteser etter:</p>
      <KodeMedUtskrift kode={PROGRAM.form} />
      <Tabell
        kolonner={["Uttrykk", "Gir", "Virker på liste med lister?"]}
        rader={[
          [<code>m.shape</code>, "(rader, kolonner)", "Nei"],
          [<code>len(m)</code>, "antall rader", "Ja"],
          [<code>len(m[0])</code>, "antall kolonner", "Ja"],
          [<code>m.size</code>, "antall elementer til sammen", "Nei"],
          [<code>m.ndim</code>, "antall dimensjoner, her 2", "Nei"],
        ]}
      />
      <p>En array med én dimensjon har formen <code>(3,)</code>. Det er en tuppel med ett tall.</p>

      <h3>Lag et tomt rutenett</h3>
      <p><code>np.zeros</code> tar formen som <i>én</i> tuppel. Derfor blir det to par parenteser:</p>
      <KodeMedUtskrift kode={PROGRAM.lagTo} />

      <h3>Utenfor rutenettet</h3>
      <KodeMedUtskrift kode={PROGRAM.utenforRad} />
      <p>«Axis 0» er radene, og «axis 1» er kolonnene. Meldingen sier altså at rad 2 ikke finnes når det bare er to rader.</p>
      <VanligFeil>Å bytte om rad og kolonne. Tenk «ned, så bort».</VanligFeil>
      <Husk><code>m[rad, kolonne]</code>, og <code>m.shape</code> er <code>(rader, kolonner)</code>. Rekkefølgen er den samme.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov5} />
        <Rutenett navn="m" uttrykk="np.array([[1, 2], [3, 4], [5, 6]])" valg={["m[2, 0]", "m[0, 1]", "m[-1, -1]"]} />
      </>}>
        <p>Tegn rutenettet med rad- og kolonnenumre. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
    </div>
  );
}
