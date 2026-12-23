import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM } from "./eksempler";
import { Kjor } from "./kjor";

const SNITT = PROGRAM.prov13.split("\n\n")[0];

// Tema 10.13: et helt program fra nettet til en fil.
export function TemaApiTilFil() {
  return (
    <div className="itgk-tema">
      <p>Nå settes alt sammen. Oppgaven er:</p>
      <p><i>Hent hyttene i Troms. Lagre navn og antall senger for dem med minst 20 senger i en CSV-fil. Programmet skal ikke krasje om nettet er borte.</i></p>
      <p>Det er tre jobber, og de blir tre funksjoner:</p>
      <Tabell
        kolonner={["Funksjon", "Inn", "Ut"]}
        rader={[
          [<code>hent_hytter</code>, "fylke", "liste med ordbøker, eller None"],
          [<code>plukk_ut</code>, "listen og et minstetall", "ny liste med bare det som trengs"],
          [<code>skriv_csv</code>, "filnavn og listen", "ingenting, den skriver filen"],
        ]}
      />
      <Kjor navn="hele" />
      <p>Les hovedprogrammet nederst først, fra linje 25. Det sier hva som skjer, uten detaljer. Så kan du lese funksjonene én for én.</p>

      <h3>Hvorfor tre funksjoner?</h3>
      <p>Bare <code>hent_hytter</code> vet noe om nettet. Derfor kan du prøve <code>plukk_ut</code> med en liste du skriver selv, uten å være på nett. Endrer turistforeningen adressen, retter du ett sted.</p>
      <p><code>plukk_ut</code> lager <i>nye</i> ordbøker med to nøkler. Svar fra nettet har ofte mange nøkler du ikke trenger, og da er dataene dine enklere å bruke videre.</p>

      <h3>Når en nøkkel mangler</h3>
      <p>Data fra andre er sjelden helt like. Mangler noen hytter telefonnummer, bruker du <code>get</code> med en reserveverdi:</p>
      <Kjor navn="manglerNokkel" />
      <VanligFeil>Å gå i løkke over svaret uten å sjekke. Er det <code>None</code>, får du TypeError: <code>'NoneType' object is not iterable</code>.</VanligFeil>
      <Husk>Hold nettet i én funksjon. Alt annet jobber med vanlige lister og ordbøker.</Husk>

      <ProvSelv svar={<>
        <Kode kode={SNITT} />
        <Testtabell kode={SNITT} tester={[['snitt_senger([{"navn": "Bjørkebu", "senger": 12}, {"navn": "Toppen", "senger": 24}])', "18.0"], ["snitt_senger([])", "None"], ["snitt_senger(None)", "None"]]} />
        <p>Den første linjen tar begge spesialtilfellene. Rekkefølgen betyr noe: <code>len(None)</code> er en feil, men <code>or</code> stopper før den når <code>hytter is None</code> er sant.</p>
      </>}>
        <p>Skriv <code>snitt_senger(hytter)</code>, som gir gjennomsnittlig antall senger. Den skal gi <code>None</code> når listen er tom, og når <code>hytter</code> er <code>None</code> fordi hentingen gikk galt.</p>
      </ProvSelv>
    </div>
  );
}
