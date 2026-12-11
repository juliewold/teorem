import { useState, type ReactNode } from "react";
import { Eksamenskort, LosningSteg, Steg, Tall } from "../shared/eksamenskort";
import { KunnskapsTag } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { FigurAbstraksjon, FigurBitByteOrd, FigurFemKomponenter, FigurInnUt, FigurInstruksjonssyklus, FigurLagretProgram, FigurPrefiks, FigurProduksjon, FigurTransistor } from "./lec1-figurer";
import { FigurMaskintyper, IdeAbstraksjon, IdeHierarki, IdeParallell, IdePrediksjon, IdeRedundans, IdeSamleband, IdeVanligTilfelle } from "./lec1-visuelt";

// Forelesning 1. Tema 1.1 dekker datamaskintyper, de sju store ideene og størrelser med prefiks (kapittel 1.1–1.2).
// Tema 1.2 dekker programmer og maskinvare, de fem hovedkomponentene og prinsippet om lagrede program (kapittel 1.3–1.5).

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

// Figur med valgfri bildetekst. Bildeteksten brukes bare når figuren trenger en forklaring som ikke står i selve figuren.
function Figur({ children, tekst }: { children: ReactNode; tekst?: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      {tekst && <figcaption>{tekst}</figcaption>}
    </figure>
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

// Omregning: skriv inn en størrelse og velg enhet. Resultatet vises i byte og i de vanligste enhetene.
function PrefiksKonverter() {
  const [verdi, setVerdi] = useState("4");
  const [enhet, setEnhet] = useState<Enhet>("GiB");
  const tall = Number(verdi.replace(",", "."));
  const gyldig = verdi.trim() !== "" && Number.isFinite(tall) && tall >= 0;
  const byte = gyldig ? tall * ENHET_BYTE[enhet] : NaN;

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
        <ul>
          <li>{formatTall(tall)} {enhet} = <strong>{formatTall(byte)} byte</strong></li>
          <li>= {formatTall(byte / ENHET_BYTE.KiB)} KiB</li>
          <li>= {formatTall(byte / ENHET_BYTE.GiB)} GiB</li>
          <li>= {formatTall(byte / ENHET_BYTE.GB)} GB</li>
        </ul>
      ) : (
        <p>Skriv inn et tall som er større enn eller lik null.</p>
      )}
    </div>
  );
}

