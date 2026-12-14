import { type ReactNode } from "react";
import { FigurAdresse, FigurAmatBidrag, FigurAssosiativ, FigurBegreper, FigurIntegrasjon, FigurSkriving } from "./lec10-visuelt";
import { FigurDramBrikke, FigurHierarki, FigurSramCelle, FigurTeknologi, FigurTidsforskjell, SammenlignMinne, SimDram, SimSram } from "./lec10-minne";
import { SimAdresse, SimAssosiativ, SimDirekte, SimLokalitet, SimLRU, SimMisses, SimSkriving, SimYtelse } from "./lec10-sim";
import { EksamenD24, EksamenD24Speedup, EksamenD25, EksamenK21D, EksamenK22D, EksamenK22K, EksamenK23D, EksamenK24, EksamenK24Hierarki, EksamenK24Replacement, EksamenK25, EksamenK25Lokalitet, EksamenK26, EksamenK26Storrelse, EksamenOrd21Hierarki, ProvAksesstid } from "./lec10-eksamen";
import { EKS_D25, amat } from "./lec10-logikk";
import { ProvSelv } from "../shared/provselv";

// Forelesning 10: minneteknologier og hurtigbuffer (T6.1 og T6.2). T6.3 (TLB og virtuelt minne) hører til forelesning 11.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f10-mal">{children}</div>;
}

// Læringsmål med kunnskapstype, etter standarden. Etikettene brukes likt i alle temaene.
function Maal({ children }: { children: ReactNode }) {
  return <Mal>{children}</Mal>;
}

const TRINN = [
  "Se hva som skjer på hver minneaksess: treff og bom",
  "Del adressen i tag, indeks og offset, og finn linja i cachen",
  "Følg adresser gjennom direktetilordnet og assosiativ cache",
  "Se hvordan LRU og skriveprinsipper endrer utfallet",
  "Regn ut gjennomsnittlig aksesstid og CPI",
  "Se hvorfor lokalitet gjør koden raskere",
];

// ---- Tema 10.1: Minneteknologier ----

