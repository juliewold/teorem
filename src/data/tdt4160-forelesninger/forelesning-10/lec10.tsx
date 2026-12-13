import { type ReactNode } from "react";
import { FigurAdresse, FigurAmatBidrag, FigurAssosiativ, FigurBegreper, FigurIntegrasjon, FigurSkriving } from "./lec10-visuelt";
import { FigurDramBrikke, FigurSramCelle, FigurTeknologi, SimDram, SimSram } from "./lec10-minne";
import { SimAdresse, SimAssosiativ, SimDirekte, SimLokalitet, SimLRU, SimMisses, SimSkriving, SimYtelse } from "./lec10-sim";
import { EksamenD24, EksamenD24Speedup, EksamenD25, EksamenK21D, EksamenK22D, EksamenK22K, EksamenK23D, EksamenK24, EksamenK24Hierarki, EksamenK24Replacement, EksamenK25, EksamenK25Lokalitet, EksamenK26, EksamenK26Storrelse, EksamenOrd21Hierarki, ProvAksesstid } from "./lec10-eksamen";
import { EKS_D25, amat } from "./lec10-logikk";
import { ProvSelv } from "../shared/provselv";

// Forelesning 10: minneteknologier og hurtigbuffer (T6.1 og T6.2). T6.3 (TLB og virtuelt minne) hører til forelesning 11.
// Simuleringene, figurene og eksamenskortene bruker den samme modellen i lec10-logikk.ts. Tallene er testet i
// tests/tdt4160-forelesning-10.test.mjs.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f10-mal">{children}</div>;
}

// Læringsmål med kunnskapstype, etter standarden. Etikettene brukes likt i alle temaene.
function Maal({ children }: { children: ReactNode }) {
  return <Mal>{children}</Mal>;
}

const TRINN = [
  "Se hva som skjer på hver minneaksess: treff, bom, og hva bommen fører med seg",
  "Del adressen i tag, indeks og offset, og finn linja i cachen",
  "Følg en sekvens av adresser gjennom direktetilordnet, settassosiativ og fullt assosiativ cache",
  "Se hvordan LRU og skriveprinsipper endrer utfallet",
  "Regn ut gjennomsnittlig aksesstid, CPI og utførelsestid for flere nivåer",
  "Se hvorfor lokalitet og blokkering gjør koden raskere",
];

// ---- Tema 10.1: Minneteknologier ----

