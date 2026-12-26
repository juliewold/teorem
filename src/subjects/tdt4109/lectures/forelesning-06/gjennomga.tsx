import { Husk, KunnskapsTag, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { GENERATOR, PROGRAM } from "./eksempler";
import { LANGE_ORD } from "./oppgaver";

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
      <h3>Plass og verdi samtidig</h3>
      <p>Skal du både vite plassen og verdien, er <code>enumerate</code> den korteste veien. Hver runde gir den et par: plassen først og verdien etterpå.</p>
      <KodeMedUtskrift kode={PROGRAM.medEnumerate} />
      <p>Det samme kan skrives med <code>range(len(ko))</code> og <code>ko[i]</code>. Begge gir riktig svar, men <code>enumerate</code> er lettere å lese, og du slipper å skrive listen to ganger.</p>
      <Husk><code>for i, verdi in enumerate(liste)</code>. Plassen kommer først, verdien etter.</Husk>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.enumerateProv} />
        <p>Plass 0 har 12 og plass 2 har 30. Plass 1 har 7 og er ikke med, så det er 0 og 2 som skrives ut.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.enumerateProv} />
      </ProvSelv>

      <h3>Lag en liste i én setning</h3>
      <p>En løkke som bare bygger en ny liste, kan skrives som én setning. Det kalles <b>list comprehension</b>:</p>
      <KodeMedUtskrift kode={PROGRAM.kortform} />
      <Tabell
        kolonner={["Løkken gjør", "Skriv"]}
        rader={[
          ["en ny verdi av hver", <code>[uttrykk for a in liste]</code>],
          ["bare noen av verdiene", <code>[a for a in liste if betingelse]</code>],
          ["begge deler", <code>[uttrykk for a in liste if betingelse]</code>],
        ]}
      />
      <p>Les den bakfra. Først hvor verdiene kommer fra (<code>for a in alder</code>), så om de skal med (<code>if</code>), og til slutt hva som legges i listen (uttrykket først). Det er den samme løkken som før, bare skrevet kort.</p>
      <VanligFeil>Uttrykket skrives først, ikke etter <code>for</code>. <code>[for a in alder]</code> er ikke gyldig Python.</VanligFeil>

      <h3>Uten klammer: sum over en generator</h3>
      <p>Skriver du uttrykket direkte inne i parentesen til <code>sum</code>, uten klammer rundt, får du en <b>generator</b>. Den gir de samme verdiene som listen, men lager ingen liste. <KunnskapsTag type="grunn" /></p>
      <Kode kode={GENERATOR} />
      <p>Det gir <code>32</code> og <code>1</code>. Den første linjen legger sammen det dobbelte av de positive tallene. Den andre teller nullene: hver treff gir <code>1</code>, og <code>sum</code> legger dem sammen. Det er et vanlig mønster i eksamenskode der du skal telle rader som oppfyller et krav.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.lengder} />
        <p>Bare <code>python</code> (6 bokstaver) og <code>kode</code> (4 bokstaver) har minst fire bokstaver, så svaret er <code>[6, 4]</code>.</p>
      </>}>
        <p>Skriv én setning som gir lengden av hvert ord i <code>ordene</code>, men bare for ord med minst fire bokstaver. Hva blir resultatet for <code>["hei", "python", "kode", "ost"]</code>?</p>
      </ProvSelv>

      <h3>Skriv en funksjon og test den</h3>
      <p>Nå skal du skrive en funksjon selv. Testene under sjekker svaret ditt. Kjør koden og les feilmeldingen hvis den kommer. Bruk hintene om du står fast, og åpne løsningsforslaget bare når du har prøvd selv.</p>
      <KodeOppgave oppgave={LANGE_ORD} />
    </div>
  );
}
