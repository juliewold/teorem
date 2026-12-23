import { Husk, ProvSelv } from "../shared/innhold";
import { Kalltre, Rekursjon } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { DAL, EKSAMEN, PROGRAM, TESTER } from "./eksempler";

// Tema 11.14: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Rekursjon kommer oftest som kode du skal lese, eller som noen få linjer du skal fylle inn. Funksjon som parameter kommer som en liten funksjon du skal skrive, og testene er en liste med x-verdier.</p>

      <h3>Oppgave 1: Hva er verdien?</h3>
      <Kode kode={"def f(x):\n    return x + 2\n\ndef g(x):\n    return -x"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.funksjoner} med="f = lambda x: x + 2; g = lambda x: -x" valg={["5", "-5", "-1", "6", "2", "3", "4", "Error"]} />

      <h3>Oppgave 2: Les rekursiv kode</h3>
      <Kode kode={PROGRAM.mystisk} />
      <ProvSelv svar={<>
        <Rekursjon kode={PROGRAM.mystisk} />
        <p>Den snur teksten ved å bytte det første og det siste tegnet, og så snu det som er mellom. Grunntilfellet <code>len(s) &lt; 2</code> dekker både ett tegn og ingen.</p>
      </>}>
        <p>Lag en tabell med ett kall per linje. Hva skrives ut?</p>
      </ProvSelv>

      <h3>Oppgave 3: To kall</h3>
      <Kode kode={PROGRAM.mystiskListe} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.mystiskListe} />
        <p>Den gir annethvert element, fra plass <code>i</code>. Her blir ikke listen kortere. Det er <code>i</code> som nærmer seg slutten. I det første kallet brukes standardverdien 0.</p>
      </>}>
        <p>Hva blir mindre for hvert kall, og når stopper det? Hva skrives ut?</p>
      </ProvSelv>

      <h3>Oppgave 4: Hva mangler?</h3>
      <p><code>produkt(tall)</code> skal gange sammen tallene i en liste.</p>
      <Kode kode={PROGRAM.utenBasis} />
      <ProvSelv svar={<>
        <p>Grunntilfellet mangler. Kallet <code>produkt([2, 3, 4])</code> gir IndexError, for til slutt er listen tom, og <code>tall[0]</code> finnes ikke. Svaret for en tom liste må være 1. Med 0 ville alle produkter blitt 0.</p>
        <Rekursjon kode={PROGRAM.medBasis} />
        <KodeMedUtskrift kode={PROGRAM.medBasis} />
      </>}>
        <p>Hvilken feil gir et kall med <code>[2, 3, 4]</code>? Hvilke to linjer mangler, og hvilken verdi skal de gi?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som oppgaven om en rekursiv funksjon som stopper med feil høsten 2024. Koden er vår egen.</p>

      <h3>Oppgave 5: Skriv en rekursiv funksjon</h3>
      <p>Et palindrom er likt forfra og bakfra, som «regninger». Skriv <code>er_palindrom(tekst)</code> med rekursjon. Den skal gi True eller False. Tom tekst er et palindrom.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.palindrom} />
        <Testtabell kode={PROGRAM.palindrom} tester={TESTER.palindrom} />
        <p>To grunntilfeller: Teksten er for kort til å være feil, eller endene er ulike. Ellers avgjør det som står mellom endene.</p>
      </>}>
        <p>Hva kan du si med en gang? Hva er den mindre teksten?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som den rekursive tekstfunksjonen august 2025. Oppgaven er vår egen.</p>

      <h3>Oppgave 6: Hvilket forslag er riktig?</h3>
      <p><code>bunner(f, x_verdier)</code> skal telle hvor mange punkter som er lavere enn begge naboene. Første og siste punkt har bare én nabo og teller ikke.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.bunner1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.bunner2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.bunner3} />
      <ProvSelv svar={<>
        <p>Testene bruker <code>dal</code>, som gir verdiene 5, 2, 4, 1, 3 for x fra 0 til 4.</p>
        <p><b>Forslag 1</b> går helt til endene. Siste punkt spør etter en nabo som ikke finnes. Og <code>x_verdier[-1]</code> er ingen feil, men det <i>siste</i> punktet:</p>
        <Testtabell kode={`${DAL}\n${PROGRAM.bunner1}`} tester={TESTER.bunner} />
        <p><b>Forslag 2</b> er riktig. Det regner ut alle funksjonsverdiene først, og da er resten lett å lese:</p>
        <Testtabell kode={`${DAL}\n${PROGRAM.bunner2}`} tester={TESTER.bunner} />
        <p><b>Forslag 3</b> sammenligner x-verdiene og bruker aldri <code>f</code>:</p>
        <Testtabell kode={`${DAL}\n${PROGRAM.bunner3}`} tester={TESTER.bunner} />
      </>}>
        <p>Se på hvor løkken starter og stopper, og på hva som sammenlignes.</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som oppgavene med funksjon som parameter høsten 2025 og august 2026. Oppgaven er vår egen.</p>

      <h3>Oppgave 7: Hvor dypt?</h3>
      <Kode kode={PROGRAM.tellNostet} />
      <ProvSelv svar={<>
        <Kalltre kode={PROGRAM.tellNostet} tittel="Hvert kall gir én mer enn det dypeste kallet under seg." />
        <KodeMedUtskrift kode={PROGRAM.tellNostet} />
        <p>Den finner hvor mange nivåer med lister det er. En liste uten indre lister har dybde 1.</p>
      </>}>
        <p>Tegn kallene for den siste linjen. Hva regner funksjonen ut?</p>
      </ProvSelv>

      <h3>Oppgave 8: Resultatliste</h3>
      <p>Skriv <code>topp(resultater, n)</code>, der <code>resultater</code> er en liste med ordbøker med nøklene <code>"navn"</code> og <code>"tid"</code>. Den skal gi navnene på de <code>n</code> raskeste. Ved lik tid går navnene alfabetisk. Er det færre enn <code>n</code>, skal alle være med.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.resultat} />
        <p><code>sorted</code> lager en ny liste, så <code>loep</code> er uendret. Utdraget <code>[:n]</code> gir ingen feil når <code>n</code> er større enn lengden, så det siste kravet kommer gratis.</p>
      </>}>
        <p>Hva må <code>key</code> gi for å oppfylle begge reglene?</p>
      </ProvSelv>
      <Husk>Tegn ett kall per linje. Det tar ett minutt, og er tryggere enn å følge kallene i hodet.</Husk>
    </div>
  );
}
