import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, FILER_JSON, PROGRAM, SUMFIL, TESTER } from "./eksempler";
import { Fil, Kjor } from "./kjor";

// Tema 11.16: oppgaver med filer og unntak.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Filer og unntak kommer ofte sammen: en funksjon leser en fil, og du skal si hva ulike kall gir. I den lange delen er lesing av en fil gjerne den siste funksjonen. <code>requests</code> og JSON er nytt i pensum i 2026.</p>

      <h3>Oppgave 1: Deler av en linje</h3>
      <Kode kode={"linje = '12;Ada;7.5\\n'"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.linje} med="linje = '12;Ada;7.5\n'" valg={["'12'", "12", "'Ada'", "'7.5'", "'7.5\\n'", "'\\n'", "Error"]} />

      <h3>Oppgave 2: Svaret fra en tjener</h3>
      <p><code>json</code> er importert, og <code>tekst</code> er det samme som <code>svar.text</code>:</p>
      <Kode kode={'tekst = \'{"id": 4, "navn": ["Bu", "Li"]}\''} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.svar} med="tekst = json.dumps({'id': 4, 'navn': ['Bu', 'Li']})" valg={["4", "2", "'Bu'", "'{'", "'id'", "None", "Error"]} />

      <h3>Oppgave 3: Hva gir hvert kall?</h3>
      <p>Filen <code>bygg.csv</code> inneholder:</p>
      <Fil navn="kolonne" />
      <Kode kode={PROGRAM.kolonne} />
      <ProvSelv svar={<>
        <Kjor navn="kolonne" />
        <p>Kolonne 3 finnes ikke, så det blir IndexError. <code>"nord"</code> med liten n er ikke lik noen av navnene, og løkken går til enden. For Øst står det «to», som <code>int</code> ikke kan lese. Det siste filnavnet mangler <code>.csv</code>.</p>
      </>}>
        <p>Hvilke seks linjer skrives ut?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 4: Hva er funksjonen til?</h3>
      <Kode kode={PROGRAM.hvaGjor} />
      <ProvSelv svar={<>
        <Kjor navn="hvaGjor" />
        <p>Den gjør teksten om til et tall når det går, og lar den ellers være. Da kan du lese en linje der noen deler er tall og andre er tekst, uten å vite hvilke på forhånd.</p>
      </>}>
        <p>Forklar med én setning. Hva skrives ut?</p>
      </ProvSelv>

      <h3>Oppgave 5: Hvilket forslag er riktig?</h3>
      <p><code>summer(filnavn)</code> skal legge sammen alle heltallene i filen, og hoppe over linjer som ikke er heltall. Filen <code>sum.txt</code> inneholder <code>4</code>, <code>x</code> og <code>6</code> på hver sin linje.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.forslag1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.forslag2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.forslag3} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> returnerer ved den første dårlige linjen:</p>
        <Testtabell kode={PROGRAM.forslag1} tester={TESTER.summer} filer={SUMFIL} />
        <p><b>Forslag 2</b> har <code>try</code> utenfor løkken, så løkken avbrytes:</p>
        <Testtabell kode={PROGRAM.forslag2} tester={TESTER.summer} filer={SUMFIL} />
        <p><b>Forslag 3</b> er riktig:</p>
        <Testtabell kode={PROGRAM.forslag3} tester={TESTER.summer} filer={SUMFIL} />
      </>}>
        <p>Følg hvert forslag til linjen med <code>x</code>. Hva skjer med 6?</p>
      </ProvSelv>

      <h3>Oppgave 6: Meld fra og les fil</h3>
      <p>Et bibliotek har antall ledige eksemplarer i ordboken <code>boker</code>, og en liste <code>laan</code> med tupler <code>(navn, tittel)</code>.</p>
      <ol>
        <li>Skriv <code>laan_ut(boker, laan, tittel, navn)</code>. Finnes ikke tittelen, skal den gi ValueError. Er det ingen ledige, skal den gi RuntimeError. Ellers skal lånet registreres, og antallet minke med 1.</li>
        <li>Skriv <code>les_laan(filnavn, boker)</code>. Hver linje i filen har navn og tittel med komma mellom. Funksjonen skal registrere alle lånene som er mulige, hoppe over resten, og returnere listen med lån.</li>
      </ol>
      <p>Filen <code>laan.csv</code>:</p>
      <Fil navn="utlaan" />
      <ProvSelv svar={<>
        <Kjor navn="utlaan" />
        <p>Del 2 bruker funksjonen fra del 1, og trenger derfor ikke sjekke tittelen eller antallet selv. Bo får ikke Fjord, for Ada tok den siste. Skog finnes ikke. Den tomme linjen har bare én del og hoppes over.</p>
      </>}>
        <p>Hvilke sjekker hører hjemme i del 1, og hvilke i del 2?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 7: Finn feilene</h3>
      <p><code>sengeplasser(nummer)</code> får et heltall og skal gi antall senger på hytta, eller <code>None</code> når hytta ikke finnes.</p>
      <Kode kode={PROGRAM.feilNett} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Linje", "Feil", "Retting"]}
          rader={[
            ["4", "tekst + heltall gir TypeError", "f-streng"],
            ["mangler", "statuskoden sjekkes ikke", <code>if svar.status_code != 200:</code>],
            ["5", "text er tekst, ikke data", <code>svar.json()</code>],
          ]}
        />
        <Kjor navn="riktigNett" />
      </>}>
        <p>Det er tre feil. Gå gjennom stegene: hent, sjekk, tolk, bruk.</p>
      </ProvSelv>

      <h3>Oppgave 8: Statuskoden</h3>
      <p>Hytte 7 finnes ikke. Tjeneren svarer med koden 404 og teksten <code>{'{"feil": "Finnes ikke"}'}</code>.</p>
      <Kode kode={PROGRAM.statuser} />
      <ProvSelv svar={<>
        <Kjor navn="statuser" />
        <p>Statuskoden er et heltall, så den er aldri lik en tekst. <code>json()</code> virker fint, for svaret er gyldig JSON. Men det er ikke en hytte.</p>
      </>}>
        <p>Hva skrives ut? Stopper programmet?</p>
      </ProvSelv>
      <Husk>Ved oppgaver med filer: Skriv opp hva <code>split</code> gir for hver linje før du følger koden.</Husk>
      <h3>Oppgave 9: Fra JSON-fil til JSON-fil</h3>
      <p>Filen <code>studenter.json</code> inneholder:</p>
      <pre className="itgk-fil">{Object.values(FILER_JSON.karakterer ?? {})[0]}</pre>
      <p>Skriv <code>per_fag(filnavn)</code>, som leser filen og gir en ordbok fra fag til en liste med karakterene i faget. Skriv resultatet til <code>fag.json</code>.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.karakterer} filer={FILER_JSON.karakterer} />
        <p>Den ytre løkken går gjennom studentene, som er en liste. Den indre går gjennom fagene til én student, som er en ordbok. Resten er grupperingen fra tema 10.6 i forelesning 10.</p>
      </>}>
        <p>Tegn strukturen først: Hva er ytterst, og hvilke nøkler finnes på hvert nivå?</p>
      </ProvSelv>

      <h3>Oppgave 10: Finn feilene</h3>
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
        <KodeMedUtskrift kode={PROGRAM.riktigJson} filer={FILER_JSON.riktigJson} />
      </>}>
        <p>Det er fem feil. Gå gjennom stegene: les, endre, skriv.</p>
      </ProvSelv>
      <Husk>Tegn dataene før du skriver kode. Skriv «liste» eller «ordbok» ved hvert nivå.</Husk>
    </div>
  );
}
