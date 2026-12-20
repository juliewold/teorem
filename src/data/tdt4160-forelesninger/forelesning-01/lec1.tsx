import { ForelesningOversikt, OvDuo, type OversiktSeksjon } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { useState, type ReactNode } from "react";
import { Oppgavekort } from "../shared/oppgavekort";
import { KunnskapsTag } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { brikkeStil, ROLLE_FOR } from "../shared/farger";
import { FigurAbstraksjon, FigurBitByteOrd, FigurCpuMinne, FigurFemKomponenter, FigurInnUt, FigurPrefiks, FigurProduksjon, FigurTransistor } from "./lec1-figurer";
import { FigurMaskintyper, IdeAbstraksjon, IdeHierarki, IdeParallell, IdePrediksjon, IdeRedundans, IdeSamleband, IdeVanligTilfelle } from "./lec1-visuelt";

// Forelesning 1. Tema 1.1 dekker datamaskintyper, de sju store ideene og størrelser med prefiks (kapittel 1.1–1.2).
// Tema 1.2 dekker programmer og maskinvare, de fem hovedkomponentene og prinsippet om lagrede program (kapittel 1.3–1.5).
// Figuren kommer først, og teksten forklarer bare det figuren ikke viser.

function Svar({ sporsmal, children }: { sporsmal: string; children: ReactNode }) {
  return (
    <details className="t4160-svar lec-fold">
      <summary>{sporsmal}</summary>
      <div>{children}</div>
    </details>
  );
}

// Figur uten fast bildetekst. Teksten under figuren brukes bare når figuren trenger en forklaring som ikke står i den.
function Figur({ children, tekst }: { children: ReactNode; tekst?: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      {tekst && <figcaption>{tekst}</figcaption>}
    </figure>
  );
}

// Utregning der hver linje er ett steg, og svaret står i en egen, uthevet rute.
function Regning({ linjer, svar }: { linjer: ReactNode[]; svar: ReactNode }) {
  return (
    <div className="t4160-regning">
      {linjer.map((linje, i) => <div key={i} className="t4160-regning-linje">{linje}</div>)}
      <div className="t4160-regning-svar">{svar}</div>
    </div>
  );
}

// Enheter omregnet til byte. 10-er-potenser (KB, GB) og 2-er-potenser (KiB, GiB) skilles tydelig.
const ENHET_BYTE = { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 2 ** 10, MiB: 2 ** 20, GiB: 2 ** 30, TiB: 2 ** 40 } as const;
type Enhet = keyof typeof ENHET_BYTE;

// Tall under 1 får flere desimaler, slik at små verdier ikke vises som 0.
function formatTall(n: number): string {
  const desimaler = n !== 0 && Math.abs(n) < 1 ? 6 : 2;
  return n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });
}

// Omregning: ett tallfelt og én enhetsvelger på samme linje. Resultatet vises som fire brikker i samme farger som figurene.
function PrefiksKonverter() {
  const [verdi, setVerdi] = useState("4");
  const [enhet, setEnhet] = useState<Enhet>("GiB");
  const tall = Number(verdi.replace(",", "."));
  const gyldig = verdi.trim() !== "" && Number.isFinite(tall) && tall >= 0;
  const byte = gyldig ? tall * ENHET_BYTE[enhet] : NaN;
  const brikker = [
    { navn: "byte", verdi: byte, rolle: ROLLE_FOR.verdi },
    { navn: "KiB", verdi: byte / ENHET_BYTE.KiB, rolle: ROLLE_FOR.kilde },
    { navn: "GiB", verdi: byte / ENHET_BYTE.GiB, rolle: ROLLE_FOR.mål },
    { navn: "GB", verdi: byte / ENHET_BYTE.GB, rolle: ROLLE_FOR.valg },
  ];

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <label>
          Størrelse
          <input type="text" inputMode="decimal" value={verdi} onChange={event => setVerdi(event.target.value)} />
        </label>
        <label>
          Enhet
          <select value={enhet} onChange={event => setEnhet(event.target.value as Enhet)}>
            {(Object.keys(ENHET_BYTE) as Enhet[]).map(navn => <option key={navn} value={navn}>{navn}</option>)}
          </select>
        </label>
      </div>
      {gyldig ? (
        <div className="t4160-konverter-brikker">
          {brikker.map(b => (
            <div key={b.navn} className="t4160-konverter-brikke" style={brikkeStil(b.rolle)}>
              <span>{b.navn}</span>
              <strong>{formatTall(b.verdi)}</strong>
            </div>
          ))}
        </div>
      ) : (
        <p>Skriv inn et tall som er større enn eller lik null.</p>
      )}
    </div>
  );
}

