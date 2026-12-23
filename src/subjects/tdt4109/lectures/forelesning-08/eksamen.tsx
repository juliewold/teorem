import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, FILER, PROGRAM, TESTER } from "./eksempler";

// Tema 8.14: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Skriv ned om hvert navn er en liste eller en array før du begynner. Tegn rutenettet med numre når det er to dimensjoner.</p>

      <h3>Oppgave 1: Liste eller array?</h3>
      <Kode kode={"a = [1, 2, 3]\nb = np.array([1, 2, 3])"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.operatorer} med="a = [1, 2, 3]; b = np.array([1, 2, 3])" valg={["[1, 2, 3, 1, 2, 3]", "array([2, 4, 6])", "array([0, 1, 2])", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som oppgaven om operatorer på lister og arrays høsten 2025 og i august 2026, som ga 4,8 %. Uttrykkene er våre egne.</p>

      <h3>Oppgave 2: Rader og kolonner</h3>
      <Kode kode={"m = np.array([[4, 7, 2],\n              [5, 1, 8]])"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.indekser} med="m = np.array([[4, 7, 2], [5, 1, 8]])" valg={["array([5, 1, 8])", "array([7, 1])", "array([7, 2])", "5", "7", "Error"]} />

      <h3>Oppgave 3: Form</h3>
      <Kode kode={PROGRAM.former} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.former} />
        <p><code>c</code> er en liste, så <code>append</code> virker. Den får fire rader. <code>b</code> er uendret. Til slutt er <code>c[2][0]</code> lik 5 og <code>c[3][1]</code> lik 8.</p>
      </>}>
        <p>Hva skrives ut? Ville <code>b.append([7, 8])</code> ha virket?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som oppgaven om <code>reshape</code>, <code>resize</code> og <code>tolist</code> høsten 2025. Koden er vår egen.</p>

      <h3>Oppgave 4: Data fra fil</h3>
      <p>Filen <code>tall.txt</code> inneholder:</p>
      <pre className="itgk-fil">{Object.values(FILER.lesFil ?? {})[0].trimEnd()}</pre>
      <Kode kode={PROGRAM.lesFil} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.lesFil} filer={FILER.lesFil} />
        <p>Snittet i rad 0 er 5, og i rad 1 er det 4. Tallene under snittet blir 0. Snittet regnes ut før den indre løkken, så det endrer seg ikke underveis.</p>
      </>}>
        <p>Hvordan ser <code>data</code> ut når programmet er ferdig?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som oppgaven der en løkke endrer data fra <code>loadtxt</code>, høsten 2025 og i august 2026. Den ga 4,8 %. Koden er vår egen.</p>

      <h3>Oppgave 5: Hvilket forslag er riktig?</h3>
      <p><code>har_kolonne(m, verdi)</code> skal gi <code>True</code> når minst én hel <i>kolonne</i> bare inneholder <code>verdi</code>.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.kol1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.kol2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.kol3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.kol4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> krever at <i>hele rutenettet</i> er lik verdien.</p>
        <Testtabell kode={PROGRAM.kol1} tester={TESTER.kolonne} />
        <p><b>Forslag 2</b> er riktig. Kolonnene ligger ytterst, og <code>lik</code> starter på nytt for hver kolonne.</p>
        <Testtabell kode={PROGRAM.kol2} tester={TESTER.kolonne} />
        <p><b>Forslag 3</b> leter etter en hel <i>rad</i>.</p>
        <Testtabell kode={PROGRAM.kol3} tester={TESTER.kolonne} />
        <p><b>Forslag 4</b> setter <code>lik</code> til <code>True</code> bare én gang. Er den første kolonnen feil, får ingen av de andre en sjanse.</p>
        <Testtabell kode={PROGRAM.kol4} tester={TESTER.kolonne} />
        <Rutenett navn="m" uttrykk="np.array([[1, 0], [0, 0]])" valg={["m[:, 1]"]} utenSvar />
      </>}>
        <p>Se på to ting: Hvilken løkke står ytterst, og hvor settes <code>lik = True</code>?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som «2D-søk» høsten 2025 og i august 2026, som ga 4 %. Koden er vår egen.</p>

      <h3>Oppgave 6: Speil et bilde</h3>
      <p>Et bilde er en liste med rader. Skriv <code>speil(m)</code>, som gir et <i>nytt</i> rutenett der hver rad er snudd. Originalen skal ikke endres.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.speil} />
        <Testtabell kode={PROGRAM.speil} tester={TESTER.speil} />
        <p><code>rad[::-1]</code> gir en ny liste. <code>rad.reverse()</code> hadde endret originalen og gitt <code>None</code>.</p>
      </>}>
        <p>Trenger du to løkker?</p>
      </ProvSelv>

      <h3>Oppgave 7: Den beste dagen</h3>
      <p><code>salg</code> har én rad per butikk og én kolonne per dag. Skriv <code>beste_dag(salg)</code>, som gir nummeret på dagen med høyest samlet salg. Er to dager like, velges den første. Tallene kan være negative.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.beste} />
        <Testtabell kode={PROGRAM.beste} tester={TESTER.beste} />
        <p><code>k == 0</code> gjør at den første dagen alltid blir det første svaret. Uten den ville startverdien 0 vært høyere enn alle negative summer. <code>&gt;</code> og ikke <code>&gt;=</code> gjør at den første dagen vinner når to er like.</p>
      </>}>
        <p>Du trenger ett svar per dag. Hvilken løkke skal stå ytterst?</p>
      </ProvSelv>
      <Husk>Tre spørsmål til hver oppgave: Liste eller array? Rad eller kolonne? Gir metoden et svar, eller endrer den dataene?</Husk>
    </div>
  );
}
