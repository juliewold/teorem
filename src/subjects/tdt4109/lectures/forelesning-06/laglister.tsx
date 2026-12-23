import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Plasser } from "../shared/samlinger";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, regel];

// Tema 6.1: lage lister, hente verdier og sette sammen lister.
export function TemaLagLister() {
  return (
    <div className="itgk-tema">
      <p>En <b>liste</b> samler flere verdier under ett navn. Du skriver den med hakeparenteser og komma:</p>
      <KodeMedUtskrift kode={PROGRAM.lag} />
      <p>Hver verdi kalles et <b>element</b>. Elementene har plassnummer på samme måte som tegnene i en tekst: fra 0 forfra, og fra −1 bakfra.</p>
      <Plasser uttrykk="[12, 15, 9]" />
      <p>Listen har tre elementer, men den siste plassen er 2. Spør du etter plass 3, stopper Python:</p>
      <KodeMedUtskrift kode={PROGRAM.utenfor} />
      <Husk>Siste element er <code>temp[len(temp) - 1]</code>, eller enklere <code>temp[-1]</code>.</Husk>

      <h3>En liste kan inneholde hva som helst</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Forklaring"]}
        rader={[
          rad("[]", "En tom liste"),
          rad("['Ali', 21, True]", "Ulike typer i samme liste"),
          rad("len([[1, 2], [3, 4, 5]])", "To elementer, og begge er lister"),
          rad("[0] * 4", "Fire like verdier"),
          rad("list(range(1, 5))", "Lag en liste av en rekke"),
          rad("list('Hei')", "Lag en liste av tegnene"),
        ]}
      />

      <h3>Finnes verdien?</h3>
      <KodeMedUtskrift kode={PROGRAM.finnes} />
      <p><code>in</code> sammenligner med hele elementer. Derfor er <code>"os" in ["ost"]</code> usant, selv om <code>"os" in "ost"</code> er sant.</p>

      <h3>Sett sammen lister</h3>
      <p><code>+</code> lager en ny liste med elementene fra begge:</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Forklaring"]}
        rader={[
          rad("[1, 2] + [3]", "Begge sidene er lister"),
          rad("[1, 2] + 3", "En liste og et tall kan ikke skjøtes"),
          rad("[1, 2] + [[3]]", "Elementet som legges til, er selv en liste"),
          rad("[1, 2] * 2", "Gjentar innholdet, ganger ikke tallene"),
        ]}
      />
      <VanligFeil>Skal du legge til ett tall med <code>+</code>, må det stå i hakeparenteser: <code>c + [4]</code>. Uten dem får du <code>TypeError</code>.</VanligFeil>

      <h3>Ferdige funksjoner</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Forklaring"]}
        rader={[
          rad("sum([12, 15, 9])", "Legger sammen. Virker ikke med tekst"),
          rad("max([12, 15, 9])", "Største verdi"),
          rad("min([12, 15, 9])", "Minste verdi"),
          rad("sum([12, 15, 9]) / len([12, 15, 9])", "Gjennomsnittet"),
          rad("[1, 2] == [2, 1]", "Rekkefølgen betyr noe"),
        ]}
      />

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p><code>a + [8]</code> lager en ny liste. <code>a</code> har fortsatt tre elementer, så <code>a[len(a) - 1]</code> er 5. Summen av <code>b</code> er 24, og 24 / 4 er 6.0.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
