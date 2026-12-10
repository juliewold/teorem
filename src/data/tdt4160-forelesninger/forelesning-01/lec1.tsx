import { useState, type ReactNode } from "react";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import { FigurAbstraksjon, FigurBitByteOrd, FigurEffektskala, FigurFemKomponenter, FigurInnUt, FigurInstruksjonssyklus, FigurLagretProgram, FigurMinneHierarki, FigurPrefiks, FigurProduksjon, FigurTransistor } from "./lec1-figurer";

// Forelesning 1 (lysark: tdt4160-f1-intro.pdf). Tema 1.1 følger kapittel 1.1–1.2 og tema 1.2 følger kapittel 1.3–1.5.
// Hvert tema har samme rekkefølge: hva du skal kunne, enkel forklaring, visuelt, metode, eksamen, prøv selv, oppsummering.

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

function Figur({ children, tekst }: { children: ReactNode; tekst: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      <figcaption>{tekst}</figcaption>
    </figure>
  );
}

// Kunnskapstypene som brukes gjennom hele læremiddelet.
// «Må kunne selv»: du må skrive det ut av hodet på eksamen.
// «Kan slå opp»: det står på referansearket eller i oppgaven, og du må vite hvor.
// «Grunnforståelse»: du trenger det for å forstå oppgaven, men det testes sjelden direkte.
type Kunnskap = "maa" | "slaa" | "grunn";
const KUNNSKAP_TEKST: Record<Kunnskap, string> = {
  maa: "Må kunne selv",
  slaa: "Kan slå opp",
  grunn: "Grunnforståelse",
};

function KunnskapsTag({ type }: { type: Kunnskap }) {
  return <span className={`t4160-kt t4160-kt-${type}`}>{KUNNSKAP_TEKST[type]}</span>;
}

// Enheter omregnet til byte. 10-er-potenser (KB, GB) og 2-er-potenser (KiB, GiB) skilles tydelig.
const ENHET_BYTE = { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 2 ** 10, MiB: 2 ** 20, GiB: 2 ** 30, TiB: 2 ** 40 } as const;
type Enhet = keyof typeof ENHET_BYTE;

// Tall under 1 får flere desimaler, slik at små verdier (for eksempel 256 KiB i GiB) ikke vises som 0.
function formatTall(n: number): string {
  const desimaler = n !== 0 && Math.abs(n) < 1 ? 6 : 2;
  return n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });
}

