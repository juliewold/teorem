import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Tegnrekke } from "../shared/valg";
import { PROGRAM } from "./eksempler";
import { Fil, Kjor } from "./kjor";

// Tema 10.2: les en fil linje for linje.
export function TemaLinjer() {
  return (
    <div className="itgk-tema">
      <p>De fleste filer har én opplysning per linje. Filen <code>navn.txt</code> har tre:</p>
      <Fil navn="forLinje" />
      <p>En <code>for</code>-løkke over filen gir én linje i hver runde:</p>
      <Kjor navn="forLinje" />
      <p>Hvor kommer de tomme linjene fra? Hver linje i filen slutter med et linjeskift, <code>\n</code>. Det er med i teksten, og <code>print</code> legger til ett til. Da blir det to.</p>
      <p>Den første linjen er altså fire tegn, ikke tre. Det siste er linjeskiftet:</p>
      <Tegnrekke tekst="Ada⏎" />

      <h3>Fjern linjeskiftet med <code>strip</code></h3>
      <Kjor navn="forStrip" />
      <p>Linjeskiftet gir også feil svar når du sammenligner, og da uten feilmelding:</p>
      <Kjor navn="sammenlign" />
      <p>Gjør det derfor til en vane: Det første du gjør med en linje, er <code>linje.strip()</code>.</p>

      <h3>Alle linjene i en liste</h3>
      <p>Trenger du plassnummeret til en linje, eller antall linjer, er <code>readlines()</code> best:</p>
      <Kjor navn="readlines" />

      <h3>Én linje om gangen</h3>
      <p><code>readline()</code> uten s leser bare neste linje. Python husker hvor langt du er kommet i filen:</p>
      <Kjor navn="readline" />
      <p>Derfor kan du hoppe over den første linjen før løkken:</p>
      <Kjor navn="hoppForste" />
      <p>Og derfor er det ingenting igjen når du leser filen en gang til:</p>
      <Kjor navn="toGanger" />
      <Tabell
        kolonner={["Skrivemåte", "Gir", "Bruk den når"]}
        rader={[
          [<code>fil.read()</code>, "én tekst", "du trenger hele innholdet"],
          [<code>for linje in fil:</code>, "én tekst per runde", "hver linje skal behandles"],
          [<code>fil.readlines()</code>, "en liste med tekster", "du trenger linje nummer i"],
          [<code>fil.readline()</code>, "neste linje", "den første linjen er spesiell"],
        ]}
      />
      <VanligFeil>Å blande <code>readline</code> og <code>readlines</code>. <code>for x in fil.readline()</code> går gjennom <i>tegnene</i> i den første linjen.</VanligFeil>
      <Husk>Linjen har med seg <code>\n</code>. Start med <code>strip()</code>.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov2" />
        <p>Den første linjen er lest før løkken. Lengdene er med linjeskift: <code>bil\n</code> er 4, <code>buss\n</code> er 5, <code>tre\n</code> er 4 og <code>trikk\n</code> er 6. To av dem er over 4.</p>
      </>}>
        <p>Filen <code>ord.txt</code> inneholder:</p>
        <Fil navn="prov2" />
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
