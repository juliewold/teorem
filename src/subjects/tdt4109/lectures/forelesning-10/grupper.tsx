import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Ordbokfigur } from "../shared/ordboker";
import { DICT_KOMP, PROGRAM } from "./eksempler";
import { ORD_ETTER_LENGDE } from "./oppgaver";

// Tema 10.6: bygg ordbøker fra andre data.
export function TemaGrupper() {
  return (
    <div className="itgk-tema">
      <p>Du har en liste med personer og byer, og vil ha en oversikt over hvem som bor i hver by. Nøkkelen skal være byen, og verdien en <i>liste</i> med navn:</p>
      <Ordbokfigur uttrykk="{'Oslo': ['Ada', 'Cam'], 'Bodø': ['Bo']}" nokler="By" verdier="Navn" />
      <p>Første gang du møter en by, må du lage en tom liste. Deretter legger du til navnet, uansett om byen er ny eller ikke:</p>
      <Runder kode={PROGRAM.grupper} linje={3} variabler={["navn", "by", "grupper"]} />
      <p><code>append</code> står utenfor <code>if</code>. Uten sjekken stopper programmet:</p>
      <KodeMedUtskrift kode={PROGRAM.utenSjekk} />
      <p>Og skriver du <code>= [navn]</code> hver gang, blir bare den siste med:</p>
      <KodeMedUtskrift kode={PROGRAM.overskriver} />
      <Tabell
        kolonner={["Du vil", "Startverdi", "I hver runde"]}
        rader={[["telle", "0", <code>d[k] = d.get(k, 0) + 1</code>], ["summere", "0", <code>d[k] = d.get(k, 0) + tall</code>], ["gruppere", "tom liste", <code>d[k].append(x)</code>], ["finne den største", "den første", <><code>if k not in d or x &gt; d[k]:</code> <code>d[k] = x</code></>]]}
      />

      <h3>Fra tabell til ordbok</h3>
      <p>Hver rad blir ett par. Velg nøkkelen med omhu: Den må være ulik for alle radene.</p>
      <KodeMedUtskrift kode={PROGRAM.fraTabell} />

      <h3>Fra tekst til ordbok</h3>
      <p>Her møtes forelesning 7 og denne forelesningen. Del teksten i linjer, del hver linje, og sett inn paret:</p>
      <KodeMedUtskrift kode={PROGRAM.fraLinjer} />

      <h3>To ordbøker sammen</h3>
      <p>Prisene ligger i en ordbok og handlekurven i en annen. Varenavnet er nøkkel i begge og knytter dem sammen:</p>
      <KodeMedUtskrift kode={PROGRAM.sumHandlekurv} />
      <VanligFeil>Å lage den tomme listen i hver runde. Da forsvinner navnene du allerede har lagt inn.</VanligFeil>
      <Husk>Mangler nøkkelen? Lag en tom liste. Så <code>append</code>, hver gang.</Husk>

      <h3>En ordbok i én setning</h3>
      <p>Det samme som list comprehension, bare med nøkkel og verdi, og krøllparenteser rundt. Du trenger ikke å skrive den selv, men du må kunne lese den, for den dukker opp i eksamenskode:</p>
      <Kode kode={DICT_KOMP} />
      <p>Den gir <code>{"{'brød': 60, 'melk': 40, 'ost': 150}"}</code>. Les den slik: for hvert par <code>vare, pris</code> i <code>priser.items()</code>, lag paret <code>vare: pris * 2</code>. Hvert par blir ett element i den nye ordboken. Den gamle ordboken endres ikke.</p>

      <KodeOppgave oppgave={ORD_ETTER_LENGDE} />

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov6} linje={3} variabler={["o", "d"]} />
        <p>Ordene er gruppert etter forbokstav, og ingen ord kommer med to ganger.</p>
      </>}>
        <p>Hva er nøkkelen her? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
