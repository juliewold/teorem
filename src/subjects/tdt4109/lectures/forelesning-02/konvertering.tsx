import type { ReactNode } from "react";
import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { SlaOpp, PyDok, Husk, KunnskapsTag, Tabell, VanligFeil, TabellRamme } from "../shared/innhold";
import { Flervalg, Forutsi, Klassifisering } from "../shared/aktiv";
import { Sporing } from "../shared/kodesporing";
import { PythonFeil, regnUt } from "../shared/python";
import { Utregning } from "../shared/utregning";
import { Kjede, Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { PRIS_MED_MVA } from "./oppgaver";

const rad = (uttrykk: string, forklaring: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

/** Om uttrykket gir en verdi. Tolken regner det ut, så figuren kan ikke bli i utakt med hva Python gjør. */
function gyldig(uttrykk: string): boolean {
  try {
    return !regnUt(uttrykk).feil;
  } catch (e) {
    if (e instanceof PythonFeil) return false;
    throw e;
  }
}

const KILDER = ["8.99", "8", '"25"', '"8.99"', '"8,99"', '""', "True"];
const FUNKSJONER = ["int", "float", "str", "bool"];

/** Hver kilde mot hver av de fire funksjonene. Cellene viser verdien og typen som kommer ut, eller feilen Python gir. */
function Matrise() {
  return (
    <>
    <TabellRamme klasse="itgk-matrise-rom">
      <table className="itgk-matrise">
        <caption>Hva kommer ut av hver funksjon? Kilden står til venstre, og funksjonen står øverst.</caption>
        <thead>
          <tr>
            <th scope="col">Kilde</th>
            {FUNKSJONER.map(f => <th scope="col" key={f}><code>{f}()</code></th>)}
          </tr>
        </thead>
        <tbody>
          {KILDER.map(k => (
            <tr key={k}>
              <th scope="row"><code>{k}</code></th>
              {FUNKSJONER.map(f => {
                const u = `${f}(${k})`;
                return (
                  <td key={f} className={gyldig(u) ? "is-gyldig" : "is-ugyldig"}>
                    <Svar uttrykk={u} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </TabellRamme>
    <p className="itgk-matrise-nokkel"><span className="is-gyldig">Gir en verdi</span> <span className="is-ugyldig">Gir feil</span></p>
    </>
  );
}

// Tema 2.5: konvertering mellom typene.
export function TemaKonvertering() {
  return (
    <div className="itgk-tema">
      <p>Tall kommer ofte som tekst. Det gjelder blant annet alt brukeren skriver inn. Da kan du ikke regne med dem før de er gjort om til tall.</p>
      <SlaOpp>Funksjonene <code>int</code>, <code>float</code> og <code>str</code> står under <PyDok sti="library/functions.html">innebygde funksjoner</PyDok>. Der står også hva <code>int</code> gjør med desimaltall.</SlaOpp>
      <KodeMedUtskrift kode={PROGRAM.prisFeil} />
      <p>Feilmeldingen sier hvilke typer som ikke passer sammen: <code>float</code> og <code>str</code>. Løsningen er å gjøre den ene verdien om til den andre typen før du regner:</p>
      <KodeMedUtskrift kode={PROGRAM.prisRiktig} />
      <p>Det samme gjelder tekst som består av sifre. Pluss skjøter teksten, så du må lage tall av hver tekst først:</p>
      <KodeMedUtskrift kode={PROGRAM.tekstsum} />
      <p>På linje 1 skjøtes tekstene. På linje 2 lager <code>int()</code> et heltall av hver tekst, og så legges tallene sammen.</p>
      <Kjede start={'"12"'} funksjoner={["int"]} />

      <h3>Fire funksjoner</h3>
      <p>Det finnes én funksjon for hver grunnleggende type, og den heter det samme som typen: <code>int()</code>, <code>float()</code>, <code>str()</code> og <code>bool()</code>. De endrer ikke den gamle verdien, men lager en ny. Den nye verdien må du lagre selv, som vi ser lenger ned.</p>

      <h3>Hva kommer ut?</h3>
      <p>Les tabellen rad for rad. Hver celle viser både verdien og typen. Legg merke til at <code>bool()</code> ikke gir feil for noen av kildene. Alt kan gjøres til sannhetsverdi.</p>
      <Matrise />
      <p>Tre mønstre går igjen. <code>int()</code> kutter desimalene, og gir feil når teksten ikke er et heltall. <code>float()</code> godtar tekst med punktum, men ikke med komma. <code>str()</code> gir alltid tekst.</p>

      <h3>Fra tall til heltall</h3>
      <p><code>int()</code> kutter desimalene. Det gjør det ikke til en avrunding: <code>int(8.99)</code> er 8.</p>
      <Kjede start="8.99" funksjoner={["int"]} />
      <p>Tekst med punktum er ikke et heltall, så <code>int("8.99")</code> gir <code>ValueError</code>. Teksten må først gjøres om til float, og så kuttes:</p>
      <Kjede start={'"8.99"'} funksjoner={["float", "int"]} />
      <p>I kode skrives det siste steget ytterst. Python regner ut den innerste parentesen først.</p>
      <Utregning uttrykk={'int(float("8.99"))'} />

      <h3>Negative tall i tekst</h3>
      <p>Minustegnet hører med til tallet, så det fungerer også i tekst:</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad('int("-86")', "Minus foran et heltall i tekst"),
        rad('float("-5.22e-7")', "Vitenskapelig notasjon i tekst er også lov"),
        rad('int(float("-86.9"))', "Kutter mot null: -86.9 blir -86"),
      ]} />
      <p><code>ValueError</code> betyr at typen er riktig, men at innholdet ikke kan brukes. Det er den feilen du får når teksten har komma, er tom, eller har et desimaltall der det skal stå et heltall.</p>
      <Husk><code>int(8.99)</code> virker, men <code>int("8.99")</code> gir <code>ValueError</code>. Tekst med punktum må gjøres om med <code>float()</code> først.</Husk>
      <VanligFeil><code>float("8,99")</code> gir <code>ValueError</code>. Komma er ikke desimaltegn i Python. Skriv punktum i stedet.</VanligFeil>

      <h3>Hva er sant?</h3>
      <p><code>bool()</code> gir <code>False</code> for null og for tom tekst. Alle andre tall og tekster gir <code>True</code>, også teksten <code>"False"</code> og teksten <code>"0"</code>.</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("bool(0)", "Null, også 0.0 gir False"),
        rad("bool(-4)", "Et tall som ikke er null"),
        rad('bool("")', "Teksten har ingen tegn"),
        rad('bool("False")', "Teksten har tegn. Python tolker ikke ordet"),
      ]} />

      <h3>Kutte eller runde av?</h3>
      <p><code>int()</code> kutter desimalene. <code>round()</code> runder av til nærmeste heltall. Med et tall til i parentesen velger du antall desimaler. <KunnskapsTag type="slaa" /></p>
      <Tabell
        kolonner={["Tall", "int(…)", "round(…)", "round(…, 1)"]}
        rader={["7.86", "-7.86"].map(t => [<code>{t}</code>, <Svar uttrykk={`int(${t})`} />, <Svar uttrykk={`round(${t})`} />, <Svar uttrykk={`round(${t}, 1)`} />])}
      />
      <p>Ligger tallet nøyaktig midt mellom to heltall, velger <code>round()</code> partallet. Derfor er <code>round(2.5)</code> lik <Svar uttrykk="round(2.5)" /> og <code>round(3.5)</code> lik <Svar uttrykk="round(3.5)" />.</p>

      <h3>Husk å lagre den nye verdien</h3>
      <Sporing kode={PROGRAM.lagre} />
      <p>Linje 2 lager heltallet 20, men ingen variabel tar vare på det. Derfor er <code>alder</code> fortsatt tekst på linje 3. På linje 4 blir den nye verdien lagret.</p>

      <h3>Prøv selv</h3>
      <Klassifisering
        sporsmal="1. Hvilken type har svaret, eller gir uttrykket feil?"
        typer={["int", "float", "str", "bool", "feil"]}
        rader={[
          { kode: "int(9.99)", riktig: "int", forklaring: <>Desimalene kuttes, og du får et heltall: 9.</> },
          { kode: 'float("9")', riktig: "float", forklaring: <>Teksten <code>"9"</code> er tekst. <code>float()</code> gjør den om til flyttallet <code>9.0</code>.</> },
          { kode: 'bool("")', riktig: "bool", forklaring: <>Svaret er <code>False</code>, altså en sannhetsverdi.</> },
          { kode: 'int("9.5")', riktig: "feil", forklaring: <>Teksten har punktum og er ikke et heltall. Det gir <code>ValueError</code>.</> },
          { kode: "str(False)", riktig: "str", forklaring: <>Svaret er teksten <code>"False"</code>. Den har fem tegn, og er ikke lenger en sannhetsverdi.</> },
        ]}
      />
      <Forutsi
        sporsmal="2. Hva skrives ut?"
        kode={'print(str(int(5.7)) + "0")'}
        valg={[
          { linjer: ["50"], forklaring: <>Riktig. <code>int(5.7)</code> er 5, <code>str(5)</code> er teksten <code>"5"</code>, og så skjøtes <code>"0"</code> på.</> },
          { linjer: ["50.0"], forklaring: <>Det er ikke float her. Svaret er tekst, og <code>print</code> viser teksten uten anførselstegn.</> },
          { linjer: ["6"], forklaring: <><code>int()</code> runder ikke av. Den kutter bort 0.7, og det gir 5.</> },
          { linjer: ["5.70"], forklaring: <>Desimalene er kuttet bort før teksten lages, så de kommer ikke med.</> },
        ]}
      />
      <Flervalg
        sporsmal={'3. Hva blir resultatet av int("8.99")?'}
        valg={[
          { tekst: <code>8</code>, riktig: false, forklaring: <>Det ville vært riktig for <code>int(8.99)</code>, men teksten må gjøres om til float først.</> },
          { tekst: <code>9</code>, riktig: false, forklaring: <><code>int()</code> runder ikke av. Den kutter bort desimalene.</> },
          { tekst: "ValueError", riktig: true, forklaring: <>Teksten er ikke skrevet som et heltall. Bruk <code>int(float("8.99"))</code> for å få 8.</> },
          { tekst: <code>8.99</code>, riktig: false, forklaring: <>Det er ikke float lenger, men et heltall. <code>int()</code> gir alltid int.</> },
        ]}
      />

      <h3>Skriv selv</h3>
      <p>Prisen står som tekst i oppgaven. Gjør den om før du regner, og husk at svaret skal være et tall.</p>
      <KodeOppgave oppgave={PRIS_MED_MVA} />

      <LectureFold title="Hvorfor blir 0.1 + 0.2 ikke nøyaktig 0.3?" tag="Grunnforståelse" ownTag>
        <Utregning uttrykk="0.1 + 0.2" />
        <p>Datamaskinen lagrer tall med sifrene 0 og 1. I titallsystemet kan ikke en tredel skrives med et bestemt antall sifre, for 0,333… tar aldri slutt. I totallsystemet gjelder det samme for en tidel. Python lagrer derfor det nærmeste tallet som får plass, og den lille forskjellen kalles <b>avrundingsfeil</b>.</p>
        <p>Den er så liten at du sjelden merker den. Men spør ikke om to desimaltall er helt like. Spør heller om forskjellen er mindre enn for eksempel 0.0001.</p>
        <p>Plassen er begrenset i begge ender. Et desimaltall som blir for stort, gir <code>inf</code>, som står for uendelig. Det kalles <b>overflyt</b>. Et tall som kommer for nær null, blir til 0.0. Det kalles <b>underflyt</b>. Heltall i Python har ikke denne grensen.</p>
        <Tabell kolonner={["Uttrykk", "Svar", "Kalles"]} rader={[
          rad("1e308 * 10", "Overflyt"), rad("1e-320 / 1e10", "Underflyt"), rad("10 ** 20", "Heltall blir så store de må være"),
        ]} />
      </LectureFold>
    </div>
  );
}
