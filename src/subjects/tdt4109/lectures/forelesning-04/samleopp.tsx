import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { SUMMER_ODDETALL } from "./oppgaver";

// Tema 4.5: variabler som husker noe fra runde til runde.
export function TemaSamleOpp() {
  return (
    <div className="itgk-tema">
      <p>Løkkevariabelen glemmer den forrige verdien i hver runde. Skal programmet huske noe, må det ha en egen variabel. Slik legger du sammen tallene i en liste:</p>
      <Runder kode={PROGRAM.summer} linje={3} variabler={["t", "total"]} />
      <p>Oppskriften har tre deler, og du kommer til å bruke den hele tiden:</p>
      <ol>
        <li><b>Før løkken:</b> gi variabelen en startverdi.</li>
        <li><b>I hver runde:</b> oppdater den.</li>
        <li><b>Etter løkken:</b> bruk svaret.</li>
      </ol>
      <p>Hva skjer hvis startverdien havner inne i løkken?</p>
      <Runder kode={PROGRAM.nullstiller} linje={2} variabler={["t", "total"]} />
      <p>Nå blir summen nullstilt i hver runde, og bare det siste tallet er igjen.</p>
      <Husk>Startverdien skal stå før løkken, og svaret skal brukes etter den.</Husk>

      <h3>Gang sammen</h3>
      <Runder kode={PROGRAM.produkt} linje={3} variabler={["i", "produkt"]} />
      <p>Et produkt må starte på 1. Starter det på 0, blir svaret 0 uansett hva du ganger med. Resultatet her er 1 · 2 · 3 · 4 · 5, som kalles 5 fakultet.</p>

      <h3>Tell det som passer</h3>
      <KodeMedUtskrift kode={PROGRAM.vokaler} />
      <p>Når du teller, øker du med 1. Verdien <code>tegn</code> avgjør bare <i>om</i> du skal telle. Skal du i stedet summere de verdiene som passer, legger du til selve verdien.</p>

      <h3>Bygg en ny tekst</h3>
      <Runder kode={PROGRAM.byggTekst} linje={2} variabler={["tegn", "ny"]} />
      <p>En tekst kan ikke endres på plass. Derfor lager du en ny, tegn for tegn. Husk <code>else</code>-delen, ellers mister du tegnene som skulle vært uendret.</p>

      <h3>Finn det største</h3>
      <p>Her husker variabelen den beste verdien så langt. <code>tall[0]</code> er den første verdien i listen, på samme måte som <code>navn[0]</code> er det første tegnet i en tekst:</p>
      <Runder kode={PROGRAM.storst} linje={3} variabler={["t", "storst"]} />
      <p>Hvorfor ikke bare starte på 0? Se hva som skjer når alle tallene er negative:</p>
      <KodeMedUtskrift kode={PROGRAM.storstFeil} />
      <p>0 er større enn alle tallene, men 0 er ikke med i listen. Starter du med en verdi fra listen, er svaret alltid ekte.</p>
      <p>For å finne det minste snur du <code>&gt;</code> til <code>&lt;</code>. Python har også ferdige funksjoner: <code>sum(tall)</code>, <code>max(tall)</code> og <code>min(tall)</code>. Du må likevel kunne skrive løkken selv, fordi oppgavene ofte har et ekstra krav.</p>

      <h3>Det største av dem som passer</h3>
      <p>Hva er det største <i>oddetallet</i>? Nå kan vi ikke starte med <code>tall[0]</code>, for 12 er et partall. Vi starter med <code>None</code>, som betyr «ikke funnet ennå»:</p>
      <Runder kode={PROGRAM.storstOdde} linje={3} variabler={["t", "storst"]} />
      <p>Rekkefølgen i <code>storst is None or t &gt; storst</code> er viktig. Første gang er <code>storst</code> lik <code>None</code>. Da er venstre side sann, og Python regner ikke ut <code>t &gt; None</code>, som ville gitt <code>TypeError</code>.</p>

      <h3>To svar i samme løkke</h3>
      <p>Et gjennomsnitt trenger både sum og antall:</p>
      <KodeMedUtskrift kode={PROGRAM.snittOver} />
      <VanligFeil>Glem ikke tilfellet der ingen verdier passer. Da er <code>antall</code> 0, og <code>total / antall</code> gir <code>ZeroDivisionError</code>.</VanligFeil>

      <Tabell
        kolonner={["Du skal", "Start", "I runden"]}
        rader={[
          ["summere", <code>0</code>, <code>total += t</code>],
          ["gange sammen", <code>1</code>, <code>produkt *= t</code>],
          ["telle", <code>0</code>, <code>antall += 1</code>],
          ["bygge tekst", <code>""</code>, <code>ny += tegn</code>],
          ["finne største", "første verdi", <code>if t &gt; storst: storst = t</code>],
        ]}
      />

      <ProvSelv svar={<>
        <Tabell
          kolonner={["Feil", "Rettelse"]}
          rader={[
            [<><code>total</code> starter på 1</>, <>En sum skal starte på <code>0</code></>],
            [<><code>total += 1</code> teller partallene</>, <><code>total += t</code> legger dem sammen</>],
            [<><code>return</code> er inne i løkken</>, "Rykk den ut, så alle tallene blir med"],
          ]}
        />
      </>}>
        <p>Funksjonen skal returnere summen av partallene i listen. Finn tre feil.</p>
        <Kode kode={`def sum_partall(tall):
    total = 1
    for t in tall:
        if t % 2 == 0:
            total += 1
        return total`} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her må løkken huske en sum, og bare legge til noen av verdiene. Testene inneholder også negative tall og en tom liste.</p>
      <KodeOppgave oppgave={SUMMER_ODDETALL} />
    </div>
  );
}
