import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Valg i funksjoner: return avslutter, og hver vei gjennom funksjonen må gi et svar.
export function TemaValgIFunksjon() {
  return (
    <div className="itgk-tema">
      <h3><code>return</code> i hver gren</h3>
      <p>I en funksjon kan hver gren returnere sitt eget svar:</p>
      <Sporing kode={PROGRAM.returnGren} />
      <p>Når <code>return</code> kjøres, er funksjonen ferdig. Alder 6 er ikke mindre enn 6, så den går videre til neste betingelse. Slike <b>grenseverdier</b> bør du alltid prøve.</p>

      <h3>Husk alle tilfellene</h3>
      <KodeMedUtskrift kode={PROGRAM.utenElseReturn} />
      <p>For 0 er begge betingelsene usanne. Funksjonen tar slutt uten <code>return</code>, og svaret blir <code>None</code>. Legg til en <code>else</code>, eller en <code>return</code> på siste linje.</p>
      <Husk>Alle veier gjennom funksjonen må ende i en <code>return</code>. Ellers får noen kall <code>None</code>.</Husk>

      <h3>Returner svaret på spørsmålet direkte</h3>
      <KodeMedUtskrift kode={PROGRAM.returBool} />
      <p><code>tall % 2 == 0</code> er allerede <code>True</code> eller <code>False</code>. Da er det nok å returnere uttrykket. Funksjonen kan også brukes rett i en <code>if</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.returBoolKort} />

      <h3>Ta unna spesialtilfellet først</h3>
      <p>Fordi <code>return</code> avslutter, kan du klare deg uten <code>else</code>:</p>
      <Sporing kode={PROGRAM.tidligReturn} />
      <p>Kommer Python til linje 4, vet vi at <code>timer</code> ikke er 0. Da er det trygt å dele.</p>
      <VanligFeil>Dette virker bare med <code>return</code>. Hadde linje 3 vært en <code>print</code>, ville Python fortsatt til linje 4 og delt på 0.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.valgProv} />
        <p>Med 7 og 5 er den ytre betingelsen sann og den indre usann. Da fortsetter Python til linje 5, som fortsatt ligger i den ytre blokken. 5 er ikke større enn 5, så det siste kallet gir C.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.valgProv} />
      </ProvSelv>
    </div>
  );
}