export function Tema101() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Minnet må være raskt, stort og billig, men ingen teknologi er alle tre. SRAM er raskest og dyrest. DRAM er tettere og billigere.
        Flash og disk beholder data uten strøm, men er langsommere.
      </p>

      <Maal>
        <strong>T6.2 · Må kunne selv:</strong> volatilt og ikke-volatilt minne, statisk og dynamisk minne, og omtrentlig aksesstid og kostnad for
        SRAM, DRAM, flash og magnetisk disk. Du må også kunne forklare hvordan SRAM og DRAM er bygget.
      </Maal>

      <h3>Hvorfor trenger vi hurtigbuffer?</h3>
      <p>
        En DRAM-aksess tar 50–70 ns. Med én klokkesyklus per ns betyr det 50–70 sykler for én minneaksess. Hvis prosessoren måtte vente
        på hver aksess, ville den bruke mesteparten av tiden på å vente. Forelesningen kaller dette «The Memory Wall»: prosessoren blir
        raskere, mens minnet ikke henger med.
      </p>
      <p>
        Løsningen er en liten og rask SRAM mellom prosessoren og minnet. Den utnytter lokaliteten fra forelesning 9, så de fleste aksessene
        treffer den raske delen. Hvordan den fungerer, viser tema 10.2 til 10.4. Hvordan treffene påvirker CPI, kommer i tema 10.6.
      </p>

      <h3>Sammenligningen</h3>
      <FigurTeknologi />
      <p className="t4160-merk">Læreboken, tabell over minneteknologiene. Tallene er typiske verdier for 2020, og de endrer seg over tid.</p>

      <h3>SRAM: verdien står så lenge det er strøm</h3>
      <p>
        En SRAM-celle er en latch. Den holder verdien så lenge det er strøm, og den trenger ingen refresh. Hver bit bruker 4 til 6 transistorer, så cellen tar mer plass
        og koster mer per bit. Adressen velger en rad med dekoderen, og raden leser eller skriver.
      </p>
      <p>
        Figur A.9.3 i læreboken bygger en 4×2 SRAM av slike celler. Dekoderen velger én rad med en ordlinje. Cellene i raden har D-latcher med
        Enable, og utgangen er en tristate-buffer. Tristate-utgangen slipper bare verdien ut når cellen er valgt, så flere celler kan dele
        samme bit-linje.
      </p>
      <FigurSramCelle />
      <p className="t4160-merk">
        Figuren viser én bit i forenklet form. Læreboken viser D-latcher med Enable og tristate-utgang, som i figur A.9.3. Den bruker ikke
        OG-porten vi har tegnet, så det er ikke en del av læreboken.
      </p>
      <SimSram />

      <h3>DRAM: ladningen lekker, og må oppfriskes</h3>
      <p>
        En DRAM-celle har én transistor og én kondensator. Transistoren er porten til cellen, og kondensatoren lagrer verdien som ladning.
        Ladningen lekker ut, så cellen må oppfriskes. Lesing tømmer også kondensatoren, så verdien må skrives tilbake etter at den er lest. Refresh leser verdien og
        skriver den tilbake med full ladning, og en hel rad oppfriskes samtidig.
      </p>
      <SimDram />
      <p>
        Figur A.9.6 i læreboken viser hvordan en 4M×1-brikke bygges. Adressen deles i rad og kolonne, og den sendes i to steg. RAS sender radadressen til
        radvelgeren, som velger én av 2048 rader. Alle bitene i raden havner i kolonne-latcher. Så sender CAS kolonneadressen til multiplekseren, som velger riktig
        bit. Når raden er åpen, kan neste bit hentes raskt ved å sende en ny kolonneadresse.
      </p>
      <FigurDramBrikke />
      <p>
        Med tallene i tabellen over har DRAM aksesstid på 50–70 ns, mot 0,5–2,5 ns for SRAM. Til gjengjeld er DRAM mye tettere per bit, og derfor billigere.
      </p>

      <h3>Eksamensoppgaver</h3>
      <EksamenOrd21Hierarki />

      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvilken minneteknologi ville du brukt til hurtigbufferen i en prosessor, og hvorfor ikke en av de andre?</p>}
          svar={<p>SRAM. Hurtigbufferen må svare på få nanosekunder, og da er det viktigere med lav latens enn lav kostnad. DRAM er for treg, og flash og disk er langt tregere.</p>}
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
        Hurtigbufferen ligger mellom prosessoren og minnet. Når prosessoren ber om en adresse, sjekker cachen om blokka allerede er der.
        Adressen forteller hvor i cachen blokka skal ligge, og hvordan den skal gjenkjennes.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> treff og bom, og hvordan en adresse deles i tag, indeks og offset. Du må også kunne regne ut antall bit i hver del.
      </Maal>

      <h3>Begrepene</h3>
      <p>
        Et <strong>ord</strong> er den bredden prosessoren arbeider med. Her er det 4 byte. En <strong>blokk</strong> er gruppen med bytes som flyttes
        mellom minnet og hurtigbufferen som én enhet. En <strong>linje</strong> er plassen i hurtigbufferen som holder én blokk, og den har også tag, gyldig-bit og dirty-bit.
        Et <strong>sett</strong> er en gruppe linjer som indeksen velger mellom. Hver linje i et sett kalles en <strong>vei</strong> («way»).
        I en direktetilordnet cache er det én vei per sett. I en 4-veis cache har hvert sett fire veier, og en blokk kan ligge i en av dem.
      </p>
      <FigurBegreper />

      <h3>Adressen deles i tre</h3>
      <FigurAdresse f={EKS_D25} />

      <h3>Tre deler av adressen</h3>
      <ol className="t4160-f10-steg-liste">
        <li><strong>Offset</strong> velger byten inni blokka. En blokk på 64 byte gir 6 bit offset, fordi 2⁶ = 64.</li>
        <li><strong>Indeks</strong> velger hvilket sett cachen skal sjekke. Antall sett = kapasitet / (blokkstørrelse · veier), og indeks-bit = log₂(antall sett).</li>
        <li><strong>Tag</strong> er resten av adressen. Den skiller blokker som deler samme sett. Tag-bit = adressebredde − indeks-bit − offset-bit.</li>
      </ol>

      <h3>Treff og bom</h3>
      <p>
        <strong>Treff</strong>: blokka er i cachen, og taggen stemmer. <strong>Bom</strong>: blokka er ikke der, og må hentes fra et lavere nivå.
        Nye blokker legges inn etter en bom. Blokka må være gyldig for å være et treff. Derfor har hver linje en gyldig-bit.
      </p>
      <p>Slik avgjør cachen treff eller bom, i tre steg:</p>
      <ol className="t4160-f10-steg-liste">
        <li><strong>Indeks</strong> gir settet.</li>
        <li><strong>Tag</strong> fra adressen sammenlignes med taggen i hver vei i settet.</li>
        <li>Hvis en vei har <strong>gyldig-bit = 1</strong> og samme tag, er det treff, og offset velger byten. Ellers er det bom.</li>
      </ol>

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
        I en direktetilordnet cache har hver adresse bare én plass den kan ligge på. Det gjør den enkel og rask, men to adresser som deler indeks
        kan kaste hverandre ut hele tiden.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> gå gjennom en sekvens av adresser og si hvilke som blir treff og bom, med tag og indeks.
      </Maal>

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
        Hvis flere blokker deler et sett, kan de ligge samtidig i ulike veier. Da må cachen velge hvilken vei som skal kastes ut.
        LRU kaster den blokka som er brukt lengst siden. Tilfeldig utkastelse velger en vei ved tilfeldighet.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> settassosiativ og fullt assosiativ cache, LRU, og klassifisering av bommer som kompulsoriske,
        kapasitets- eller konfliktbommer.
      </Maal>

      <FigurAssosiativ />

      <h3>Prøv selv: assosiativ sammenligning</h3>
      <SimAssosiativ />

      <h3>Prøv selv: LRU</h3>
      <SimLRU />

      <h3>Klassifisering av bommer</h3>
      <p>
        <strong>Kompulsorisk</strong> er første gang en blokk hentes. <strong>Kapasitetsbom</strong> skjer fordi cachen er for liten, også om den
        var fullt assosiativ. <strong>Konfliktbom</strong> skjer bare fordi flere blokker deler et sett. En fullt assosiativ cache av samme størrelse
        ville truffet.
      </p>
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
        Lesing fra cachen er enkelt. Skriving må også holde cachen og minnet i samsvar. Write-through skriver til begge med en gang.
        Write-back skriver bare når blokka kastes ut, og bruker en dirty-bit for å huske at den er endret.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> write-through og write-back, dirty-bit, og write-allocate og no-write-allocate.
      </Maal>

      <FigurSkriving politikk="gjennom" />
      <FigurSkriving politikk="tilbake" />
      <p>
        Hva skjer ved en skrivebom? <strong>Write-allocate</strong> henter blokka inn i cachen først, og skriver så til den. <strong>No-write-allocate</strong>
        skriver rett til minnet, og legger ikke blokka i cachen.
      </p>

      <h3>Prøv selv</h3>
      <SimSkriving />

      <h3>Integrasjon i samlebåndet</h3>
      <p>
        Instruksjoner hentes fra instruksjonshurtigbufferen i IF-steget. Data leses og skrives i datahurtigbufferen i MEM-steget.
        Derfor kan en bom i IF eller MEM stoppe samlebåndet.
      </p>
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
        Gjennomsnittlig aksesstid, AMAT, sier hvor lang tid en minneaksess tar i snitt. Hvert nivå bidrar med sin latens, men bare for den andelen
        av forespørslene som kommer så langt. Derfor er bomraten i nivå 2 en lokal rate.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> AMAT for ett og flere nivåer, global og lokal bomrate, CPI med minneaksesser, og utførelsestid.
      </Maal>

      <h3>Et lite eksempel først</h3>
      <p>
        Hurtigbufferen treffer 90 % av gangene, og et treff tar 1 sykel. Ved bom må cachen først sjekkes (1 sykel), og så hentes fra minnet
        (10 sykler). Da er AMAT = 0,9 · 1 + 0,1 · (1 + 10) = 0,9 + 1,1 = <strong>2 sykler</strong>.
      </p>
      <p>
        Bommen betaler både oppslaget i hurtigbufferen og straffen fra minnet. Derfor står 1 + 10 i bomleddet.
      </p>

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
        Programmer bruker minnet på forutsigbare måter. Tidsmessig lokalitet betyr at det som nylig ble brukt, snart brukes igjen. Romlig lokalitet
        betyr at nabo-adressene brukes sammen. Rekkefølgen i koden avgjør hvor godt begge utnyttes.
      </p>

      <Maal>
        <strong>T6.1 · Må kunne selv:</strong> romlig og tidsmessig lokalitet, og hvordan rekkefølgen i en løkke påvirker bommene.
      </Maal>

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
        Denne forelesningen handler om hurtigbufferen: hvordan den er bygget, hvordan adressene deles, og hvordan den påvirker ytelsen.
        Minnehierarkiet er introdusert i forelesning 9, og vi går rett på hurtigbufferen her.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <ul className="t4160-f10-liste">
        <li><strong>T6.2</strong> Minneteknologier og egenskapene deres: tema 10.1. Eksamen: 21D oppgave 2 og 3, som gjelder prioriteringer i minnehierarkiet og rekkefølgen etter aksesstid. Ingen oppgave i kildene tester SRAM- eller DRAM-konstruksjonen direkte.</li>
        <li><strong>T6.1</strong> Hurtigbufferens struktur, adresseinndeling, treff og bom: tema 10.2 og 10.3. Eksamen: 22D oppgave 8, K25 oppgave 4.2–4.4, K26 oppgave 6.3–6.4, og D24 oppgave 5.2.</li>
        <li><strong>T6.1</strong> Settassosiativ, LRU, tilfeldig utkastelse og klassifisering av bommer: tema 10.4. Eksamen: 23D oppgave 6, og K24 oppgave 4.3 om replacement policy.</li>
        <li><strong>T6.1</strong> Write-through, write-back, dirty-bit og write-allocate: tema 10.5. Dekkes også i 22K oppgave 4.</li>
        <li><strong>T6.1</strong> Aksesstid med ett og flere nivåer, CPI og utførelsestid: tema 10.6. Eksamen: K26 oppgave 6, D25 oppgave 7, D24 oppgave 5.3–5.4, K24 oppgave 4.1–4.2, og 21D oppgave 6.</li>
        <li><strong>T6.1</strong> Lokalitet og blokkering: tema 10.7. Eksamen: K25 oppgave 4.1, og 22K oppgave 4.</li>
        <li><strong>T6.3</strong> TLB og virtuelt minne hører til forelesning 11. Hurtigbufferen brukes der bare for oversettelse.</li>
      </ul>

      <h3>Forenklinger i modellen</h3>
      <ul className="t4160-f10-liste">
        <li>Adressene er byte-adresserbare, og blokkene er på 2 til 128 byte.</li>
        <li>Alle simuleringer starter med en tom cache.</li>
        <li>Tallene i aksesstid er typiske verdier, ikke målinger fra en bestemt prosessor.</li>
        <li>Overhead er tag, gyldig-bit og dirty-bit per linje. LRU-bits regnes med bare der oppgaven krever dem.</li>
      </ul>

      <p className="t4160-merk">
        Læreboken: kapittel 5.1 til 5.4, med figurene 5.10 og 5.18, og tabell 5.2 for teknologiene. For SRAM og DRAM: figurene A.9.3, A.9.5 og A.9.6 i appendiks A.9.
      </p>
    </div>
  );
}

