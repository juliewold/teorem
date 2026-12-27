import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { SporingSvar } from "../shared/kodesporing";
import { Betingelser } from "../shared/valg";
import { PROGRAM, VEIER } from "./eksempler";
import { KARAKTER } from "./oppgaver";

// Tema 3.3: flere alternativer, og hvorfor rekkefølgen betyr noe.
export function TemaElif() {
  return (
    <div className="itgk-tema">
      <p>Når det er mer enn to muligheter, bruker du <code>elif</code>. Det er kort for «else if», altså «ellers, hvis». Tallet er vindstyrken i meter per sekund:</p>
      <Kode kode={VEIER.vind.kode} />
      <p>Python prøver betingelsene ovenfra. Den kjører blokken til den <b>første som er sann</b>, og hopper over resten:</p>
      <Betingelser {...VEIER.vind} />
      <p>Med 25 er den første betingelsen sann. Da blir de andre ikke sjekket, selv om 25 også er større enn 11 og 2. Med 1 er alle usanne, og <code>else</code> tar over.</p>
      <p>Legg merke til den andre betingelsen. Den sier bare <code>vind &gt;= 11</code>, ikke at vinden også må være under 21. Det vet vi allerede, for ellers hadde Python ikke kommet så langt.</p>
      <Husk>Den første sanne betingelsen vinner. Høyst én blokk i kjeden kjøres.</Husk>

      <h3>Rekkefølgen kan ødelegge programmet</h3>
      <p>Her er de samme betingelsene i motsatt rekkefølge:</p>
      <Kode kode={VEIER.vindFeil.kode} />
      <Betingelser {...VEIER.vindFeil} />
      <p>Nå fanger den første betingelsen opp all vind over 2. «Kuling» og «Storm» kan aldri bli skrevet ut. Python sier ikke fra, for koden er lov.</p>
      <p>Regelen er: Sett det strengeste kravet først. Bruker du <code>&gt;=</code>, begynner du med det største tallet. Bruker du <code>&lt;</code>, begynner du med det minste.</p>

      <h3><code>elif</code> eller en ny <code>if</code>?</h3>
      <p>Bytter du ut <code>elif</code> med <code>if</code>, får du tre uavhengige spørsmål:</p>
      <Kode kode={VEIER.bareIf.kode} />
      <Betingelser {...VEIER.bareIf} />
      <p>Nå sjekkes alt, og 25 gir tre utskrifter.</p>
      <Tabell
        kolonner={["", <><code>if</code> og <code>elif</code></>, <>flere <code>if</code></>]}
        rader={[
          ["Betyr", "velg én av mulighetene", "sjekk hver for seg"],
          ["Antall blokker som kjøres", "høyst én", "alt fra ingen til alle"],
          ["Bruk når", "bare ett svar kan være riktig", "flere ting kan være sanne samtidig"],
        ]}
      />

      <h3>Når ingen passer</h3>
      <p><code>else</code> er valgfri. Uten den kan det hende at ingen blokker kjøres:</p>
      <KodeMedUtskrift kode={PROGRAM.utenElse} />
      <p>30 poeng passer ikke med noen av betingelsene. Da får <code>karakter</code> aldri en verdi, og feilen kommer først på siste linje. En <code>else</code> til slutt sikrer at alle tilfellene er med.</p>
      <VanligFeil>Når du skriver <code>else</code>, må du være sikker på at <i>alt</i> som er igjen, hører hjemme der. Programmet øverst skriver «Vindstille» for alle verdier under 2. Også en feil måling, som −5, får den meldingen, og Python sier ikke fra.</VanligFeil>

      <ProvSelv svar={<>
        <p>Den første kjeden setter <code>x</code> til 5 og hopper over <code>elif</code>, selv om 5 er større enn 3. Linje 6 er en ny <code>if</code>. Den sjekkes uansett, og <code>x</code> blir 10.</p>
        <SporingSvar kode={PROGRAM.prov3} />
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Samme oppskrift som for vindstyrken, men nå med karakterer. Testene sjekker tallene på begge sider av hver grense.</p>
      <KodeOppgave oppgave={KARAKTER} />
    </div>
  );
}
