import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { SporingSvar } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Utregning } from "../shared/utregning";
import { Tallinje } from "../shared/valg";
import { Svar } from "../shared/verdier";
import { EKSAMEN, PROGRAM } from "./eksempler";

const rad = (a: string, b: string) => [
  <code>{a}</code>, <code>{b}</code>,
  <Svar uttrykk={`${a} and ${b}`} utenType />, <Svar uttrykk={`${a} or ${b}`} utenType />,
];

// Tema 3.4: and, or og not.
export function TemaLogikk() {
  return (
    <div className="itgk-tema">
      <p>Noen ganger er ett spørsmål ikke nok. Med <code>and</code> må begge være sanne:</p>
      <KodeMedUtskrift kode={PROGRAM.ungdom} />
      <p>Figuren viser hvilke aldre hver betingelse er sann for. <code>and</code> beholder dem som er med på <b>begge</b> linjene:</p>
      <Tallinje navn="x" fra={10} til={22} uttrykk={["x >= 13", "x < 20", "x >= 13 and x < 20"]} />
      <p>Med <code>or</code> holder det at <b>minst én</b> er sann. Her er de under 13 og de fra 20 med:</p>
      <Tallinje navn="x" fra={10} til={22} uttrykk={["x < 13", "x >= 20", "x < 13 or x >= 20"]} />
      <p><code>not</code> snur svaret. Alle fylte prikker blir tomme, og omvendt:</p>
      <Tallinje navn="x" fra={10} til={22} uttrykk={["x < 13", "not x < 13"]} />

      <h3>Alle kombinasjonene</h3>
      <Tabell
        kolonner={["a", "b", <code>a and b</code>, <code>a or b</code>]}
        rader={[rad("True", "True"), rad("True", "False"), rad("False", "True"), rad("False", "False")]}
      />
      <p><code>and</code> er sann i bare én av radene, og <code>or</code> er usann i bare én. I daglig tale kan «eller» bety «den ene, men ikke begge». I Python er <code>or</code> også sann når begge er det.</p>

      <h3>Rekkefølgen</h3>
      <p>Sammenligninger går først. Deretter kommer <code>not</code>, så <code>and</code>, og til slutt <code>or</code>:</p>
      <Utregning uttrykk="x > 5 or x > 0 and not x == 2" med="x = 2" />
      <p>Parenteser endrer rekkefølgen, og dermed svaret:</p>
      <Utregning uttrykk="(True or True) and False" />
      <Utregning uttrykk="True or True and False" />
      <p>Uten parenteser hører <code>True and False</code> sammen, så Python leser det som <code>True or (True and False)</code>. Venstre side er allerede sann, og da er svaret klart.</p>
      <Husk>Rekkefølgen er sammenligning, <code>not</code>, <code>and</code>, <code>or</code>. Bruker du både <code>and</code> og <code>or</code>, bør du sette parenteser.</Husk>

      <h3>Kryss av uten å kjøre</h3>
      <p>Variablene står over oppgaven. Velg <code>True</code>, <code>False</code> eller <code>Error</code> for hvert uttrykk:</p>
      <Kode kode={"a = True\nb = False\nx = 4"} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.logikk} med="a = True; b = False; x = 4" valg={["True", "False", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Python stopper når svaret er klart</h3>
      <p>Er venstre side av <code>and</code> usann, kan ikke resten endre svaret. Da ser ikke Python på høyre side. Det kan du bruke til å unngå feil:</p>
      <KodeMedUtskrift kode={PROGRAM.vern} />
      <Utregning uttrykk="antall > 0 and 100 / antall > 20" med="antall = 0" />
      <p>Delingen på 0 blir aldri utført. Med motsatt rekkefølge stopper programmet:</p>
      <KodeMedUtskrift kode={PROGRAM.utenVern} />
      <p>For <code>or</code> er det omvendt: Er venstre side sann, er hele uttrykket sant.</p>

      <h3>Skriv hele spørsmålet på begge sider</h3>
      <p>Dette programmet tror at onsdag er helg:</p>
      <KodeMedUtskrift kode={PROGRAM.orFelle} />
      <p>Python leser det som <code>(dag == "lørdag") or ("søndag")</code>. Høyre side er bare en tekst, og alle tekster som ikke er tomme, regnes som sanne. Dermed er betingelsen alltid sann. Skriv sammenligningen to ganger:</p>
      <KodeMedUtskrift kode={PROGRAM.orRiktig} />
      <VanligFeil><code>if x == 1 or 2:</code> er alltid sann. Skriv <code>if x == 1 or x == 2:</code>.</VanligFeil>

      <h3>Snu en betingelse</h3>
      <p>Det motsatte av «mellom 13 og 20» kan skrives på flere måter. Når <code>not</code> flyttes inn i en parentes, snus hver del, og <code>and</code> blir til <code>or</code>:</p>
      <Tallinje navn="x" fra={10} til={22} uttrykk={["not (x >= 13 and x < 20)", "x < 13 or x >= 20"]} />
      <p>Vil du snu hele uttrykket, må du skrive parentesen. <code>not x &gt;= 13 and x &lt; 20</code> snur bare den første sammenligningen.</p>

      <h3>Er verdien None?</h3>
      <p>En funksjon kan returnere <code>None</code> når den ikke finner svaret. Sjekk det med <code>is None</code> før du bruker verdien:</p>
      <KodeMedUtskrift kode={PROGRAM.sjekkNone} />
      <p><code>is</code> sjekker at verdien er akkurat <code>None</code>. Bruk <code>is</code> her, ikke <code>==</code>. <code>is not None</code> gjør det motsatte: Blokken kjøres når verdien finnes.</p>
      <VanligFeil>Bruker du verdien før sjekken, som <code>pris * 2</code>, får du en feil når den er <code>None</code>. Sjekken må stå først.</VanligFeil>

      <ProvSelv svar={<>
        <p><code>not</code> går først. På linje 3 blir <code>not a</code> usann, og <code>b</code> er usann, så <code>c</code> er <code>False</code>. Til slutt er <code>d</code> sann, så parentesen er sann, og <code>not</code> snur den.</p>
        <SporingSvar kode={PROGRAM.prov4} />
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
      <LectureFold title="Verdier som ikke er True eller False" tag="Grunnforståelse" ownTag>
        <p>En betingelse kan være en hvilken som helst verdi. <code>0</code>, <code>0.0</code>, tom tekst og <code>None</code> regnes som usanne. Alt annet du har møtt til nå, er sant. Derfor betyr <code>if navn:</code> «hvis navn ikke er tom».</p>
        <p><code>and</code> og <code>or</code> gir tilbake en av de to verdiene, ikke alltid <code>True</code> eller <code>False</code>:</p>
        <Utregning uttrykk="0 or 'ukjent'" />
      </LectureFold>
    </div>
  );
}
