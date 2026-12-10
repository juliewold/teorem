import { type ReactNode } from "react";
import { FigurMinnehierarki, FigurArkitektur, Tegnforklaring, Tidslinje } from "./lec9-visuelt";
import { EgenOvingCpiSpeedup, EksamenD21Avhengigheter, EksamenD25Renaming, EksamenKontrollSuperskalar } from "./lec9-eksamen";
import { SimRenaming, SimSpekulasjon, SimSuperskalar, SimUnntak, SimUtforelse } from "./lec9-sim";
import { kjorUtforelse, FIRE_EKSEMPEL } from "./lec9-logikk";

// Forelesning 9: høyere ytelse med superskalar utførelse, ut-av-rekkefølge, register renaming og spekulasjon,
// og innledningen til minnehierarkiet. Simuleringene og eksamenskortene bruker den samme modellen, og tallene
// er testet i tests/tdt4160-forelesning-9.test.mjs.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f9-mal">{children}</div>;
}

const TRINN = [
  "Se hvordan en prosessor kan starte flere instruksjoner per syklus, og hva som begrenser det",
  "Finn avhengighetene i et program, og se hvilke av dem renaming fjerner",
  "Følg en instruksjon gjennom dispatch, buffer, enhet og ROB, en syklus om gangen",
  "Se hvorfor en prosessor kan spekulere, og hva som skjer når spekulasjonen er feil",
  "Regn ut CPI, IPC og speedup på samme program",
  "Se hvorfor lokalitet gjør at et lite, raskt minne hjelper",
];

// ---- Tema 9.1: Parallellitet i tid og i rom ----

export function Tema91() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Et samlebånd gir parallellitet i tid: flere instruksjoner er i gang samtidig, men hver starter etter den forrige. En superskalar prosessor
        gir i tillegg parallellitet i rom: den har flere enheter, og den kan starte flere instruksjoner i samme syklus.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: parallellitet i tid og i rom</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper med static multi-issue</span>
      </Mal>

      <h3>1. Tid og rom</h3>
      <ul>
        <li><strong>Parallellitet i tid:</strong> samlebåndet deles i flere steg. Hvert steg jobber med en ny instruksjon, og den gamle går videre.</li>
        <li><strong>Parallellitet i rom:</strong> flere enheter jobber samtidig, og flere instruksjoner starter i samme syklus.</li>
        <li><strong>IPC og CPI:</strong> IPC er antall instruksjoner per syklus, og CPI er det motsatte. Superskalar gir høyere IPC.</li>
      </ul>

      <h3>2. Samme program, to instruksjoner per syklus</h3>
      <p>Velg hvor mange instruksjoner som kan starte per syklus. Programmet er det samme.</p>
      <SimSuperskalar />

      <h3>3. Static og dynamic multi-issue</h3>
      <p>
        Ved <strong>static multi-issue</strong> setter kompilatoren sammen instruksjonene i pakker, og prosessoren følger pakkene.
        Det er enkel maskinvare, men kompilatoren må kjenne avhengighetene, og tomme plasser i pakkene blir sløsing.
        Ved <strong>dynamic multi-issue</strong> velger prosessoren selv hvilke instruksjoner som kan starte. Det er mer maskinvare, men den
        finner parallellitet som kompilatoren ikke kan se. Neste tema viser hvordan.
      </p>

      <h3>4. Eksamen: to eksempler på parallellitet</h3>
      <p>Her skal du gi eksempler på parallellitet, og bruke begrepene riktig.</p>
      <EksamenKontrollSuperskalar />
    </div>
  );
}

// ---- Tema 9.2: Avhengigheter og register renaming ----

