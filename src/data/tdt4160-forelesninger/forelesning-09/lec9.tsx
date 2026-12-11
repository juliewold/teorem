import { type ReactNode } from "react";
import { FigurArkitektur, FigurLokalitet, FigurMinnehierarki, KodeTekst, Tegnforklaring, Tidslinje } from "./lec9-visuelt";
import { ProvSelv } from "../shared/provselv";
import { EgenOvingCpiSpeedup, EksamenD21Avhengigheter, EksamenD25Renaming, EksamenKontrollSuperskalar } from "./lec9-eksamen";
import { SimRenaming, SimSpekulasjon, SimSuperskalar, SimUnntak, SimUtforelse } from "./lec9-sim";
import { kjorUtforelse, FIRE_EKSEMPEL, type Instr } from "./lec9-logikk";

// Tre instruksjoner for «Prøv selv» i tema 9.2.
const PROV_92: Instr[] = [
  { id: "I1", tekst: "addi x1, x0, 1", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "addi x2, x0, 2", op: "addi", rd: "x2", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "add x5, x1, x2", op: "add", rd: "x5", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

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
      <p>Det samme programmet, kjørt med én og med to instruksjoner per syklus. Se de to samlebåndene side om side.</p>
      <SimSuperskalar />

      <h3>3. Static og dynamic multi-issue</h3>
      <p>
        Ved <strong>static multi-issue</strong> setter kompilatoren sammen instruksjonene i pakker, og prosessoren følger pakkene.
        Det er enkel maskinvare, men kompilatoren må kjenne avhengighetene, og tomme plasser i pakkene blir sløsing.
        Ved <strong>dynamic multi-issue</strong> velger prosessoren selv hvilke instruksjoner som kan starte. Det er mer maskinvare, men den
        finner parallellitet som kompilatoren ikke kan se. Neste tema viser hvordan.
      </p>

      <ProvSelv
        sporsmal={<p>Seks uavhengige instruksjoner skal kjøres med to per syklus. Hvor mange sykler trenger de, hvis vi ser bort fra oppstart?</p>}
        svar={<p>Seks delt på to gir <strong>3 sykler</strong>. Simuleringen viser 6 sykler, fordi den også teller oppstart og den siste fullføringen.</p>}
      />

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

      <ProvSelv
        sporsmal={
          <>
            <p>Hvilke avhengigheter finnes mellom disse instruksjonene?</p>
            <div className="t4160-f9-kode">
              {PROV_92.map(j => <div key={j.id}><span className="t4160-f9-id">{j.id}</span> <KodeTekst j={j} /></div>)}
            </div>
          </>
        }
        svar={<p>Begge er <strong>RAW</strong>: <code>add</code> leser x1 og x2 etter at de er skrevet. Renaming fjerner ingen av dem, fordi verdiene må flyttes fra produsent til konsument.</p>}
      />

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
      <p>
        Læreboken (figur 4.73) deler stegene i tre: <strong>utstedelse</strong> i rekkefølge, <strong>utførelse</strong> ut av rekkefølge
        og <strong>commit</strong> i rekkefølge. Slidene bruker «issue» om steget der instruksjonen forlater issue buffer og starter i enheten.
        Her følger vi slidene: dispatch er når instruksjonen får plass i ROB og i bufferen, utstedelse er når den starter i enheten,
        og commit er når resultatet skrives til registeret.
      </p>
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

      <ProvSelv
        sporsmal={<p>I eksemplet med fire instruksjoner: hvilken av I2 og I3 kan utstedes først i ut-av-rekkefølge-modellen, og hvorfor?</p>}
        svar={<p>I3. Den er uavhengig av lw i I1, og kan starte mens I2 venter på verdien fra lw. I2 kan først utstedes når I1 er ferdig.</p>}
      />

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

      <ProvSelv
        sporsmal={<p>Grenen I2 er predikert feil, og I3 til I6 er hentet. Hvilke av dem committes?</p>}
        svar={<p>I1, I2, I5 og I6. I3 og I4 er på feil sti, og blir forkastet. De endrer ingen registerverdi, fordi registrene bare oppdateres ved commit.</p>}
      />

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
      <div className="t4160-f9-formler">
        <div className="t4160-f9-formel">
          <span className="t4160-f9-formel-tittel">CPI</span>
          <span className="t4160-f9-formel-ligning">sykler / instruksjoner</span>
        </div>
        <div className="t4160-f9-formel">
          <span className="t4160-f9-formel-tittel">IPC</span>
          <span className="t4160-f9-formel-ligning">instruksjoner / sykler = 1 / CPI</span>
        </div>
        <div className="t4160-f9-formel">
          <span className="t4160-f9-formel-tittel">Speedup</span>
          <span className="t4160-f9-formel-ligning">tid for gammel maskin / tid for ny maskin</span>
        </div>
      </div>

      <h3>2. Regn selv</h3>
      <p>Øvingsoppgaven under bruker det samme programmet som i superskalar-simuleringen. Tallene vises når du viser løsningen.</p>
      <ProvSelv
        sporsmal={<p>Et program har 8 instruksjoner og bruker 10 sykler. Hva er CPI og IPC?</p>}
        svar={<p>CPI = 10 / 8 = <strong>1,25</strong> sykler per instruksjon. IPC = 8 / 10 = <strong>0,80</strong> instruksjoner per syklus. Verdiene er hverandres inverse.</p>}
      />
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

      <h3>2. Lokalitet i et konkret program</h3>
      <div className="t4160-f9-scroll">
        <FigurLokalitet />
      </div>
      <p>Løkka i slide 33 går gjennom tabellen med addi x1, x1, 4. Hver iterasjon bruker den samme koden, og hver adresse er nabo til den forrige.</p>

      <h3>3. Nivåene</h3>
      <div className="t4160-f9-scroll">
        <FigurMinnehierarki />
      </div>
      <p>
        Data flyttes opp til det raske nivået når det brukes, og det som ikke er brukt på en stund, kastes ut. Et treff betyr at dataelementet
        allerede er i det raske nivået. Et bom betyr at det må hentes fra det tregere nivået. Hvordan treff og bom avgjøres, og hvor raskt det går,
        behandles i forelesning 10.
      </p>
      <ProvSelv
        sporsmal={<p>Hvorfor er det nyttig at tabellen ligger i nabominner, når løkka leser én adresse om gangen?</p>}
        svar={<p>Fordi neste adresse er 4 byte etter den forrige. Når et nivå henter nabodata med én gang, treffer neste lesing der.</p>}
      />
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
      <ul className="t4160-f9-liste">
        <li><strong>T5.2</strong> Presise unntak i ut-av-rekkefølge-prosessorer. Dekket i tema 9.3 og 9.4. Unntak i 5-stegssamlebåndet står i F8, og F8 og F9 dekker T5.2 samlet.</li>
        <li><strong>T5.3</strong> Parallellitet i tid og i rom: tema 9.1. Eksamen: 23D oppgave 1 g.</li>
        <li><strong>T5.3</strong> RAW, WAW og WAR, og avhengighetene som skaper dem: tema 9.2. Eksamen: November 2021 oppgave 1, og D25 oppgave 8.1.</li>
        <li><strong>T5.3</strong> Renaming fjerner WAR og WAW: tema 9.2. Eksamen: D25 oppgave 8.1.</li>
        <li><strong>T5.3</strong> Static multi-issue, fordeler og ulemper: tema 9.1. Ikke eget eksamensspørsmål.</li>
        <li><strong>T5.3</strong> Dynamic multi-issue (ut-av-rekkefølge): tema 9.3. Ikke eget eksamensspørsmål.</li>
        <li><strong>T5.3</strong> Speculation: tema 9.4. Ikke eget eksamensspørsmål.</li>
        <li><strong>T6.1</strong> Lokalitet i tid og i rom: tema 9.6. Ikke eget eksamensspørsmål.</li>
        <li><strong>T6.1</strong> Minnehierarki som gir et stort og raskt minne: tema 9.6. Treff og bom introduseres her.</li>
        <li><strong>T6.1</strong> Hurtigbuffer, blokker, integrasjon i samlebånd, skriveprinsipper og aksesstid: forelesning 10. Forelesning 11 dekker virtuelt minne, og bruker hurtigbuffer bare for oversettelse (TLB).</li>
      </ul>
      <h3>Forenklinger i prosessormodellen</h3>
      <ul className="t4160-f9-liste">
        <li>Én ALU og én minneenhet som standard. Superskalar-eksemplet bruker to ALU-er.</li>
        <li>Fast latens: ALU bruker 1 syklus, og minnet 2. Det finnes ingen hurtigbuffer, så minnet er alltid like raskt.</li>
        <li>Renaming skjer i dispatch. Slidene har et eget Rename-steg, som er samme arbeid.</li>
        <li>Enhetene leverer resultatet til ROB. En felles databuss er utelatt.</li>
        <li>Forgreningen er predikert feil i ett bestemt eksempel. Det finnes ingen prediksjonsenhet, og bare ett avvik per kjøring.</li>
        <li>Unntaket gjelder én instruksjon per kjøring. Det finnes ingen multiplikator og ingen flyttallsenhet.</li>
      </ul>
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
