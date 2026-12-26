import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { HENT_NAVN } from "./oppgaver";
import { Kjor } from "./kjor";

// Tema 10.12: statuskoder, unntak fra requests og en trygg funksjon.
export function TemaNettfeil() {
  return (
    <div className="itgk-tema">
      <p>En fil på din egen maskin er der den pleier. Nettet kan svikte på mange måter, og de merkes ikke likt. Den første gir <b>ingen feilmelding</b> der den oppstår. Det finnes ingen hytte 99:</p>
      <Kjor navn="ikkeFunnet" />
      <p><code>requests.get</code> gikk bra. Programmet fikk jo et svar, og svaret var «finnes ikke». Feilen kommer først på linje 7, når du leter etter et navn som ikke er der. Derfor må du sjekke statuskoden selv:</p>
      <Kjor navn="sjekk" />
      <Tabell
        kolonner={["Kode", "Betyr", "Hvem må gjøre noe?"]}
        rader={[
          ["200", "alt i orden", "ingen"],
          ["400", "forespørselen er feil, for eksempel et ugyldig valg", "du"],
          ["401 og 403", "du har ikke tilgang", "du"],
          ["404", "adressen finnes ikke", "du"],
          ["500", "noe gikk galt hos tjeneren", "de som eier tjeneren"],
        ]}
      />
      <p>Det første sifferet sier det meste: <b>2</b> er i orden, <b>4</b> er feil hos deg, og <b>5</b> er feil hos dem.</p>

      <h3>Når det ikke kommer noe svar</h3>
      <p>Er nettet borte, finnes det ikke noe svar å sjekke. Da får du et unntak:</p>
      <Kjor navn="ikkeKontakt" />
      <p>En tjener kan også bruke svært lang tid. Uten <code>timeout</code> kan programmet bli stående og vente for alltid. <code>timeout=5</code> gir opp etter fem sekunder uten svar:</p>
      <Kjor navn="timeout" />
      <p>Unntakene ligger i <code>requests.exceptions</code>. <code>RequestException</code> dekker alle sammen, så den er nok når du vil behandle dem likt.</p>

      <h3>Når svaret ikke er JSON</h3>
      <p>Spør du feil adresse, kan du få en nettside i stedet for data. Statusen er 200, men <code>json()</code> kan ikke lese den:</p>
      <Kjor navn="ikkeJson" />
      <p>JSONDecodeError er en slags ValueError, så <code>except ValueError</code> fanger den.</p>

      <h3>Hent, sjekk, tolk, bruk</h3>
      <p>Tre ting kan altså svikte, og de sjekkes hver for seg:</p>
      <Tabell
        kolonner={["Steg", "Kode", "Hvis det svikter"]}
        rader={[
          ["1. Hent", <code>requests.get(…, timeout=5)</code>, "unntak: RequestException"],
          ["2. Sjekk", <code>svar.status_code == 200</code>, "ingen feilmelding, bare en annen kode"],
          ["3. Tolk", <code>svar.json()</code>, "unntak: ValueError"],
          ["4. Bruk", <code>data["navn"]</code>, "KeyError når nøkkelen mangler"],
        ]}
      />
      <p>Skriv de tre første én gang, i en funksjon. Den gir dataene, eller <code>None</code> når noe gikk galt:</p>
      <Kjor navn="hentFunksjon" />
      <p>Resten av programmet trenger ikke vite noe om nettet. Det kaller funksjonen og spør <code>if data is None</code>.</p>
      <p>Skill mellom <code>None</code> og en tom liste. En tom liste er et gyldig svar som sier at ingenting passet:</p>
      <Kjor navn="tomListe" />
      <h3>Samme tre slags feil i fil og på nett</h3>
      <p>Fil og nett kan gi de samme slagene feil. Forskjellen er hvordan de meldes. En fil som mangler gir et unntak. Et nett som sier nei gir en statuskode, og et unntak bare når det ikke kommer noe svar:</p>
      <Tabell
        kolonner={["Kilde", "Mangler", "Innholdet er feil", "Svarer ikke"]}
        rader={[
          ["Fil", "FileNotFoundError", "ValueError eller IndexError på en linje", "ikke aktuelt"],
          ["Nett", "404, uten unntak: sjekk status_code", "json() gir ValueError", "RequestException"],
        ]}
      />
      <VanligFeil>Å tro at <code>try</code> fanger 404. En statuskode er bare et tall i svaret. Sjekk den med <code>if</code>.</VanligFeil>
      <Husk>Ikke noe svar: unntak. Dårlig svar: statuskode.</Husk>

      <KodeOppgave oppgave={HENT_NAVN} />

      <ProvSelv svar={<>
        <Kjor navn="prov12" />
        <p>Den andre adressen finnes ikke. Koden 404 skrives ut, og så feiler oppslaget i svaret: A. Den tredje svarer ikke i tide: B, og ingen statuskode.</p>
      </>}>
        <p><code>/hytter/2</code> finnes, <code>/hytter/99</code> gir 404, og <code>/treg</code> svarer aldri. Hvilke linjer skrives ut?</p>
        <Kode kode={PROGRAM.prov12} />
      </ProvSelv>
    </div>
  );
}