// De sju ideene med én liten illustrasjon hver.
const SYV_IDEER: Array<{ navn: string; tekst: string; figur: ReactNode }> = [
  { navn: "Abstraksjon", tekst: "Skjul detaljer i lag. Hvert lag trenger bare grensesnittet til laget under.", figur: <IdeAbstraksjon /> },
  { navn: "Gjør det vanlige raskt", tekst: "Optimaliser det som skjer oftest. Det sjeldne kan få være tregere.", figur: <IdeVanligTilfelle /> },
  { navn: "Parallellitet", tekst: "Gjør flere ting samtidig, for eksempel med flere prosessorkjerner.", figur: <IdeParallell /> },
  { navn: "Samlebånd", tekst: "Del arbeidet i steg, slik at flere oppgaver er i gang samtidig.", figur: <IdeSamleband /> },
  { navn: "Prediksjon", tekst: "Gjett hva som skjer neste. Rett opp hvis gjetningen var feil.", figur: <IdePrediksjon /> },
  { navn: "Minnehierarki", tekst: "Små og raske minner nær prosessoren, store og trege lenger unna.", figur: <IdeHierarki /> },
  { navn: "Redundans", tekst: "Ha reserve, så systemet virker selv om en del feiler.", figur: <IdeRedundans /> },
];

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Datamaskiner</h3>
        <p>En datamaskin tar inn data, utfører et program og gir ut et resultat. Et program består av enkle steg som kalles <strong>instruksjoner</strong>.</p>
        <Figur>
          <FigurInnUt />
        </Figur>
        <p>Datamaskiner finnes i mange størrelser, med svært ulikt energiforbruk. Hver type har sin viktigste egenskap: batteritid i mobiltelefonen, pris i innvevde systemer og pålitelighet i servere.</p>
        <Figur>
          <FigurMaskintyper />
        </Figur>
      </section>

      <section>
        <h3>De sju store ideene</h3>
        <p>Nesten alle datamaskiner bygger på de samme sju ideene. Når du leser en oppgave, spør deg selv hvilken idé som brukes.</p>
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
        <p><strong>Desimale</strong> prefiks er 10-er-potenser: KB, MB, GB. <strong>Binære</strong> prefiks er 2-er-potenser: KiB, MiB, GiB. Samme navn gir ulike tall.</p>
        <Figur>
          <FigurBitByteOrd />
        </Figur>
        <Figur>
          <FigurPrefiks />
        </Figur>
        <p>Hvor mye større er 1 GiB enn 1 GB? Regn sammen, steg for steg.</p>
        <LosningSteg>
          <Steg tittel="1 GB i byte" hvorfor="GB er en 10-er-potens, så 1 GB er 10⁹ byte.">
            <p><Tall rolle="verdi">1 000 000 000 byte</Tall></p>
          </Steg>
          <Steg tittel="1 GiB i byte" hvorfor="GiB er en 2-er-potens, så 1 GiB er 2³⁰ byte.">
            <p><Tall rolle="kilde">1 073 741 824 byte</Tall></p>
          </Steg>
          <Steg tittel="Forskjellen i byte" hvorfor="Forskjellen viser hvor mye ekstra GiB gir sammenlignet med GB.">
            <p><Tall rolle="valg">1 073 741 824 − 1 000 000 000 = 73 741 824 byte</Tall></p>
          </Steg>
          <Steg tittel="Forskjellen i prosent av GB" hvorfor="Prosent viser forskjellen i forhold til utgangspunktet, som er GB.">
            <p><Tall rolle="mål">73 741 824 / 1 000 000 000 ≈ 0,074, altså ca. 7,4 %</Tall></p>
          </Steg>
        </LosningSteg>
        <p>Prøv selv med egne tall:</p>
        <PrefiksKonverter />
      </section>

      <section>
        <h3>Illustrasjon: fra bit til adresse</h3>
        <p>Dette er en enkel illustrasjon av bit, adresser og enheter. Den er ikke en eksamensoppgave.</p>
        <Eksamenskort
          kilde="Illustrasjon"
          type="illustrasjon"
          oppgave={<p>Adressene er 32 bit, og minnet er byte-adressert. Hvor mange byte kan prosessoren adressere, og hvor mange GiB er det?</p>}
          kunne={["potenser av 2", "GiB er 2³⁰ byte"]}
          finne={<p>Antall byte som kan adresseres, og størrelsen i GiB.</p>}
          losning={
            <LosningSteg>
              <Steg tittel="Antall adresser" hvorfor="Hvert bit kan være 0 eller 1. Med 32 bit blir det 2³² mulige adresser.">
                <p><Tall rolle="verdi">2<sup>32</sup> = 4 294 967 296 adresser</Tall></p>
              </Steg>
              <Steg tittel="Byte per adresse" hvorfor="Minnet er byte-adressert, så hver adresse peker på én byte.">
                <p><Tall rolle="kilde">1 adresse = 1 byte</Tall></p>
              </Steg>
              <Steg tittel="Gjør om til GiB" hvorfor="1 GiB er 2³⁰ byte, så vi deler antall byte på 2³⁰.">
                <p><Tall rolle="mål">2<sup>32</sup> / 2<sup>30</sup> = 2<sup>2</sup> = 4 GiB</Tall></p>
              </Steg>
            </LosningSteg>
          }
          svar={<p><strong>2<sup>32</sup> byte = 4 GiB.</strong></p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hvor mange byte er 4 KiB?">
          <p>4 KiB = 4 · 2<sup>10</sup> byte = <strong>4096 byte</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvor mange byte er 2 GB?">
          <p>2 GB = 2 · 10<sup>9</sup> = <strong>2 000 000 000 byte</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.1" variant="tips">
          <ul>
            <li>Datamaskintypene varierer mye i energibruk, og hver type har sin viktigste egenskap.</li>
            <li>GB er 10-er-potenser og GiB er 2-er-potenser. Regn alltid om til byte først.</li>
            <li>Størrelser i oppgaver oppgis ofte i KiB, så du må kunne omregningen.</li>
          </ul>
        </Boks>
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
        <p>Programmet du skriver, går gjennom flere lag før det kjøres på maskinvaren. Applikasjonsprogramvaren er programmene du bruker, for eksempel nettleseren eller et spill. Systemprogramvaren ligger mellom applikasjonen og maskinvaren, og består av operativsystemet og kompilatoren. Kompilatoren oversetter høynivåkode til maskinkode. Operativsystemet håndterer inn- og utdata og fordeler minnet mellom programmene.</p>
        <Figur>
          <FigurAbstraksjon />
        </Figur>
      </section>

      <section>
        <h3>De fem hovedkomponentene</h3>
        <p>Prosessoren består av kontrollenheten og datastien. Minnet og inn- og utdata er koblet til prosessoren.</p>
        <Figur>
          <FigurFemKomponenter />
        </Figur>
      </section>

      <section>
        <h3>Prinsippet om lagrede program</h3>
        <p>Instruksjoner og data ligger i samme minne. Derfor kan et program lagres som en fil og kjøres på en annen maskin med samme instruksjonssett.</p>
        <Figur>
          <FigurLagretProgram />
        </Figur>
        <Figur>
          <FigurInstruksjonssyklus />
        </Figur>
      </section>

      <section>
        <h3>Transistorer og integrerte kretser</h3>
        <p>En <strong>transistor</strong> er en bryter som er av eller på, og styres av et elektrisk signal (i praksis spenningen på porten). Det er nok til å bygge logiske kretser.</p>
        <Figur>
          <FigurTransistor />
        </Figur>
        <p>En <strong>integrert krets</strong> er en brikke med mange transistorer, laget av silisium. Den lages i mange steg.</p>
        <Figur>
          <FigurProduksjon />
        </Figur>
      </section>

      <section>
        <h3>Eksamensoppgaver</h3>
        <p>Oppgaver om datastien og kontrollsignalene står i forelesning 4, der komponentene er gjennomgått i detalj.</p>
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hvilken komponent tar imot tastetrykk?">
          <p><strong>Inndata.</strong></p>
        </Svar>
        <Svar sporsmal="Hva er forskjellen på kontrollenheten og datastien?">
          <p>Kontrollenheten bestemmer hvilke signaler som er aktive. Datastien utfører beregningene og flytter data.</p>
        </Svar>
        <Svar sporsmal="Hvorfor kan et program kjøres på en annen maskin med samme instruksjonssett?">
          <p>Instruksjonene er tall som prosessoren tolker likt på begge maskinene. Programmet trenger ikke oversettes på nytt.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.2" variant="tips">
          <ul>
            <li>Datamaskinen har fem deler: inndata, utdata, minne, kontrollenhet og datasti.</li>
            <li>Instruksjoner og data ligger i samme minne. Prosessoren henter instruksjonen på adressen i PC.</li>
            <li>Kontrollenheten setter signalene, og datastien utfører steget.</li>
          </ul>
        </Boks>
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
        <li><strong>Tema 1.1:</strong> datamaskintypene, de sju store ideene og omregning mellom prefiksene KB, GB, KiB og GiB.</li>
        <li><strong>Tema 1.2:</strong> hvilke programmer som ligger mellom deg og maskinvaren, de fem hovedkomponentene, prinsippet om lagrede program og hovedtrinnene i produksjonen av integrerte kretser.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <ul className="t4160-kunnskap-liste">
        <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
        <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
        <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
      </ul>

      <Boks tittel="Eksamen" variant="eksamen">
        <p>Enheter og prefiks brukes i oppgaver om minne og hurtigbuffer senere i faget. Datastien og kontrollsignalene, som er hovedkomponentene i tema 1.2, brukes i forelesning 4.</p>
      </Boks>

      <Boks tittel="Pensum" variant="pensum">
        <p>Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>, kapittel 1.1–1.5. Tema 1.1 dekker kapittel 1.1–1.2, og tema 1.2 dekker kapittel 1.3–1.5.</p>
      </Boks>

      <Boks tittel="Forkunnskap" variant="tips">
        <p>Du trenger ingen forkunnskap om digital logikk her. Ekstraforelesning 1 og 2 gir bakgrunnen du trenger for datastien.</p>
      </Boks>

      <h3>Referansekortet</h3>
      <p>RISC-V Reference Card TDT4160 er et oppslagskort med registernavn, instruksjonsformater og pseudoinstruksjoner. Du trenger det fra forelesning 2, ikke i denne forelesningen.</p>
      <p>Opcode- og funct-verdiene står ikke på kortet. Når du trenger dem, står de i oppgaven.</p>
      <ReferansekortKnapp />

      <h3>Øvinger</h3>
      <p>Det er seks teoriøvinger (TØ1–TØ6) og fem praktiske øvinger (PØ1–PØ5). Alle må være godkjent for å gå opp til eksamen. Det skal leveres én øving hver uke fra uke 36 til og med uke 46. Ø1 er en forelesning om øvingsopplegget i uke 35. Øvingene leveres i INGInious, og programmene kjøres i Ripes.</p>
    </div>
  );
}
