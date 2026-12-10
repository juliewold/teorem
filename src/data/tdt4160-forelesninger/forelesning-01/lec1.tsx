import type { ReactNode } from "react";
import { FigurEffektskala, FigurFemKomponenter, FigurInnUt, FigurLag, FigurLagretProgram, FigurProduksjon, FigurTransistor } from "./lec1-figurer";

// Forelesning 1 (lysark: tdt4160-f1-intro.pdf). Temaene følger lysarkene: 1.1 og 1.2.

function Boks({ tittel, children, variant = "tips" }: { tittel: string; children: ReactNode; variant?: "tips" | "pensum" | "ikke-pensum" }) {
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

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva gjør en datamaskin?</h3>
        <p><strong>Datamaskinen</strong> tar inn data, utfører et <strong>program</strong> og gir ut et resultat. Et program er en liste med enkle steg som kalles <strong>instruksjoner</strong>.</p>
        <Figur tekst="Figur 1: Inndata går inn, datamaskinen utfører programmet, og utdata kommer ut. Den bruker energi og avgir varme.">
          <FigurInnUt />
        </Figur>
      </section>

      <section>
        <h3>Sju typer datamaskiner</h3>
        <p>Datamaskiner finnes i mange størrelser. Forskjellen i <strong>effektforbruk</strong> er svært stor, omtrent 12 størrelsesordener. <strong>Effektforbruket</strong> er raten datamaskinen bruker energi med, altså hvor mye energi den bruker per sekund. En <strong>størrelsesorden</strong> er en faktor 10.</p>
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
        <Figur tekst="Figur 2: De sju typene etter effektforbruk. Plasseringen er en illustrasjon, ikke målte verdier.">
          <FigurEffektskala />
        </Figur>
        <p className="t4160-merk">Eksemplene i tabellen er tatt med for å gjøre typene konkrete. De er ikke hentet fra lysarkene.</p>
      </section>

      <section>
        <h3>De sju store ideene</h3>
        <p>Datamaskinarkitektur bygger på sju ideer som går igjen i nesten alle datamaskiner. Du trenger ikke kunne dem utenat nå. Du skal kjenne igjen ideen når du ser den senere.</p>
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
      </section>

      <section>
        <h3>Størrelser: GB og GiB</h3>
        <p>Størrelser av data skrives med prefikser. Det finnes to systemer, og forskjellen er viktig:</p>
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
        <Boks tittel="Regn sammen: hvor mye større er 1 GiB enn 1 GB?">
          <ol>
            <li>1 GB = 1 000 000 000 byte.</li>
            <li>1 GiB = 2<sup>30</sup> = 1 073 741 824 byte.</li>
            <li>Forskjellen er 1 073 741 824 − 1 000 000 000 = 73 741 824 byte.</li>
            <li>73 741 824 / 1 000 000 000 ≈ 0,074, altså ca. <strong>7 %</strong>.</li>
          </ol>
        </Boks>
        <Svar sporsmal="Quiz: En harddisk er merket 1 TB. Omtrent hvor mange GiB er det?">
          <p>1 TB = 10<sup>12</sup> byte. 10<sup>12</sup> / 2<sup>30</sup> = 931. Altså omtrent <strong>931 GiB</strong>. Det er grunnen til at en disk som er merket 1 TB viser litt mindre når operativsystemet regner i GiB.</p>
        </Svar>
      </section>
    </div>
  );
}

// ---------- Tema 1.2: Under overflaten ----------

