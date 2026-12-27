import type { ReactNode } from "react";
import { KodeMedUtskrift } from "../shared/kode";
import { Husk, Tabell, VanligFeil, TabellRamme } from "../shared/innhold";
import { Flervalg, Klassifisering } from "../shared/aktiv";
import { regnUt, PythonFeil } from "../shared/python";
import { EgetUttrykk, Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

/** Om uttrykket gir en verdi. Tolken regner det ut, så matrisen kan ikke bli i utakt med hva Python gjør. */
function gyldig(uttrykk: string): boolean {
  try {
    return !regnUt(uttrykk).feil;
  } catch (e) {
    if (e instanceof PythonFeil) return false;
    throw e;
  }
}

const OPERATORER = ["+", "-", "*", "/", "//", "%", "**"];
const PAR: { tittel: string; uttrykk: (op: string) => string }[] = [
  { tittel: "int og int", uttrykk: op => `4 ${op} 5` },
  { tittel: "int og float", uttrykk: op => `4 ${op} 5.0` },
  { tittel: "str og str", uttrykk: op => `"4" ${op} "5"` },
  { tittel: "str og int", uttrykk: op => `"4" ${op} 5` },
  { tittel: "bool og int", uttrykk: op => `True ${op} 5` },
];

/** Hver operator mot fem typepar. Hver celle er regnet ut av tolken, og er gyldig eller gir feil. */
function Matrise() {
  return (
    <>
    <TabellRamme klasse="itgk-matrise-rom">
      <table className="itgk-matrise">
        <caption>Hva skjer med hver operator for ulike typer? Eksemplene bruker tallene 4 og 5.</caption>
        <thead>
          <tr>
            <th scope="col">Operator</th>
            {PAR.map(p => <th scope="col" key={p.tittel}>{p.tittel}</th>)}
          </tr>
        </thead>
        <tbody>
          {OPERATORER.map(op => (
            <tr key={op}>
              <th scope="row"><code>{op}</code></th>
              {PAR.map(p => {
                const u = p.uttrykk(op);
                return (
                  <td key={p.tittel} className={gyldig(u) ? "is-gyldig" : "is-ugyldig"}>
                    <Svar uttrykk={u} utenType />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </TabellRamme>
    <p className="itgk-matrise-nokkel"><span className="is-gyldig">Gyldig</span> <span className="is-ugyldig">Ugyldig, gir feil</span></p>
    </>
  );
}

// Tema 1.6: operatorer på tekst, blandede typer og sannhetsverdier.
export function TemaTekst() {
  return (
    <div className="itgk-tema">
      <p>Samme tegn kan gjøre ulike ting. Python ser på typene på begge sider av operatoren før den bestemmer seg. Hvis operatoren ikke finnes for de typene, stopper programmet med en feil.</p>

      <h3>Pluss skjøter tekst</h3>
      <Tabell kolonner={["Uttrykk", "Svar", "Hva skjer"]} rader={[rad("4 + 5", "To tall legges sammen"), rad("\"4\" + \"5\"", "To tekster skjøtes")]} />
      <p>Pluss legger ikke til mellomrom. Vil du ha det, må det stå i en av tekstene. <code>"sol" + "skinn"</code> gir <Svar uttrykk={'"sol" + "skinn"'} />, og <code>"god " + "jul"</code> gir <Svar uttrykk={'"god " + "jul"'} />.</p>

      <h3>Gange gjentar tekst</h3>
      <p>En tekst kan ganges med et heltall. <code>"ha" * 3</code> gir <Svar uttrykk={'"ha" * 3'} />.</p>

      <h3>Matrisen: gyldig eller ugyldig</h3>
      <p>Les matrisen rad for rad. Operatoren avgjør hva som er lov, og typene avgjør hva svaret blir.</p>
      <Matrise />
      <p>Legg merke til tre ting. Tekst kan bare skjøtes med tekst og ganges med et heltall. Tall og tekst kan ikke blandes med de fleste operatorene. Når en operator er gyldig for tall, gir det en verdi med en type. Typen kan endres selv om verdiene er like.</p>

      <h3>Resten gir TypeError</h3>
      <p>Når operatoren ikke er laget for typene, stopper programmet med kjørefeilen <code>TypeError</code>. Feilmeldingen sier hvilke typer som ikke passer sammen:</p>
      <KodeMedUtskrift kode={PROGRAM.rom} />
      <p>Løsningen er å gjøre den ene verdien om til den andre typen. Det viser vi i tema 1.7.</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hvorfor"]}
        rader={[
          rad("\"rom\" + 4", "Python gjetter ikke om du vil skjøte eller regne"),
          rad("\"rom\" - \"r\"", "Minus finnes ikke for tekst"),
          rad("\"ha\" * 3.0", "Antallet må være et heltall, ikke et flyttall"),
          rad("\"ha\" * \"3\"", "Tekst kan ikke ganges med tekst"),
        ]}
      />
      <VanligFeil><code>print("Sum: " + 40)</code> gir TypeError, mens <code>print("Sum:", 40)</code> virker. Med komma får <code>print</code> to verdier å vise. Med pluss prøver Python å lage én verdi av dem først.</VanligFeil>

      <h3>Er de like?</h3>
      <p>To likhetstegn, <code>==</code>, spør om verdiene er like. Svaret er alltid <code>True</code> eller <code>False</code>. Ett likhetstegn er tilordning, som du lærte i tema 1.5.</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("5 == 5", "Samme tall"),
        rad("5 == 5.0", "Samme tallverdi, selv om typene er ulike"),
        rad("5 == \"5\"", "Et tall er aldri lik en tekst"),
      ]} />
      <p>Python regner ferdig på begge sider før den sammenligner:</p>
      <Utregning uttrykk="6 - 1 == 5.0" />

      <h3>True og False i regnestykker</h3>
      <p>Når du regner med sannhetsverdier, teller <code>True</code> som 1 og <code>False</code> som 0. <code>True + True</code> gir <Svar uttrykk="True + True" />.</p>

      <h3>Slik finner du typen til et helt uttrykk</h3>
      <ol>
        <li>Finn operasjonen som går først.</li>
        <li>Er operatoren lov for de to typene? Hvis ikke, gir uttrykket feil.</li>
        <li>Skriv ned svaret med riktig type, og gå videre til neste operasjon.</li>
      </ol>
      <p>Her er metoden brukt på tre uttrykk:</p>
      <Utregning uttrykk="9 // 2 * 1.0" />
      <Utregning uttrykk="10 / 5 == 2" />
      <Utregning uttrykk={'"7" * 2 + 7'} />
      <p>Først blir <code>"7" * 2</code> til teksten <code>"77"</code>. Så prøver Python å legge teksten og tallet 7 sammen, og det går ikke. Feilen ligner på den i tema 1.7.</p>
      <Husk>Den <b>siste</b> operasjonen bestemmer typen til svaret.</Husk>

      <h3>Prøv selv</h3>
      <Klassifisering
        sporsmal="1. Hva blir resultatet av hvert uttrykk?"
        typer={["int", "float", "str", "feil"]}
        rader={[
          { kode: '"5" * 2', riktig: "str", forklaring: <>Tekst ganget med et heltall gjentas. Svaret er teksten <code>"55"</code>.</> },
          { kode: "5 + 5.0", riktig: "float", forklaring: <>Når ett av tallene er float, er svaret float.</> },
          { kode: "True + True", riktig: "int", forklaring: <>Sannhetsverdier regnes som 1 og 0, og 1 + 1 er 2.</> },
          { kode: '"5" + 5', riktig: "feil", forklaring: <>Tekst og tall kan ikke legges sammen. Python gir <code>TypeError</code>.</> },
        ]}
      />
      <Flervalg
        sporsmal={'2. Hva blir svaret på "1" * 2 + "0"?'}
        valg={[
          { tekst: <code>"110"</code>, riktig: true, forklaring: <>Først blir <code>"1" * 2</code> til <code>"11"</code>. Så skjøtes <code>"0"</code> på, og svaret er tekst.</> },
          { tekst: <code>110</code>, riktig: false, forklaring: <>Det er ingen tallregning her. Teksten skjøtes og gjentas, og svaret er tekst.</> },
          { tekst: <code>"1100"</code>, riktig: false, forklaring: <>Gangen gjentar bare <code>"1"</code>, altså to ganger, og gir <code>"11"</code>. Det blir ikke fire tegn.</> },
          { tekst: "TypeError", riktig: false, forklaring: <>Begge operasjonene er lov for tekst og heltall. Det gir ingen feil.</> },
        ]}
      />

      <h3>Kontroller dine egne utregninger</h3>
      <p>Bland gjerne typer, og forutsi svaret før du leser utregningen.</p>
      <EgetUttrykk start={'"ab" * 2 + "c"'} />
    </div>
  );
}
