// Temaene i forelesning 3, Boolske uttrykk. Hvert tema er en komponent, og content.tsx setter dem i rekkefølge.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Utregning } from "../shared/utregning";
import { Tallinje } from "../shared/valg";
import { EKSAMEN, OVING, PROGRAM } from "./eksempler";

// Tema 3.1: sammenligninger.
export function TemaSammenlign() {
  return (
    <div className="itgk-tema">
      <p>En sammenligning stiller et ja-eller-nei-spørsmål. Svaret er alltid <code>True</code> eller <code>False</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.sammenlign} />
      <p>Figuren viser hvilke aldre de to sammenligningene er sanne for. <code>&gt;=</code> tar med 18 selv, mens <code>&gt;</code> ikke gjør det:</p>
      <Tallinje navn="alder" fra={14} til={20} uttrykk={["alder >= 18", "alder > 18"]} />
      <p>Sammenligningene er <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> og <code>&gt;=</code>.
        Med <code>in</code> spør du om noe finnes i en tekst eller liste, for eksempel <code>"Ola" in "Ola Nordmann"</code>.</p>
      <Husk><code>=</code> gir en verdi til en variabel. <code>==</code> spør om to verdier er like.</Husk>
      <VanligFeil><code>if alder = 18:</code> gir en syntaksfeil, og Python sier at du kanskje mente <code>==</code>. Skrivemåten <code>=&lt;</code>
        finnes ikke heller. Den riktige er <code>&lt;=</code>.</VanligFeil>
    </div>
  );
}

// Tema 3.2: and og or.
export function TemaOgEller() {
  return (
    <div className="itgk-tema">
      <p>Vi sjekker om en person er tenåring, altså 13 til og med 19 år. Med <code>and</code> må begge betingelsene være sanne:</p>
      <KodeMedUtskrift kode={PROGRAM.tenaaring} />
      <p>Figuren viser hvilke aldre hver betingelse er sann for, og hvilke aldre begge er sanne for:</p>
      <Tallinje navn="alder" fra={10} til={22} uttrykk={["alder >= 13", "alder < 20", "alder >= 13 and alder < 20"]} />
      <p>Med <code>or</code> holder det at minst én er sann. Tabellen viser alle kombinasjonene:</p>
      <Tabell
        kolonner={["a", "b", <code>a and b</code>, <code>a or b</code>]}
        rader={[
          ["True", "True", "True", "True"],
          ["True", "False", "False", "True"],
          ["False", "True", "False", "True"],
          ["False", "False", "False", "False"],
        ]}
      />
      <p><code>or</code> er også sann når begge er sanne. Python sier «minst én», ikke «bare én».</p>
      <p>Python regner fra venstre og stopper så snart svaret er klart. Er venstre side av <code>and</code> usann, hoppes høyre side over.
        Det gjør at rekkefølgen har betydning. Her blir divisjonen på 0 aldri utført:</p>
      <KodeMedUtskrift kode={PROGRAM.stopp} />
      <p>Bytter vi rekkefølgen, prøver Python å dele på 0:</p>
      <KodeMedUtskrift kode={PROGRAM.stoppFeil} />
      <Husk>Sett sjekken som kan gå galt først i <code>and</code>. Høyre side blir da bare regnet ut når den er trygg.</Husk>
    </div>
  );
}

// Tema 3.3: not og rekkefølgen.
export function TemaNot() {
  return (
    <div className="itgk-tema">
      <p><code>not</code> gjør om svaret: <code>True</code> blir <code>False</code>, og <code>False</code> blir <code>True</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />
      <p><code>not</code> gjelder det som står rett etter den. Skriver du <code>not alder &gt;= 13 and alder &lt; 20</code>, snur <code>not</code>
        bare den første sammenligningen. Vil du snu hele uttrykket, må du bruke parenteser:</p>
      <KodeMedUtskrift kode={PROGRAM.utenParentes} />
      <p>Python regner i denne rekkefølgen: først sammenligninger, så <code>not</code>, så <code>and</code>, og til slutt <code>or</code>.
        Utregningen viser hvert steg:</p>
      <Utregning uttrykk="x > 5 or x > 0 and not x == 2" med="x = 2" />
      <p>Parenteser endrer rekkefølgen, og dermed svaret:</p>
      <KodeMedUtskrift kode={PROGRAM.parentes} />
      <Husk>Rekkefølgen er sammenligning, <code>not</code>, <code>and</code>, <code>or</code>. Bruker du både <code>and</code> og <code>or</code>,
        sett parenteser.</Husk>
    </div>
  );
}

