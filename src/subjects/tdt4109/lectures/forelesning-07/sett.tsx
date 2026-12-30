import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Deler, Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { OMVEND_ORD } from "./oppgaver";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

// Tema 7.11: join.
export function TemaSett() {
  return (
    <div className="itgk-tema">
      <p><code>join</code> er det motsatte av <code>split</code>. Den setter sammen en liste med tekster til én tekst:</p>
      <SlaOpp><code>join</code> er en <PyDok sti="library/stdtypes.html#str.join">strengmetode</PyDok>. Teksten foran punktumet er skilletegnet, og listen er det du gir i parentesen.</SlaOpp>
      <KodeMedUtskrift kode={PROGRAM.sett} />
      <Deler deler={[{ kode: '", "', navn: "det som skal stå mellom", type: "str" }, { kode: ".join(", navn: "sett sammen" }, { kode: "navn", navn: "listen med tekster" }, { kode: ")", navn: "" }]} />
      <p>Rekkefølgen virker bakvendt i starten. Teksten foran punktumet er <i>limet</i>, og listen står i parentesen. Limet kommer bare <b>mellom</b> delene, aldri først eller sist.</p>

      <h3>Hvorfor ikke bare en løkke?</h3>
      <p>Bygger du teksten selv, blir det et skilletegn for mye på slutten:</p>
      <KodeMedUtskrift kode={PROGRAM.medKomma} />
      <p>Med <code>join</code> slipper du å rydde opp.</p>

      <h3>Bare tekst kan settes sammen</h3>
      <KodeMedUtskrift kode={PROGRAM.bareTekst} />
      <p>Gjør tallene om til tekst først:</p>
      <KodeMedUtskrift kode={PROGRAM.tilTekst} />

      <h3>Del, endre og sett sammen</h3>
      <p>Mange tekstoppgaver har denne formen: del opp med <code>split</code>, gjør noe med delene, og sett sammen med <code>join</code>. Slik fjerner du for mange mellomrom:</p>
      <KodeMedUtskrift kode={PROGRAM.splittJoin} />
      <p>Og slik lager du initialer:</p>
      <KodeMedUtskrift kode={PROGRAM.tittel} />
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("'+'.join(['1', '2', '3'])", "Lim mellom delene"),
          rad("'+'.join('123')", "En tekst er en rekke tegn"),
          rad("'+'.join(['1'])", "Én del trenger ikke lim"),
          rad("'+'.join([])", "Ingen deler gir tom tekst"),
          rad("'+'.join([1, 2])", "Tall må gjøres om først"),
        ]}
      />
      <VanligFeil><code>navn.join(", ")</code> gir AttributeError når <code>navn</code> er en liste. <code>join</code> hører til limet.</VanligFeil>
      <Husk><code>tekst.split(skille)</code> gir en liste. <code>lim.join(liste)</code> gir en tekst.</Husk>

      <h3>Skriv selv</h3>
      <p>Del opp, snu delene, og sett sammen igjen med et mellomrom mellom hvert ord.</p>
      <KodeOppgave oppgave={OMVEND_ORD} />
      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov9} />}>
        <p>Hva skrives ut? Husk hva <code>reverse</code> gjør med listen.</p>
        <Kode kode={PROGRAM.prov9} />
      </ProvSelv>
    </div>
  );
}
