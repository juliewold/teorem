import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";

// Tema 6.4: løkker over lister, med verdi eller plass.
export function TemaGjennomga() {
  return (
    <div className="itgk-tema">
      <p>Alle tallene i en liste skal økes med 1. Dette er det første mange prøver:</p>
      <Runder kode={PROGRAM.medVerdi} linje={2} variabler={["t", "temp"]} />
      <p>Listen er uendret. <code>t</code> er bare et navn på verdien du har hentet ut. Når <code>t</code> får en ny verdi, vet ikke listen om det. Skal listen endres, må du skrive til en <b>plass</b> i den:</p>
      <Runder kode={PROGRAM.medPlass} linje={2} variabler={["i", "temp"]} />
      <Husk><code>for t in liste</code> gir deg verdiene. <code>for i in range(len(liste))</code> gir deg plassene, og med dem kan du endre listen.</Husk>

      <h3>Eller lag en ny liste</h3>
      <KodeMedUtskrift kode={PROGRAM.nyListe} />
      <p>Nå har du både den gamle og den nye. Dette er ofte det tryggeste, og oppgaven sier gjerne hva den vil ha: «endre listen» eller «returner en ny liste».</p>

      <h3>Plukk ut noen av verdiene</h3>
      <Runder kode={PROGRAM.filter} linje={3} variabler={["a", "voksne"]} />
      <p><code>append</code> står inne i <code>if</code>. Verdiene som ikke passer, blir ganske enkelt ikke lagt til.</p>

      <h3>To lister som hører sammen</h3>
      <p>Navn nummer <code>i</code> hører til poeng nummer <code>i</code>. Da trenger du plassen, ikke bare verdien:</p>
      <KodeMedUtskrift kode={PROGRAM.parallelle} />
      <p>Her husker <code>beste</code> <i>plassen</i> til den høyeste poengsummen. Med plassen kan du slå opp i begge listene.</p>

      <h3>Sammenlign naboer</h3>
      <KodeMedUtskrift kode={PROGRAM.forskjeller} />
      <p>Fire tall har tre mellomrom. Derfor går løkken til <code>len(hoyde) - 1</code>, og svaret er ett element kortere enn listen.</p>

      <Tabell
        kolonner={["Du trenger", "Skriv"]}
        rader={[
          ["bare verdiene", <code>for t in liste</code>],
          ["å endre listen", <code>for i in range(len(liste))</code>],
          ["to lister samtidig", <code>for i in range(len(liste))</code>],
          ["neste element også", <code>for i in range(len(liste) - 1)</code>],
        ]}
      />
      <VanligFeil>Bland ikke plass og verdi. I <code>for i in tall</code> er <code>i</code> en verdi fra listen. <code>tall[i]</code> gir da et tilfeldig annet element, eller <code>IndexError</code>.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <p>Snittet er 5.0. 5 er ikke større enn 5.0, så bare 9 er med. Regn ut snittet før løkken, ikke i den.</p>
      </>}>
        <p>Skriv <code>over_snitt(tall)</code>, som returnerer en ny liste med tallene som er større enn gjennomsnittet. Hva blir svaret for <code>[2, 9, 4, 5]</code>?</p>
      </ProvSelv>
      <LectureFold title="Plass og verdi samtidig med enumerate" tag="Kan slå opp" ownTag>
        <KodeMedUtskrift kode={PROGRAM.medEnumerate} />
        <p><code>enumerate</code> gir både plassen og verdien i hver runde. Du kan alltid bruke <code>range(len(…))</code> i stedet.</p>
      </LectureFold>
      <LectureFold title="Lag en liste på én linje" tag="Kan slå opp" ownTag>
        <KodeMedUtskrift kode={PROGRAM.kortform} />
        <p>Dette kalles <b>list comprehension</b>. Les den bakfra: For hver <code>a</code> i <code>alder</code>, og eventuelt bare hvis betingelsen er sann, legg uttrykket foran i en ny liste. Den gjør det samme som en løkke med <code>append</code>. Du må kunne lese den, men du trenger ikke skrive den selv.</p>
      </LectureFold>
    </div>
  );
}
