import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Plasser, Utdrag } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";
import { ANTALL_TREFF } from "./oppgaver";

// Tema 7.7: søk og sammenligning med egne løkker.
export function TemaSok() {
  return (
    <div className="itgk-tema">
      <p><code>find</code> gir bare det første treffet. Vil du ha <i>alle</i> plassene, går du gjennom teksten selv:</p>
      <KodeMedUtskrift kode={PROGRAM.allePlasser} />

      <h3>Et vindu som flytter seg</h3>
      <p>Skal du lete etter flere tegn, sammenligner du et utdrag om gangen. Tenk på utdraget som et vindu som flytter seg ett hakk i hver runde:</p>
      <KodeMedUtskrift kode={PROGRAM.vindu} />
      <Utdrag navn="s" uttrykk="'banan'" utdrag={["0:3", "1:4", "2:5"]} />
      <p>Teksten har 5 tegn og vinduet 3. Det siste vinduet starter på plass 5 − 3 = 2. Løkken må ha med 2, så den går til 5 − 3 + 1.</p>
      <KodeMedUtskrift kode={PROGRAM.alleTreff} />
      <p>Treffene på plass 0, 2 og 4 overlapper hverandre. <code>count</code> hopper forbi hele treffet før den leter videre, og finner derfor bare to.</p>
      <Husk>Et vindu på <code>k</code> tegn i en tekst på <code>n</code> tegn har <code>n - k + 1</code> startplasser.</Husk>

      <h3>Skriv selv</h3>
      <p>Tell treffene selv, også når de overlapper. Vinduet fra eksempelet over er nøkkelen.</p>
      <KodeOppgave oppgave={ANTALL_TREFF} />

      <h3>Sammenlign to tekster tegn for tegn</h3>
      <p>Hvor er den første forskjellen? Løkken må stoppe når den korteste teksten er slutt:</p>
      <KodeMedUtskrift kode={PROGRAM.forskjell} />
      <Tabell
        kolonner={["Situasjon", "Svar"]}
        rader={[["To tegn på samme plass er ulike", "plassen"], ["Den ene er begynnelsen av den andre", "lengden av den korteste"], ["De er helt like", "−1"]]}
      />

      <h3>Sammenlign forfra og bakfra</h3>
      <p>Et palindrom er likt begge veier. Tegnet på plass <code>i</code> må være likt tegnet på plass <code>-1 - i</code>:</p>
      <Plasser uttrykk="'radar'" />
      <KodeMedUtskrift kode={PROGRAM.palindrom} />
      <p>Det holder å gå halvveis. Tegnet i midten trenger ikke en makker.</p>
      <VanligFeil><code>s[i + 1]</code> i en løkke som går til <code>len(s)</code>, gir IndexError i den siste runden. Bruker du naboen til høyre, må løkken stoppe ett hakk før.</VanligFeil>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov7} linje={3} variabler={["i", "antall"]} />
        <p>Løkken teller hvor mange ganger et tegn er likt det neste.</p>
      </>}>
        <p>Hva gjør funksjonen, og hva skrives ut?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
