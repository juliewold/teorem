import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { Husk, KunnskapsTag, ProvSelv, Tabell } from "../shared/innhold";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Kjede, Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

// Tema 1.7: konvertering mellom typene.
export function TemaKonvertering() {
  return (
    <div className="itgk-tema">
      <p>Tall kommer ofte som tekst. Det gjelder blant annet alt brukeren skriver inn. Da kan du ikke regne med dem før de er gjort om til tall.</p>
      <KodeMedUtskrift kode={PROGRAM.prisFeil} />
      <p>Feilmeldingen sier hvilke typer som ikke passer sammen: <code>float</code> og <code>str</code>. Løsningen er å gjøre den ene verdien om til den andre typen før du regner:</p>
      <KodeMedUtskrift kode={PROGRAM.prisRiktig} />
      <p>Det samme gjelder tekst som består av sifre. Pluss skjøter teksten, så du må lage tall av hver tekst først:</p>
      <KodeMedUtskrift kode={PROGRAM.tekstsum} />
      <p>På linje 1 skjøtes tekstene. På linje 2 lager <code>int()</code> et heltall av hver tekst, og så legges tallene sammen.</p>
      <Kjede start={'"12"'} funksjoner={["int"]} />

      <h3>Fire funksjoner</h3>
      <p>Det finnes én funksjon for hver type, og den heter det samme som typen: <code>int()</code>, <code>float()</code>, <code>str()</code> og <code>bool()</code>. De endrer ikke den gamle verdien, men lager en ny.</p>

      <h3>Fra tall</h3>
      <Tabell kolonner={["Uttrykk", "Svar", "Hva som skjer"]} rader={[
        rad("int(8.99)", "Desimalene kuttes. Tallet rundes ikke av"),
        rad("float(8)", "Samme tallverdi, ny type"),
        rad("str(8.99)", "Sifrene blir tekst"),
      ]} />

      <h3>Fra tekst</h3>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("int(\"25\")", "Teksten er skrevet som et heltall"),
        rad("float(\"25\")", "float godtar tekst med og uten punktum"),
        rad("float(\"8.99\")", "Punktum er desimaltegn"),
        rad("float(\"8,99\")", "Komma er ikke desimaltegn i Python"),
        rad("int(\"8.99\")", "Teksten er ikke skrevet som et heltall"),
        rad("int(\"\")", "En tom tekst er ikke et tall"),
      ]} />
      <p><code>ValueError</code> betyr at typen er riktig, men at innholdet ikke kan brukes.</p>
      <Husk><code>int(8.99)</code> virker, men <code>int("8.99")</code> gir <code>ValueError</code>. Tekst med punktum må gjøres om med <code>float()</code> først.</Husk>

      <h3>Flere funksjoner etter hverandre</h3>
      <p>Vil du ha et heltall ut av teksten <code>"8.99"</code>, må du gå veien om float:</p>
      <Kjede start={'"8.99"'} funksjoner={["float", "int"]} />
      <p>I kode skrives det siste steget ytterst. Python regner ut den innerste parentesen først.</p>
      <Utregning uttrykk={'int(float("8.99"))'} />

      <h3>Hva er sant?</h3>
      <p><code>bool()</code> gir <code>False</code> for null og for tom tekst. Alle andre tall og tekster gir <code>True</code>.</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("bool(0)", "Null, også 0.0"), rad("bool(-4)", "Et tall som ikke er null"),
        rad("bool(\"\")", "Teksten har ingen tegn"), rad("bool(\"False\")", "Teksten har tegn. Python tolker ikke ordet"),
      ]} />

      <h3>Kutte eller runde av?</h3>
      <p><code>int()</code> kutter desimalene. <code>round()</code> runder av til nærmeste heltall. Med et tall til i parentesen velger du antall desimaler. <KunnskapsTag type="slaa" /></p>
      <Tabell
        kolonner={["Tall", "int(…)", "round(…)", "round(…, 1)"]}
        rader={["7.86", "-7.86"].map(t => [<code>{t}</code>, <Svar uttrykk={`int(${t})`} />, <Svar uttrykk={`round(${t})`} />, <Svar uttrykk={`round(${t}, 1)`} />])}
      />
      <p>Ligger tallet nøyaktig midt mellom to heltall, velger <code>round()</code> partallet. Derfor er <code>round(2.5)</code> lik <Svar uttrykk="round(2.5)" />.</p>

      <h3>Husk å lagre den nye verdien</h3>
      <Sporing kode={PROGRAM.lagre} />
      <p>Linje 2 lager heltallet 20, men ingen variabel tar vare på det. Derfor er <code>alder</code> fortsatt tekst på linje 3. På linje 4 blir den nye verdien lagret.</p>

      <ProvSelv svar={<Utregning uttrykk={'str(int(5.7)) + "0"'} />}>
        <p>Finn verdien og typen til <code>str(int(5.7)) + "0"</code>.</p>
      </ProvSelv>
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
