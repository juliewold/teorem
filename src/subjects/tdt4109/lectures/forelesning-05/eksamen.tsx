import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";

// Tema 5.9: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Eksamen prøver om du vet hvilken variabel som er hvilken, i hvilken rekkefølge linjene kjøres, og om du kan skrive en funksjon ut fra en beskrivelse.</p>

      <h3>Oppgave 1: Hvilke verdier har variablene?</h3>
      <Kode kode={PROGRAM.omfang} />
      <ProvSelv svar={<>
        <Sporing kode={PROGRAM.omfang} />
        <p>Kallet er <code>f(y)</code>, så funksjonen får 4. Den lokale <code>y</code> blir 8, men den globale er fortsatt 4.</p>
      </>}>
        <p>Hva skrives ut?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som «Kodeforståelse 1» i 2023. Koden er vår egen.</p>

      <h3>Oppgave 2: I hvilken rekkefølge?</h3>
      <Kode kode={PROGRAM.sekvens} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.sekvens} />
        <p>På linje 10 må <code>p(1)</code> bli ferdig før <code>q</code> kan kalles, for svaret er argumentet til <code>q</code>.</p>
      </>}>
        <p>Skriv ned alle linjene som skrives ut, i riktig rekkefølge.</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som oppgavene om rekkefølge og funksjonskall høsten 2025. Koden er vår egen.</p>

      <h3>Oppgave 3: Riktig eller galt?</h3>
      <Tabell
        kolonner={["", "Påstand"]}
        rader={[
          ["a", <>Du må bruke <code>global</code> for å lese en global variabel i en funksjon.</>],
          ["b", <>En funksjon uten <code>return</code> gir <code>None</code>.</>],
          ["c", <>To <code>return</code>-linjer etter hverandre gir to verdier.</>],
          ["d", <>En parameter kan ha samme navn som en global variabel.</>],
          ["e", <>Med <code>def f(a, b=1)</code> er kallet <code>f(b=2)</code> lov.</>],
          ["f", <>Koden i en funksjon kjøres når Python leser <code>def</code>-linjen.</>],
        ]}
      />
      <ProvSelv svar={
        <Tabell
          kolonner={["", "Svar", "Hvorfor"]}
          rader={[
            ["a", "Galt", <>Å lese går fint. <code>global</code> trengs bare for å gi den en ny verdi</>],
            ["b", "Riktig", "Det gjelder også når ingen av grenene når en return"],
            ["c", "Galt", "Den første avslutter funksjonen"],
            ["d", "Riktig", "Da er det to ulike variabler, og parameteren brukes i funksjonen"],
            ["e", "Galt", <><code>a</code> har ingen standardverdi og mangler</>],
            ["f", "Galt", "Den kjøres først når funksjonen blir kalt"],
          ]}
        />}>
        <p>Begrunn svarene med et lite eksempel hver.</p>
      </ProvSelv>

      <h3>Oppgave 4: Fyll inn det som mangler</h3>
      <p>Funksjonen skal finne hvor mange av tallene som er større enn en grense, og summen av dem. Grensen skal være 0 hvis den ikke er oppgitt.</p>
      <Kode kode={`def analyser(tall, __(1)__):
    antall = 0
    total = 0
    for t in tall:
        if __(2)__:
            antall += 1
            total += t
    return __(3)__

__(4)__ = analyser([5, -2, 8, 3], __(5)__4)
print(a, s)`} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.fyllInn} />
        <p>I 5 kan det stå <code>grense=</code>, eller ingenting. Da havner 4 på riktig parameter etter plass.</p>
      </>}>
        <p>Hva skal stå på de fem plassene, og hva skrives ut?</p>
      </ProvSelv>
      <p className="itgk-merk">Standardverdier og flere returverdier var med i oppgavene høsten 2025 og i august 2026. Oppgaven er vår egen.</p>

      <h3>Oppgave 5: Skriv to funksjoner</h3>
      <p>a) Skriv <code>snitt(tall)</code>, som returnerer gjennomsnittet av en liste med minst ett tall.</p>
      <p>b) Skriv <code>dyre_timer(priser)</code>. Den får en liste med strømpriser, én for hver time. Den skal bruke <code>snitt</code> og returnere to verdier: gjennomsnittet, og hvor mange timer som var dyrere enn gjennomsnittet.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.strom} />
        <Testtabell kode={PROGRAM.strom} tester={TESTER.strom} />
        <p><code>snitt</code> kalles én gang, før løkken, og svaret lagres. Står kallet inne i løkken, blir svaret det samme, men gjennomsnittet regnes ut på nytt for hver eneste pris.</p>
      </>}>
        <p>Regn først ut svaret for <code>[2, 4, 9]</code> for hånd.</p>
      </ProvSelv>
      <Husk>Les beskrivelsen to ganger og strek under tre ting: hva funksjonen heter, hva den får inn, og om den skal <i>returnere</i> eller <i>skrive ut</i>.</Husk>
    </div>
  );
}
