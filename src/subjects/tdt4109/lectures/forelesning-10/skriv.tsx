import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { SKRIV_LOGG } from "./oppgaver";
import { Kjor } from "./kjor";

// Tema 10.4: skriv til en fil.
export function TemaSkriv() {
  return (
    <div className="itgk-tema">
      <p>For å skrive åpner du filen med <code>"w"</code>, for «write». Finnes den ikke, blir den laget:</p>
      <Kjor navn="skriv" />
      <p><code>write</code> skriver nøyaktig det du gir den. I motsetning til <code>print</code> legger den ikke til linjeskift. Glemmer du <code>\n</code>, havner alt på samme linje:</p>
      <Kjor navn="utenSkift" />

      <h3>Bare tekst kan skrives</h3>
      <Kjor navn="skrivTall" />
      <p>En f-streng løser det, og du får med skilletegn og linjeskift samtidig:</p>
      <Kjor navn="skrivTallRiktig" />
      <p>Dette er det motsatte av forrige tema. Nå kan et annet program lese filen med <code>strip</code> og <code>split(";")</code>.</p>

      <h3><code>"w"</code> sletter, <code>"a"</code> legger til</h3>
      <p>Filen <code>logg.txt</code> inneholder <code>mandag</code> fra før. Først åpnes den med <code>"a"</code>, for «append», og så med <code>"w"</code>:</p>
      <Kjor navn="modus" />
      <p>Med <code>"w"</code> forsvinner det gamle innholdet i det øyeblikket filen åpnes, også om du ikke skriver noe. Python spør ikke først.</p>
      <Tabell
        kolonner={["Modus", "Brukes til", "Finnes filen", "Finnes den ikke"]}
        rader={[
          [<><code>"r"</code> eller ingenting</>, "lese", "leses", "FileNotFoundError"],
          [<code>"w"</code>, "skrive", "innholdet slettes", "lages"],
          [<code>"a"</code>, "legge til", "beholdes", "lages"],
        ]}
      />
      <p>Er filen åpnet for lesing, kan du ikke skrive til den:</p>
      <Kjor navn="feilModus" />

      <h3>Mange linjer med <code>join</code></h3>
      <p>Du kan også samle linjene i en liste og skrive alt på én gang:</p>
      <Kjor navn="joinSkriv" />
      <p><code>join</code> setter linjeskift <i>mellom</i> linjene, så den siste får ikke noe. Ofte spiller det ingen rolle, men legger noen til mer med <code>"a"</code>, havner det på den siste linjen.</p>
      <p>Skal ordbøker eller lister lagres som de er, er <code>json.dump</code> fra forelesning 9 enklere.</p>
      <VanligFeil>Å åpne filen med <code>"w"</code> inne i en løkke. Den tømmes i hver runde, og bare det siste blir igjen. Åpne utenfor løkken, og skriv inni.</VanligFeil>
      <Husk><code>"w"</code> starter på nytt, <code>"a"</code> fortsetter. <code>\n</code> må du skrive selv.</Husk>

      <KodeOppgave oppgave={SKRIV_LOGG} />

      <ProvSelv svar={<>
        <Kjor navn="prov4" />
        <p>2 mangler linjeskift, så 3 havner rett etter. Det er to linjer i filen, ikke tre.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
      <LectureFold title="Mer om filer på funksjonsarket" tag="Kan slå opp" ownTag>
        <Tabell
          kolonner={["Kode", "Gjør"]}
          rader={[
            [<code>fil.writelines(liste)</code>, "skriver alle tekstene i listen, uten å legge til linjeskift"],
            [<code>open(navn, "r+")</code>, "åpner en fil som finnes, for både lesing og skriving"],
            [<code>fil.tell()</code>, "sier hvor langt ut i filen du er"],
            [<code>fil.seek(0)</code>, "går tilbake til starten, så filen kan leses en gang til"],
            [<code>pickle.dump(data, fil)</code>, "lagrer Python-data i et format bare Python leser. Filen må åpnes med \"wb\""],
            [<code>pickle.load(fil)</code>, "henter dataene tilbake. Filen må åpnes med \"rb\""],
          ]}
        />
      </LectureFold>
    </div>
  );
}
