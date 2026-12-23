import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Betingelser, Veier } from "../shared/valg";
import { PROGRAM, VEIER } from "./eksempler";

// Tema 3.5: if inni if, og valg i egne funksjoner.
export function TemaNostet() {
  return (
    <div className="itgk-tema">
      <p>En blokk kan inneholde en ny <code>if</code>. Det indre spørsmålet blir bare stilt hvis det ytre er sant:</p>
      <Veier kode={VEIER.nostet.kode} starter={VEIER.nostet.starter.slice(1)} />
      <p>Innrykket viser hvor du er. Den innerste blokken har åtte mellomrom, for den ligger inne i to blokker. <code>else</code> på linje 6 hører til <code>if</code>-en med samme innrykk, altså <code>timer &gt; 2</code>.</p>
      <p>Tabellen viser alle de tre utfallene. Uten medlemskap blir antall timer aldri sjekket:</p>
      <Betingelser {...VEIER.nostet} />

      <h3>Nøstet <code>if</code> eller <code>and</code>?</h3>
      <p>Når den indre <code>if</code>-en er alt som står i den ytre, kan du like godt bruke <code>and</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetEllerAnd} />
      <p>De to delene gjør det samme. Velg <code>and</code> når det bare er ett utfall. Velg nøsting når det skal skje ulike ting avhengig av hvilket krav som ikke er oppfylt.</p>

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
        <KodeMedUtskrift kode={PROGRAM.prov5} />
        <p>Med 7 og 5 er den ytre betingelsen sann og den indre usann. Da fortsetter Python til linje 5, som fortsatt ligger i den ytre blokken. 5 er ikke større enn 5, så det siste kallet gir C.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
      <LectureFold title="Velg verdi på én linje" tag="Kan slå opp" ownTag>
        <p><code>a if betingelse else b</code> gir <code>a</code> når betingelsen er sann, og <code>b</code> ellers:</p>
        <Utregning uttrykk="'partall' if tall % 2 == 0 else 'oddetall'" med="tall = 7" />
        <p>Den er kort, men vanlig <code>if</code> og <code>else</code> gjør samme nytte.</p>
      </LectureFold>
    </div>
  );
}
