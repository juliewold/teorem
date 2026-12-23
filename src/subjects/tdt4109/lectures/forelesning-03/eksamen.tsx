import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, PROGRAM, TESTER } from "./eksempler";

// Tema 3.9: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>De siste eksamenene har hatt egne oppgaver om sammenligninger, om indeksering og om å vurdere en ferdig <code>if</code>-kjede. Her øver du på alle tre.</p>

      <h3>Oppgave 1: Relasjonsoperatorer</h3>
      <p>Hva gir hvert uttrykk? Velg Error hvis det ikke er lov, enten det er en syntaksfeil eller en kjørefeil.</p>
      <Kode kode={"a = 3\nb = 5"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.relasjoner} med="a = 3; b = 5" valg={["True", "False", "Error"]} />
      <p>Gå frem slik: Se først om tegnene er skrevet riktig. Sjekk så om typene kan sammenlignes. Regn ut til slutt.</p>
      <p className="itgk-merk">Samme oppgavetype som «Relasjonsoperatorer» høsten 2025 og august 2026, som ga 4,8 %. Verdiene er våre egne.</p>

      <h3>Oppgave 2: Indeksering</h3>
      <p>Hva gir hvert uttrykk?</p>
      <Kode kode={'t = "katta"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.indeksering} med="t = 'katta'" valg={["'k'", "'a'", "'t'", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som «Indeksering av strenger» høsten 2025 og august 2026, som ga 4 %. Teksten er vår egen.</p>

      <h3>Oppgave 3: Hvilke forslag er riktige?</h3>
      <p>Funksjonen <code>g(x)</code> skal returnere −1 når <code>x</code> er negativ, 0 når <code>x</code> er 0, og 1 når <code>x</code> er positiv. Her er fire forslag. For hvilke tilfeller virker hvert av dem?</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.trinn1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.trinn2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.trinn3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.trinn4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> er riktig for alle. Hver <code>return</code> avslutter, så siste linje nås bare av positive tall.</p>
        <Testtabell kode={PROGRAM.trinn1} tester={TESTER.trinn} />
        <p><b>Forslag 2</b> mangler et tilfelle. For 0 er begge betingelsene usanne, og svaret blir <code>None</code>.</p>
        <Testtabell kode={PROGRAM.trinn2} tester={TESTER.trinn} />
        <p><b>Forslag 3</b> fanger 0 i den første betingelsen. Betingelsen <code>x == 0</code> blir aldri sann når Python kommer dit.</p>
        <Testtabell kode={PROGRAM.trinn3} tester={TESTER.trinn} />
        <p><b>Forslag 4</b> starter med riktig svar for 0, men <code>else</code> gjelder også 0 og skriver over det.</p>
        <Testtabell kode={PROGRAM.trinn4} tester={TESTER.trinn} />
      </>}>
        <p>Lag en tabell med ett negativt tall, 0 og ett positivt tall. Følg hvert forslag for alle tre.</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som «Heaviside» høsten 2025 og august 2026, som ga 4,8 %. Funksjonen er en annen.</p>

      <h3>Oppgave 4: Logikk steg for steg</h3>
      <p>Finn verdien til <code>a</code>, <code>b</code> og <code>c</code>. Hvilket tall skrives ut?</p>
      <Kode kode={PROGRAM.logikk} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.logikk} />
        <p>På linje 1 går <code>and</code> før <code>or</code>, så <code>a</code> er <code>True</code>. Da er <code>b</code> usann og <code>c</code> sann. Den første sanne betingelsen er <code>a or b</code>.</p>
      </>}>
        <p>Skriv opp de tre verdiene før du ser på <code>if</code>-kjeden.</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som «Alle linjer teller» i 2023, som ga 2 %. Uttrykkene er våre egne.</p>

      <h3>Oppgave 5: Fyll inn det som mangler</h3>
      <p>Et program deler døgnet slik: morgen er fra 6 til og med 11, ettermiddag fra 12 til og med 17, og kveld fra 18 til og med 21. Resten er natt. <code>time</code> er et heltall fra 0 til 23.</p>
      <Kode kode={`if not (__(1)__):
    del_av_dag = "natt"
elif time < __(2)__:
    del_av_dag = "morgen"
elif __(3)__:
    del_av_dag = "ettermiddag"
else:
    del_av_dag = __(4)__`} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Plass", "Kode", "Hvorfor"]}
          rader={[
            ["1", <code>5 &lt; time &lt; 22</code>, "Dagen går fra 6 til og med 21. not gjør at resten blir natt"],
            ["2", <code>12</code>, "11 er med, men ikke 12"],
            ["3", <code>time &lt; 18</code>, "Her vet vi at time er minst 12"],
            ["4", <code>"kveld"</code>, "Det eneste som er igjen"],
          ]}
        />
        <Sporing kode={PROGRAM.dagdel} />
      </>}>
        <p>Hva skal stå på de fire plassene?</p>
      </ProvSelv>
      <p className="itgk-merk">Samme oppgavetype som «Årstid» i 2025, som ga 1,8 %. Oppgaven er vår egen.</p>
      <Husk>Finn grensene først. De fleste feilene i <code>if</code>-kjeder ligger i likhetstegnet, rekkefølgen eller et tilfelle som mangler.</Husk>
    </div>
  );
}
