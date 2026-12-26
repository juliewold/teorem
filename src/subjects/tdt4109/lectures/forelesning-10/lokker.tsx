import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { SUM_GYLDIGE } from "./oppgaver";
import { Runder } from "../shared/lokker";
import { PROGRAM, SVAR } from "./eksempler";
import { Kjor } from "./kjor";

// Tema 10.7: unntak i løkker, og else og finally.
export function TemaLokker() {
  return (
    <div className="itgk-tema">
      <p>Du skal legge sammen tallene i en liste, og hoppe over dem som ikke er tall. Plasseringen av <code>try</code> avgjør om det virker. Her står den <b>utenfor</b> løkken:</p>
      <Kjor navn="utenfor" />
      <p>Ved feilen hopper Python ut av hele <code>try</code>-blokken, og løkken er en del av den. Tallet 6 blir aldri lest. Her står den <b>inni</b>:</p>
      <Kjor navn="inni" />
      <p>Nå er det bare denne runden som avbrytes. Løkken fortsetter med neste verdi.</p>
      <Tabell
        kolonner={["try står", "Ved feil"]}
        rader={[["utenfor løkken", "løkken er ferdig"], ["inne i løkken", "neste runde"]]}
      />

      <h3>Spør til svaret er gyldig</h3>
      <p>I forelesning 2 stoppet programmet når brukeren skrev bokstaver i stedet for tall. Nå kan du spørre på nytt:</p>
      <Kjor navn="spor" />
      <Runder kode={PROGRAM.spor} svar={SVAR.spor} linje={1} variabler={["svar", "alder"]} utenKode utskrift />
      <p>Når <code>int</code> feiler, hoppes <code>break</code> over, og løkken går en runde til. Når den lykkes, kommer Python til <code>break</code>.</p>

      <h3><code>else</code> og <code>finally</code></h3>
      <p>En <code>try</code> kan ha to deler til:</p>
      <Kjor navn="ellers" />
      <Tabell
        kolonner={["Del", "Kjøres"]}
        rader={[
          [<code>try</code>, "alltid, til en feil oppstår"],
          [<code>except</code>, "bare når feilen passer"],
          [<code>else</code>, "bare når ingenting gikk galt"],
          [<code>finally</code>, "alltid til slutt, også etter return og ved feil som ikke fanges"],
        ]}
      />
      <p>Rekkefølgen er fast. <code>else</code> brukes for å holde <code>try</code> kort. <code>finally</code> brukes til opprydding, og siden <code>with</code> rydder etter filer, trenger du den sjelden selv.</p>
      <VanligFeil>Å skrive <code>pass</code> i <code>except</code> og bruke variabelen likevel. Da brukes verdien fra <i>forrige</i> runde en gang til. Bruk <code>continue</code>.</VanligFeil>
      <Husk>Skal resten av verdiene med, må <code>try</code> stå inne i løkken.</Husk>

      <KodeOppgave oppgave={SUM_GYLDIGE} />

      <ProvSelv svar={<>
        <Kjor navn="prov7" />
        <p><code>""</code> og <code>"4.0"</code> kan ikke bli heltall med <code>int</code>. −1 blir et heltall, men er ikke over 0.</p>
      </>}>
        <p>Hvilke tall blir med i listen?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
