import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Rekursjon } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 11.5: rekursjon med returverdi.
export function TemaSvar() {
  return (
    <div className="itgk-tema">
      <p>4! leses «fire fakultet» og er 4 · 3 · 2 · 1 = 24. Med en løkke:</p>
      <KodeMedUtskrift kode={PROGRAM.fakLokke} />
      <p>Se på regnestykket en gang til. 4 · <u>3 · 2 · 1</u> inneholder 3!. Altså er 4! = 4 · 3!. Et fakultet er bygget av et litt mindre fakultet, og det kan skrives rett i koden:</p>
      <KodeMedUtskrift kode={PROGRAM.fak} />
      <p>Linje 4 er regelen: <i>n</i> ganger fakultetet til tallet under. Linje 2 og 3 er grunntilfellet: 1! er 1, og der trenger vi ikke spørre videre.</p>

      <h3>Ned til grunntilfellet, og opp igjen med svarene</h3>
      <p>Les de to første kolonnene <b>nedover</b>, og de to siste <b>oppover</b>:</p>
      <Rekursjon kode={PROGRAM.fak} />
      <ol>
        <li>Hvert kall kommer til linje 4 og må vente. Ingen multiplikasjon er gjort ennå.</li>
        <li><code>fakultet(1)</code> vet svaret med en gang. Nå snur det.</li>
        <li>Svaret 1 går opp til <code>fakultet(2)</code>, som regner ut 2 · 1. Svaret 2 går videre opp, og så videre.</li>
      </ol>
      <p>Det første kallet er det siste som blir ferdig. Kontroller med et mindre tall. Se etter hvor mange ganger <code>return</code> kjøres:</p>
      <Kodesporing kode={PROGRAM.fakSpor} />

      <h3>Samme tabell for hånd</h3>
      <p>På eksamen skal du ofte finne ut hva en rekursiv funksjon gir. Skriv ett kall på hver linje, slik:</p>
      <KodeMedUtskrift kode={PROGRAM.potens} />
      <Rekursjon kode={PROGRAM.potens} />
      <p>2<sup>3</sup> er 2 · 2<sup>2</sup>. Grunntilfellet er 2<sup>0</sup> = 1. Bare <code>n</code> endrer seg fra kall til kall, og <code>a</code> sendes videre som den er.</p>
      <VanligFeil>Å stoppe når du kommer til grunntilfellet, og svare 1. Det er bare svaret på det innerste kallet. Alle multiplikasjonene som ventet, gjenstår.</VanligFeil>
      <Husk>Skriv kallene nedover. Fyll inn svarene nedenfra.</Husk>

      <ProvSelv svar={<>
        <Rekursjon kode={PROGRAM.prov5} />
        <p>7 + 5 + 3 + 1 er 16. <code>f(1)</code> kaller <code>f(-1)</code>, som er grunntilfellet fordi det står <code>&lt;=</code>. Med <code>n == 0</code> ville funksjonen hoppet forbi null og aldri stoppet.</p>
      </>}>
        <p>Lag tabellen og finn svaret. Hvorfor står det <code>&lt;=</code> og ikke <code>==</code> på linje 2?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
      <Tabell
        kolonner={["Ord", "Betyr"]}
        rader={[["rekursjon", "en funksjon kaller seg selv"], ["grunntilfelle", "et tilfelle så enkelt at svaret er kjent uten et nytt kall"], ["rekursivt kall", "kallet til seg selv, med noe mindre"]]}
      />
    </div>
  );
}
