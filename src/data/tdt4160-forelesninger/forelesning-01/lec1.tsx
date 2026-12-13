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

type Boksvariant = "tips" | "pensum" | "ikke-pensum" | "eksamen";

function Boks({ tittel, children, variant = "tips" }: { tittel: string; children: ReactNode; variant?: Boksvariant }) {
  return (
    <aside className={`t4160-boks t4160-boks-${variant}`}>
      <strong>{tittel}</strong>
      <div>{children}</div>
    </aside>
  );
}

function Svar({ sporsmal, children }: { sporsmal: string; children: ReactNode }) {
  return (
    <details className="t4160-svar">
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
  { navn: "Gjør det vanlige tilfellet raskt", tekst: "Det sjeldne kan være tregere.", figur: <IdeVanligTilfelle /> },
  { navn: "Ytelse gjennom parallellitet", tekst: "Flere oppgaver samtidig.", figur: <IdeParallell /> },
  { navn: "Ytelse gjennom bruk av samlebånd", tekst: "Flere oppgaver i gang på ulike steg.", figur: <IdeSamleband /> },
  { navn: "Ytelse gjennom prediksjon", tekst: "Gjett, og rett opp hvis det var feil.", figur: <IdePrediksjon /> },
  { navn: "Lag et hierarki av minneenheter", tekst: "Lite og raskt nær, stort og tregt lenger unna.", figur: <IdeHierarki /> },
  { navn: "Pålitelighet gjennom redundans", tekst: "Reserve gjør at systemet virker.", figur: <IdeRedundans /> },
];

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Datamaskiner</h3>
        <Figur>
          <FigurInnUt />
        </Figur>
        <p>Et program er en liste med enkle steg, kalt <span className="t4160-nokkel">instruksjoner</span>. Datamaskinen tar inn data, utfører programmet og gir ut et resultat.</p>
        <Figur>
          <FigurMaskintyper />
        </Figur>
        <p><span className="t4160-nokkel">Effekt</span> måles i watt og er hvor mye energi maskinen bruker per sekund. Figuren viser at effekten varierer mye mellom datamaskintypene.</p>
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
        <h3>Størrelser og prefiks</h3>
        <Figur>
          <FigurBitByteOrd />
        </Figur>
        <p><span className="t4160-nokkel">Desimale</span> prefiks (KB, MB, GB) er 10-er-potenser. <span className="t4160-nokkel">Binære</span> prefiks (KiB, MiB, GiB) er 2-er-potenser.</p>
        <Figur>
          <FigurPrefiks />
        </Figur>
        <p>Hvor mye større er 1 GiB enn 1 GB?</p>
        <Regning
          linjer={[
            <span key="a">1 073 741 824 byte − 1 000 000 000 byte</span>,
            <span key="b">= 73 741 824 byte</span>,
          ]}
          svar={<span>73 741 824 / 1 000 000 000 ≈ <strong>7,4 % større</strong></span>}
        />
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
        <Svar sporsmal="Gi to eksempler på parallellitet i en CPU.">
          <p>Flere kjerner som kjører hver sin oppgave samtidig. Flere instruksjoner i gang samtidig i et samlebånd.</p>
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
    <div className="t4160-tema">
      <section>
        <h3>Fra programmet til maskinvaren</h3>
        <Figur>
          <FigurAbstraksjon />
        </Figur>
        <ul className="t4160-legend">
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>Applikasjon</span> Applikasjonsprogramvaren er programmene du bruker, for eksempel nettleseren eller et spill.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.kilde)}>System</span> Systemprogramvaren ligger mellom applikasjonen og maskinvaren. Operativsystemet håndterer inn- og utdata og minnet, og kompilatoren oversetter høynivåkode til maskinkode.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.mål)}>Maskinvare</span> Prosessoren, minnet og inn- og utdata.</li>
        </ul>
      </section>

      <section>
        <h3>De fem hovedkomponentene</h3>
        <Figur tekst="Tallene 1–5 er de fem komponentene. Kontrollenhet og datasti er prosessoren.">
          <FigurFemKomponenter />
        </Figur>
      </section>

      <section>
        <h3>Prinsippet om lagrede program</h3>
        <Figur>
          <FigurCpuMinne />
        </Figur>
        <p>Instruksjoner og data ligger i samme minne. Derfor kan et program lagres som en fil og kjøres på en annen maskin med samme instruksjonssett.</p>
        <p>Prosessoren ser bare tall. Det er hvordan tallene brukes som avgjør om de er instruksjoner eller data.</p>
      </section>

      <section>
        <h3>Transistorer og integrerte kretser</h3>
        <Figur>
          <FigurTransistor />
        </Figur>
        <p>En <span className="t4160-nokkel">transistor</span> er en bryter som styres av et elektrisk signal. Når signalet er høyt, er bryteren på. En <span className="t4160-nokkel">integrert krets</span> er en brikke med mange transistorer.</p>
        <Figur>
          <FigurProduksjon />
        </Figur>
        <p>Brikkene lages av silisium i 20 til 40 prosesstrinn. Hver skive blir mange brikker, og de testes før de sendes ut.</p>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvilken komponent tar imot tastetrykk?">
          <p><strong>Inndata.</strong></p>
        </Svar>
        <Svar sporsmal="Hva er forskjellen på kontrollenheten og datastien?">
          <p>Kontrollenheten bestemmer hvilke signaler som er aktive. Datastien utfører beregningene og flytter data.</p>
        </Svar>
        <Svar sporsmal="Hvorfor kan et program kjøres på en annen maskin med samme instruksjonssett?">
          <p>Instruksjonene er tall som prosessoren tolker likt på begge maskinene. Programmet trenger ikke oversettes på nytt.</p>
        </Svar>
        <Svar sporsmal="Hva skjer med en defekt brikke?">
          <p>Den merkes under testene og sendes ikke videre til kunden.</p>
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