export function Tema92() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        RAW er en ekte avhengighet: verdien må flyttes fra produsenten til konsumenten. WAR og WAW er navnekonflikter: to instruksjoner
        bruker samme register, men ingen trenger verdien fra den andre. Renaming gir hver skriving sitt eget register, så navnekonfliktene forsvinner.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: RAW, WAR og WAW, og avhengighetene som skaper dem</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvordan renaming fjerner WAR og WAW</span>
      </Mal>

      <h3>1. Tre farer</h3>
      <ul>
        <li><strong>RAW (lest etter skriving):</strong> en instruksjon leser en verdi som en eldre skriver. Den er ekte, og kan ikke fjernes.</li>
        <li><strong>WAR (skriving etter lesing):</strong> en eldre instruksjon leser et register, og en nyere skriver det. Hvis den nyere går først, leser den eldre feil verdi.</li>
        <li><strong>WAW (skriving etter skriving):</strong> to instruksjoner skriver samme register. Den eldste må ikke skrive sist.</li>
      </ul>

      <h3>2. Finn avhengighetene, og se hva renaming gjør</h3>
      <p>Velg hvordan programmet kjøres. Legg merke til hvilke farer som forsvinner, og hvilke som står igjen.</p>
      <SimRenaming />

      <h3>3. Eksamen: register renaming</h3>
      <p>Denne oppgaven spør om hva renaming gjør, og hvorfor det brukes. Løsningen viser hvilke farer som fjernes, og hva som blir igjen.</p>
      <EksamenD25Renaming />

      <h3>4. Eksamen: avhengigheter i to instruksjoner</h3>
      <p>Her skal du finne avhengighetene mellom to instruksjoner, og se at RAR aldri er en fare.</p>
      <EksamenD21Avhengigheter />
    </div>
  );
}

// ---- Tema 9.3: Ut-av-rekkefølge med ROB og issue buffer ----

export function Tema93() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En ut-av-rekkefølge-prosessor henter og dispatcher i programrekkefølge, og utfører så hver instruksjon så snart den har operandene
        og enheten er ledig. Fullføringen skjer likevel i programrekkefølge, fra ROB.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: dispatch, issue buffer, funksjonelle enheter og ROB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på utførelsesrekkefølge og fullføringsrekkefølge</span>
      </Mal>

      <h3>1. Arkitekturen</h3>
      <p>Hver instruksjon går gjennom disse stegene. Legg merke til hvor rekkefølgen lagres.</p>
      <div className="t4160-f9-scroll">
        <FigurArkitektur />
      </div>
      <ul>
        <li><strong>Dispatch:</strong> instruksjonen får en plass i ROB, og i issue buffer for sin enhetstype. Her skjer renaming.</li>
        <li><strong>Issue buffer:</strong> instruksjonen venter her til operandene er klare. Den blir værende til enheten er ledig.</li>
        <li><strong>ROB:</strong> holder programrekkefølgen. Instruksjonene fullføres og skriver registrene herfra, i den rekkefølgen de står.</li>
      </ul>

      <h3>2. Samme sekvens, i rekkefølge og ut av rekkefølge</h3>
      <p>
        I2 venter på lw, mens I3 er uavhengig. I rekkefølge må I3 vente på I2. Ut av rekkefølge kan I3 starte først, men den
        blir ferdig og venter i F til I2 er fullført.
      </p>
      <SimUtforelse />

      <h3>3. Fra tidslinje til ytelse</h3>
      <p>
        Det er samme prosessor og samme program, men ulik rekkefølge. Tidslinjen viser hvor lang tid det tar, og
        hvor mye som venter. Det er derfor ut-av-rekkefølge gir høyere IPC når avhengighetene tillater det.
      </p>
    </div>
  );
}

// ---- Tema 9.4: Spekulasjon og presise unntak ----

export function Tema94() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Spekulasjon betyr at prosessoren starter instruksjoner før den vet at de skal kjøres. Hvis den gjettet riktig, sparer det tid.
        Hvis den gjettet feil, blir instruksjonene forkastet, og ingen av dem har endret programmets tilstand.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: begrepet spekulasjon</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor ROB og renaming gir presise unntak</span>
      </Mal>

      <h3>1. Feil prediksjon</h3>
      <p>
        Grenen er predikert feil. I3 og I4 starter likevel, siden prosessoren ikke venter på grenen. Når grenen er løst, tømmes alt etter
        den, og riktig sti hentes.
      </p>
      <SimSpekulasjon />

      <h3>2. Presise unntak</h3>
      <p>
        Et unntak skal se ut som om alt før det er fullført, og ingenting etter det er gjort. ROB gir rekkefølgen, og renaming
        holder de riktige verdiene. Så instruksjoner som er ferdige tidlig blir ikke fullført.
      </p>
      <SimUnntak />
    </div>
  );
}

// ---- Tema 9.5: Ytelse: CPI, IPC og speedup ----

