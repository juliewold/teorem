import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, FILER, PROGRAM, TESTER } from "./eksempler";

const fil = (navn: keyof typeof FILER) => Object.values(FILER[navn] ?? {})[0];

// Tema 9.12: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Ordbøker kommer både i korte oppgaver og som datastruktur i den lange delen. JSON er nytt i pensum i 2026, så de eldre eksamenene har få slike oppgaver. Tren derfor ekstra på oppgave 3, 7 og 8.</p>

      <h3>Oppgave 1: Oppslag i en ordbok</h3>
      <Kode kode={'d = {"a": 2, "b": 7}'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.oppslag} med="d = {'a': 2, 'b': 7}" valg={["7", "2", "-1", "None", "True", "False", "['a', 'b']", "[2, 7]", "Error"]} />

      <h3>Oppgave 2: Mengder</h3>
      <Kode kode={"a = {1, 2, 3}\nb = {3, 4}"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.mengder} med="a = {1, 2, 3}; b = {3, 4}" valg={["{3}", "{1, 2}", "{1, 2, 3, 4}", "{1, 2, 4}", "2", "[3, 4]", "None", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som oppgavene om mengder og ordbøker høsten 2023, høsten 2025 og august 2026. Uttrykkene er våre egne.</p>

      <h3>Oppgave 3: Hvilken type gir uttrykket?</h3>
      <p><code>json</code> er importert.</p>
      <Kryssoppgave svar="type" uttrykk={EKSAMEN.json} valg={["str", "int", "bool", "list", "dict", "Error"]} />

      <h3>Oppgave 4: Hva gjør koden?</h3>
      <Kode kode={PROGRAM.lesKode} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.lesKode} />
        <p>Først samles alle plassene til hver bokstav. Så beholdes bokstavene som finnes mer enn én gang, med avstanden fra den første til den siste plassen.</p>
      </>}>
        <p>Skriv opp <code>d</code> etter den første løkken. Hva skrives ut?</p>
      </ProvSelv>

      <h3>Oppgave 5: Hvilket forslag er riktig?</h3>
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

      <h3>Oppgave 6: Nøstet ordbok</h3>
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
      <p className="itgk-merk">Nøstede ordbøker var datastrukturen i den lange delen høsten 2025. Dataene og koden er våre egne.</p>

      <h3>Oppgave 7: Fra JSON-fil til JSON-fil</h3>
      <p>Filen <code>studenter.json</code> inneholder:</p>
      <pre className="itgk-fil">{fil("karakterer")}</pre>
      <p>Skriv <code>per_fag(filnavn)</code>, som leser filen og gir en ordbok fra fag til en liste med karakterene i faget. Skriv resultatet til <code>fag.json</code>.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.karakterer} filer={FILER.karakterer} />
        <p>Den ytre løkken går gjennom studentene, som er en liste. Den indre går gjennom fagene til én student, som er en ordbok. Resten er grupperingen fra tema 9.6.</p>
      </>}>
        <p>Tegn strukturen først: Hva er ytterst, og hvilke nøkler finnes på hvert nivå?</p>
      </ProvSelv>

      <h3>Oppgave 8: Finn feilene</h3>
      <p><code>oek(filnavn, vare)</code> skal øke antallet av varen med 1 i en JSON-fil. Er varen ny, skal antallet bli 1.</p>
      <Kode kode={PROGRAM.feilJson} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Linje", "Feil", "Retting"]}
          rader={[
            ["Øverst", "Biblioteket er ikke importert", <code>import json</code>],
            ["3", "loads leser en tekst, ikke en fil", <code>json.load(fil)</code>],
            ["4", "KeyError når varen er ny", <code>lager.get(vare, 0) + 1</code>],
            ["5", "Filen er åpnet for lesing", <code>open(filnavn, "w")</code>],
            ["6", "Dataene skal stå først, så filen", <code>json.dump(lager, fil)</code>],
          ]}
        />
        <KodeMedUtskrift kode={PROGRAM.riktigJson} filer={FILER.riktigJson} />
      </>}>
        <p>Det er fem feil. Gå gjennom stegene: les, endre, skriv.</p>
      </ProvSelv>
      <Husk>Tegn dataene før du skriver kode. Skriv «liste» eller «ordbok» ved hvert nivå.</Husk>
    </div>
  );
}
