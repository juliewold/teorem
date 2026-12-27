import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Kodesporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, PROGRAM, TESTER } from "./eksempler";
import { DOBBEL_BOKSTAVER } from "./oppgaver";

// Tema 4.10: oppgaver med løkker.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Løkker står sjelden alene i en oppgave. De er med i mange av oppgavene: du skal følge dem, fylle dem ut, finne feil i dem og skrive dem selv.</p>

      <h3>Oppgave 1: Hvor mange verdier?</h3>
      <p>Hvor mange verdier gir hver <code>range</code>?</p>
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.range} valg={["0", "3", "4", "5"]} />
      <p>Er du usikker, skriver du opp verdiene. Start på det første tallet, legg til steget, og stopp før grensen.</p>

      <h3>Oppgave 2: Hva returnerer funksjonen?</h3>
      <Kode kode={PROGRAM.loop} />
      <p>Finn svaret for hvert kall. To av dem gir ikke noe tall i det hele tatt.</p>
      <Tabell kolonner={["Kall", "Svar"]} rader={[[<code>loop(20, 3)</code>, "?"], [<code>loop(3, 5)</code>, "?"], [<code>loop(5, 0)</code>, "?"], [<code>loop(5, 1)</code>, "?"], [<code>loop(5, -1)</code>, "?"]]} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Kall", "Svar", "Hvorfor"]}
          rader={[
            [<code>loop(20, 3)</code>, "2", "x blir 6 og så 2. 2 er ikke større enn 3"],
            [<code>loop(3, 5)</code>, "0", "Betingelsen er usann med en gang"],
            [<code>loop(5, 0)</code>, <code>ZeroDivisionError</code>, "5 > 0 er sant, og 5 // 0 er ikke lov"],
            [<code>loop(5, 1)</code>, "stopper aldri", "5 // 1 er 5, så x endrer seg ikke"],
            [<code>loop(5, -1)</code>, "1", "x blir −5, som ikke er større enn −1"],
          ]}
        />
        <Runder kode={PROGRAM.loopSvar1} linje={3} variabler={["x", "n"]} utenKode />
        <p>Tabellen viser rundene for <code>loop(20, 3)</code>.</p>
      </>}>
        <p>Prøv alltid tre spørsmål: Blir betingelsen sann i det hele tatt? Endrer <code>x</code> seg? Kan utregningen feile?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 3: Fyll inn det som mangler</h3>
      <p>Funksjonen <code>skjul(tekst)</code> skal returnere teksten der alle sifre er byttet ut med <code>#</code>. <code>tegn.isdigit()</code> gir <code>True</code> når tegnet er et siffer, og <code>False</code> ellers.</p>
      <Kode kode={`def skjul(tekst):
    ny = __(1)__
    for tegn in __(2)__:
        if tegn.isdigit():
            ny += __(3)__
        else:
            ny += __(4)__
    __(5)__`} />
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.skjul} />
        <Testtabell kode={PROGRAM.skjul} tester={TESTER.skjul} />
        <p>1 må være en tom tekst, ikke 0, fordi vi skal skjøte tekst. 5 er <code>return ny</code>, og innrykket viser at linjen står etter løkken.</p>
      </>}>
        <p>Hva skal stå på de fem plassene?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 4: Hvilket forslag er riktig?</h3>
      <p><code>stigende(t)</code> skal returnere <code>True</code> hvis hver verdi i listen er større enn den forrige. <code>t[i]</code> er verdien på plass <code>i</code>, slik som i en tekst.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.stigende1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.stigende2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.stigende3} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> går en runde for langt. I siste runde finnes ikke <code>t[i + 1]</code>.</p>
        <Testtabell kode={PROGRAM.stigende1} tester={TESTER.stigende} />
        <p><b>Forslag 2</b> har <code>return True</code> står inne i løkken, så funksjonen svarer etter den første sammenligningen. Den sjekker bare det første paret.</p>
        <Testtabell kode={PROGRAM.stigende2} tester={TESTER.stigende} />
        <p><b>Forslag 3</b> er riktig. Det starter på 1 og ser bakover, så begge plassene finnes alltid.</p>
        <Testtabell kode={PROGRAM.stigende3} tester={TESTER.stigende} />
      </>}>
        <p>Prøv forslagene med <code>[1, 4, 9]</code>, <code>[1, 9, 4]</code> og <code>[5, 5]</code>. Forslag 1 gir riktig svar for to av dem. Hvorfor er det likevel feil?</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 5: Følg koden</h3>
      <p>Hva skrives ut?</p>
      <Kode kode={PROGRAM.bakfra} />
      <Kode kode={PROGRAM.kodeforstaelse} />
      <ProvSelv svar={<>
        <p>I det første programmet starter <code>i</code> på siste plass, som er 9, og går to og to nedover:</p>
        <Runder kode={PROGRAM.bakfra} linje={3} variabler={["i", "ut"]} utenKode />
        <p>Gå gjennom det andre linje for linje og sammenlign med din egen tabell:</p>
        <Kodesporing kode={PROGRAM.kodeforstaelse} />
        <p>Når <code>i</code> er 5, er <code>a</code> blitt 8. Da er <code>a &gt; 5</code> sann, og <code>b</code> øker med 8 i stedet for 5.</p>
      </>}>
        <p>Lag en tabell med én rad per runde for hvert program.</p>
      </ProvSelv>

      <h3>Oppgave 6: Skriv funksjonen</h3>
      <p>Du skal løpe <code>maal</code> kilometer til sammen. Første dag løper du <code>start</code> kilometer, og hver dag øker du turen med <code>okning</code>. Skriv funksjonen <code>dager(maal, start, okning)</code>, som returnerer hvor mange dager du trenger.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.trening} />
        <Testtabell kode={PROGRAM.trening} tester={TESTER.trening} />
        <p>Vi vet ikke antall dager, så det blir <code>while</code>. «Til målet er nådd» betyr «fortsett så lenge <code>total &lt; maal</code>». Turen må legges til <i>før</i> den øker, ellers blir første dag for lang.</p>
      </>}>
        <p>Regn først ut <code>dager(20, 5, 1)</code> for hånd: 5, 11, 18, 26. Skriv så løkken som gjør det samme.</p>
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Den siste oppgaven i forelesningen ligner på eksamen. Du må sammenligne hvert tegn med neste tegn, uten å gå utenfor teksten. Prøv selv først.</p>
      <KodeOppgave oppgave={DOBBEL_BOKSTAVER} />
      <Husk>Sjekk alltid tre steder i en løkke: startverdien, første runde og siste runde. Nesten alle feil ligger der.</Husk>
    </div>
  );
}