export function Tema101() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Vi vil ha minne som er raskt, stort og billig. Ingen teknologi har alle tre, så datamaskiner bruker flere typer.
      </p>

      <Maal>
        <strong>T6.2 · Må kunne selv:</strong> SRAM og DRAM: hva de er, og omtrent aksesstid og kostnad. Volatilt og ikke-volatilt minne.
      </Maal>

      <h3>1. Hvorfor trenger vi dette?</h3>
      <p>Prosessoren kan regne mye raskere enn minnet kan levere data. Venter den på hvert minneoppslag, står den stille mesteparten av tiden.</p>
      <div className="t4160-f10-tekst-figur">
        <div className="t4160-f10-tekst">
          <p>Én prosessorsyklus tar 1 ns. Et oppslag i DRAM tar 50–70 ns, altså 50–70 sykler med venting.</p>
          <p>Løsningen er et lite, raskt minne nærmest prosessoren, og et stort minne lenger unna.</p>
        </div>
        <FigurTidsforskjell />
      </div>
      <FigurHierarki />

      <h3>2. Hva er minneteknologiene?</h3>
      <p>SRAM er cachen, og DRAM er hovedminnet. Tabellen viser hvorfor vi trenger begge.</p>
      <FigurTeknologi />
      <p className="t4160-merk">Volatilt betyr at verdien forsvinner når strømmen går.</p>
      <table className="t4160-tabell">
        <thead>
          <tr><th>Begrep</th><th>Betyr</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Transistor</strong></td><td>En bryter som styres av et signal. Den slipper strøm gjennom, eller stenger den.</td></tr>
          <tr><td><strong>Latch</strong></td><td>To kretser som holder hverandre i en stabil verdi, 0 eller 1, så lenge det er strøm.</td></tr>
          <tr><td><strong>Kondensator</strong></td><td>To metallplater som kan lagre ladning, som en liten beholder.</td></tr>
          <tr><td><strong>Refresh</strong></td><td>Å lese verdien og skrive den tilbake før ladningen har lekket ut.</td></tr>
        </tbody>
      </table>
      <SammenlignMinne />

      <h3>3. Hvordan fungerer det?</h3>
      <h4>Dekoderen: hvorfor fire rader trenger to bit</h4>
      <p>Dekoderen velger én rad ut fra adressen. Hver adressebit dobler antall valg.</p>
      <table className="t4160-tabell">
        <thead>
          <tr><th>Adressebit</th><th>Antall valg</th><th>Adressene</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>2</td><td>0 og 1</td></tr>
          <tr><td>2</td><td>4</td><td>00, 01, 10 og 11</td></tr>
          <tr><td>3</td><td>8</td><td>000 til 111</td></tr>
        </tbody>
      </table>
      <p>Fire rader krever altså to bit, fordi 2² = 4. Med én bit får du bare to rader.</p>

      <h4>SRAM: én bit i en latch</h4>
      <p>Ordlinja velger cellen. Skrivesignal C sier når latchen skal ta imot verdien på Din. Latchen holder verdien også etter at ordlinja er slått av, så cellen trenger ingen refresh.</p>
      <div className="t4160-f10-bred">
        <FigurSramCelle />
      </div>
      <ol className="t4160-f10-steg-liste">
        <li><strong>Ordlinja</strong> er aktiv, fordi dekoderen valgte denne raden.</li>
        <li><strong>Skrivesignal C</strong> og OG-porten i figuren gir en puls, som lar latchen ta imot Din.</li>
        <li><strong>Latchen</strong> holder verdien, også når ordlinja er av.</li>
        <li><strong>Tristate-utgangen</strong> slipper Q ut på Dout bare når ordlinja er aktiv.</li>
      </ol>
      <SimSram />

      <h4>DRAM: én transistor og én kondensator</h4>
      <p>Transistoren er en bryter. Ordlinja åpner den, og da kan bitlinja skrive ladning inn i kondensatoren eller lese den ut. Ladningen lekker, så cellen må refreshes. Lesing tømmer kondensatoren, så verdien skrives tilbake.</p>
      <div className="t4160-f10-bred">
        <FigurDramBrikke />
      </div>
      <ol className="t4160-f10-steg-liste">
        <li><strong>RAS</strong> sender radadressen til radvelgeren.</li>
        <li><strong>Radvelgeren</strong> åpner én av 2048 rader i matrisen.</li>
        <li><strong>Matrisen</strong> leser ut hele raden.</li>
        <li><strong>Kolonnelatchene</strong> holder alle bitene i raden.</li>
        <li><strong>Multiplekseren</strong> velger én bit ut.</li>
        <li><strong>CAS</strong> sender kolonneadressen, som bestemmer hvilken bit multiplekseren velger.</li>
      </ol>
      <SimDram />

      <h3>4. Hvordan bruker vi dette i oppgaver?</h3>
      <ol className="t4160-f10-steg-liste">
        <li>Les hva oppgaven spør om: aksesstid, kostnad, volatilitet, eller antall adressebit.</li>
        <li>Finn teknologien i tabellen. Cache er SRAM, og hovedminne er DRAM.</li>
        <li>For adressebit: velg den minste n der 2ⁿ er minst like stort som antall rader.</li>
      </ol>

      <h3>Eksamensoppgaver</h3>
      <EksamenOrd21Hierarki />

      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvilken minneteknologi ville du brukt til hurtigbufferen i en prosessor, og hvorfor ikke en av de andre?</p>}
          svar={<p>SRAM. Hurtigbufferen må svare på få nanosekunder, og da er lav latens viktigere enn lav kostnad.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.2: Adresser og linjer ----

export function Tema102() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Cachen flytter data i blokker. Når prosessoren ber om en adresse, må cachen finne ut om blokka allerede er der.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> treff og bom, og hvordan en adresse deles i tag, indeks og offset. Du må også kunne regne ut antall bit i hver del.
      </Maal>

      <h3>Begrepene, ett om gangen</h3>
      <p>En <strong>blokk</strong> er bytes som flyttes mellom minnet og cachen som én enhet.</p>
      <p>En <strong>linje</strong> er plassen i cachen som holder én blokk. Den har også tag, gyldig-bit og dirty-bit.</p>
      <p>Et <strong>sett</strong> er en gruppe linjer. Indeksen velger hvilket sett. Hver linje i settet kalles en <strong>vei</strong>.</p>
      <FigurBegreper />

      <h3>Adressen deles i tre</h3>
      <p>Eksempel: formatet fra D25. Adressen er 32 bit, cachen er 256 KiB, blokkene er 128 byte, og det er 2 veier.</p>
      <FigurAdresse f={EKS_D25} />
      <ol className="t4160-f10-steg-liste">
        <li><strong>Offset</strong>: 128 byte = 2⁷, så offset er <strong>7 bit</strong>.</li>
        <li><strong>Indeks</strong>: 256 KiB / (128 · 2) = 1 024 = 2¹⁰, så indeks er <strong>10 bit</strong>.</li>
        <li><strong>Tag</strong>: resten av adressen. 32 − 10 − 7 = <strong>15 bit</strong>.</li>
      </ol>

      <h3>Treff og bom</h3>
      <p>
        <strong>Treff</strong>: blokka er i cachen, og taggen stemmer. <strong>Bom</strong>: blokka mangler, og må hentes fra et lavere nivå.
      </p>
      <ol className="t4160-f10-steg-liste">
        <li><strong>Indeks</strong> velger settet.</li>
        <li><strong>Tag</strong> sammenlignes med taggen i hver vei i settet.</li>
        <li>Gyldig-bit = 1 og samme tag gir treff. Offset velger byten. Ellers er det bom.</li>
      </ol>
      <p>Etter en bom legges den nye blokka inn, og gyldig-bit settes til 1.</p>

      <h3>Prøv selv</h3>
      <SimAdresse />

      <Pruv>
        <ProvSelv
          sporsmal={<p>En cache har 64 KiB og 64 byte blokker, og er direktetilordnet. Hvor mange bit er offset, indeks og tag i en 32-bits adresse?</p>}
          svar={<p>Offset 6 bit. Blokker: 64 KiB / 64 byte = 1 024, så indeks 10 bit. Tag: 32 − 10 − 6 = 16 bit.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.3: Direktetilordnet hurtigbuffer ----

export function Tema103() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        I en direktetilordnet cache har hver blokk bare ett sted å ligge. Enkelt og raskt, men to blokker med samme indeks kaster hverandre ut.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> gå gjennom en sekvens av adresser og si hvilke som blir treff og bom, med tag og indeks.
      </Maal>

      <h3>Et eksempel</h3>
      <p>Cachen har 4 sett, og hver blokk er 1 byte. Indeks = adresse mod 4.</p>
      <ol className="t4160-f10-steg-liste">
        <li>Adresse 0: indeks 0. Settet er tomt, så det er <strong>bom</strong>. Blokk 0 legges inn.</li>
        <li>Adresse 4: indeks 0. Samme sett, men tag 1 mot 0. <strong>Bom</strong>. Blokk 0 kastes ut.</li>
        <li>Adresse 0: indeks 0. Nå ligger blokk 4 der. <strong>Bom</strong> igjen.</li>
      </ol>

      <h3>Prøv selv</h3>
      <SimDirekte />

      <h3>Eksamensoppgaver</h3>
      <EksamenK22D />
      <EksamenK25 />

      <Pruv>
        <ProvSelv
          sporsmal={<p>En direktetilordnet cache har 256 byte og 16 byte blokker. Adressene 0x0000 og 0x0100 kommer etter hverandre. Blir det treff på den andre?</p>}
          svar={<p>Nei. Begge gir indeks 0 og offset 0, men tagen er forskjellig (0 og 1), så det blir bom.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.4: Assosiativitet, LRU og bommer ----

export function Tema104() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Med flere veier i et sett kan blokker ligge samtidig. Når settet er fullt, må cachen velge hvem som kastes ut.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> settassosiativ og fullt assosiativ cache, LRU, og klassifisering av bommer som kompulsoriske, kapasitets- eller konfliktbommer.
      </Maal>

      <h3>Flere veier i et sett</h3>
      <FigurAssosiativ />
      <SimAssosiativ />

      <h3>LRU: kast den som er brukt lengst siden</h3>
      <p>Eksempel med 2 veier i ett sett. Adressene kommer i rekkefølgen A, B, A, C.</p>
      <ol className="t4160-f10-steg-liste">
        <li>A: bom. A legges i vei 1.</li>
        <li>B: bom. B legges i vei 2.</li>
        <li>A: <strong>treff</strong>. A er nå den nyeste, så B er den som er brukt lengst siden.</li>
        <li>C: bom. Settet er fullt, og <strong>B kastes ut</strong>.</li>
      </ol>
      <SimLRU />

      <h3>Tre typer bom</h3>
      <ul>
        <li><strong>Kompulsorisk</strong>: første gang blokka hentes.</li>
        <li><strong>Kapasitetsbom</strong>: cachen er for liten til alle blokkene.</li>
        <li><strong>Konfliktbom</strong>: flere blokker deler et sett. En fullt assosiativ cache av samme størrelse ville truffet.</li>
      </ul>
      <SimMisses />

      <h3>Eksamensoppgaver</h3>
      <EksamenK23D />

      <Pruv>
        <ProvSelv
          sporsmal={<p>En fullt assosiativ cache har fire blokker. Blokkene A, B, C, D, A og E kommer i denne rekkefølgen. Hvilken blokk kastes ut med LRU når E kommer?</p>}
          svar={<p>B. Etter A, B, C og D er alle fire fylt. Den andre A-en gjør A til den nyeste, og da er B den som er brukt lengst siden.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.5: Skriving og integrasjon i samlebåndet ----

export function Tema105() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Ved skriving må cachen og minnet være enige. Det finnes to måter å gjøre det på.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> write-through og write-back, dirty-bit, og write-allocate og no-write-allocate.
      </Maal>

      <h3>Eksempel: prosessoren skriver 7</h3>
      <p>Cachen har blokka med verdien 5. Prosessoren skriver 7 til den samme adressen.</p>
      <ul>
        <li><strong>Write-through</strong>: 7 skrives både i cachen og i minnet, med én gang. Minnet er alltid riktig.</li>
        <li><strong>Write-back</strong>: 7 skrives bare i cachen, og blokka merkes med en <strong>dirty-bit</strong>. Minnet får 7 først når blokka kastes ut.</li>
      </ul>
      <FigurSkriving politikk="gjennom" />
      <FigurSkriving politikk="tilbake" />
      <p>
        Dirty-bit trengs bare ved write-back: cachen må huske hvilke blokker som må skrives tilbake før de kastes ut.
      </p>

      <h3>Skrivebom</h3>
      <p>
        <strong>Write-allocate</strong>: blokka hentes inn i cachen først, og så skrives den. <strong>No-write-allocate</strong>: skrivingen går rett til minnet.
      </p>

      <h3>Prøv selv</h3>
      <SimSkriving />

      <h3>Integrasjon i samlebåndet</h3>
      <p>Instruksjoner hentes fra instruksjonscachen i IF-steget. Data leses og skrives i datacachen i MEM-steget. En bom i ett av disse stegene kan stoppe samlebåndet.</p>
      <FigurIntegrasjon />

      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvorfor trenger write-back en dirty-bit, mens write-through ikke gjør det?</p>}
          svar={<p>Write-back skriver bare ved utkasting, så cachen må huske hvilke blokker som er endret. Write-through holder minnet oppdatert hele tiden, så det finnes ingen endrede blokker å huske.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.6: Ytelse: AMAT, CPI og flere nivåer ----

// D25-eksempelet: nivå 1 med 3 klokkesykler og 15 % bom, nivå 2 med 10 og 30 %, og minnet med 75.
const AMAT_D25 = amat([{ navn: "Nivå 1", latens: 3, bomrate: 0.15 }, { navn: "Nivå 2", latens: 10, bomrate: 0.3 }], 75);

export function Tema106() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Gjennomsnittlig aksesstid, AMAT, er hvor lang tid en minneaksess tar i snitt. Hvert nivå har sin latens.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> AMAT for ett og flere nivåer, global og lokal bomrate, CPI med minneaksesser, og utførelsestid.
      </Maal>

      <h3>Et lite eksempel først</h3>
      <p>Cachen treffer 90 % av gangene. Et treff tar 1 sykel. Et bom sjekker cachen (1 sykel) og henter så fra minnet (10 sykler).</p>
      <ul className="t4160-f10-liste">
        <li>Treff: 0,9 · 1 = 0,9</li>
        <li>Bom: 0,1 · (1 + 10) = 0,1 · 11 = 1,1</li>
        <li>AMAT = 0,9 + 1,1 = <strong>2 sykler</strong></li>
      </ul>
      <p>Bommen betaler både oppslaget i cachen og straffen fra minnet. Derfor står 1 + 10 i bomleddet.</p>

      <FigurAmatBidrag trinn={AMAT_D25.trinn} total={AMAT_D25.total} />

      <h3>Prøv selv</h3>
      <SimYtelse />

      <h3>Eksamensoppgaver</h3>
      <EksamenK26 />
      <EksamenK26Storrelse />
      <EksamenD25 />
      <p className="t4160-merk">D25 oppgave 7.5 handler om TLB og virtuelt minne. Det er T6.3, og det hører til forelesning 11.</p>
      <EksamenD24 />
      <EksamenD24Speedup />
      <EksamenK24Hierarki />
      <EksamenK24 />
      <EksamenK24Replacement />
      <EksamenK21D />

      <Pruv>
        <ProvAksesstid />
      </Pruv>
    </div>
  );
}

// ---- Tema 10.7: Lokalitet og blokkering ----

export function Tema107() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Programmer bruker minnet på forutsigbare måter. Det gjør at cachen ofte treffer, hvis koden bruker minnet riktig.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> romlig og tidsmessig lokalitet, og hvordan rekkefølgen i en løkke påvirker bommene.
      </Maal>

      <h3>To typer lokalitet</h3>
      <ul>
        <li><strong>Tidsmessig</strong>: det du brukte nylig, brukes snart igjen.</li>
        <li><strong>Romlig</strong>: nabo-adressene brukes sammen.</li>
      </ul>
      <p>En matrise lagres radvis, så a[0][0], a[0][1], a[0][2] ligger etter hverandre i minnet. Går du radvis, bruker du hver blokk helt før neste hentes.</p>

      <h3>Prøv selv</h3>
      <SimLokalitet />

      <h3>Eksamensoppgaver</h3>
      <EksamenK25Lokalitet />
      <EksamenK22K />

      <Pruv>
        <ProvSelv
          sporsmal={<p>En matrise lagres radvis. Hvilken løkkerekkefølge gir færrest bom: å gå radvis eller kolonnevis gjennom matrisen?</p>}
          svar={<p>Radvis. Da følger aksessene minnet i den rekkefølgen det er lagret, så hver blokk brukes helt før neste blokk hentes.</p>}
        />
      </Pruv>
    </div>
  );
}