// De sju ideene med én liten illustrasjon hver.
const SYV_IDEER: Array<{ navn: string; tekst: string; figur: ReactNode }> = [
  { navn: "Abstraksjon", tekst: "Skjul detaljer i lag.", figur: <IdeAbstraksjon /> },
  { navn: "Gjør det vanlige tilfellet raskt", tekst: "Det vanlige er ofte enklere å gjøre raskt.", figur: <IdeVanligTilfelle /> },
  { navn: "Ytelse gjennom parallellitet", tekst: "Flere oppgaver samtidig.", figur: <IdeParallell /> },
  { navn: "Ytelse gjennom bruk av samlebånd", tekst: "Flere oppgaver i gang på ulike steg.", figur: <IdeSamleband /> },
  { navn: "Ytelse gjennom prediksjon", tekst: "Gjett, og rett opp hvis det var feil.", figur: <IdePrediksjon /> },
  { navn: "Lag et hierarki av minneenheter", tekst: "Lite og raskt nær, stort og tregt lenger unna.", figur: <IdeHierarki /> },
  { navn: "Pålitelighet gjennom redundans", tekst: "Reservekomponenter tar over når noe feiler.", figur: <IdeRedundans /> },
];

// Figur og forklaring side om side der det går. På smal skjerm legges forklaringen under figuren.
function Rad({ figur, children }: { figur: ReactNode; children: ReactNode }) {
  return (
    <div className="t4160-f1-rad">
      <Figur>{figur}</Figur>
      <div className="t4160-f1-tekst">{children}</div>
    </div>
  );
}

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema t4160-f1">
      <section>
        <h3>Hva gjør en datamaskin?</h3>
        <Rad figur={<FigurInnUt />}>
          <p>Et program er en liste med enkle steg, kalt <span className="t4160-nokkel">instruksjoner</span>. Datamaskinen tar inn data, utfører programmet og gir ut et resultat.</p>
        </Rad>
      </section>

      <section>
        <h3>Datamaskintyper</h3>
        <Rad figur={<FigurMaskintyper />}>
          <p>Hver type er bygget for ett mål: lav pris, batteritid, ytelse eller pålitelighet.</p>
          <p>Effektforbruket varierer med tolv størrelsesordener mellom den minste og den største, og ytelsen varierer nesten like mye.</p>
        </Rad>
      </section>

      <section>
        <h3>Samme beregning, ulik ytelse</h3>
        <p>Matrisemultiplikasjon av to 1024 × 1024-matriser gir samme svar i begge versjonene. Den naive løkken bruker 101,5 sekunder, og numpy bruker 0,1 sekund.</p>
        <Regning
          linjer={[<span key="a">101,5 s : 0,1 s</span>]}
          svar={<span>≈ <strong>1000 ganger raskere</strong></span>}
        />
        <p>Forskjellen kommer av hvor godt programmet utnytter maskinen. Det er hovedgrunnen til at faget ser på hvordan maskinvaren virker.</p>
      </section>

      <section>
        <h3>De sju store ideene</h3>
        <p>Spør deg selv hvilken idé en oppgave bruker.</p>
        <div className="t4160-ideer">
          {SYV_IDEER.map(idé => (
            <article key={idé.navn} className="t4160-ide">
              <div className="t4160-ide-figur">{idé.figur}</div>
              <h4>{idé.navn}</h4>
              <p>{idé.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3>Bit, byte og ord</h3>
        <Rad figur={<FigurBitByteOrd />}>
          <p>Ett bit er ett siffer. En byte er 8 bit. Et ord er 4 byte, altså 32 bit.</p>
        </Rad>
      </section>

      <section>
        <h3>Prefiks: 10-er eller 2-er</h3>
        <Rad figur={<FigurPrefiks />}>
          <p><span className="t4160-nokkel">Desimale</span> prefiks (KB, MB, GB) er 10-er-potenser. <span className="t4160-nokkel">Binære</span> prefiks (KiB, MiB, GiB) er 2-er-potenser.</p>
          <p>Hvor mye større er 1 GiB enn 1 GB?</p>
          <Regning
            linjer={[
              <span key="a">1 073 741 824 byte − 1 000 000 000 byte</span>,
              <span key="b">= 73 741 824 byte</span>,
            ]}
            svar={<span>73 741 824 / 1 000 000 000 ≈ <strong>7,4 % større</strong></span>}
          />
        </Rad>
        <PrefiksKonverter />
      </section>

      <section>
        <Oppgavekort
          kilde="Illustrasjon"
          tittel="Adresser i 32 bit"
          type="illustrasjon"
          oppgave={<p>Adressene er 32 bit, og minnet er byte-adressert. Hvor mange byte kan prosessoren adressere, og hvor mange GiB er det?</p>}
          kunne={["potenser av 2", "GiB er 2³⁰ byte"]}
          losning={
            <Regning
              linjer={[
                <span key="a">Antall adresser: 2<sup>32</sup> = 4 294 967 296</span>,
                <span key="b">Én adresse peker på én byte</span>,
                <span key="c">2<sup>32</sup> / 2<sup>30</sup> = 2<sup>2</sup></span>,
              ]}
              svar={<span>4 GiB</span>}
            />
          }
          svar={<p><strong>2<sup>32</sup> byte = 4 GiB.</strong></p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvor mange byte er 4 KiB?">
          <p>4 KiB = 4 · 2<sup>10</sup> byte = <strong>4096 byte</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvor mange byte er 2 GB?">
          <p>2 GB = 2 · 10<sup>9</sup> = <strong>2 000 000 000 byte</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvor mange bit er 2 GB?">
          <p>Én byte er 8 bit. 2 · 10<sup>9</sup> byte · 8 = <strong>16 · 10<sup>9</sup> bit</strong>.</p>
        </Svar>
      </section>

      <section>
        <div className="t4160-husk">
          <div><strong>GB = 10⁹ byte</strong> og <strong>GiB = 2³⁰ byte</strong></div>
          <div>Regn om til byte først</div>
          <div>Oppgaver oppgir ofte KiB</div>
        </div>
      </section>
    </div>
  );
}

// ---------- Tema 1.2: Under overflaten ----------

export function Tema12() {
  return (
    <div className="t4160-tema t4160-f1">
      <section>
        <h3>Fra program til maskinvare</h3>
        <Rad figur={<FigurAbstraksjon />}>
          <ul className="t4160-legend">
            <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>Applikasjon</span> Applikasjonsprogramvaren er programmene du bruker, for eksempel nettleseren eller et spill.</li>
            <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.kilde)}>System</span> Systemprogramvaren ligger mellom applikasjonen og maskinvaren. Operativsystemet håndterer inn- og utdata og minnet, og kompilatoren oversetter høynivåkode til assemblykode. Assembleren oversetter assemblykode til maskinkode.</li>
            <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.mål)}>Maskinvare</span> Prosessoren, minnet og inn- og utdata.</li>
          </ul>
        </Rad>
      </section>

      <section>
        <h3>De fem hovedkomponentene</h3>
        <Rad figur={<FigurFemKomponenter />}>
          <p>Tallene 1–5 er de fem komponentene. Kontrollenhet og datasti er prosessoren.</p>
        </Rad>
      </section>

      <section>
        <h3>Prinsippet om lagrede program</h3>
        <Rad figur={<FigurCpuMinne />}>
          <p>Instruksjoner er tall, og programmet lagres i minnet på samme måte som data. Prosessoren henter instruksjonene og dataene fra minnet.</p>
        </Rad>
      </section>

      <section>
        <h3>Transistorer og integrerte kretser</h3>
        <Rad figur={<FigurTransistor />}>
          <p>En <span className="t4160-nokkel">transistor</span> er en bryter som er av eller på, og som styres av et elektrisk signal. En <span className="t4160-nokkel">integrert krets</span> er en brikke med mange transistorer.</p>
        </Rad>
      </section>

      <section>
        <h3>Produksjon</h3>
        <Rad figur={<FigurProduksjon />}>
          <p>Brikkene lages av silisium i 20 til 40 prosesstrinn. Hver skive blir mange brikker, og de testes før de sendes ut.</p>
        </Rad>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvilken komponent tar imot tastetrykk?">
          <p><strong>Inndata.</strong></p>
        </Svar>
        <Svar sporsmal="Hva er forskjellen på kontrollenheten og datastien?">
          <p>Kontrollenheten bestemmer hvilke signaler som er aktive. Datastien utfører beregningene og flytter data.</p>
        </Svar>
        <Svar sporsmal="Kan prosessoren se på et tall i minnet og vite om det er en instruksjon?">
          <p>Ikke av selve bitene. Det er hvordan programmet bruker tallet som avgjør om det er en instruksjon eller data.</p>
        </Svar>
      </section>

      <section>
        <div className="t4160-husk">
          <div>Fem deler: inndata, utdata, minne, kontrollenhet og datasti</div>
          <div>Instruksjoner og data ligger i samme minne</div>
          <div>Kontrollenheten setter signalene, datastien utfører steget</div>
        </div>
      </section>
    </div>
  );
}

