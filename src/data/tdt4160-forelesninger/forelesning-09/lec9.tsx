import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { FigurArkitektur, FigurAvhengigheter, FigurLokalitet, FigurMinnehierarki, KodeTekst, Tegnforklaring, Tidslinje } from "./lec9-visuelt";
import { ProvSelv } from "../shared/provselv";
import { EgenOvingCpiSpeedup, EksamenD21Avhengigheter, EksamenD25Renaming, EksamenKontrollSuperskalar } from "./lec9-eksamen";
import { SimRenaming, SimSpekulasjon, SimSuperskalar, SimUnntak, SimUtforelse } from "./lec9-sim";
import { FIRE_EKSEMPEL, REN_EKSEMPEL, SUPER_EKSEMPEL, kjorUtforelse, omdop, type Instr } from "./lec9-logikk";

// Tre instruksjoner for «Prøv selv» i tema 9.2.
const PROV_92: Instr[] = [
  { id: "I1", tekst: "addi x1, x0, 1", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "addi x2, x0, 2", op: "addi", rd: "x2", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "add x5, x1, x2", op: "add", rd: "x5", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

// Tidslinjene i temaene regnes ut her, med den samme modellen som simuleringene, slik at tallene er like overalt.
const SKALAR = kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL });
const SUPERSKALAR = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SUPER_EKSEMPEL });
const FIRE_I_REKKEFOLGE = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
const FIRE_UT_AV_REKKEFOLGE = kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
const REN_OMDOPT = omdop(REN_EKSEMPEL);

// Forelesning 9: høyere ytelse med superskalar utførelse, ut-av-rekkefølge, register renaming og spekulasjon,
// og innledningen til minnehierarkiet. Simuleringene og eksamenskortene bruker den samme modellen, og tallene
// er testet i tests/tdt4160-forelesning-9.test.mjs.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f9-mal">{children}</div>;
}