// Oversikten for forelesningen: hva du skal kunne, kunnskapstyper, eksamen, pensum, forkunnskap, referansekortet og øvinger.
export function OversiktF1() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen gir deg begrepene du trenger i resten av faget: størrelser i byte, hvordan programmer kjøres på maskinvaren, og de fem hovedkomponentene.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.1:</strong> datamaskintypene, de sju store ideene og omregning mellom KB, GB, KiB og GiB.</li>
        <li><strong>Tema 1.2:</strong> programmene mellom deg og maskinvaren, de fem hovedkomponentene, lagrede program og trinnene i produksjonen av integrerte kretser.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <ul className="t4160-kunnskap-liste">
        <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
        <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
        <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
      </ul>

      <Boks tittel="Eksamen" variant="eksamen">
        <p>Eksamensoppgavene bruker KB og KiB. For eksempel bruker eksamen 2024 «32 KiB» og eksamen 2025 «256 KiB». Hovedkomponentene fra tema 1.2 brukes igjen i forelesning 4, der du bygger en enkel datasti.</p>
      </Boks>

      <Boks tittel="Pensum" variant="pensum">
        <p>Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>, kapittel 1.1–1.5. Tema 1.1 dekker kapittel 1.1–1.2, og tema 1.2 dekker kapittel 1.3–1.5. Foreløpig pensum for hele faget er kapittel 1.1–1.13.</p>
      </Boks>

      <Boks tittel="Forkunnskap" variant="tips">
        <p>Du trenger ingen forkunnskap om digital logikk her. Ekstraforelesning 1 og 2 gir bakgrunnen du trenger for datastien.</p>
      </Boks>

      <h3>Referansekortet</h3>
      <p>Referansekortet for RISC-V ligger i faget. Du får det også i eksamensoppgavene, så du må vite hvor du finner det.</p>
      <ReferansekortKnapp />

      <h3>Øvinger</h3>
      <ul>
        <li>Seks teoriøvinger (TØ1–TØ6) og fem praktiske øvinger (PØ1–PØ5). Alle er obligatoriske.</li>
        <li>Det skal leveres én øving hver uke fra uke 36 til og med uke 46. Fristen er kl. 16:00 fredag.</li>
        <li>Ø1 er en forelesning om øvingsopplegget i uke 35.</li>
        <li>Øvingene leveres i INGInious. De praktiske programmene kjøres i Ripes.</li>
      </ul>
    </div>
  );
}