// Innledningen til hele forelesningen: ett kort avsnitt.
const INTRO_F1 = (
  <p>Forelesningen gir deg begrepene resten av faget bygger på: hva en datamaskin består av, og hvordan programmet ditt havner i maskinvaren.</p>
);

// En kort introduksjon til hvert tema, i forelesningens rekkefølge.
const OVERSIKT_SEKSJONER_F1: OversiktSeksjon[] = [
  {
    id: 1,
    label: "1.1",
    title: "Datamaskintyper og de sju store ideene",
    children: (
      <OvDuo
        tekst={
          <>
            <p>Datamaskiner finnes i mange typer, fra innvevde systemer til superdatamaskiner. De bygges likevel etter de samme sju store ideene: abstraksjon, å gjøre det vanlige tilfellet raskt, parallellitet, samlebånd, prediksjon, minnehierarki og redundans.</p>
            <p>Den viktigste er <strong>abstraksjon</strong>: hvert lag skjuler detaljene under seg, og bare grensesnittet mot laget over er viktig.</p>
            <p>Størrelser måles med prefiks. KB er 1000 byte, mens KiB er 1024 byte.</p>
          </>
        }
        figur={<FigurAbstraksjon />}
      />
    ),
  },
  {
    id: 2,
    label: "1.2",
    title: "Under overflaten",
    children: (
      <OvDuo
        tekst={
          <>
            <p>Programmet ditt kjøres via <strong>systemprogramvare</strong>. Operativsystemet styrer I/O og minne, og <strong>kompilatoren</strong> oversetter høynivåkode til maskinkode.</p>
            <p>Maskinvaren har fem komponenter. Instruksjoner og data ligger i samme minne, og det kalles <strong>prinsippet om lagrede program</strong>.</p>
            <p>Brikkene lages av silisium: transistorene er strømstyrte brytere, og mange like kretser lages samtidig på en skive som deles opp etterpå.</p>
          </>
        }
        figur={<FigurFemKomponenter />}
      />
    ),
  },
];

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema,
// og sammenleggbare seksjoner for læringsmål, pensum, referansekort, eksamensoppgaver, øvinger og kunnskapstyper.
export function OversiktF1() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f1`}
      intro={INTRO_F1}
      seksjoner={OVERSIKT_SEKSJONER_F1}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f1}
      supplerende={[
        {
          tittel: "Forkunnskap",
          children: (
            <p>Du bør kunne programmere, men ikke et bestemt språk. Digitalteknikken som trengs, står i ekstraforelesning E1 og E2.</p>
          ),
        },
        {
          tittel: "Pensum",
          children: (
            <p>Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>. Læringsutbyttet peker til kapittel 1.1–1.2 for T1.1, og kapittel 1.3–1.5 for T1.2.</p>
          ),
        },
        {
          tittel: "Referansekort",
          children: (
            <>
              <p>Referansekortet for RISC-V ligger i faget. Du må vite hvor du finner det.</p>
              <ReferansekortKnapp />
            </>
          ),
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <p>Ingen eksamensoppgaver fra 2021 til 2026 handler direkte om T1.1 og T1.2. Prefiksene brukes likevel i minneoppgaver, for eksempel 256 KiB hurtigbuffer i K25 oppgave 4.2.</p>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgaver i boka:</strong> 1.1 og 1.2 for T1.1, og 1.3 og 1.11 for T1.2.</li>
              <li>Én øving leveres hver uke fra uke 36 til og med uke 46. Alle øvingene må være godkjent for å gå opp til eksamen.</li>
              <li><strong>Øvingsforelesning 1</strong> går gjennom øvingsopplegget. Øvingene leveres i INGInious, og de praktiske øvingene skrives i Ripes.</li>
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
