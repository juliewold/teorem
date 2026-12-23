import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 2.7: forskjellen på å returnere og å skrive ut.
export function TemaReturnPrint() {
  return (
    <div className="itgk-tema">
      <p><code>return</code> gir en verdi tilbake til koden som kalte funksjonen. <code>print</code> viser noe på skjermen. Her returnerer funksjonen:</p>
      <Sporing kode={PROGRAM.returnerer} />
      <p>Svaret 16 kommer ut av funksjonen, lagres i <code>svar</code> og kan brukes videre. Nå bytter vi ut <code>return</code> med <code>print</code>:</p>
      <Sporing kode={PROGRAM.skriver} />
      <p>16 kommer på skjermen, men det kommer ikke noe <i>ut av</i> funksjonen. Da får <code>svar</code> verdien <code>None</code>. Det er Pythons måte å si «ingen verdi» på.</p>
      <p><code>None</code> kan du ikke regne med:</p>
      <KodeMedUtskrift kode={PROGRAM.skriverFeil} />

      <Tabell
        kolonner={["", <code>return x ** 2</code>, <code>print(x ** 2)</code>]}
        rader={[
          ["Hvem får svaret?", "koden som kalte", "brukeren på skjermen"],
          ["Kan svaret lagres?", "ja", "nei, du får None"],
          ["Avslutter funksjonen?", "ja, med en gang", "nei"],
        ]}
      />
      <Husk>Står det «returner» i oppgaven, skal du bruke <code>return</code>. En funksjon som bare skriver ut svaret, gir <code>None</code>.</Husk>

      <h3>Den som kaller, bestemmer hva som skal vises</h3>
      <KodeMedUtskrift kode={PROGRAM.svarBorte} />
      <p>Funksjonen gjorde jobben, men ingen tok imot svaret. Skriv <code>print(kvadrat(4))</code> eller lagre det i en variabel. En funksjon som returnerer, kan brukes i et regnestykke, i en f-streng eller i en annen funksjon. Derfor bør funksjoner som regner, returnere.</p>
      <p>Noen funksjoner har som oppgave å vise noe. Da er det riktig å bruke <code>print</code> inni dem, og de trenger ingen <code>return</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.skalSkrive} />

      <h3><code>return</code> avslutter funksjonen</h3>
      <KodeMedUtskrift kode={PROGRAM.etterReturn} />
      <p>Linje 3 blir aldri kjørt. Når Python når <code>return</code>, forlater den funksjonen med en gang.</p>
      <VanligFeil><code>print(f(4))</code> der <code>f</code> selv skriver ut, gir to utskrifter: først den inni funksjonen, og så <code>None</code>.</VanligFeil>

      <ProvSelv svar={<>
        <Sporing kode={PROGRAM.prov7} />
        <p>Hvert kall skriver ut en linje <i>før</i> svaret kommer tilbake. På linje 7 må <code>f(a)</code> bli ferdig før den ytterste <code>print</code> har noe å vise.</p>
      </>}>
        <p>Hvor mange linjer skrives ut, og i hvilken rekkefølge?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
      <LectureFold title="Forklar funksjonen med en dokstreng" tag="Kan slå opp" ownTag>
        <p>En tekst med tre anførselstegn på første linje i en funksjon kalles en <b>dokstreng</b>. Den forklarer hva funksjonen gjør, og endrer ikke hvordan den kjører. I eksamensoppgaver står ofte kravene til funksjonen der.</p>
      </LectureFold>
    </div>
  );
}
