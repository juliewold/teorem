import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Testtabell } from "../shared/valg";
import { EVIG, PROGRAM, TESTER } from "./eksempler";
import { FINN_INDEKS } from "./oppgaver";

// Tema 5.6: break, continue og return i en løkke, og å avgjøre noe om alle verdiene.
export function TemaAvbryt() {
  return (
    <div className="itgk-tema">
      <p><code>break</code> virker også i en <code>for</code>-løkke. Når du leter etter én verdi, er det ingen grunn til å fortsette etter at du har funnet den:</p>
      <Sporing kode={PROGRAM.medBreak} />
      <p>3 og 20 blir aldri hentet. Etter <code>break</code> fortsetter Python på første linje etter løkken.</p>

      <h3><code>continue</code> hopper til neste runde</h3>
      <Sporing kode={PROGRAM.medContinue} />
      <p>Med <code>continue</code> slutter bare denne runden. Resten av blokken blir hoppet over, og Python henter neste verdi. Ofte kan du snu betingelsen og klare deg uten:</p>
      <KodeMedUtskrift kode={PROGRAM.utenContinue} />
      <p>Vær ekstra forsiktig i en <code>while</code>-løkke. Denne stopper aldri:</p>
      <Kode kode={EVIG.hopp} />
      <p>Når <code>i</code> er 2, hopper Python over <code>i += 1</code>. Da er <code>i</code> fortsatt 2 i neste runde.</p>

      <h3><code>return</code> avslutter hele funksjonen</h3>
      <KodeMedUtskrift kode={PROGRAM.forsteOver} />
      <p>Når funksjonen har funnet svaret, returnerer den med en gang. Da avsluttes både løkken og funksjonen. Linje 5 nås bare når ingen av tallene passet.</p>
      <Tabell
        kolonner={["", <code>continue</code>, <code>break</code>, <code>return</code>]}
        rader={[
          ["Avslutter", "denne runden", "løkken", "funksjonen"],
          ["Fortsetter", "med neste verdi", "rett etter løkken", "der funksjonen ble kalt"],
        ]}
      />

      <h3>Er <i>alle</i> verdiene riktige?</h3>
      <p>Funksjonen skal svare på om alle tallene er positive. Dette er en vanlig feil:</p>
      <Kode kode={PROGRAM.alleFeil} />
      <Testtabell kode={PROGRAM.alleFeil} tester={TESTER.alle} />
      <p>Begge grenene returnerer, så funksjonen er ferdig etter <b>første</b> tall. Den ser aldri −2 bakerst.</p>
      <p>Tenk slik: Ett dårlig tall er nok til å si <code>False</code>. For å si <code>True</code> må du ha sett på alle. Derfor kommer <code>return True</code> <i>etter</i> løkken:</p>
      <Kode kode={PROGRAM.alleRiktig} />
      <Testtabell kode={PROGRAM.alleRiktig} tester={TESTER.alle} />
      <Husk>«Alle»: returner <code>False</code> når du finner et moteksempel, og <code>True</code> etter løkken. «Minst én»: returner <code>True</code> når du finner den, og <code>False</code> etter løkken.</Husk>

      <h3>Det samme uten funksjon</h3>
      <p>Uten <code>return</code> bruker du en variabel som husker svaret. Den starter på <code>True</code> og blir <code>False</code> hvis noe er galt:</p>
      <KodeMedUtskrift kode={PROGRAM.medFlagg} />
      <VanligFeil>Ikke sett variabelen tilbake til <code>True</code> i en <code>else</code>. Da er det bare det siste tallet som bestemmer. Med 3, 8, −2 og 6 ville svaret blitt <code>True</code>, selv om −2 er negativt.</VanligFeil>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.prov7} />
        <Testtabell kode={PROGRAM.prov7} tester={TESTER.siffer} />
        <p>Dette er «minst én». Den tomme teksten gir ingen runder, og da er <code>False</code> riktig.</p>
      </>}>
        <p>Skriv funksjonen <code>har_siffer(tekst)</code>. Den skal returnere <code>True</code> hvis minst ett tegn er et siffer. <code>tegn.isdigit()</code> gir <code>True</code> når tegnet er et siffer, og <code>False</code> ellers. Mer om tekstmetoder kommer i forelesning 7.</p>
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her skal return avslutte funksjonen med en gang svaret er funnet. Sjekk også hva som skjer når tegnet ikke finnes.</p>
      <KodeOppgave oppgave={FINN_INDEKS} />
    </div>
  );
}
