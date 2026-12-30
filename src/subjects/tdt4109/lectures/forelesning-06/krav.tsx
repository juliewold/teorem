import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER, TILFELDIG } from "./eksempler";

// Tema 6.12: fra en beskrivelse med ord til kode som er prøvd på grensene.
export function TemaKrav() {
  return (
    <div className="itgk-tema">
      <p>Å skrive <code>if</code> er sjelden det vanskelige. Det vanskelige er å oversette en tekst til riktige betingelser. Ta denne:</p>
      <p><i>Barn under 6 år reiser gratis. Barn og ungdom under 18 og alle fra 67 år betaler 50 kroner. Studenter betaler 80, og andre betaler 110.</i></p>

      <h3>1. Lag en tabell med tilfellene</h3>
      <Tabell
        kolonner={["Hvem", "Betingelse", "Pris"]}
        rader={[
          ["Under 6 år", <code>alder &lt; 6</code>, "0"],
          ["Under 18, eller fra 67", <code>alder &lt; 18 or alder &gt;= 67</code>, "50"],
          ["Student", <code>student</code>, "80"],
          ["Alle andre", "ingen, bruk else", "110"],
        ]}
      />
      <p>Les ordene nøye. «Under 18» betyr at 18 ikke er med, så det blir <code>&lt;</code>. «Fra 67» betyr at 67 er med, så det blir <code>&gt;=</code>. «Og» i teksten blir <code>or</code> i koden, for ingen er både under 18 og over 67.</p>
      <Tabell
        kolonner={["I oppgaven", "I koden"]}
        rader={[
          ["under, mindre enn, lavere enn", <code>&lt;</code>],
          ["høyst, maks, til og med", <code>&lt;=</code>],
          ["over, mer enn, eldre enn", <code>&gt;</code>],
          ["minst, fra og med", <code>&gt;=</code>],
        ]}
      />

      <h3>2. Velg rekkefølge</h3>
      <p>En femåring er også under 18. Derfor må <code>alder &lt; 6</code> stå først. En student på 17 skal betale 50, så alder må sjekkes før student.</p>
      <Kode kode={PROGRAM.billettKrav} />

      <h3>3. Prøv grensene</h3>
      <p>Feil gjemmer seg der svaret skifter. Prøv verdien på hver side av hver grense, og bestem hva svaret <i>skal</i> være før du kjører koden:</p>
      <Testtabell kode={PROGRAM.billettKrav} tester={TESTER.billett} />

      <h3>Finn feilen med de samme prøvene</h3>
      <p>Dette forslaget ser fornuftig ut, men to steder er gale:</p>
      <Kode kode={PROGRAM.billettFeil} />
      <Testtabell kode={PROGRAM.billettFeil} tester={TESTER.billett} />
      <p>Prøvene viser hvor du skal lete. Studenten på 17 får feil pris, fordi <code>student</code> sjekkes for tidlig. De andre feilene kommer av <code>and</code>: Ingen kan være både under 18 og over 67, så den blokken blir aldri kjørt.</p>
      <Husk>Test minst én verdi for hver gren, og verdiene rett ved hver grense.</Husk>

      <h3>Uavhengige krav</h3>
      <p>Noen ganger er kravene ikke alternativer. En nettbutikk gir gratis frakt over 500 kroner <i>og</i> 10 % til medlemmer. En kunde kan få begge deler. Da trenger du to vanlige <code>if</code>-er:</p>
      <Sporing kode={PROGRAM.uavhengige} />
      <VanligFeil>Rekkefølgen betyr noe også her. Programmet over sjekker grensen før rabatten. Hadde rabatten kommet først, ville en kurv på 520 kroner blitt 468, og da er den under 500. Kunden ville mistet gratis frakt. Oppgaveteksten må si hvilken sum grensen gjelder for.</VanligFeil>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.passord} />
        <Testtabell kode={PROGRAM.passord} tester={TESTER.passord} />
        <p>Er teksten lik seg selv med små bokstaver, har den ingen store. De to første kravene avslutter funksjonen med <code>False</code>. Det siste kan returneres direkte.</p>
      </>}>
        <p>Skriv funksjonen <code>godkjent(passord)</code>. Den skal returnere <code>True</code> når passordet har minst 8 tegn, minst én stor bokstav og enten <code>!</code> eller <code>?</code>. Ellers skal den returnere <code>False</code>.</p>
      </ProvSelv>
      <LectureFold title="Tilfeldige tall" tag="Kan slå opp" ownTag>
        <p>Modulen <code>random</code> trekker tilfeldige verdier. Med <code>randint(1, 6)</code> kan både 1 og 6 bli trukket. Svaret er nytt hver gang, så her vises bare koden:</p>
        <Kode kode={TILFELDIG} />
        <p>Lagre tallet i en variabel før du sjekker det. Kaller du <code>randint</code> på nytt i neste betingelse, trekkes et nytt tall. <code>random.choice("abc")</code> trekker ett av tegnene.</p>
      </LectureFold>
    </div>
  );
}