// Tema 3.4: verdier som ikke er True eller False.
export function TemaVerdier() {
  return (
    <div className="itgk-tema">
      <p>En betingelse kan være en hvilken som helst verdi. Tomme verdier er usanne: <code>0</code>, <code>0.0</code>, tom tekst,
        tom liste og <code>None</code>. Alt annet er sant. En liste med ett element er sann, også når elementet er <code>0</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.sannhet} />
      <p><code>and</code> og <code>or</code> gir tilbake en av verdiene de fikk, ikke alltid <code>True</code> eller <code>False</code>.
        Python stopper når svaret er klart, og da gir den verdien den stoppet på:</p>
      <KodeMedUtskrift kode={PROGRAM.verdi} />
      <p>Den siste linjen gir <code>1</code>, fordi <code>1</code> er sann og resten ikke blir regnet ut.</p>
      <p>Her er en vanlig feil. Programmet tror at onsdag er helg:</p>
      <KodeMedUtskrift kode={PROGRAM.felle} />
      <p>Python leser betingelsen som <code>(dag == "lørdag") or "søndag"</code>. Teksten «søndag» er ikke tom, og da er den sann.
        Skriv sammenligningen to ganger:</p>
      <KodeMedUtskrift kode={PROGRAM.riktig} />
      <VanligFeil><code>if x == 1 or 2:</code> er alltid sann. Skriv <code>if x == 1 or x == 2:</code>.</VanligFeil>
      <Husk>Skriv <code>if fornyet:</code>, ikke <code>if fornyet == True:</code>. Begge virker, men den første er den vanlige skrivemåten.</Husk>
    </div>
  );
}

// Tema 3.5: eksamensformat. Hvert uttrykk får ett kryss, og det skal avgjøres uten å kjøre programmet.
export function TemaEksamensformat() {
  return (
    <div className="itgk-tema">
      <p>På eksamen står hvert uttrykk alene. Du krysser av for <code>True</code>, <code>False</code> eller <code>Error</code>.
        {" "}<code>Error</code> betyr at Python gir en feil når uttrykket skal regnes ut. Det kan være en syntaksfeil, som <code>=&lt;</code>,
        eller en feil under utregningen, som <code>int("4.24")</code> eller <code>"5" + 3</code>. Les uttrykket for skrivefeil før du regner.
        Variablene står over oppgaven:</p>
      <Kode kode={`a = 3\nb = 0\nnavn = "Ola"`} />
      <Kryssoppgave svar="verdi" uttrykk={OVING.uttrykk} med={'a = 3; b = 0; navn = "Ola"'} valg={["True", "False", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>
      <LectureFold title="Eksamensoppgave: åtte uttrykk">
        <p>Variablene er gitt slik. Kryss av for hvert uttrykk.</p>
        <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.uttrykk} med="dager = 16; fornyet = False; antall = 0" valg={["True", "False", "Error"]} />
        <p className="itgk-merk">Laget av Teorem.</p>
      </LectureFold>
    </div>
  );
}

// Oppsummering.
export function TemaOppsummering() {
  return (
    <div className="itgk-tema">
      <h3>Kort oppsummert</h3>
      <ul>
        <li><code>==</code> spør om like, <code>=</code> gir en verdi. <code>in</code> spør om noe finnes i en tekst eller liste.</li>
        <li><code>and</code> krever begge, <code>or</code> krever minst én. Python stopper når svaret er klart.</li>
        <li>Rekkefølgen er sammenligning, <code>not</code>, <code>and</code>, <code>or</code>. Bruk parenteser når du er i tvil.</li>
        <li>Tomme verdier, <code>0</code> og <code>None</code> er usanne i en betingelse.</li>
        <li>Et uttrykk med en skrivefeil gir <code>Error</code>. Det samme gjelder et uttrykk som gir en feil når det regnes ut, for eksempel <code>int("4.24")</code>.</li>
      </ul>
    </div>
  );
}