export function Tema12() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Fra program til maskinvare</h3>
        <p>Et program du skriver, går gjennom flere lag før det kjøres på maskinvaren. Hvert lag bruker det laget under sitt grensesnitt.</p>
        <Figur tekst="Figur 3: Tre lag. Programmene du bruker er øverst, og maskinvaren er nederst.">
          <FigurLag />
        </Figur>
        <table className="t4160-tabell">
          <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
          <tbody>
            <tr><td>Applikasjonsprogramvare</td><td>programmet du bruker til en oppgave</td></tr>
            <tr><td>Systemprogramvare</td><td>programmer som hjelper andre programmer med å virke</td></tr>
            <tr><td>Operativsystem</td><td>styrer maskinvaren, og gir programmene plass og tilgang til inn- og utdata</td></tr>
            <tr><td>Kompilator</td><td>oversetter kode fra et høynivåspråk (for eksempel Python eller C) til maskinkode</td></tr>
          </tbody>
        </table>
        <p>Operativsystemet gjør tre viktige jobber: det <strong>håndterer inn- og utdata</strong>, <strong>fordeler minne</strong>, og <strong>skiller programmene fra hverandre</strong>, så de ikke ødelegger for hverandre.</p>
      </section>

      <section>
        <h3>De fem hovedkomponentene</h3>
        <p>Alle datamaskiner har disse fem delene. Prosessoren (CPU) består av kontrollenheten og datastien.</p>
        <ol>
          <li><strong>Inndata</strong>: tar imot informasjon fra omverdenen.</li>
          <li><strong>Utdata</strong>: sender informasjon ut til omverdenen.</li>
          <li><strong>Minne</strong>: lagrer instruksjoner og data.</li>
          <li><strong>Kontrollenhet</strong>: bestemmer hva som skal skje i neste steg.</li>
          <li><strong>Datasti</strong>: utfører selve beregningene.</li>
        </ol>
        <Figur tekst="Figur 4: Kontrollenhet og datasti er inne i prosessoren. Prosessoren er koblet til minne, og til inndata og utdata.">
          <FigurFemKomponenter />
        </Figur>
      </section>

      <section>
        <h3>Prinsippet om lagrede program</h3>
        <p>Instruksjoner og data ligger i <strong>samme minne</strong>. Prosessoren ser bare tall. Det er hvordan tallet brukes som avgjør om det er en instruksjon eller data. Derfor kan et program lagres som en fil og kjøres på en annen datamaskin med samme instruksjonssett.</p>
        <Figur tekst="Figur 5: Fire minneceller. De to første er instruksjoner, og de to siste er data.">
          <FigurLagretProgram />
        </Figur>
      </section>

      <section>
        <h3>Integrerte kretser</h3>
        <p>En <strong>transistor</strong> er en <strong>strømstyrt bryter</strong>. Den er av eller på, og det er nok for å lage logiske kretser. Å bytte mellom av og på tar tid og bruker energi.</p>
        <Figur tekst="Figur 6: En bryter som er av, og en bryter som er på.">
          <FigurTransistor />
        </Figur>
        <p>En <strong>integrert krets</strong> er en brikke med mange transistorer, laget av <strong>silisium</strong>. Silisium kan kombineres med andre materialer, og da kan man lage ledere, isolatorer og bryterne.</p>
        <Figur tekst="Figur 7: Forenklet produksjon av integrerte kretser. Trinnene er de samme som i lysarkene, men tegningen er laget på nytt.">
          <FigurProduksjon />
        </Figur>
        <Boks tittel="Trinnene i produksjonen" variant="tips">
          <ol>
            <li>En silisiumstav kuttes i tynne <strong>skiver</strong> (wafers).</li>
            <li>Skivene får 20–40 prosesstrinn, der mønstre av transistorer bygges opp.</li>
            <li>Skivene testes, og deretter kuttes de i enkeltbrikker.</li>
            <li>Brikkene pakkes, testes igjen, og leveres.</li>
          </ol>
        </Boks>
      </section>
    </div>
  );
}

// Oversikten for forelesningen: hva den handler om, begreper, pensum, forkunnskap og øvinger.
export function OversiktF1() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Datamaskiner finnes i mange størrelser. I denne forelesningen lærer du hvilke typer som finnes, hvordan en datamaskin er bygd opp, og hvilke ord og tall du trenger senere i faget.</p>
      <h3>Begreper du trenger</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
        <tbody>
          <tr><td>Program</td><td>en liste med instruksjoner</td></tr>
          <tr><td>Instruksjon</td><td>ett enkelt steg, for eksempel «legg sammen to tall»</td></tr>
          <tr><td>Prosessor (CPU)</td><td>den delen som utfører instruksjonene</td></tr>
          <tr><td>Minne</td><td>lagrer instruksjoner og data</td></tr>
          <tr><td>Bit og byte</td><td>bit er ett siffer med verdi 0 eller 1. En byte er 8 bit</td></tr>
          <tr><td>Transistor</td><td>en strømstyrt bryter</td></tr>
          <tr><td>Integrert krets</td><td>en brikke med mange transistorer</td></tr>
          <tr><td>Abstraksjon</td><td>å skjule detaljer i lag, så du kan forholde deg til ett lag om gangen</td></tr>
          <tr><td>Effekt</td><td>hvor mye energi en datamaskin bruker per sekund (måles i watt)</td></tr>
          <tr><td>Prefiks</td><td>et ord foran en enhet, for eksempel kilo- (K) eller giga- (G), som viser hvor stort tallet er</td></tr>
          <tr><td>Størrelsesorden</td><td>en faktor 10. To størrelsesordener er altså en faktor 100</td></tr>
        </tbody>
      </table>

      <Boks tittel="Pensum" variant="pensum">
        <p>Den foreløpige pensumlisten på lysarkene til F1 inneholder blant annet Patterson og Hennessy, kapittel 1.1–1.13. Forelesningene og øvingene er også pensum.</p>
      </Boks>
      <Boks tittel="Forkunnskap" variant="tips">
        <p>Du trenger ikke forkunnskap om digital logikk for denne forelesningen. Den kommer i Ekstraforelesning 1 og 2 (E1 og E2), og de trengs for å forstå datastien senere.</p>
      </Boks>

      <h3>Øvinger</h3>
      <p>Det er seks teoriøvinger (TØ1–TØ6) og fem praktiske øvinger (PØ1–PØ5). Alle må være godkjent for å gå opp til eksamen. Det er én øving i uke 36–46, og Ø1 er i uke 35. Øvingene leveres i INGInious, og programmene kjøres i Ripes.</p>
    </div>
  );
}
