import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { Forutsi } from "../shared/aktiv";
import { kjorProgram, repr } from "../shared/python";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

/**
 * Hva Python husker etter hver linje. Navnet står til venstre, og verdien det viser til, står til høyre. Når en linje gir
 * navnet en ny verdi, står den gamle verdien gjennomstreket, for den er ikke lenger knyttet til navnet.
 */
function Minnekort({ kode, tittel }: { kode: string; tittel?: string }) {
  const { steg } = kjorProgram(kode);
  const kort = steg.filter(s => s.slag !== "print");
  return (
    <div className="itgk-minnekort-rad" aria-label={tittel}>
      {kort.map((s, i) => {
        const foer = steg.slice(0, steg.indexOf(s)).reverse().find(t => t.minne.length) ?? undefined;
        return (
          <article key={i} className="itgk-minnekort">
            <p className="itgk-minnekort-linje">Linje {s.linje}</p>
            <ul>
              {s.minne.map(rad => {
                const gammel = rad.endret ? foer?.minne.find(g => g.navn === rad.navn) : undefined;
                return (
                  <li key={rad.navn} className={rad.endret ? "is-ny" : undefined}>
                    <code className="itgk-minnekort-navn">{rad.navn}</code>
                    <span className="itgk-minnekort-pil" aria-hidden="true">→</span>
                    <span className="itgk-minnekort-verdi">
                      {gammel && <s>{repr(gammel.verdi)} </s>}
                      <code>{repr(rad.verdi)}</code>
                    </span>
                  </li>
                );
              })}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

// Tema 1.2: tilordning og hvordan variabler endrer verdi.
export function TemaVariabler() {
  return (
    <div className="itgk-tema">
      <p>Til nå har verdiene blitt borte med en gang de er brukt. En <b>variabel</b> er et navn som viser til en verdi, slik at du kan bruke den igjen.</p>
      <KodeMedUtskrift kode={PROGRAM.alder} side />
      <p>Linje 1 gir verdien 20 navnet <code>alder</code>. På linje 2 slår Python opp navnet og finner verdien. Det står ingen anførselstegn rundt <code>alder</code> på linje 2. Med anførselstegn hadde Python skrevet ut selve ordet.</p>
      <Minnekort kode={PROGRAM.alder} />

      <h3>Slik leser du likhetstegnet</h3>
      <Deler deler={[{ kode: "alder", navn: "navnet" }, { kode: "=", navn: "får verdien" }, { kode: "20", navn: "verdien", type: "int" }]} />
      <p>Tegnet <code>=</code> kalles <b>tilordning</b>. Det er en ordre, ikke en påstand om at to ting er like. Navnet må stå til venstre, så <code>20 = alder</code> gir syntaksfeil.</p>

      <h3>Høyre side regnes ut først</h3>
      <p>Når du skal følge et program for hånd, lager du en sporingstabell. Den har én kolonne for hver variabel, og én rad for hver linje:</p>
      <ol>
        <li>Lag en kolonne for hver variabel som dukker opp.</li>
        <li>Gå linje for linje. På hver linje regner du ut høyre side med verdiene fra raden over.</li>
        <li>Skriv den nye verdien i kolonnen for variabelen som fikk verdien. De andre kolonnene er uendret.</li>
      </ol>
      <p>Tabellen under viser det samme som Python husker. Verdien som er ny, er uthevet.</p>
      <Sporing kode={PROGRAM.areal} />
      <p>Se på linje 3. Python henter verdiene til <code>bredde</code> og <code>hoyde</code>, ganger dem og får 12. Først da får <code>areal</code> en verdi.</p>

      <h3>En variabel kan få ny verdi</h3>
      <Minnekort kode={PROGRAM.formel} />
      <p>Prisen endres på linje 4, men <code>total</code> er fortsatt 150. Variabelen husker <b>resultatet</b>, ikke regnestykket. Vil du ha ny total, må du regne den ut på nytt.</p>
      <Husk>En variabel får bare ny verdi når en linje tilordner den en ny verdi.</Husk>

      <h3>Bygg videre på den gamle verdien</h3>
      <p>I matematikk er <i>x = x + 5</i> umulig. I Python er det helt vanlig, fordi høyre side regnes ut først. Den bruker den gamle verdien, 10. Så får navnet den nye verdien, 15.</p>
      <Minnekort kode={PROGRAM.oppdater} />
      <p>Dette brukes så ofte at det har en kortform. <code>poeng += 5</code> gjør det samme som <code>poeng = poeng + 5</code>. Tilsvarende finnes <code>-=</code>, <code>*=</code> og <code>/=</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.kortform} side />

      <h3>To navn, samme verdi</h3>
      <p>Etter <code>y = x</code> peker både <code>x</code> og <code>y</code> på verdien 4. Når <code>x</code> får ny verdi, peker bare <code>x</code> på den nye. <code>y</code> peker fortsatt på 4.</p>
      <Minnekort kode={PROGRAM.kopi} />

      <h3>Bytte om to verdier</h3>
      <p>Målet er at <code>a</code> og <code>b</code> skal bytte verdi. Dette ser riktig ut, men virker ikke:</p>
      <Sporing kode={PROGRAM.byttFeil} />
      <p>På linje 3 mister <code>a</code> verdien «kaffe», og ingen andre navn viser til den. Løsningen er å ta vare på den i en tredje variabel først:</p>
      <Sporing kode={PROGRAM.byttRiktig} />

      <h3>Typen følger verdien</h3>
      <p>Variabelen har ingen egen type. Den har typen til verdien den viser til akkurat nå, og typen endres når verdien endres.</p>
      <KodeMedUtskrift kode={PROGRAM.typeskifte} side />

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

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hva skrives ut?"
        kode={PROGRAM.prov2}
        valg={[
          { linjer: ["10 10"], forklaring: <>Linje 2 gir <code>b</code> verdien 7. <code>a</code> får ikke den nye verdien til <code>b</code>.</> },
          { linjer: ["7 10"], forklaring: <>Riktig. Linje 3 regner ut <code>b + 3</code> med verdien 7, og gir <code>b</code> verdien 10. <code>a</code> er fortsatt 7.</> },
          { linjer: ["7 7"], forklaring: <>Linje 3 endrer <code>b</code>. Den endrer ikke verdien til <code>a</code>.</> },
          { linjer: ["10 7"], forklaring: <>Det er <code>a</code> som skrives først, og den er fortsatt 7.</> },
        ]}
      />
      <LectureFold title="Flere variabler på én linje" tag="Grunnforståelse" ownTag>
        <p><code>a, b = 1, 2</code> gir <code>a</code> verdien 1 og <code>b</code> verdien 2. Hele høyre side regnes ut først, så <code>a, b = b, a</code> bytter verdiene uten en ekstra variabel. <code>a = b = 0</code> gir begge verdien 0. Tupler, som er en slik samling av verdier, forklares i forelesning 8.</p>
      </LectureFold>
      <LectureFold title="Objekter og minneadresser" tag="Grunnforståelse" ownTag>
        <p>Etter <code>y = x</code> viser begge navnene til samme objekt i minnet. For tall og tekst merker du det ikke, fordi slike objekter aldri endres. For lister betyr det mye, og det kommer i forelesning 8. <code>id()</code> viser minneadressen til et objekt. I pensum brukes den til å sjekke om to navn viser til samme objekt.</p>
      </LectureFold>
    </div>
  );
}
