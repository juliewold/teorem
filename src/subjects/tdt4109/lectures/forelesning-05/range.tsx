import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Rangelinje, Runder } from "../shared/lokker";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { SUM_KVADRATER } from "./oppgaver";

// Tema 5.3: rekker av heltall med range, og plassnummer i en tekst.
export function TemaRange() {
  return (
    <div className="itgk-tema">
      <p><code>range(4)</code> gir fire heltall. De starter på 0:</p>
      <KodeMedUtskrift kode={PROGRAM.range4} />
      <p>4 er <b>ikke</b> med. Tallet i parentesen er grensen der Python stopper, og samtidig antallet verdier. Det passer med plassnumrene du kjenner fra tekst: En tekst med fire tegn har plassene 0, 1, 2 og 3.</p>
      <SlaOpp><code>range</code> står under <PyDok sti="library/stdtypes.html#range">sekvenstypene</PyDok>. Der står argumentene start, stopp og steg, og at en <code>range</code> ikke lager alle tallene før du ber om dem.</SlaOpp>
      <p>Skal noe bare gjentas, trenger du ikke bruke <code>i</code> i blokken:</p>
      <KodeMedUtskrift kode={PROGRAM.gjenta} />

      <h3>Start, grense og steg</h3>
      <Rangelinje fra={0} til={12} rekker={["range(5)", "range(2, 8)", "range(2, 11, 3)", "range(10, 2, -2)"]} />
      <Tabell
        kolonner={["Skrivemåte", "Betyr", "Eksempel", "Verdier"]}
        rader={[
          [<code>range(stopp)</code>, "fra 0, opp til stopp", <code>range(5)</code>, <Svar uttrykk="list(range(5))" utenType />],
          [<code>range(start, stopp)</code>, "fra start, opp til stopp", <code>range(2, 8)</code>, <Svar uttrykk="list(range(2, 8))" utenType />],
          [<code>range(start, stopp, steg)</code>, "hopp med steg", <code>range(2, 11, 3)</code>, <Svar uttrykk="list(range(2, 11, 3))" utenType />],
          ["negativt steg", "nedover", <code>range(10, 2, -2)</code>, <Svar uttrykk="list(range(10, 2, -2))" utenType />],
        ]}
      />
      <Husk>Starten er med, men grensen er aldri med. Det gjelder også nedover: <code>range(10, 2, -2)</code> stopper på 4.</Husk>
      <p>Skal du telle fra 1 til og med <code>n</code>, skriver du <code>range(1, n + 1)</code>. Skal du ned til og med 1, er grensen 0:</p>
      <KodeMedUtskrift kode={PROGRAM.nedover} />

      <h3>Når det ikke blir noen verdier</h3>
      <Tabell
        kolonner={["Uttrykk", "Verdier", "Hvorfor"]}
        rader={[
          [<code>list(range(0))</code>, <Svar uttrykk="list(range(0))" utenType />, "Ingen heltall fra 0 og under 0"],
          [<code>list(range(6, 2))</code>, <Svar uttrykk="list(range(6, 2))" utenType />, "Steget er +1, og 6 er allerede forbi 2"],
          [<code>list(range(2, 6, -1))</code>, <Svar uttrykk="list(range(2, 6, -1))" utenType />, "Steget går feil vei"],
          [<code>range(2.0)</code>, <Svar uttrykk="range(2.0)" utenType />, "range tar bare heltall. Husk at / gir float"],
        ]}
      />
      <p>En tom rekke er ikke en feil. Løkken får bare null runder. <code>list()</code> brukes her for å vise alle tallene på én gang.</p>

      <h3>Gå gjennom plassene</h3>
      <p>Noen ganger trenger du plassnummeret, ikke bare verdien. Da går du gjennom <code>range(len(navn))</code>:</p>
      <Runder kode={PROGRAM.indekser} linje={2} variabler={["i"]} utskrift />
      <p>Bruk <code>for tegn in navn</code> når du bare trenger tegnene. Bruk <code>range(len(navn))</code> når du trenger <code>i</code> til noe, for eksempel å sammenligne naboer:</p>
      <KodeMedUtskrift kode={PROGRAM.naboer} />
      <p>Hvorfor <code>len(t) - 1</code>? Det siste tegnet har ingen nabo til høyre. Uten <code>- 1</code> spør koden etter et tegn som ikke finnes:</p>
      <KodeMedUtskrift kode={PROGRAM.naboerFeil} />
      <VanligFeil>Leser blokken <code>t[i + 1]</code>, må løkken stoppe ett tegn før slutten. Leser den <code>t[i - 1]</code>, må den starte på 1. Der gir ikke 0 noen feilmelding, for <code>t[-1]</code> er det siste tegnet.</VanligFeil>

      <h3>Samme løkke med <code>for</code> og <code>while</code></h3>
      <KodeMedUtskrift kode={PROGRAM.sammeFor} />
      <KodeMedUtskrift kode={PROGRAM.sammeWhile} />
      <p>I <code>while</code>-løkken må du selv lage <code>i</code>, sjekke den og øke den. <code>for</code> gjør alle tre delene. En liten forskjell står igjen: Etterpå er <code>i</code> 3 i den første og 4 i den andre.</p>

      <ProvSelv svar={<>
        <Tabell
          kolonner={["Verdier", "Kode"]}
          rader={[
            [<Svar uttrykk="list(range(3, 13, 3))" utenType />, <code>range(3, 13, 3)</code>],
            [<Svar uttrykk="list(range(10, 1, -4))" utenType />, <code>range(10, 1, -4)</code>],
            [<Svar uttrykk="list(range(-2, 3))" utenType />, <code>range(-2, 3)</code>],
          ]}
        />
        <p>Flere grenser kan gi samme svar. I den første kan grensen være 13, 14 eller 15, fordi neste tall ville vært 15.</p>
      </>}>
        <p>Skriv en <code>range</code> som gir a) 3, 6, 9, 12, b) 10, 6, 2 og c) −2, −1, 0, 1, 2.</p>
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Nå bruker du range til å lage tallene selv. Husk at grensen ikke er med, og prøv hintene før du åpner løsningen.</p>
      <KodeOppgave oppgave={SUM_KVADRATER} />
    </div>
  );
}
