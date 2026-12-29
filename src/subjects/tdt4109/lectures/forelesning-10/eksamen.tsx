import { ProvSelv } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Kodesporing } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, PROGRAM, TESTER } from "./eksempler";

// Tema 10.10: oppgaver med ordbøker.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Ordbøker kommer både i korte oppgaver og som datastruktur i den lange delen.</p>

      <h3>Oppgave 1: Oppslag i en ordbok</h3>
      <Kode kode={'d = {"a": 2, "b": 7}'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.oppslag} med="d = {'a': 2, 'b': 7}" valg={["7", "2", "-1", "None", "True", "False", "['a', 'b']", "[2, 7]", "Error"]} />

      <h3>Oppgave 2: Mengder</h3>
      <Kode kode={"a = {1, 2, 3}\nb = {3, 4}"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.mengder} med="a = {1, 2, 3}; b = {3, 4}" valg={["{3}", "{1, 2}", "{1, 2, 3, 4}", "{1, 2, 4}", "2", "[3, 4]", "None", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 3: Hva gjør koden?</h3>
      <Kode kode={PROGRAM.lesKode} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.lesKode} />
        <p>Først samles alle plassene til hver bokstav. Så beholdes bokstavene som finnes mer enn én gang, med avstanden fra den første til den siste plassen.</p>
      </>}>
        <p>Skriv opp <code>d</code> etter den første løkken. Hva skrives ut?</p>
      </ProvSelv>

      <h3>Oppgave 4: Hvilket forslag er riktig?</h3>
      <p><code>slaa_sammen(a, b)</code> får to ordbøker fra vare til antall. Den skal gi en <i>ny</i> ordbok med alle varene, der antallene er lagt sammen. <code>a</code> og <code>b</code> skal ikke endres.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.vei1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.vei2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.vei3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.vei4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> endrer <code>a</code>, og verdiene fra <code>b</code> skriver over i stedet for å legges til.</p>
        <Testtabell kode={PROGRAM.vei1} tester={TESTER.slaa} />
        <p><b>Forslag 2</b> lager en kopi, men skriver også over.</p>
        <Testtabell kode={PROGRAM.vei2} tester={TESTER.slaa} />
        <p><b>Forslag 3</b> er riktig. <code>get</code> gir 0 når varen er ny.</p>
        <Testtabell kode={PROGRAM.vei3} tester={TESTER.slaa} />
        <p><b>Forslag 4</b> gir KeyError når varen bare finnes i <code>b</code>.</p>
        <Testtabell kode={PROGRAM.vei4} tester={TESTER.slaa} />
      </>}>
        <p>Prøv med en vare som finnes i begge, og en som bare finnes i <code>b</code>.</p>
      </ProvSelv>

      <h3>Oppgave 5: Nøstet ordbok</h3>
      <p>En turforening har hyttene sine i en ordbok på denne formen:</p>
      <Kode kode={'hytter = {\n    "Fossbu": {"senger": 28, "opptatt": 26, "åpen": True},\n    "Tindhaug": {"senger": 12, "opptatt": 4, "åpen": True},\n}'} />
      <p>Skriv <code>ledige(hytter, minst)</code>, som gir en liste med navnene på de åpne hyttene som har minst så mange ledige senger.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.hytter} />
        <Testtabell kode={PROGRAM.hytter} tester={TESTER.ledige} />
        <p><code>info</code> er den indre ordboken, så i løkken trengs bare ett oppslag for hvert tall.</p>
      </>}>
        <p>Hva er nøkkelen, og hva er verdien, i den ytre ordboken?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

    </div>
  );
}
