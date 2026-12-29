import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Foresporsel } from "../shared/nett";
import { PROGRAM, TJENER } from "./eksempler";
import { Kjor } from "./kjor";

const TOPPEN = "https://hytter.example/api/hytter/2";

const EKTE = `import requests

adresse = "https://jsonplaceholder.typicode.com/todos/1"
svar = requests.get(adresse, timeout=5)
print(svar.status_code)
print(svar.text)
data = svar.json()
print(data["title"])`;

// Tema 11.12: requests.get, statuskode, tekst og JSON.
export function TemaRequests() {
  return (
    <div className="itgk-tema">
      <p>Værvarsel, bussavganger og valutakurser ligger ikke i en fil hos deg. De ligger på en maskin et annet sted, en <b>tjener</b>. Når du åpner en nettside, spør nettleseren tjeneren om innholdet. Med biblioteket <code>requests</code> kan et Python-program gjøre det samme.</p>
      <p>Tenk deg en turistforening som har data om hyttene sine på nettet. Programmet ditt spør om hytte nummer 2:</p>
      <Kjor navn="hent" />
      <Foresporsel adresse={TOPPEN} svar={TJENER[TOPPEN]} />
      <p>Linje 3 gjør hele jobben: Den sender en <b>forespørsel</b>, venter, og gir deg <b>svaret</b>. GET er navnet på en forespørsel som bare henter noe. Svaret er ett objekt med flere deler:</p>
      <Tabell
        kolonner={["Skriv", "Gir", "Type"]}
        rader={[
          [<code>svar.status_code</code>, "et tall som sier om det gikk bra. 200 betyr ja", "int"],
          [<code>svar.text</code>, "innholdet, nøyaktig slik det kom", "str"],
          [<code>svar.json()</code>, "innholdet gjort om fra JSON til Python-data", "dict eller list, som regel"],
          [<code>svar.url</code>, "adressen det ble spurt etter", "str"],
        ]}
      />
      <p>Bare <code>json()</code> har parenteser. Den gjør en jobb. De andre er ferdige verdier som ligger i svaret.</p>

      <h3>Teksten må tolkes</h3>
      <p>Innholdet ser ut som en ordbok, men det som sendes over nettet, er tekst. Derfor kan du ikke slå opp i det:</p>
      <Kjor navn="textIndeks" />
      <p>Teksten er JSON, og den kan du allerede lese fra tema 11.10. <code>svar.json()</code> gjør det for deg:</p>
      <Kjor navn="tolk" />
      <p>Det er akkurat det samme som <code>json.loads(svar.text)</code>:</p>
      <Kjor navn="loads" />
      <p>Dataene ligger heller ikke direkte i svaret. Du må gjennom <code>json()</code> først:</p>
      <Kjor navn="glemtJson" />

      <h3>Ikke alt er JSON</h3>
      <p>Adressen kan også gå til en vanlig tekstfil. Da bruker du <code>text</code>, og kan lagre innholdet i en egen fil:</p>
      <Kjor navn="lagre" />
      <p>Her møtes de to delene av forelesningen: Innholdet kommer fra nettet, men skrives med <code>open</code> og <code>write</code> som før.</p>

      <LectureFold title="Prøv på din egen maskin">
        <p><code>requests</code> følger ikke med Python. Installer det én gang, i terminalen og ikke i Python-filen:</p>
        <Kode kode="pip install requests" />
        <p>Adressene i denne forelesningen er laget for eksemplene og finnes ikke. Denne finnes, og er laget for å øve seg:</p>
        <Kode kode={EKTE} />
        <p>Får du <code>ModuleNotFoundError: No module named 'requests'</code>, er biblioteket ikke installert for den Python-versjonen du kjører.</p>
      </LectureFold>
      <VanligFeil>Å kalle din egen fil <code>requests.py</code>. Da importerer Python den i stedet for biblioteket.</VanligFeil>
      <Husk><code>text</code> er tekst. <code>json()</code> er data.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov10" />
        <p><code>tall</code> er teksten <code>"21"</code>, og den gjentas. <code>data</code> er tallet 21. JSON kan altså også være bare ett tall.</p>
      </>}>
        <p>Tjeneren svarer med teksten <code>21</code>. Hva skrives ut?</p>
        <Kode kode={PROGRAM.requestsProv10} />
      </ProvSelv>
    </div>
  );
}
