import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 7.2: linjeskift og andre spesialtegn, gjentakelse og kolonner.
export function TemaSpesialtegn() {
  return (
    <div className="itgk-tema">
      <p>Noen tegn kan du ikke skrive rett inn mellom anførselstegnene. Et linjeskift skrives som <code>\n</code>, og en tabulator som <code>\t</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.linjeskift} />
      <p>Omvendt skråstrek sier at tegnet etter betyr noe spesielt. De to tegnene i koden blir til <b>ett</b> tegn i teksten:</p>
      <Tabell
        kolonner={["Du skriver", "Teksten inneholder", "Lengden"]}
        rader={[
          [<code>"a\nb"</code>, "a, linjeskift, b", <Svar uttrykk={'len("a\\nb")'} utenType />],
          [<code>"a\tb"</code>, "a, tabulator, b", <Svar uttrykk={'len("a\\tb")'} utenType />],
          [<code>"\\"</code>, "én omvendt skråstrek", <Svar uttrykk={'len("\\\\")'} utenType />],
          [<code>"\""</code>, "ett anførselstegn", <Svar uttrykk={'len("\\"")'} utenType />],
        ]}
      />
      <p>Skal skråstreken selv være med, skriver du den to ganger. Skal et anførselstegn være med, setter du en skråstrek foran:</p>
      <KodeMedUtskrift kode={PROGRAM.omvendt} />

      <h3>Slå av spesialtegnene</h3>
      <p>I en Windows-filsti er skråstrekene bare skråstreker. Da kan <code>\n</code> dukke opp ved et uhell. En <code>r</code> foran teksten slår av spesialtegnene:</p>
      <KodeMedUtskrift kode={PROGRAM.raa} />

      <h3>Gjenta en tekst</h3>
      <p><code>*</code> med et heltall gjentar teksten. Sammen med en løkke kan du tegne mønstre:</p>
      <KodeMedUtskrift kode={PROGRAM.gjenta} />
      <p>En pyramide trenger to tall per linje: hvor mange mellomrom som skal foran, og hvor mange stjerner det skal være.</p>
      <KodeMedUtskrift kode={PROGRAM.pyramide} />
      <Tabell
        kolonner={[<code>i</code>, <>Mellomrom: <code>hoyde - 1 - i</code></>, <>Stjerner: <code>2 * i + 1</code></>]}
        rader={[["0", "3", "1"], ["1", "2", "3"], ["2", "1", "5"], ["3", "0", "7"]]}
      />
      <p>Lag en slik tabell når du skal finne formlene selv. Se hva som endrer seg fra linje til linje.</p>

      <h3>Rette kolonner</h3>
      <p><code>ljust</code> fyller på med mellomrom bak teksten, og <code>rjust</code> fyller på foran. <code>center</code> fyller på begge sider. Navnene kan du slå opp.</p>
      <KodeMedUtskrift kode={PROGRAM.kolonner} />
      <Husk><code>\n</code> er ett tegn, selv om du skriver to. Det teller med i <code>len</code>.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov2} />
        <p>De fem tegnene er a, linjeskift, b, skråstrek og n. <code>\\</code> er én skråstrek, og n-en etter den er en vanlig bokstav.</p>
      </>}>
        <p>Hvor lang er teksten, og hvordan ser den ut?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
