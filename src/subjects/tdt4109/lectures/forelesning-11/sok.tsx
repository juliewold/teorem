import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Halvering } from "../shared/algoritmer";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { BINAER_SOK } from "./oppgaver";

const SOK = { liste: "tall", maal: "maal", lav: "lav", hoy: "hoy", midt: "midt" };

// Tema 11.2: lineært søk og binærsøk.
export function TemaSok() {
  return (
    <div className="itgk-tema">
      <p>Hvor i listen står tallet? Den enkleste måten er å se på ett element om gangen. Det heter <b>lineært søk</b>, og du har skrevet det mange ganger:</p>
      <KodeMedUtskrift kode={PROGRAM.lineaert} />
      <p>Det virker på alle lister. Men finnes ikke tallet, må du se på alle elementene.</p>

      <h3>Halver i stedet</h3>
      <p>Tenk på et tall mellom 1 og 100, og la noen gjette. De spør neppe «er det 1?», «er det 2?». De gjetter 50, og svaret «høyere» fjerner halvparten på én gang.</p>
      <p>Er listen <b>sortert</b>, kan du gjøre det samme. Se på den midterste. Er den for liten, ligger tallet til høyre, for alt til venstre er enda mindre. Dette heter <b>binærsøk</b>. Her letes det etter 31. De svake tallene er utelukket:</p>
      <Halvering kode={PROGRAM.binaert} {...SOK} />
      <p>To runder i stedet for seks. I koden holder <code>lav</code> og <code>hoy</code> greie på området som er igjen:</p>
      <KodeMedUtskrift kode={PROGRAM.binaert} />
      <Tabell
        kolonner={["Linje", "Hvorfor"]}
        rader={[
          [<code>while lav {"<="} hoy:</code>, "så lenge det er minst ett tall igjen. Når lav og hoy er like, er det nøyaktig ett"],
          [<code>midt = (lav + hoy) // 2</code>, "plassen må være et heltall"],
          [<code>lav = midt + 1</code>, "den midterste er sjekket, så den skal ikke med videre"],
        ]}
      />

      <h3>Når tallet ikke finnes</h3>
      <p>Da krymper området til det er tomt. Her letes det etter 10:</p>
      <Halvering kode={PROGRAM.binaertMangler} {...SOK} />
      <p>Etter runde 3 er <code>hoy</code> mindre enn <code>lav</code>. Løkken stopper, og svaret er −1.</p>

      <h3>Hvor mye raskere?</h3>
      <p>Hver runde halverer det som er igjen. Hvor mange runder går det før det er tomt?</p>
      <KodeMedUtskrift kode={PROGRAM.runder} />
      <p>En million tall trenger 20 runder. Lineært søk kan trenge en million. Du trenger ikke regne ut kjøretid, men du bør kunne forklare hvorfor halvering er raskt.</p>

      <h3>Listen må være sortert</h3>
      <KodeMedUtskrift kode={PROGRAM.usortert} />
      <p>Tallet 8 står på plass 4, men funksjonen sier −1. Den midterste er 40, så søket går til venstre, og 8 ligger til høyre. Python gir ingen feilmelding, for koden er lov. Svaret er bare galt.</p>
      <VanligFeil>Å skrive <code>lav = midt</code> uten <code>+ 1</code>. Med ett eller to tall igjen flytter området seg ikke, og løkken stopper aldri.</VanligFeil>
      <Husk>Usortert liste: se på alle. Sortert liste: halver.</Husk>

      <KodeOppgave oppgave={BINAER_SOK} />

      <ProvSelv svar={<>
        <Halvering kode={PROGRAM.prov2} {...SOK} />
        <KodeMedUtskrift kode={PROGRAM.prov2} />
        <p>I runde 2 er <code>lav</code> 0 og <code>hoy</code> 1. <code>1 // 2</code> er 0, så den ser på 2 først.</p>
      </>}>
        <p>Funksjonen er den samme som over. Skriv opp <code>lav</code>, <code>hoy</code> og <code>midt</code> i hver runde for <code>finn([2, 5, 9, 14, 20], 5)</code>.</p>
      </ProvSelv>
    </div>
  );
}
