import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Kodesporing } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, PROGRAM, TESTER } from "./eksempler";

// Tema 7.11: oppgaver på eksamensnivå.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Tekst er med på hver eksamen, både i de korte oppgavene og som første steg i de lange. Ta tiden: En oppgave på 4 % er omtrent ti minutter.</p>

      <h3>Oppgave 1: Plasser og utdrag</h3>
      <Kode kode={'s = "skogen"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.utdrag} med="s = 'skogen'" valg={["'o'", "'en'", "'kog'", "'egok'", "'sg'", "''", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som «Indeksering av strenger» og «Slicing» høsten 2025, som ga 4 % hver. Teksten er vår egen.</p>

      <h3>Oppgave 2: Hvilken type gir uttrykket?</h3>
      <Kode kode={'s = "12:30"'} />
      <Kryssoppgave svar="type" uttrykk={EKSAMEN.typer} med="s = '12:30'" valg={["int", "str", "list", "bool", "Error"]} />
      <p className="itgk-merk">Samme oppgavetype som oppgaven om typekonvertering høsten 2025 og i august 2026. Uttrykkene er våre egne.</p>

      <h3>Oppgave 3: Hva gjør koden?</h3>
      <Kode kode={PROGRAM.lesKode} />
      <ProvSelv svar={<>
        <Kodesporing kode={PROGRAM.lesKode} />
        <p>Funksjonen går baklengs gjennom teksten og tar med hvert tegn første gang den møter det. Svaret er de ulike tegnene, regnet bakfra.</p>
      </>}>
        <p>Hva skrives ut? Beskriv med én setning hva funksjonen gjør.</p>
      </ProvSelv>

      <h3>Oppgave 4: Hvilket forslag er riktig?</h3>
      <p><code>gram(maal)</code> får en tekst som <code>"2kg"</code> eller <code>"15kg"</code>, og skal returnere antall gram som heltall.</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.gram1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.gram2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.gram3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.gram4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> virker bare når tallet har to siffer. Med <code>"2kg"</code> blir <code>maal[:2]</code> til <code>'2k'</code>.</p>
        <Testtabell kode={PROGRAM.gram1} tester={TESTER.gram} />
        <p><b>Forslag 2</b> sender en liste til <code>int</code>.</p>
        <Testtabell kode={PROGRAM.gram2} tester={TESTER.gram} />
        <p><b>Forslag 3</b> er riktig. <code>find</code> gir plassen der enheten starter, uansett hvor langt tallet er.</p>
        <Testtabell kode={PROGRAM.gram3} tester={TESTER.gram} />
        <p><b>Forslag 4</b> klipper ut feil side og prøver å gjøre <code>'kg'</code> om til et tall.</p>
        <Testtabell kode={PROGRAM.gram4} tester={TESTER.gram} />
      </>}>
        <p>Prøv hvert forslag med begge tekstene.</p>
      </ProvSelv>

      <h3>Oppgave 5: Varighet der deler kan mangle</h3>
      <p>En varighet skrives som <code>"2t30"</code>: timer, bokstaven t og minutter. En av delene kan mangle, som i <code>"45t"</code> og <code>"t20"</code>. Bokstaven t er alltid med. Skriv <code>til_minutter(varighet)</code>.</p>
      <ProvSelv svar={<>
        <p>Med <code>split</code> og en hjelpefunksjon for tom tekst:</p>
        <Kode kode={PROGRAM.tid} />
        <Testtabell kode={PROGRAM.tid} tester={TESTER.tid} />
        <p>Med <code>find</code> og slicing:</p>
        <Kode kode={PROGRAM.tid2} />
        <Testtabell kode={PROGRAM.tid2} tester={TESTER.tid} />
        <p>Begge er fullgode svar. Velg den du skriver raskest uten feil.</p>
      </>}>
        <p>Hva gir <code>"45t".split("t")</code>? Skriv opp det først.</p>
      </ProvSelv>
      <p className="itgk-merk">Å hente tall ut av tekst med manglende deler ble gitt høsten 2025 og i august 2026 og ga 3,2 %. Formatet og koden er våre egne.</p>

      <h3>Oppgave 6: Finn de tre feilene</h3>
      <p><code>unike_ord(tekst)</code> skal returnere en liste med hvert ord én gang, med små bokstaver og uten skilletegn.</p>
      <Kode kode={PROGRAM.feilOrd} />
      <ProvSelv svar={<>
        <Tabell
          kolonner={["Linje", "Feil", "Retting"]}
          rader={[
            ["3", "Svaret fra lower() blir ikke tatt vare på", <code>tekst = tekst.lower()</code>],
            ["6", "To mellomrom på rad gir tomme ord", <code>tekst.split()</code>],
            ["8", "+= på en liste legger til bokstavene hver for seg", <code>ut.append(ordet)</code>],
          ]}
        />
        <Kode kode={PROGRAM.unikeOrd} />
        <Testtabell kode={PROGRAM.unikeOrd} tester={TESTER.ord} />
      </>}>
        <p>Prøv koden for hånd med <code>"Sol, sol og regn!"</code>.</p>
      </ProvSelv>
      <p className="itgk-merk">Å dele tekst i ord uten skilletegn har vært gitt flere ganger. Koden er vår egen.</p>

      <h3>Oppgave 7: Navneliste med «og»</h3>
      <p><code>liste_med_og(navn)</code> skal gjøre <code>["Ada", "Bo", "Cam"]</code> om til <code>"Ada, Bo og Cam"</code>. Den skal også virke for to navn, ett navn og en tom liste.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.liste} />
        <Testtabell kode={PROGRAM.liste} tester={TESTER.liste} />
        <p>Med to navn er <code>navn[:-1]</code> en liste med ett navn, og <code>join</code> setter ikke inn noe komma. Derfor trengs ikke et eget tilfelle for to.</p>
      </>}>
        <p>Hvilken del av listen skal ha komma mellom seg?</p>
      </ProvSelv>

      <h3>Oppgave 8: Tell like tegn på rad</h3>
      <p><code>komprimer("aaabcc")</code> skal gi <code>"a3b1c2"</code>: hvert tegn, fulgt av hvor mange ganger det kommer på rad.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.komprimer} />
        <Testtabell kode={PROGRAM.komprimer} tester={TESTER.komprimer} />
        <p>Den ytre løkken hopper til starten av neste rekke. Den indre teller hvor lang rekken er. <code>i + antall &lt; len(s)</code> står først, slik at koden ikke leser utenfor teksten.</p>
      </>}>
        <p>Hvorfor passer <code>while</code> bedre enn <code>for</code> her?</p>
      </ProvSelv>
      <Husk>Spør deg selv: Skal svaret være tekst, tall eller liste? Er noe tomt, eller mangler noe? Har jeg tatt vare på svaret fra metoden?</Husk>
    </div>
  );
}