export function Tema95() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        CPI er antall sykler per instruksjon, og IPC er antall instruksjoner per syklus. Speedup er forholdet mellom to tider for samme
        program. Med superskalar utførelse kan CPI bli under 1.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: CPI, IPC og speedup på et program</span>
      </Mal>

      <h3>1. Formlene</h3>
      <ul>
        <li><strong>CPI</strong> = sykler / instruksjoner</li>
        <li><strong>IPC</strong> = instruksjoner / sykler, altså 1 / CPI</li>
        <li><strong>Speedup</strong> = tid for gammel maskin / tid for ny maskin</li>
      </ul>

      <h3>2. Regn selv</h3>
      <p>Øvingsoppgaven under bruker det samme programmet som i superskalar-simuleringen. Tallene vises når du viser løsningen.</p>
      <EgenOvingCpiSpeedup />
    </div>
  );
}

// ---- Tema 9.6: Lokalitet og minnehierarki ----

export function Tema96() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Et stort minne er tregt, og et raskt minne er lite og dyrt. Et minnehierarki gir illusjonen av et stort og raskt minne, fordi programmer
        bruker data på en forutsigbar måte.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: lokalitet i tid og i rom</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvordan et hierarki gir et stort og raskt minne</span>
      </Mal>

      <h3>1. Lokalitet</h3>
      <ul>
        <li><strong>Lokalitet i tid:</strong> er et dataelement brukt nå, er det sannsynlig at det brukes igjen snart.</li>
        <li><strong>Lokalitet i rom:</strong> er et dataelement brukt, er det sannsynlig at nabodata brukes snart.</li>
      </ul>
      <p>Lokalitet oppstår fordi vi programmerer med løkker og arrayer. Det er ikke en egenskap ved maskinen.</p>

      <h3>2. Nivåene</h3>
      <div className="t4160-f9-scroll">
        <FigurMinnehierarki />
      </div>
      <p>
        Data flyttes opp til det raske nivået når det brukes, og det som ikke er brukt på en stund, kastes ut. Et treff betyr at dataelementet
        allerede er i det raske nivået. Et bom betyr at det må hentes fra det tregere nivået. Hvordan treff og bom avgjøres, og hvor raskt det går,
        behandles i forelesning 10.
      </p>
    </div>
  );
}

// Forelesningens oversikt: læringsmål, trinnene og hvilke temaer som dekker hva.
export function OversiktF9() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen handler om hvordan en prosessor kan utføre flere instruksjoner samtidig. Vi starter med det samme samlebåndet som i F7 og F8,
        og bygger opp til ut-av-rekkefølge, renaming og spekulasjon. Til slutt ser vi på minnehierarkiet.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T5.2 Presise unntak i ut-av-rekkefølge-prosessorer</td><td>Tema 9.3 og 9.4</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.3 Parallellitet i tid og i rom</td><td>Tema 9.1</td><td>23D (parallellitet)</td></tr>
          <tr><td>T5.3 RAW, WAW og WAR, og avhengighetene som skaper dem</td><td>Tema 9.2</td><td>21D (tilpasset), D25 8.1</td></tr>
          <tr><td>T5.3 Renaming fjerner WAR og WAW</td><td>Tema 9.2</td><td>D25 8.1</td></tr>
          <tr><td>T5.3 Static multi-issue, fordeler og ulemper</td><td>Tema 9.1</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.3 Dynamic multi-issue (ut-av-rekkefølge)</td><td>Tema 9.3</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.3 Speculation</td><td>Tema 9.4</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T6.1 Lokalitet i tid og i rom</td><td>Tema 9.6</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T6.1 Minnehierarki gir et stort og raskt minne</td><td>Tema 9.6</td><td>Ikke eget spørsmål</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">
        Læreboken: kapittel 4.11 og 4.31 for superskalar og ut-av-rekkefølge, og kapittel 5.1 for minnehierarkiet.
        Figurene er laget for dette læremiddelet, og bruker samme rollefarger som F7 og F8.
      </p>
      <Tegnforklaring />
      <p className="t4160-merk">Tidslinjene i temaene bruker samme bokstaver som forklaringen over.</p>
      <Tidslinje r={kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: FIRE_EKSEMPEL })} etikett="Eksempel: én instruksjon per syklus" />
    </div>
  );
}
