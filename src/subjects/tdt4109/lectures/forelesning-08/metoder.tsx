import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { SporingSvar } from "../shared/kodesporing";
import { Metoder } from "../shared/samlinger";
import { METODER, PROGRAM } from "./eksempler";
import { SORTER_KOPI } from "./oppgaver";

// Tema 8.3: metodene, hva de gjør med listen, og hva de gir tilbake.
export function TemaMetoder() {
  return (
    <div className="itgk-tema">
      <p>For hver metode må du vite to ting: <b>Endrer den listen?</b> Og <b>hva gir kallet tilbake?</b> Navnene kan du slå opp på eksamen, men disse to svarene må sitte.</p>
      <SlaOpp>Listemetodene står i avsnittet om foranderlige sekvenser, <PyDok sti="library/stdtypes.html#typesseq-list">Mutable Sequence Types</PyDok>. Der står om metoden endrer listen, og hva den gir tilbake.</SlaOpp>
      <p>I tabellene starter hver rad med <code>tall = [5, 2, 8, 2]</code>.</p>

      <h3>Metoder som endrer listen og gir <code>None</code></h3>
      <Metoder navn="tall" start={METODER.start} kall={METODER.endrer} />
      <p>Alle disse gjør jobben <i>i listen</i>. De har ikke noe svar å gi, så svaret er <code>None</code>. Derfor går dette galt:</p>
      <KodeMedUtskrift kode={PROGRAM.tapt} />
      <p>Først legges 3 til i listen. Så får <code>tall</code> verdien av kallet, som er <code>None</code>. Listen er borte.</p>
      <Husk>Endrer metoden listen, skal linjen <b>ikke</b> ha <code>=</code>. Skriv bare <code>tall.append(3)</code>.</Husk>

      <h3>Kall som gir en verdi</h3>
      <Metoder navn="tall" start={METODER.start} kall={METODER.gir} />
      <p><code>pop</code> er spesiell, for den gjør begge deler: Den fjerner et element og gir det tilbake. Med <code>pop(0)</code> tar du alltid det første elementet, slik du gjør i en kø:</p>
      <KodeMedUtskrift kode={PROGRAM.popVerdi} />

      <h3><code>append</code> eller <code>extend</code>?</h3>
      <KodeMedUtskrift kode={PROGRAM.appendExtend} />
      <p><code>append</code> legger til nøyaktig ett element. Er elementet en liste, blir det en liste inni listen, og lengden øker med 1. <code>extend</code> tar elementene ut og legger dem til hver for seg.</p>

      <h3><code>sort</code> eller <code>sorted</code>?</h3>
      <KodeMedUtskrift kode={PROGRAM.sortSorted} />
      <Tabell
        kolonner={["", <code>tall.sort()</code>, <code>sorted(tall)</code>]}
        rader={[
          ["Endrer tall?", "ja", "nei"],
          ["Gir tilbake", "None", "en ny liste"],
          ["Virker på", "bare lister", "lister, tupler og tekst"],
          ["Bruk når", "du ikke trenger den gamle rekkefølgen", "originalen skal være urørt"],
        ]}
      />

      <h3><code>pop</code> eller <code>remove</code>?</h3>
      <p><code>pop(2)</code> fjerner det som står på <b>plass</b> 2. <code>remove(2)</code> fjerner den første <b>verdien</b> 2. Finnes ikke verdien, stopper programmet:</p>
      <KodeMedUtskrift kode={PROGRAM.ikkeDer} />
      <VanligFeil>Er du ikke sikker på om verdien finnes, må du sjekke først: <code>if 4 in tall:</code>. Det gjelder både <code>remove</code> og <code>index</code>.</VanligFeil>

      <ProvSelv svar={<>
        <p>På linje 4 fjerner <code>x.pop(0)</code> tallet 4 før <code>x.index(1)</code> regnes ut. Da er listen <code>[7, 1, 1]</code>, og den første eneren står på plass 1. Summen blir 4 + 1.</p>
        <SporingSvar kode={PROGRAM.prov3} />
      </>}>
        <p>Hva skrives ut? Skriv opp listen etter hvert kall, også midt på linjen.</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her er det metodene som betyr noe. Løs oppgaven uten å endre listen som kommer inn.</p>
      <KodeOppgave oppgave={SORTER_KOPI} />
    </div>
  );
}
