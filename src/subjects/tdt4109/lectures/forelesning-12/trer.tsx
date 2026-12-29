import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { STORST_NOSTET } from "./oppgaver";

// Tema 12.8: flere rekursive kall, og lister inni lister.
export function TemaTrer() {
  return (
    <div className="itgk-tema">
      <p>Du går opp en trapp og kan ta ett eller to trinn om gangen. På hvor mange måter kan du gå opp fire trinn?</p>
      <p>Det første steget er enten ett trinn, og da gjenstår tre, eller to trinn, og da gjenstår to. Svaret er summen av de to mulighetene:</p>
      <KodeMedUtskrift kode={PROGRAM.trapp} />
      <p>Nå gjør hvert kall <i>to</i> nye kall, og de tegnes som et tre. Tallet under hvert kall er svaret det gir:</p>
      <Kalltre kode={PROGRAM.trapp} tittel="Hvert kall får svarene fra kallene under seg og legger dem sammen." />
      <p>Python går ikke nedover alt på én gang. Hele den venstre grenen gjøres ferdig før den høyre begynner. Les treet nedenfra: 1 + 1 er 2, 2 + 1 er 3, og 3 + 2 er 5.</p>
      <p>Legg også merke til at <code>veier(2)</code> regnes ut to ganger. For store tall blir det svært mange like kall, og da er en løkke bedre.</p>

      <h3>Lister inni lister</h3>
      <p>Her skal alle tallene legges sammen, men noen ligger i en indre liste:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetLokke} />
      <p>Du vet ikke på forhånd hvor mange nivåer det er, så du vet ikke hvor mange løkker du trenger. Med rekursjon sier du bare: Er elementet en liste, <b>så spør samme funksjon om summen av den</b>.</p>
      <KodeMedUtskrift kode={PROGRAM.nostet} />
      <Kalltre kode={PROGRAM.nostet} tittel="Ett kall for hver liste. Svaret fra den indre listen legges til i den ytre." />
      <p><code>isinstance(x, list)</code> er sant når <code>x</code> er en liste. Her finnes grunntilfellet, selv om det ikke er en egen linje: En liste uten indre lister gir ingen nye kall. Hvert kall har sin egen <code>total</code>, og den starter på 0.</p>

      <KodeOppgave oppgave={STORST_NOSTET} />

      <h3>Del i to, og sett sammen</h3>
      <p>Den samme tankegangen gir en rask måte å sortere på. Del listen i to, sorter hver halvdel, og flett dem sammen:</p>
      <Kalltre kode={PROGRAM.flett} bare="sorter" tittel="Listen deles til det er ett tall igjen. På vei opp flettes to sorterte lister til én." />
      <KodeMedUtskrift kode={PROGRAM.flett} />
      <p>Den heter <b>flettesortering</b>. <code>flett</code> trenger bare å sammenligne de to første tallene, for begge listene er sortert fra før. Du skal forstå treet. Du trenger ikke kunne skrive hele koden uten hjelp.</p>
      <VanligFeil>Å glemme å bruke svaret: <code>summer(x)</code> alene på en linje. Det indre kallet regner ut riktig sum, men den legges aldri til. Det må stå <code>total += summer(x)</code>.</VanligFeil>
      <Husk>Ukjent antall nivåer? La funksjonen kalle seg selv for det som er inni.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov8} />
        <Kalltre kode={PROGRAM.prov8} tittel="Den tomme listen gir 0." />
        <p>Den teller elementene som ikke er lister, på alle nivåer: 1, 2, 3, 4 og 5.</p>
      </>}>
        <p>Hva teller funksjonen? Tegn ett kall for hver liste, og finn svaret.</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
