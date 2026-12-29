import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Kodesporing, SporingSvar } from "../shared/kodesporing";
import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { PROGRAM } from "./eksempler";
import { BILLETTPRIS } from "./oppgaver";

// Tema 4.4: oppgaver med valg på eksamensnivå.
export function TemaOppgaverValg() {
  return (
    <div className="itgk-tema">
      <h3>Oppgave 1: Logikk steg for steg</h3>
      <p>Finn verdien til <code>a</code>, <code>b</code> og <code>c</code>. Hvilket tall skrives ut?</p>
      <Kode kode={PROGRAM.logikk} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.logikk} />
        <p>På linje 1 går <code>and</code> før <code>or</code>, så <code>a</code> er <code>True</code>. Da er <code>b</code> usann og <code>c</code> sann. Den første sanne betingelsen er <code>a or b</code>.</p>
      </>}>
        <p>Skriv opp de tre verdiene før du ser på <code>if</code>-kjeden.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 2: Fyll inn det som mangler</h3>
      <p>Et program deler døgnet slik: morgen er fra 6 til og med 11, ettermiddag fra 12 til og med 17, og kveld fra 18 til og med 21. Resten er natt. <code>time</code> er et heltall fra 0 til 23.</p>
      <Kode kode={`if not (__(1)__):
    del_av_dag = "natt"
elif time < __(2)__:
    del_av_dag = "morgen"
elif __(3)__:
    del_av_dag = "ettermiddag"
else:
    del_av_dag = __(4)__`} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Plass", "Kode", "Hvorfor"]}
          rader={[
            ["1", <code>5 &lt; time &lt; 22</code>, "Dagen går fra 6 til og med 21. not gjør at resten blir natt"],
            ["2", <code>12</code>, "11 er med, men ikke 12"],
            ["3", <code>time &lt; 18</code>, "Her vet vi at time er minst 12"],
            ["4", <code>"kveld"</code>, "Det eneste som er igjen"],
          ]}
        />
        <SporingSvar kode={PROGRAM.dagdel} />
      </>}>
        <p>Hva skal stå på de fire plassene?</p>
      </ProvSelv>
      <h3>Kodeoppgave: billettpris</h3>
      <KodeOppgave oppgave={BILLETTPRIS} />
      <p className="itgk-merk">Laget av Teorem.</p>
      <Husk>Finn grensene først. De fleste feilene i <code>if</code>-kjeder ligger i likhetstegnet, rekkefølgen eller et tilfelle som mangler.</Husk>
    </div>
  );
}
