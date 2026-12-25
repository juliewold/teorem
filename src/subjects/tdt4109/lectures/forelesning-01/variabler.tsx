import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Deler, Minnefigur } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 1.5: tilordning og hvordan variabler endrer verdi.
export function TemaVariabler() {
  return (
    <div className="itgk-tema">
      <p>Til nå har verdiene blitt borte med en gang de er brukt. En <b>variabel</b> er et navn som viser til en verdi, slik at du kan bruke den igjen.</p>
      <KodeMedUtskrift kode={PROGRAM.alder} />
      <p>Linje 1 gir verdien 20 navnet <code>alder</code>. På linje 2 slår Python opp navnet og finner verdien:</p>
      <Minnefigur navn={[["alder", "20"]]} />
      <p>Det står ingen anførselstegn rundt <code>alder</code> på linje 2. Med anførselstegn hadde Python skrevet ut selve ordet.</p>

      <h3>Slik leser du likhetstegnet</h3>
      <Deler deler={[{ kode: "alder", navn: "navnet" }, { kode: "=", navn: "får verdien" }, { kode: "20", navn: "verdien", type: "int" }]} />
      <p>Tegnet <code>=</code> kalles <b>tilordning</b>. Det er en ordre, ikke en påstand om at to ting er like. Navnet må stå til venstre, så <code>20 = alder</code> gir syntaksfeil.</p>

      <h3>Høyre side regnes ut først</h3>
      <p>Tabellen under koden viser hva Python husker etter hver linje. Verdien som er ny, er uthevet.</p>
      <Sporing kode={PROGRAM.areal} />
      <p>Se på linje 3. Python henter verdiene til <code>bredde</code> og <code>hoyde</code>, ganger dem og får 12. Først da får <code>areal</code> en verdi.</p>

      <h3>En variabel kan få ny verdi</h3>
      <Sporing kode={PROGRAM.formel} />
      <p>Prisen endres på linje 4, men <code>total</code> er fortsatt 150. Variabelen husker <b>resultatet</b>, ikke regnestykket. Vil du ha ny total, må du regne den ut på nytt.</p>
      <Husk>En variabel får bare ny verdi når en linje tilordner den en ny verdi.</Husk>

      <h3>Typen følger verdien</h3>
      <p>Variabelen har ingen egen type. Den har typen til verdien den viser til akkurat nå, og typen endres når verdien endres.</p>
      <KodeMedUtskrift kode={PROGRAM.typeskifte} />

      <h3>Bygg videre på den gamle verdien</h3>
      <Sporing kode={PROGRAM.oppdater} />
      <p>I matematikk er <i>x = x + 5</i> umulig. I Python er det helt vanlig, fordi høyre side regnes ut først. Den bruker den gamle verdien, 10. Så får navnet den nye verdien, 15.</p>
      <p>Dette brukes så ofte at det har en kortform. <code>poeng += 5</code> gjør det samme som <code>poeng = poeng + 5</code>. Tilsvarende finnes <code>-=</code>, <code>*=</code> og <code>/=</code>.</p>
      <Sporing kode={PROGRAM.kortform} />

      <h3>Bytte om to verdier</h3>
      <p>Målet er at <code>a</code> og <code>b</code> skal bytte verdi. Dette ser riktig ut, men virker ikke:</p>
      <Sporing kode={PROGRAM.byttFeil} />
      <p>På linje 3 mister <code>a</code> verdien «kaffe», og ingen andre navn viser til den. Løsningen er å ta vare på den i en tredje variabel først:</p>
      <Sporing kode={PROGRAM.byttRiktig} />

      <h3>Regler for navn</h3>
      <Tabell
        kolonner={["Regel", "Lov", "Ikke lov"]}
        rader={[
          ["Starter med bokstav eller _", <code>plass2</code>, <code>2plass</code>],
          ["Bare bokstaver, sifre og _", <code>antall_dager</code>, <code>antall-dager</code>],
          ["Ingen mellomrom", <code>min_alder</code>, <code>min alder</code>],
          ["Ikke et ord Python har reservert", <code>klasse</code>, <code>class</code>],
        ]}
      />
      <p>Velg navn som forteller hva verdien er. <code>timelonn</code> sier mer enn <code>t</code>. Vanen i Python er små bokstaver med <code>_</code> mellom ordene.</p>

      <h3>NameError: Python kjenner ikke navnet</h3>
      <KodeMedUtskrift kode={PROGRAM.navnefeil} />
      <p>Python skiller mellom store og små bokstaver, så <code>radius</code> og <code>Radius</code> er to ulike navn. Du får samme feil når du glemmer anførselstegn rundt en tekst, eller bruker en variabel før den har fått en verdi.</p>
      <VanligFeil>Kall aldri en variabel <code>print</code>, <code>int</code> eller <code>str</code>. Python tillater det, men da peker navnet på verdien din, og du kan ikke lenger bruke funksjonen med det navnet.</VanligFeil>

      <ProvSelv svar={<><Sporing kode={PROGRAM.kopi} /><p>På linje 2 får <code>y</code> den verdien <code>x</code> har akkurat da. At <code>x</code> får en ny verdi senere, påvirker ikke <code>y</code>.</p></>}>
        <p>Hva skrives ut? Hvilken verdi har <code>y</code> til slutt?</p>
        <Kode kode={PROGRAM.kopi} />
      </ProvSelv>
      <LectureFold title="Flere variabler på én linje" tag="Grunnforståelse" ownTag>
        <p><code>a, b = 1, 2</code> gir <code>a</code> verdien 1 og <code>b</code> verdien 2. Hele høyre side regnes ut først, så <code>a, b = b, a</code> bytter verdiene uten en ekstra variabel. <code>a = b = 0</code> gir begge verdien 0.</p>
      </LectureFold>
      <LectureFold title="Objekter og minneadresser" tag="Grunnforståelse" ownTag>
        <p>Etter <code>y = x</code> viser begge navnene til samme objekt i minnet. For tall og tekst merker du det ikke, fordi slike objekter aldri endres. For lister betyr det mye, og det kommer i forelesning 6. Selve minneadressene, som <code>id()</code> viser, er ikke eksamensstoff.</p>
      </LectureFold>
    </div>
  );
}