// Pruv er et innpakningsnivå for «Prøv selv»-delene, slik at de skiller seg tydelig fra eksamensoppgavene.
function Pruv({ children }: { children: ReactNode }) {
  return <div className="t4160-f10-pruv">{children}</div>;
}

// ---- Oversikt ----

export function OversiktF10() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Hurtigbufferen er et lite, raskt minne mellom prosessoren og hovedminnet. Denne forelesningen viser hvordan den fungerer, og hva den betyr for ytelsen.
      </p>

      <h3>Slik går vi gjennom stoffet</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <ul className="t4160-f10-liste">
        <li><strong>T6.2</strong> Minneteknologier: tema 10.1. Eksamen: 21D oppgave 2 og 3.</li>
        <li><strong>T6.1</strong> Adresser, treff og bom: tema 10.2 og 10.3. Eksamen: 22D oppgave 8, K25 oppgave 4.2–4.4, K26 oppgave 6.3–6.4, og D24 oppgave 5.2.</li>
        <li><strong>T6.1</strong> Settassosiativ, LRU og bommer: tema 10.4. Eksamen: 23D oppgave 6, og K24 oppgave 4.3.</li>
        <li><strong>T6.1</strong> Write-through, write-back og write-allocate: tema 10.5. Eksamen: 22K oppgave 4.</li>
        <li><strong>T6.1</strong> AMAT, CPI og utførelsestid: tema 10.6. Eksamen: K26 oppgave 6, D25 oppgave 7, D24 oppgave 5.3–5.4, K24 oppgave 4.1–4.2, og 21D oppgave 6.</li>
        <li><strong>T6.1</strong> Lokalitet og blokkering: tema 10.7. Eksamen: K25 oppgave 4.1, og 22K oppgave 4.</li>
        <li><strong>T6.3</strong> TLB og virtuelt minne hører til forelesning 11.</li>
      </ul>

      <details className="t4160-utvid">
        <summary>Forenklinger i modellen</summary>
        <div className="t4160-utvid-innhold">
          <ul className="t4160-f10-liste">
            <li>Adressene er byte-adresserbare, og blokkene er på 2 til 128 byte.</li>
            <li>Alle simuleringer starter med en tom cache.</li>
            <li>Tallene i aksesstid er typiske verdier, ikke målinger fra en bestemt prosessor.</li>
            <li>Overhead er tag, gyldig-bit og dirty-bit per linje. LRU-bits regnes med bare der oppgaven krever dem.</li>
          </ul>
        </div>
      </details>

      <p className="t4160-merk">
        Læreboken: kapittel 5.1 til 5.4, med figurene 5.10 og 5.18, og tabell 5.2 for teknologiene. For SRAM og DRAM: figurene A.9.3, A.9.5 og A.9.6 i appendiks A.9.
      </p>
    </div>
  );
}