// Interaktiv omregning: skriv inn en størrelse og velg enhet. Resultatet vises i byte og i de vanligste enhetene.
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

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <p>Målene står i boksen øverst. Her ser du hva hvert mål betyr når du skal løse en oppgave.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>De 7 datamaskintypene og deres viktigste egenskaper</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>I eksamenene K24, K25, K26 og D25 er det ingen oppgave som spør rett ut om typene. K25, oppgave 5.3 om heterogene datamaskiner er den nærmeste.</td>
            </tr>
            <tr>
              <td>De 7 store ideene i datamaskinarkitektur</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du bruker ideene når du begrunner valg, for eksempel at et hurtigbuffer skal gjøre det vanlige tilfellet raskt.</td>
            </tr>
            <tr>
              <td>Størrelser med rett prefiks, for eksempel GB og GiB</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Oppgavene gir størrelser i KiB, og K26 oppgave 6.3 krever svar i KiB. Du må regne om mellom enhetene uten å tenke etter.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p><strong>Datamaskinen</strong> tar inn data, utfører et <strong>program</strong> og gir ut et resultat. Et program er en liste med enkle steg som kalles <strong>instruksjoner</strong>.</p>
        <Figur tekst="Figur 1: Inndata går inn, datamaskinen utfører programmet, og utdata kommer ut. Den bruker energi og avgir varme.">
          <FigurInnUt />
        </Figur>

        <h4>Sju typer datamaskiner</h4>
        <p><strong>Effektforbruket</strong> er raten datamaskinen bruker energi med, altså hvor mye energi den bruker per sekund. Lysarkene oppgir at effektforbruket varierer med 12 størrelsesordener mellom typene. En <strong>størrelsesorden</strong> er en faktor 10.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Nr.</th><th>Type</th><th>Eksempel</th><th>Viktigst</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Ultralaveffekt systemer</td><td>sensor som går på batteri i mange år</td><td>svært lite energi</td></tr>
            <tr><td>2</td><td>Innvevde systemer</td><td>styring i en bil eller vaskemaskin</td><td>lav pris, pålitelig</td></tr>
            <tr><td>3</td><td>Mobiltelefoner</td><td>smarttelefon</td><td>batteritid og ytelse</td></tr>
            <tr><td>4</td><td>Bærbare datamaskiner</td><td>laptop</td><td>ytelse med batteri</td></tr>
            <tr><td>5</td><td>Stasjonære datamaskiner</td><td>PC på skrivebordet</td><td>ytelse</td></tr>
            <tr><td>6</td><td>Servere</td><td>maskin som mange brukere bruker samtidig</td><td>pålitelighet og ytelse</td></tr>
            <tr><td>7</td><td>Datasentere og superdatamaskiner</td><td>tusenvis av prosessorer i ett anlegg</td><td>svært høy ytelse og energiforbruk</td></tr>
          </tbody>
        </table>
        <p className="t4160-merk">Eksemplene i kolonnen «Eksempel» er ikke hentet fra lysarkene. Typene og rekkefølgen er det lysarkene bruker.</p>
        <Figur tekst="Figur 2: De sju typene etter effektforbruk. Plasseringen er en illustrasjon, ikke målte verdier.">
          <FigurEffektskala />
        </Figur>

        <h4>De sju store ideene</h4>
        <p>Datamaskinarkitektur bygger på sju ideer som går igjen i nesten alle datamaskiner. Du trenger ikke kunne dem utenat. Du skal kjenne igjen ideen når du ser den i en oppgave.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Idé</th><th>Hva betyr det?</th><th>Eksempel</th></tr></thead>
          <tbody>
            <tr><td>Abstraksjon</td><td>Skjul detaljer i lag, så hvert lag bare må kjenne grensesnittet til laget under</td><td>du skriver Python uten å tenke på transistorene</td></tr>
            <tr><td>Gjør det vanlige tilfellet raskt</td><td>Optimaliser det som skjer oftest</td><td>hurtigbuffer for data som brukes ofte</td></tr>
            <tr><td>Ytelse gjennom parallellitet</td><td>Gjør flere ting samtidig</td><td>flere prosessorkjerner</td></tr>
            <tr><td>Ytelse gjennom bruk av samlebånd</td><td>Del arbeidet i steg, og la flere oppgaver være i ulike steg samtidig</td><td>prosessorens samlebånd (forelesning 7)</td></tr>
            <tr><td>Ytelse gjennom prediksjon</td><td>Gjett hva som skjer neste, og rett opp hvis du tok feil</td><td>gjetting på veien etter et hopp</td></tr>
            <tr><td>Lag et hierarki av minneenheter</td><td>Små og raske minner nær prosessoren, store og trege lenger unna</td><td>hurtigbuffer, hovedminne, harddisk</td></tr>
            <tr><td>Pålitelighet gjennom redundans</td><td>Ha reserve, så systemet virker selv om en del feiler</td><td>sikkerhetskopi, flere disker</td></tr>
          </tbody>
        </table>
        <Figur tekst="Figur 3: Minnehierarkiet. Registre er raskest og minst, og harddisk er størst og tregest.">
          <FigurMinneHierarki />
        </Figur>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 4: Ett bit, en byte med åtte bit, og et 32-bit ord med fire byte.">
          <FigurBitByteOrd />
        </Figur>
        <p>Det finnes to prefikssystemer. Forskjellen er viktig, fordi de to gir ulike tall for samme navn.</p>
        <ul>
          <li><strong>Desimal</strong> (10-er-potenser): <strong>KB, MB, GB, TB</strong>. Eksempel: 1 GB = 10<sup>9</sup> byte.</li>
          <li><strong>Binær</strong> (2-er-potenser): <strong>KiB, MiB, GiB, TiB</strong>. Eksempel: 1 GiB = 2<sup>30</sup> byte.</li>
        </ul>
        <table className="t4160-tabell">
          <thead><tr><th>Desimal</th><th>Verdi</th><th>Binær</th><th>Verdi</th><th>Binær er større med</th></tr></thead>
          <tbody>
            <tr><td>KB</td><td>10<sup>3</sup></td><td>KiB</td><td>2<sup>10</sup></td><td>2,4 %</td></tr>
            <tr><td>MB</td><td>10<sup>6</sup></td><td>MiB</td><td>2<sup>20</sup></td><td>4,9 %</td></tr>
            <tr><td>GB</td><td>10<sup>9</sup></td><td>GiB</td><td>2<sup>30</sup></td><td>7,4 %</td></tr>
            <tr><td>TB</td><td>10<sup>12</sup></td><td>TiB</td><td>2<sup>40</sup></td><td>10 %</td></tr>
          </tbody>
        </table>
        <Figur tekst="Figur 5: 1 GB og 1 GiB. Den binære enheten er større, og forskjellen er 7,4 % for GB og GiB.">
          <FigurPrefiks />
        </Figur>
        <p>Skriv inn en størrelse og se hva den blir i byte og i de andre enhetene:</p>
        <PrefiksKonverter />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <p>Slik gjør du alle omregninger mellom enheter:</p>
        <ol>
          <li>Finn om enheten er 10-er (KB, GB) eller 2-er (KiB, GiB).</li>
          <li>Gjør om til byte først: 256 KiB = 256 · 2<sup>10</sup> byte.</li>
          <li>Del på det du trenger, for eksempel blokkstørrelsen. Svaret blir antall blokker.</li>
        </ol>
        <Boks tittel="Regn sammen: hvor mye større er 1 GiB enn 1 GB?" variant="tips">
          <ol>
            <li>1 GB = 1 000 000 000 byte.</li>
            <li>1 GiB = 2<sup>30</sup> = 1 073 741 824 byte.</li>
            <li>Forskjellen er 1 073 741 824 − 1 000 000 000 = 73 741 824 byte.</li>
            <li>73 741 824 / 1 000 000 000 ≈ 0,074, altså ca. <strong>7 %</strong>.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K25 oppgave 4.2: enheter i hurtigbuffer"
          sporsmal="Gitt 256 KiB, 64 byte blokker og 32-bit adresser: hvordan regner du ut antall blokker?"
          gitt={["256 KiB", "64 byte blokker", "32-bit adresser"]}
          kunne={["Gjøre om KiB til byte", "Dele på blokkstørrelsen"]}
          steg={
            <EksamenSteg>
              <li>256 KiB = 256 · 2<sup>10</sup> = 2<sup>18</sup> byte.</li>
              <li>2<sup>18</sup> / 64 = 2<sup>12</sup> = <strong>4096 blokker</strong>.</li>
            </EksamenSteg>
          }
          svar={<p>Regnemåten er den samme for alle tre oppgavene: først byte, deretter deling på blokkstørrelsen.</p>}
        />
        <EksamenBoks
          kilde="D25 oppgave 7.1: adresseformat"
          sporsmal="Hurtigbufferet er 2-veis settassosiativt, med 256 KiB og 128 byte blokker. Hvordan regner du ut antall blokker?"
          kunne={["Samme regnemåte som K25: byte først, deretter deling"]}
          steg={
            <EksamenSteg>
              <li>256 KiB = 2<sup>18</sup> byte.</li>
              <li>2<sup>18</sup> / 128 = 2<sup>11</sup> = <strong>2048 blokker</strong>.</li>
            </EksamenSteg>
          }
          svar={<p>Settassosiativiteten brukes i adresseoppdelingen, ikke i denne enhetsregningen.</p>}
        />
        <EksamenBoks
          kilde="K26 oppgave 6.3: størrelse"
          sporsmal="Hurtigbufferets størrelse skal oppgis i KiB. Hvordan gjør du det?"
          gitt={["Adresseformatet er gitt i oppgaven"]}
          kunne={["Regn om til byte først, og del på 1024 for KiB"]}
          svar={<p>Hurtigbuffer kommer i forelesning 10. Her trenger du bare enhetene.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvor mange byte kan en 32-bit adresse peke på? Skriv svaret som 2-er-potens og i GiB.">
          <p>2<sup>32</sup> byte = 4 294 967 296 byte = <strong>4 GiB</strong>.</p>
          <p>Referansearket: under «Integer Registers» står det at alle adresser er 32 bit i 32-bit RISC-V.</p>
        </Svar>
        <Svar sporsmal="Hvor mange 64-byte blokker får plass i 256 KiB?">
          <p>256 · 2<sup>10</sup> / 64 = 2<sup>12</sup> = <strong>4096 blokker</strong>. Samme regnemåte trengs i K25, oppgave 4.2.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.1" variant="tips">
          <ul>
            <li>Datamaskintypene varierer mye i effektforbruk, og det er kjøretiden som teller for ytelse.</li>
            <li>GB er 10-er-potenser og GiB er 2-er-potenser. Regn alltid om til byte først.</li>
            <li>Hurtigbuffer-oppgaver er oppgitt i KiB, så du må kunne omregningen.</li>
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
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>Rollen til applikasjonsprogramvare og systemprogramvare, herunder operativsystemet og kompilatoren</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>I eksamenene K24, K25, K26 og D25 spør ingen oppgave direkte om dette. Du må vite hvem som gjør hva når en oppgave beskriver et program.</td>
            </tr>
            <tr>
              <td>De fem hovedkomponentene i en datamaskin</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Kontrollenhet og datasti brukes i oppgaver om kontrollsignaler (K25, oppgave 2; K26, oppgave 2).</td>
            </tr>
            <tr>
              <td>Prinsippet om lagrede program</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må kunne forklare det med egne ord. Det er grunnlaget for at programtelleren henter instruksjoner fra minnet, som brukes i kontrollsignal-oppgavene (K25, oppgave 2).</td>
            </tr>
            <tr>
              <td>Produksjonsprosessen for integrerte kretser</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Kjenn hovedtrinnene. Ingen eksamen av de vi har gått gjennom spør om det.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Hva skjer under programmet ditt?</h4>
        <p>Et program du skriver, går gjennom flere lag før det kjøres på maskinvaren. Hvert lag bruker laget under gjennom et grensesnitt.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
          <tbody>
            <tr><td>Applikasjonsprogramvare</td><td>programmet du bruker til en oppgave</td></tr>
            <tr><td>Systemprogramvare</td><td>programmer som hjelper andre programmer med å virke</td></tr>
            <tr><td>Operativsystem</td><td>håndterer inn- og utdata, fordeler minne og skiller programmene fra hverandre</td></tr>
            <tr><td>Kompilator</td><td>oversetter kode fra et høynivåspråk (for eksempel Python eller C) til maskinkode</td></tr>
          </tbody>
        </table>

        <h4>De fem hovedkomponentene</h4>
        <p>Alle datamaskiner har disse fem delene. Prosessoren (CPU) består av kontrollenheten og datastien.</p>
        <ol>
          <li><strong>Inndata</strong>: tar imot informasjon fra omverdenen.</li>
          <li><strong>Utdata</strong>: sender informasjon ut til omverdenen.</li>
          <li><strong>Minne</strong>: lagrer instruksjoner og data.</li>
          <li><strong>Kontrollenhet</strong>: bestemmer hvilke signaler som er aktive i neste steg.</li>
          <li><strong>Datasti</strong>: utfører beregningene og flytter data mellom delene.</li>
        </ol>

        <h4>Prinsippet om lagrede program</h4>
        <p>Instruksjoner og data ligger i <strong>samme minne</strong>. Prosessoren ser bare tall. Det er bruken av tallet som avgjør om det er en instruksjon eller data. Derfor kan et program lagres som en fil og kjøres på en annen maskin med samme instruksjonssett.</p>

        <h4>Integrerte kretser</h4>
        <p>En <strong>transistor</strong> er en <strong>strømstyrt bryter</strong>. Den er av eller på, og det er nok for å lage logiske kretser. Å bytte mellom av og på tar tid og bruker energi.</p>
        <p>En <strong>integrert krets</strong> er en brikke med mange transistorer, laget av <strong>silisium</strong>. Silisium kan kombineres med andre materialer, og da kan man lage ledere, isolatorer og bryterne.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 6: Fire nivåer fra høynivåspråk til maskinvare. Hvert grensesnitt er stiplet i tankene: nivået over bruker nivået under gjennom det.">
          <FigurAbstraksjon />
        </Figur>
        <Figur tekst="Figur 7: Kontrollenhet og datasti er inne i prosessoren. Prosessoren er koblet til minne, og til inndata og utdata.">
          <FigurFemKomponenter />
        </Figur>
        <Figur tekst="Figur 8: Fire minneceller. De to første er instruksjoner, og de to siste er data.">
          <FigurLagretProgram />
        </Figur>
        <Figur tekst="Figur 9: Ett steg i prosessoren. PC gir adressen, instruksjonen hentes fra minnet, og resultatet skrives tilbake. Så øker PC.">
          <FigurInstruksjonssyklus />
        </Figur>
        <Figur tekst="Figur 10: En bryter som er av, og en bryter som er på.">
          <FigurTransistor />
        </Figur>
        <Figur tekst="Figur 11: Forenklet tegning av hovedtrinnene i produksjonen. Den viser ikke alle steg.">
          <FigurProduksjon />
        </Figur>
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <p>Slik går et program fra kode til utførelse:</p>
        <ol>
          <li>Du skriver kode i et høynivåspråk.</li>
          <li>Kompilatoren oversetter koden til maskinkode, altså instruksjoner som tall.</li>
          <li>Instruksjonene og dataene legges i minnet.</li>
          <li>Prosessoren henter instruksjonen på adressen programtelleren (PC) peker på.</li>
          <li>Kontrollenheten setter signalene, og datastien utfører steget (regning, registre, minne).</li>
          <li>PC peker på neste instruksjon, og prosessen gjentas.</li>
        </ol>
        <Boks tittel="Produksjon av integrerte kretser: hovedtrinnene" variant="tips">
          <ol>
            <li>En silisiumstav kuttes i tynne <strong>skiver</strong> (wafers).</li>
            <li>Skivene får mange prosesstrinn der mønstre av transistorer bygges opp.</li>
            <li>Skivene testes, og deretter kuttes de i enkeltbrikker.</li>
            <li>Brikkene pakkes, testes igjen og sendes ut.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K26 oppgave 2.2 og K25 oppgave 2.2: kontrollsignaler"
          sporsmal="Forklar hvordan kontrollsignalene får en instruksjon til å utføres riktig, for eksempel sw i K26 eller sub i K25."
          kunne={["Følg instruksjonen gjennom datastien i rekkefølge", "Knytt hvert steg til en komponent"]}
          steg={
            <EksamenSteg>
              <li>PC: hent instruksjonen fra minnet.</li>
              <li>Registerlesing: les verdiene i rs1 og rs2.</li>
              <li>ALU: regn ut, med ALU-kontrollen.</li>
              <li>Minne: les eller skriv, hvis instruksjonen gjør det.</li>
              <li>Skriving tilbake: skriv resultatet til rd.</li>
            </EksamenSteg>
          }
          svar={<p>Hvert steg må knyttes til en komponent. Kontrollsignalene for hver instruksjon går vi gjennom i forelesning 4.</p>}
        />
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

// Oversikten for forelesningen: hva du skal kunne, kunnskapstyper, eksamen, pensum, forkunnskap, referansearket og øvinger.
export function OversiktF1() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen gir deg ordene og tallene du trenger senere i faget. Eksamensrelevansen er lav, men enhetene (KiB, GiB) og begrepene datasti og kontrollenhet brukes i mange oppgaver senere.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.1:</strong> datamaskintypene, de sju store ideene og omregning mellom prefiksene KB, GB, KiB og GiB.</li>
        <li><strong>Tema 1.2:</strong> hvilke programmer som ligger mellom deg og maskinvaren, de fem hovedkomponentene, prinsippet om lagrede program og hovedtrinnene i kretsproduksjon.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Type</th><th>Hva betyr det?</th></tr></thead>
        <tbody>
          <tr><td><KunnskapsTag type="maa" /></td><td>Du må skrive det ut av hodet på eksamen.</td></tr>
          <tr><td><KunnskapsTag type="slaa" /></td><td>Det står på referansearket eller i oppgaven. Du må vite hvor.</td></tr>
          <tr><td><KunnskapsTag type="grunn" /></td><td>Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</td></tr>
        </tbody>
      </table>
      <p>I denne forelesningen trenger du ikke å slå opp noe. Referansearket blir nyttig når vi leser instruksjoner.</p>

      <Boks tittel="Eksamen i denne forelesningen" variant="eksamen">
        <p>Lav direkte eksamensrelevans. I eksamenene K24, K25, K26 og D25 spør ingen oppgave rett ut om T1.1 eller T1.2. Det du lærer her, brukes senere: enheter i hurtigbuffer-oppgaver (KiB) og begrepene datasti og kontrollenhet i oppgaver om kontrollsignaler.</p>
      </Boks>

      <Boks tittel="Pensum" variant="pensum">
        <p>Lysarkene har en foreløpig pensumliste: Patterson og Hennessy, kapittel 1.1–1.13, flere kapitler i 2–6 og appendiks A. Øvingene og forelesningene er også pensum. Lysarkene knytter tema 1.1 til kapittel 1.1–1.2 og tema 1.2 til kapittel 1.3–1.5.</p>
      </Boks>

      <Boks tittel="Forkunnskap" variant="tips">
        <p>Du trenger ikke forkunnskap om digital logikk for denne forelesningen. Den kommer i Ekstraforelesning 1 og 2 (E1 og E2), og de trengs for å forstå datastien senere. Har du tatt TTT4203 og fulgt godt med, er E1 og E2 bare repetisjon.</p>
      </Boks>

      <h3>Referansearket</h3>
      <p>Du trenger ikke referansearket i denne forelesningen. Finn det nå i Google Disk-mappen «00 Start her»: <strong>RISC-V Reference Card TDT4160</strong>.</p>
      <p>Kortet inneholder registernavnene, pseudoinstruksjonene, instruksjonslisten og bitposisjonene for formatene R, I, S, SB, U og UJ. <strong>Opcode- og funct-verdiene står ikke på kortet.</strong> I eksamen har de stått i en tabell i selve oppgaven (K25, oppgave 1).</p>

      <h3>Øvinger</h3>
      <p>Det er seks teoriøvinger (TØ1–TØ6) og fem praktiske øvinger (PØ1–PØ5). Alle må være godkjent for å gå opp til eksamen. Det er én øving i uke 36–46, og Ø1 er i uke 35. Øvingene leveres i INGInious, og programmene kjøres i Ripes.</p>
    </div>
  );
}
