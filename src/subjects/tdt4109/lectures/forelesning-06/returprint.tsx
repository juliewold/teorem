import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Forutsi } from "../shared/aktiv";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 6.3: forskjellen på å returnere og å skrive ut.
export function TemaReturnPrint() {
  return (
    <div className="itgk-tema">
      <p><code>return</code> gir en verdi tilbake til koden som kalte funksjonen. <code>print</code> viser noe på skjermen. Her returnerer funksjonen:</p>
      <Sporing kode={PROGRAM.returnerer} />
      <p>Svaret 16 kommer ut av funksjonen, lagres i <code>svar</code> og kan brukes videre. Nå bytter vi ut <code>return</code> med <code>print</code>:</p>
      <Sporing kode={PROGRAM.skriver} />
      <p>16 kommer på skjermen, men det kommer ikke noe <i>ut av</i> funksjonen. Da får <code>svar</code> verdien <code>None</code>. Det er Pythons måte å si «ingen verdi» på.</p>
      <p>Du kan ikke regne med <code>None</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.skriverFeil} />

      <Tabell
        kolonner={["", <code>return x ** 2</code>, <code>print(x ** 2)</code>]}
        rader={[
          ["Hvem får svaret?", "koden som kalte", "brukeren på skjermen"],
          ["Kan svaret lagres?", "ja", "nei, du får None"],
          ["Avslutter funksjonen?", "ja, med en gang", "nei"],
        ]}
      />
      <Husk>Skal funksjonen gi en verdi tilbake til koden som kaller, bruker du <code>return</code>. En funksjon som bare skriver ut svaret, gir <code>None</code>.</Husk>

      <h3>Hvem skal bestemme teksten?</h3>
      <p>Funksjonen <code>snitt</code> regner ut et gjennomsnitt. To steder i programmet trenger svaret, men med ulik tekst:</p>
      <KodeMedUtskrift kode={PROGRAM.snittRetur} />
      <p>Funksjonen vet ikke om svaret skal være en måling eller en prognose. Hvert kall bestemmer teksten. Hadde <code>snitt</code> skrevet ut svaret selv, måtte den ha én fast tekst for alle kallene.</p>
      <p>Derfor bør funksjoner som regner, returnere. Noen funksjoner har som oppgave å vise noe, og da er det riktig å bruke <code>print</code> inni dem:</p>
      <KodeMedUtskrift kode={PROGRAM.skalSkrive} />

      <h3><code>return</code> avslutter funksjonen</h3>
      <KodeMedUtskrift kode={PROGRAM.etterReturn} />
      <p>Linje 3 blir aldri kjørt. Når Python når <code>return</code>, forlater den funksjonen med en gang.</p>
      <VanligFeil><code>print(f(4))</code> der <code>f</code> selv skriver ut, gir to utskrifter: først den inni funksjonen, og så <code>None</code>.</VanligFeil>

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hvor mange linjer skrives ut, og i hvilken rekkefølge?"
        kode={PROGRAM.prov7}
        valg={[
          { linjer: ["f 1", "a 2", "f 2", "3"], forklaring: <>Hvert kall skriver ut en linje <i>før</i> svaret kommer tilbake. <code>f(a)</code> på linje 7 må bli ferdig før den ytterste <code>print</code> har noe å vise.</> },
          { linjer: ["f 1", "a 2", "3"], forklaring: <>Linje 7 kaller <code>f(a)</code>, og den kallet skriver ut <code>f 2</code> før det gir svar. Den linjen mangler her.</> },
          { linjer: ["a 2", "f 2", "3"], forklaring: <>Linje 5 kaller <code>f(1)</code>, og den skriver ut <code>f 1</code> før <code>a</code> får verdien 2. Den linjen mangler her.</> },
          { linjer: ["f 1", "f 2", "a 2", "3"], forklaring: <>Linjene skrives ut i den rekkefølgen de kjøres. <code>print("a", a)</code> står før <code>print(f(a))</code>, så «a 2» kommer før «f 2».</> },
        ]}
      />
      <LectureFold title="Forklar funksjonen med en dokstreng" tag="Grunnforståelse" ownTag>
        <p>En tekst med tre anførselstegn på første linje i en funksjon kalles en <b>dokstreng</b>. Den forklarer hva funksjonen gjør, og endrer ikke hvordan den kjører.</p>
      </LectureFold>
    </div>
  );
}
