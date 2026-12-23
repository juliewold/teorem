import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Rekursjon } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 11.9: samme problem med løkke og med rekursjon.
export function TemaLokke() {
  return (
    <div className="itgk-tema">
      <p>Alt som kan gjøres med rekursjon, kan også gjøres med en løkke, og omvendt. Her er tverrsummen av et tall, altså summen av sifrene, på begge måter. Du husker at <code>n % 10</code> er det siste sifferet, og <code>n // 10</code> er resten av tallet.</p>
      <KodeMedUtskrift kode={PROGRAM.tverrLokke} />
      <KodeMedUtskrift kode={PROGRAM.tverr} />
      <Rekursjon kode={PROGRAM.tverr} />
      <p>De samme delene finnes begge steder:</p>
      <Tabell
        kolonner={["Løkke", "Rekursjon"]}
        rader={[
          ["startverdien, total = 0", "svaret i grunntilfellet"],
          ["betingelsen i while", "betingelsen for grunntilfellet, men motsatt"],
          ["variablene får nye verdier", "det neste kallet får nye argumenter"],
          ["svaret bygges mens du går", "svaret bygges på vei opp igjen"],
        ]}
      />

      <h3>Binærsøk en gang til</h3>
      <p>I tema 11.2 flyttet løkken på <code>lav</code> og <code>hoy</code>. Med rekursjon sendes de nye grensene inn i neste kall:</p>
      <KodeMedUtskrift kode={PROGRAM.binaertRek} />
      <p>Det er to grunntilfeller her: området er tomt, eller tallet er funnet. Hvert kall leter i halvparten, og svaret sendes uendret hele veien opp.</p>

      <h3>Hva skal du velge?</h3>
      <ul>
        <li>Går du gjennom noe én gang, er en <b>løkke</b> enklest. Det gjelder det meste.</li>
        <li>Er dataene bygget av mindre utgaver av seg selv, som lister i lister eller mapper i mapper, er <b>rekursjon</b> enklest.</li>
        <li>Står det «rekursiv» i oppgaven, må funksjonen kalle seg selv. Ellers velger du fritt.</li>
      </ul>
      <VanligFeil>Å skrive en <code>while</code> <i>og</i> et rekursivt kall for det samme. Kallet er gjentakelsen. En rekursiv funksjon trenger som regel <code>if</code>, ikke <code>while</code>.</VanligFeil>
      <Husk>Løkken teller oppover i ett kall. Rekursjonen gir litt av jobben til neste kall.</Husk>

      <ProvSelv svar={<>
        <Rekursjon kode={PROGRAM.prov9} />
        <p>Den gjør tallet om til totallsystemet, for 6 er 110 der. Med løkke må sifrene settes inn foran, for de kommer bakfra:</p>
        <KodeMedUtskrift kode={PROGRAM.prov9Lokke} />
      </>}>
        <p>Hva gir <code>f(6)</code>? Skriv så den samme funksjonen med en løkke.</p>
        <Kode kode={PROGRAM.prov9} />
      </ProvSelv>
    </div>
  );
}