// Et kort med nummer og tittel, samme oppsett som i F7 og F8.
function Kort({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">{nr}</span>
        <span className="t4160-m10-tittel">{tittel}</span>
      </div>
      {children}
    </div>
  );
}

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
        <span className="t4160-kt t4160-kt-grunn">Grunnforståelse: fordeler og ulemper med static multi-issue</span>
      </Mal>

      <Kort nr={1} tittel="Hvorfor trenger vi mer?">
        <ul>
          <li><strong>Maks IPC er 1.</strong> Vi kan starte én instruksjon per syklus, uansett hvor mange enheter det finnes.</li>
          <li><strong>Vi utfører i programrekkefølge.</strong> Når én instruksjon må vente, venter alle de andre også, selv om de er uavhengige.</li>
          <li><strong>Alle R-type tar like lang tid.</strong> Heltallsaddisjon er enklere og raskere enn flyttallsaddisjon, men klokken må gå like raskt som den tregeste operasjonen.</li>
        </ul>
        <p>Vi trenger derfor både flere instruksjoner per syklus og en måte å finne parallellitet som ikke følger programrekkefølgen.</p>
      </Kort>

      <Kort nr={2} tittel="Tid og rom">
        <ul>
          <li><strong>Parallellitet i tid:</strong> samlebåndet deles i flere steg. Hvert steg jobber med en ny instruksjon, og den gamle går videre.</li>
          <li><strong>Parallellitet i rom:</strong> flere enheter jobber samtidig, og flere instruksjoner starter i samme syklus.</li>
          <li><strong>IPC og CPI:</strong> IPC er antall instruksjoner per syklus, og CPI er det motsatte. Superskalar gir høyere IPC.</li>
        </ul>
      </Kort>

      <Kort nr={3} tittel="Skalar mot superskalar">
        <p>Seks uavhengige og avhengige instruksjoner. Skalar starter én per syklus. Superskalar starter to per syklus, og har to ALU-er.</p>
        <Tidslinje r={SKALAR} vis={2} etikett="Skalar: én instruksjon per syklus" />
        <Tidslinje r={SUPERSKALAR} vis={2} etikett="Superskalar: to instruksjoner per syklus" />
        <Tegnforklaring />
        <p className="t4160-merk">Skalar: 9 sykler, IPC 0,67. Superskalar: 6 sykler, IPC 1,00. I1 og I2 starter samtidig i sykel 1 i superskalar, og I5 og I6 må vente på dem.</p>
        <SimSuperskalar />
      </Kort>

      <Kort nr={4} tittel="Static og dynamic multi-issue">
        <table className="t4160-tabell">
          <thead><tr><th></th><th>Static</th><th>Dynamic</th></tr></thead>
          <tbody>
            <tr><td>Hvem velger?</td><td>Kompilatoren setter instruksjonene i pakker</td><td>Prosessoren velger selv</td></tr>
            <tr><td>Maskinvare</td><td>Enkel</td><td>Mer, men finner parallellitet kompilatoren ikke ser</td></tr>
            <tr><td>Ulempe</td><td>Tomme plasser i pakkene er sløsing</td><td>Mer kompleks prosessor</td></tr>
          </tbody>
        </table>
        <ProvSelv
          sporsmal={<p>Simuleringen med to instruksjoner per syklus bruker 6 sykler for seks instruksjoner. Hvor mange sykler trenger de hvis vi ser bort fra oppstart og siste fullføring?</p>}
          svar={<p>Seks delt på to gir <strong>3 sykler</strong>. Simuleringen bruker 6, fordi to sykler går til henting og dispatch før den første starter, og én sykel til siste commit.</p>}
        />
      </Kort>

      <Kort nr={5} tittel="Eksamen: to eksempler på parallellitet">
        <p>Her skal du gi eksempler på parallellitet, og bruke begrepene riktig.</p>
        <EksamenKontrollSuperskalar />
      </Kort>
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
        <span className="t4160-kt t4160-kt-maa">Må forstå: hvordan renaming fjerner WAR og WAW</span>
      </Mal>

      <Kort nr={1} tittel="Tre farer">
        <ul>
          <li><strong>RAW (lest etter skriving):</strong> en instruksjon leser en verdi som en eldre skriver. Den er ekte, og kan ikke fjernes.</li>
          <li><strong>WAR (skriving etter lesing):</strong> en eldre instruksjon leser et register, og en nyere skriver det. Hvis den nyere går først, leser den eldre feil verdi.</li>
          <li><strong>WAW (skriving etter skriving):</strong> to instruksjoner skriver samme register. Den eldste må ikke skrive sist.</li>
        </ul>
        <table className="t4160-tabell">
          <thead><tr><th>Fare</th><th>Eldste</th><th>Nyeste</th><th>Hva er problemet?</th></tr></thead>
          <tbody>
            <tr><td><strong>RAW</strong></td><td><code>add x3, x2, x1</code></td><td><code>sub x7, x3, x6</code></td><td>sub trenger x3 etter at add har skrevet det. Den er ekte, og renaming kan ikke fjerne den.</td></tr>
            <tr><td><strong>WAW</strong></td><td><code>add x3, x2, x1</code></td><td><code>sub x3, x5, x6</code></td><td>Begge skriver x3. Hvis sub blir ferdig først, ender x3 med feil verdi.</td></tr>
            <tr><td><strong>WAR</strong></td><td><code>add x3, x2, x1</code></td><td><code>sub x2, x3, x6</code></td><td>add leser x2, og sub skriver x2. Hvis sub skriver først, leser add feil verdi.</td></tr>
          </tbody>
        </table>
      </Kort>

      <Kort nr={2} tittel="Renaming: ett nytt register per skriving">
        <p>Fire instruksjoner. I2 leser x1 fra I1, og I3 skriver x1 på nytt. Renaming gir I3 et eget register, p3.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Før renaming</th><th>Etter renaming</th></tr></thead>
          <tbody>
            {REN_EKSEMPEL.map((j, i) => (
              <tr key={j.id}><td><code>{j.id}: {j.tekst}</code></td><td><code>{REN_OMDOPT.prog[i].tekst}</code></td></tr>
            ))}
          </tbody>
        </table>
        <p>Nå skriver I1 og I3 ulike registre, så WAW er borte. I2 leser p1 før I3 skriver p3, så WAR er borte. I4 leser fortsatt verdien fra I3, og det er en ekte RAW-avhengighet.</p>
        <p className="t4160-merk">Renaming skjer i dispatch. Hver skriving får et nytt fysisk register, og lesingene peker på det som gjelder.</p>
      </Kort>

      <Kort nr={3} tittel="Prøv selv: finn avhengighetene og se renaming">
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
      </Kort>

      <Kort nr={4} tittel="Eksamen: register renaming og avhengigheter">
        <p>Denne oppgaven spør om hva renaming gjør, og hvorfor det brukes. Løsningen viser hvilke farer som fjernes, og hva som blir igjen.</p>
        <EksamenD25Renaming />
        <p>Her skal du finne avhengighetene mellom to instruksjoner, og se at RAR aldri er en fare.</p>
        <EksamenD21Avhengigheter />
      </Kort>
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
        <span className="t4160-kt t4160-kt-grunn">Grunnforståelse: prinsippene bak dispatch, issue buffer, enheter og ROB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på utførelse, write-back og commit</span>
      </Mal>

      <Kort nr={1} tittel="Arkitekturen">
        <p>Hver instruksjon går gjennom disse stegene. Legg merke til hvor rekkefølgen lagres.</p>
        <div className="t4160-f9-scroll">
          <FigurArkitektur />
        </div>
        <ul>
          <li><strong>Dispatch:</strong> instruksjonen får en plass i ROB, og i issue buffer for sin enhetstype. Renaming skjer her.</li>
          <li><strong>Issue buffer:</strong> instruksjonen venter her til operandene er klare, og den forlater bufferen når både operandene og enheten er klare.</li>
          <li><strong>Utførelse:</strong> enheten regner ut resultatet. Det skjer bare når operandene er klare.</li>
          <li><strong>Write-back:</strong> resultatet sendes til ROB og til instruksjoner som venter på det. Verdien er da klar, men ikke skrevet til registeret.</li>
          <li><strong>Commit:</strong> ROB skriver verdien til registeret, i programrekkefølge. Først da endrer instruksjonen programmets tilstand.</li>
        </ul>
        <p className="t4160-merk">
          Læreboken (figur 4.73) deler stegene i tre: in-order issue, out-of-order execute og in-order commit. Læreboken bruker «issue» om steget der
          instruksjonen kopieres inn i en reservation station, og det kalles dispatch her. «Issue» brukes her om steget der instruksjonen
          forlater issue buffer. Figuren følger læreboken.
        </p>
      </Kort>

      <Kort nr={2} tittel="Samme sekvens, i rekkefølge og ut av rekkefølge">
        <p>I2 venter på lw. I3 er uavhengig av både I1 og I2. Markert sykel er 4, der I3 utføres mens I2 fortsatt venter.</p>
        <Tidslinje r={FIRE_I_REKKEFOLGE} vis={4} etikett="I rekkefølge: I3 må vente på I2" />
        <Tidslinje r={FIRE_UT_AV_REKKEFOLGE} vis={4} etikett="Ut av rekkefølge: I3 utføres før I2" />
        <Tegnforklaring />
        <p className="t4160-merk">
          I rekkefølge: 8 sykler, IPC 0,50. Ut av rekkefølge: 7 sykler, IPC 0,57. I3 er ferdig, men venter i F til I1 og I2 er committet,
          fordi commit skjer i programrekkefølge.
        </p>
        <SimUtforelse />
      </Kort>

      <Kort nr={3} tittel="Fra tidslinje til ytelse">
        <p>
          Det er samme prosessor og samme program, men ulik rekkefølge. Tidslinjen viser hvor lang tid det tar, og hvor mye som venter.
          Det er derfor ut-av-rekkefølge gir høyere IPC når avhengighetene tillater det.
          Den øvre grensen kalles <span className="t4160-nokkel">dataflytgrensen</span> (data flow limit): antallet instruksjoner som kan kjøres samtidig når bare sanne dataavhengigheter teller.
          Ut-av-rekkefølge-prosessorer nærmer seg denne grensen når de har nok ressurser.
        </p>
        <ProvSelv
          sporsmal={<p>I eksemplet med fire instruksjoner: hvilken av I2 og I3 kan utstedes først i ut-av-rekkefølge-modellen, og hvorfor?</p>}
          svar={<p>I3. Den er uavhengig av lw i I1, og kan starte mens I2 venter på verdien fra lw. I2 kan først utstedes når I1 er ferdig.</p>}
        />
      </Kort>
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
        <span className="t4160-kt t4160-kt-grunn">Grunnforståelse: hvorfor ROB og renaming gir presise unntak</span>
      </Mal>

      <Kort nr={1} tittel="Feil prediksjon">
        <p>
          Grenen er predikert feil. I3 og I4 starter likevel, siden prosessoren ikke venter på grenen. Når grenen er løst, tømmes alt etter
          den, og riktig sti hentes.
        </p>
        <SimSpekulasjon />
        <ProvSelv
          sporsmal={<p>Grenen I2 er predikert feil, og I3 til I6 er hentet. Hvilke av dem committes?</p>}
          svar={<p>I1, I2, I5 og I6. I3 og I4 er på feil sti, og blir forkastet. De endrer ingen registerverdi, fordi registrene bare oppdateres ved commit.</p>}
        />
      </Kort>

      <Kort nr={2} tittel="Presise unntak">
        <p>
          Et presist unntak betyr at alt før den feilende instruksjonen er committet, og at ingenting etter den har endret registrene.
          Det er ikke nok at en instruksjon er ferdig. Den må også committes i rekkefølge. ROB gir rekkefølgen, og renaming holder
          de riktige verdiene. En instruksjon som er ferdig tidlig, skriver derfor ikke over et register før eldre instruksjoner er committet.
        </p>
        <SimUnntak />
      </Kort>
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

      <Kort nr={1} tittel="Formlene">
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
      </Kort>

      <Kort nr={2} tittel="Regn selv">
        <p>Øvingsoppgaven under bruker det samme programmet som i superskalar-simuleringen. Tallene vises når du viser løsningen.</p>
        <ProvSelv
          sporsmal={<p>Et program har 8 instruksjoner og bruker 10 sykler. Hva er CPI og IPC?</p>}
          svar={<p>CPI = 10 / 8 = <strong>1,25</strong> sykler per instruksjon. IPC = 8 / 10 = <strong>0,80</strong> instruksjoner per syklus. Verdiene er hverandres inverse.</p>}
        />
        <EgenOvingCpiSpeedup />
      </Kort>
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

      <Kort nr={1} tittel="Lokalitet">
        <ul>
          <li><strong>Lokalitet i tid:</strong> er et dataelement brukt nå, er det sannsynlig at det brukes igjen snart.</li>
          <li><strong>Lokalitet i rom:</strong> er et dataelement brukt, er det sannsynlig at nabodata brukes snart.</li>
        </ul>
        <p>Lokalitet oppstår fordi vi programmerer med løkker og arrayer. Det er ikke en egenskap ved maskinen.</p>
      </Kort>

      <Kort nr={2} tittel="Lokalitet i et konkret program">
        <div className="t4160-f9-scroll">
          <FigurLokalitet />
        </div>
        <p>
          Løkka går gjennom tabellen med <code>addi x1, x1, 4</code>. Hver iterasjon bruker den samme koden, og hver adresse
          er 4 byte etter den forrige. Figuren over viser den samme ideen for C-eksemplet.
        </p>
        <ProvSelv
          sporsmal={<p>Hvorfor er det nyttig at tabellen ligger i nabominner, når løkka leser én adresse om gangen?</p>}
          svar={<p>Fordi neste adresse er 4 byte etter den forrige. Når et nivå henter nabodata med én gang, treffer neste lesing der.</p>}
        />
      </Kort>

      <Kort nr={3} tittel="Nivåene">
        <div className="t4160-f9-scroll">
          <FigurMinnehierarki />
        </div>
        <p>
          Data flyttes opp til det raske nivået når det brukes, og det som ikke er brukt på en stund, kastes ut. Et treff betyr at dataelementet
          allerede er i det raske nivået. Et bom betyr at det må hentes fra det tregere nivået. Hvordan treff og bom avgjøres, og hvor raskt det går,
          behandles i forelesning 10.
        </p>
      </Kort>

      <Kort nr={4} tittel="Gjennomsnittlig aksesstid">
        <p>Noen aksesser treffer, og andre bommer. Ventetiden blir derfor et gjennomsnitt: treffiden for alle aksessene, pluss straffen for bommene.</p>
        <div className="t4160-regning">
          <div className="t4160-regning-linje">Treffid 1 sykel, bomrate 10 %, straff 20 sykler</div>
          <div className="t4160-regning-linje">Gjennomsnitt = 1 + 0,10 · 20 = 1 + 2 = 3 sykler</div>
          <div className="t4160-regning-svar">3 sykler per aksess i snitt</div>
        </div>
        <p className="t4160-merk">Med 1 % bom blir gjennomsnittet 1 + 0,01 · 20 = 1,2 sykler. Bomraten påvirker derfor ytelsen mer enn treffiden.</p>
      </Kort>
    </div>
  );
}


// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF9() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f9`}
      intro={<p>Forelesningen viser hvordan moderne prosessorer får mer ut av hver syklus, og hvorfor minnehierarkiet er nødvendig for å holde dem fôret.</p>}
      seksjoner={[
        {
          id: 1,
          label: "5.3",
          title: "Parallellitet i tid og i rom",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En pipeline utnytter parallellitet i tid: ulike instruksjoner er i ulike steg samtidig.</p>
                  <p>En superskalar prosessor har flere enheter, og utnytter parallellitet i rom ved å starte flere instruksjoner i samme syklus.</p>
                </>
              }
              figur={<Tidslinje r={SUPERSKALAR} vis={2} etikett="Superskalar: to instruksjoner per syklus" />}
            />
          ),
        },
        {
          id: 2,
          label: "5.3",
          title: "Avhengigheter og register renaming",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>RAW er en ekte avhengighet: en instruksjon må vente på resultatet fra en tidligere. WAR og WAW er falske avhengigheter fra gjenbruk av registernavn.</p>
                  <p>Register renaming gir hver skriving sitt eget fysiske register, og fjerner WAR og WAW.</p>
                </>
              }
              figur={<FigurAvhengigheter prog={REN_EKSEMPEL} />}
            />
          ),
        },
        {
          id: 3,
          label: "5.2",
          title: "Ut-av-rekkefølge med ROB og issue buffer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Prosessoren starter en instruksjon så snart operandene er klare. Issue buffer holder de ventende instruksjonene.</p>
                  <p>ROB (reorder buffer) sørger for at resultatene skrives i programrekkefølge.</p>
                </>
              }
              figur={<FigurArkitektur />}
            />
          ),
        },
        {
          id: 4,
          label: "5.2",
          title: "Spekulasjon og presise unntak",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Speculation betyr at en instruksjon utføres før det er sikkert at den skal utføres, for eksempel etter et hopp.</p>
                  <p>Resultatene holdes tilbake til hoppet er avgjort. Da kan et unntak gjøres presist.</p>
                </>
              }
              figur={<OvKjede tittel="Spekulasjon" steg={["Utfør før hoppet er avgjort", "Hold resultatet tilbake", "Bekreft eller forkast"]} />}
            />
          ),
        },
        {
          id: 5,
          label: "5.3",
          title: "Ytelse: CPI, IPC og speedup",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>CPI er antall sykluser per instruksjon, og IPC er instruksjoner per syklus. IPC er det motsatte av CPI.</p>
                  <p>Når prosessoren utfører flere instruksjoner per syklus, blir CPI lavere enn 1.</p>
                </>
              }
              figur={<OvKjede tittel="Mål" steg={["CPI: sykluser per instruksjon", "IPC = 1 / CPI", "Speedup: ny tid mot gammel"]} />}
            />
          ),
        },
        {
          id: 6,
          label: "6.1",
          title: "Lokalitet og minnehierarki",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Lokalitet i tid betyr at en adresse brukes igjen snart. Lokalitet i rom betyr at nabo-adresser brukes samtidig.</p>
                  <p>Et minnehierarki utnytter dette: små og raske minner er nærmest prosessoren, store og trege lenger unna.</p>
                </>
              }
              figur={<FigurMinnehierarki />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f9}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 4.11 for T5.2 og T5.3, og kapittel 5.1 for T6.1 (delt med forelesning 10 og 11).</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T5.3:</strong> D25 oppgave 8.</li>
              <li><strong>T6.1</strong> (delt med forelesning 10 og 11): K26 oppgave 6, K25 oppgave 4, D24 oppgave 5, K24 oppgave 4, D23 oppgave 6 og D22 oppgave 8. D26 oppgave 7 er ikke avholdt ennå.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgave 4.31</strong> i boka for T5.3.</li>
              <li><strong>Teoriøving 6</strong> for T6.1: oppgavene 5.1, 5.2, 5.3, 5.5, 5.7, 5.10 og 5.11.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
