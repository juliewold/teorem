import { type ReactNode } from "react";
import { FigurAdresse, FigurAmatBidrag, FigurAssosiativ, FigurIntegrasjon, FigurMinnetyper, FigurSkriving } from "./lec10-visuelt";
import { SimAdresse, SimAssosiativ, SimDirekte, SimLokalitet, SimLRU, SimMisses, SimSkriving, SimYtelse } from "./lec10-sim";
import { EksamenD24, EksamenD25, EksamenK21D, EksamenK22D, EksamenK22K, EksamenK23D, EksamenK24, EksamenK25, EksamenK26, ProvAksesstid } from "./lec10-eksamen";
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
        Minnet må være raskt, stort og billig, men ingen teknologi er alle tre. SRAM er raskest og dyrest. DRAM er større og billigere.
        Flash og disk beholder data uten strøm, men er langsommere.
      </p>

      <Maal>
        <strong>T6.2 · Må kunne selv:</strong> SRAM, DRAM, flash og magnetisk disk, og hvilke egenskaper som skiller dem: volatilitet, kapasitet,
        kostnad og aksesstid.
      </Maal>

      <FigurMinnetyper />

      <h3>Begreper</h3>
      <p>
        <strong>Bit</strong> er den minste enheten, og <strong>byte</strong> er 8 bit. Et <strong>ord</strong> er den bredden prosessoren arbeider med.
        En <strong>blokk</strong> er en gruppe bytes som flyttes mellom nivåene som én enhet. En <strong>cachelinje</strong> er plassen i hurtigbufferen
        der en blokk kan ligge. Et <strong>sett</strong> er en gruppe linjer som adressen kan velge mellom.
      </p>

      <h3>Hvordan minnet er bygget</h3>
      <ul className="t4160-f10-liste">
        <li><strong>SRAM</strong> lagrer hver bit i en krets med seks transistorer. Den er rask og bruker ikke refresh, men tar mye plass.</li>
        <li><strong>DRAM</strong> lagrer hver bit som en ladning i en kondensator. Ladningen lekker, så cellene må oppfriskes (refresh). Den er tettere og billigere.</li>
        <li><strong>Flash</strong> beholder data uten strøm. Cellene slites ut, og derfor fordeles skrivingene over hele brikken.</li>
        <li><strong>Magnetisk disk</strong> er billigst per GiB, men har mekanisk aksesstid i millisekunder.</li>
      </ul>

      <p className="t4160-merk">
        Læreboken: kapittel 5.2, tabell 5.2, med typiske verdier for 2020. Verdiene er tilnærmede, og de endrer seg over tid.
      </p>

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

      <FigurAdresse f={EKS_D25} />

      <h3>Tre deler av adressen</h3>
      <ol className="t4160-f10-steg-liste">
        <li><strong>Offset</strong> velger byten inni blokka. En blokk på 64 byte gir 6 bit offset, fordi 2⁶ = 64.</li>
        <li><strong>Indeks</strong> velger hvilket sett cachen skal sjekke.</li>
        <li><strong>Tag</strong> er resten av adressen. Den skiller blokker som deler samme sett.</li>
      </ol>

      <h3>Treff og bom</h3>
      <p>
        <strong>Treff</strong>: blokka er i cachen, og taggen stemmer. <strong>Bom</strong>: blokka er ikke der, og må hentes fra et lavere nivå.
        Nye blokker legges inn etter en bom. Blokka må være gyldig for å være et treff. Derfor har hver linje en gyldig-bit.
      </p>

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

      <FigurAmatBidrag trinn={AMAT_D25.trinn} total={AMAT_D25.total} />

      <h3>Prøv selv</h3>
      <SimYtelse />

      <h3>Eksamensoppgaver</h3>
      <EksamenK26 />
      <EksamenD25 />
      <EksamenD24 />
      <EksamenK24 />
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
        <li><strong>T6.2</strong> Minneteknologier og egenskapene deres: tema 10.1. Ingen eksamensoppgave i kildene tester T6.2 direkte.</li>
        <li><strong>T6.1</strong> Hurtigbufferens struktur, adresseinndeling, treff og bom: tema 10.2 og 10.3. Eksamen: 22D oppgave 8, K25 oppgave 4.2–4.4, og D24 oppgave 5.2.</li>
        <li><strong>T6.1</strong> Settassosiativ, LRU, tilfeldig utkastelse og klassifisering av bommer: tema 10.4. Eksamen: 23D oppgave 6.</li>
        <li><strong>T6.1</strong> Write-through, write-back, dirty-bit og write-allocate: tema 10.5. Dekkes også i 22K oppgave 4.</li>
        <li><strong>T6.1</strong> Aksesstid med ett og flere nivåer, CPI og utførelsestid: tema 10.6. Eksamen: K26 oppgave 6, D25 oppgave 7, D24 oppgave 5.3, K24 oppgave 4.2, og 21D oppgave 6.</li>
        <li><strong>T6.1</strong> Lokalitet og blokkering: tema 10.7. Eksamen: 22K oppgave 4.</li>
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
        Læreboken: kapittel 5.1 til 5.4, med figurene 5.10 og 5.18, og tabell 5.2 for teknologiene.
      </p>
    </div>
  );
}

