import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { KunnskapsTag } from "../shared/innhold";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { FigurAdresseDeling, FigurCacheDeling, FigurKombinasjoner, FigurOppslag, FigurUtfall, FigurVaPa, FigurVirtuellFysisk } from "./lec11-visuelt";
import { SimAdresseDeling, SimOppslag, SimOversett, SimSidefeil, SimTlb, SimVirtuelt, SimYtelse } from "./lec11-sim";
import { EksamenD24, EksamenD25TLB, EksamenK21D, EksamenK23D1j, EksamenK23K5, EksamenK23K6 } from "./lec11-eksamen";
import { ProvSelv } from "../shared/provselv";
import { EKSEMPEL, TIDER_OPPSLAG, beregnOppsett, cacheDeling, delAdresse } from "./lec11-logikk";

// Forelesning 11: virtuelt minne (T6.3), og TLB-en som forbinder det med hurtigbufferen (T6.1). Parallelle datamaskiner (T7) står i forelesning 12.
// Simuleringene og eksamenskortene bruker modellen i lec11-logikk.ts. Testene står i tests/tdt4160-forelesning-11.test.mjs.

const kr = (n: number) => n.toLocaleString("nb-NO");
const hex = (n: number) => `0x${n.toString(16).toUpperCase()}`;

function Maal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f11-mal">{children}</div>;
}

function Pruv({ children }: { children: ReactNode }) {
  return <div className="t4160-f11-pruv">{children}</div>;
}

// Et kort med nummer og tittel, samme oppsett som i F7 til F9.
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

// Regnestykket for to oppsett, med hvert mellomsteg. Tallene kommer fra beregnOppsett, så de stemmer med figurene.
const A = beregnOppsett(EKSEMPEL.oppsett);
const B = beregnOppsett({ adressebit: 32, sidestorrelse: 4096, fysiskStorrelse: 2 ** 30 }, 1);

function Regnestykke() {
  return (
    <div className="t4160-f11-to">
      <div className="t4160-f11-kort">
        <span className="t4160-f11-kort-tittel">Eksempel A: 16 bit, 2 kB sider, 8 kB fysisk minne</span>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Sidestørrelse 2 kB = 2 048 byte = 2<sup>{A.offsetBit}</sup>. Offset er {A.offsetBit} bit.</li>
          <li><span className="t4160-steg-nr">2</span>VPN = 16 − {A.offsetBit} = {A.vpnBit} bit. Det gir 2<sup>{A.vpnBit}</sup> = {A.rader} rader.</li>
          <li><span className="t4160-steg-nr">3</span>Rammer = 8 kB / 2 kB = {A.antallRammer} = 2<sup>{A.ppnBit}</sup>. PPN er {A.ppnBit} bit.</li>
          <li><span className="t4160-steg-nr">4</span>Én rad: {A.bitPerRad} bit, avrundet opp til {A.byttePerRad} byte.</li>
          <li><span className="t4160-steg-nr">5</span>Tabell: {A.rader} rader · {A.byttePerRad} byte = <strong>{A.tabellBytes} byte</strong>.</li>
        </ol>
      </div>
      <div className="t4160-f11-kort">
        <span className="t4160-f11-kort-tittel">Eksempel B: 32 bit, 4 kB sider, 1 GiB fysisk minne</span>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Sidestørrelse 4 kB = 4 096 byte = 2<sup>{B.offsetBit}</sup>. Offset er {B.offsetBit} bit.</li>
          <li><span className="t4160-steg-nr">2</span>VPN = 32 − {B.offsetBit} = {B.vpnBit} bit. Det gir 2<sup>{B.vpnBit}</sup> = {kr(B.rader)} rader.</li>
          <li><span className="t4160-steg-nr">3</span>Rammer = 1 GiB / 4 kB = 2<sup>{B.ppnBit}</sup>. PPN er {B.ppnBit} bit.</li>
          <li><span className="t4160-steg-nr">4</span>Én rad: {B.ppnBit} PPN-bit + 1 gyldig-bit = {B.bitPerRad} bit, avrundet opp til {B.byttePerRad} byte.</li>
          <li><span className="t4160-steg-nr">5</span>Tabell: {kr(B.rader)} rader · {B.byttePerRad} byte = <strong>{kr(B.tabellBytes)} byte</strong> (3 MiB).</li>
        </ol>
      </div>
    </div>
  );
}

// Hele veien for én adresse i eksempel A. Tallene regnes ut av modellen, så de stemmer med figuren under.
function HeleVeien() {
  const o = EKSEMPEL.oppsett;
  const { vpn, offset } = delAdresse(o, EKSEMPEL.adresse);
  const c = cacheDeling(o, EKSEMPEL.cache, EKSEMPEL.adresse, EKSEMPEL.ramme);
  const fysisk = c.fysisk ?? 0;
  return (
    <ol className="t4160-kjede-vertikal">
      <li>
        <span className="t4160-steg-nr">1</span>
        Programmet bruker den virtuelle adressen {hex(EKSEMPEL.adresse)} = {kr(EKSEMPEL.adresse)}. Den deles i VPN = {vpn} og offset = {offset} ({hex(offset)}).
      </li>
      <li>
        <span className="t4160-steg-nr">2</span>
        TLB-en har ikke VPN {vpn}, så det er en TLB-bom. Sidetabellen har rad {vpn}: ramme {EKSEMPEL.ramme}, gyldig-bit 1.
      </li>
      <li>
        <span className="t4160-steg-nr">3</span>
        Fysisk adresse = ramme · sidestørrelse + offset = {EKSEMPEL.ramme} · {kr(o.sidestorrelse)} + {offset} = {kr(fysisk)} ({hex(fysisk)}).
      </li>
      <li>
        <span className="t4160-steg-nr">4</span>
        Hurtigbuffer: blokkoffset = {c.blokk}, indeks = {c.indeks}, tag = {c.tag}. Indeks og blokkoffset ligger i offset, så hurtigbufferen
        kan velge linje mens TLB-en oversetter.
      </li>
      <li>
        <span className="t4160-steg-nr">5</span>
        Taggen i linje {c.indeks} sammenlignes med {c.tag}. Gir det treff, returneres byten på blokkoffset {c.blokk}.
      </li>
    </ol>
  );
}

// ---- Tema 11.1: Virtuelle adresser og sider ----

export function Tema111() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Programmer skriver til adresser, ikke til fysisk minne. Operativsystemet bestemmer hvor sidene ligger, og maskinvaren oversetter adressene
        hver gang programmet leser eller skriver.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan en virtuell adresse oversettes til en fysisk adresse, og hvilke deler av oversettelsen som gjøres
        av maskinvare og hvilke av programvare.
      </Maal>

      <Kort nr={1} tittel="Hvorfor virtuelt minne">
        <p>
          Flere program kjører samtidig, og de skal ikke skrive over hverandres data. Tenk på et hotell: hver gjest får et romnummer, og resepsjonen
          vet hvilket fysisk rom det er. Gjesten trenger ikke vite det.
        </p>
        <ul>
          <li><strong>Isolasjon:</strong> et program kan ikke lese eller skrive andre programmers minne.</li>
          <li><strong>Deling:</strong> flere programmer kan bruke samme fysiske minne, uten å vite hvor de andre ligger.</li>
          <li><strong>Større adresserom:</strong> sider som ikke brukes kan ligge på disk.</li>
        </ul>
      </Kort>

      <Kort nr={2} tittel="Virtuell og fysisk adresse">
        <p>
          Den virtuelle adressen er det programmet ser. Den fysiske adressen er der dataene faktisk ligger i minnet. Forskjellen er i <strong>sidenummeret</strong>.
          Byten inni siden er den samme i begge.
        </p>
        <FigurVirtuellFysisk antallVirtuelle={8} rammer={4} kart={{ 0: 3, 2: 0, 3: 1, 5: 2 }} />
        <div className="t4160-f11-to">
          <div className="t4160-f11-kort">
            <span className="t4160-f11-kort-tittel">Side (virtuell)</span>
            <p>Et stykke av adresserommet, for eksempel 2 kB. Den har et nummer, VPN.</p>
          </div>
          <div className="t4160-f11-kort">
            <span className="t4160-f11-kort-tittel">Ramme (fysisk)</span>
            <p>Et stykke av det fysiske minnet, like stort som en side. Den har et nummer, PPN.</p>
          </div>
        </div>
        <p>En virtuell side som er i bruk, ligger i en ramme. Sider som ikke er i minnet, ligger på disk.</p>
      </Kort>

      <Kort nr={3} tittel="Del adressen: VPN og offset">
        <p>
          Adressen deles i to. Antall bit i offset er log₂(sidestørrelse). Resten er VPN.
        </p>
        <FigurAdresseDeling o={{ adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 }} adresse={10609} />
        <SimAdresseDeling />
        <ProvSelv
          sporsmal={<p>En side er 4 kB, og adressen er 32 bit. Hvor mange bit er offset, og hvor mange bit er VPN?</p>}
          svar={<p>4 kB er 2¹² byte, så offset er 12 bit. VPN er de resterende 32 − 12 = 20 bit.</p>}
        />
      </Kort>

      <Kort nr={4} tittel="Bare VPN bytter">
        <p>
          Ved oversettelsen byttes VPN ut med PPN. Offset står uendret, fordi den peker til samme byte i siden.
        </p>
        <FigurVaPa o={{ adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 }} adresse={10609} ramme={2} />
        <ProvSelv
          sporsmal={<p>Hvilke bit endres ved oversettelsen, og hvilke står uendret?</p>}
          svar={<p>VPN-bitene byttes ut med PPN-bitene. Offset-bitene står uendret, fordi de peker til samme byte i siden.</p>}
        />
      </Kort>

      <Kort nr={5} tittel="Sidene i det fysiske minnet">
        <p>Velg en side og se hvor den havner. Legg merke til at rammenummeret ikke trenger å følge rekkefølgen av sidene i adresserommet.</p>
        <SimVirtuelt />
      </Kort>

      <Kort nr={6} tittel="Hvem gjør hva">
        <div className="t4160-f11-to">
          <div className="t4160-f11-kort">
            <span className="t4160-f11-kort-tittel">Maskinvare</span>
            <p>Oversetter hver adresse. Sjekker gyldig-bit og rettigheter. Gir sidefeil når siden mangler.</p>
          </div>
          <div className="t4160-f11-kort">
            <span className="t4160-f11-kort-tittel">Operativsystemet</span>
            <p>Fyller sidetabellen, bestemmer rammene, og henter sider fra disk ved sidefeil.</p>
          </div>
        </div>
      </Kort>
    </div>
  );
}

// ---- Tema 11.2: Sidetabellen og oversettelsen ----

export function Tema112() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Sidetabellen er en tabell i minnet med én rad per virtuell side. VPN velger raden. Raden gir rammen, og gyldig-bit forteller om siden er i minnet.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan VPN brukes til å finne en rad i sidetabellen, og hvordan den fysiske adressen settes sammen av
        rammen og offset.
      </Maal>

      <Kort nr={1} tittel="Hva en rad inneholder">
        <p>
          En rad har et fysisk sidenummer (PPN) og noen kontrollbit. Gyldig-bit viser om siden er i minnet. Dirty-bit viser om siden er endret. Referanse-bit og
          beskyttelsesbit brukes av operativsystemet. For å forstå oversettelsen trenger du bare PPN og gyldig-bit.
        </p>
      </Kort>

      <Kort nr={2} tittel="Oversettelsen i tre steg">
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>VPN velger raden i sidetabellen.</li>
          <li><span className="t4160-steg-nr">2</span>Gyldig-bit må være 1. Er den 0, gir det sidefeil.</li>
          <li><span className="t4160-steg-nr">3</span>Rammen settes foran offset. Offset står uendret.</li>
        </ol>
        <SimOversett />
        <ProvSelv
          sporsmal={<p>Adressen er 4465, og sidene er 2 kB. Hva er VPN, og hva er offset? (Tips: 2 kB = 2048 byte.)</p>}
          svar={<p>4465 / 2048 gir 2 med rest 369. VPN er 2, og offset er 369.</p>}
        />
        <ProvSelv
          sporsmal={<p>Rad 2 i sidetabellen har ramme 0 og gyldig-bit 1. Hva blir den fysiske adressen for offset 369 og sider på 2 kB?</p>}
          svar={<p>Rammen er 0, så fysisk adresse = 0 · 2048 + 369 = 369.</p>}
        />
      </Kort>

      <Kort nr={3} tittel="Regn ut størrelsen på sidetabellen">
        <p>
          Sidetabellen har én rad per virtuell side. Antall rader og antall bit per rad gir størrelsen. Radene avrundes til hele byte.
        </p>
        <Regnestykke />
        <ProvSelv
          sporsmal={<p>Hvor mange rader har en sidetabell for 32 bit adresser og 4 kB sider?</p>}
          svar={<p>32 − 12 = 20 bit VPN, altså 2²⁰ = 1 048 576 rader.</p>}
        />
      </Kort>

      <Kort nr={4} tittel="Eksamensoppgaver">
        <EksamenK21D />
        <EksamenK23K5 />
      </Kort>
    </div>
  );
}

// ---- Tema 11.3: TLB ----

export function Tema113() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Sidetabellen ligger i minnet, så hver oversettelse ville kreve et ekstra minneoppslag. TLB-en er et lite hurtigbuffer for oversettelser, nær prosessoren.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan TLB-en brukes til rask oversettelse, og hva som skjer ved treff, bom og utkastelse.
      </Maal>

      <Kort nr={1} tittel="Treff og bom i TLB-en">
        <p>
          <strong>Treff</strong>: oversettelsen finnes i TLB-en. <strong>Bom</strong>: oversettelsen må hentes fra sidetabellen. TLB-en er fullt assosiativ, så
          en side kan ligge på hvilken som helst plass. Når den er full, kastes den siden som er lengst siden brukt. Det kalles LRU.
        </p>
        <ul>
          <li>VPN fra adressen sammenlignes med alle oppføringene i TLB-en.</li>
          <li>Treff: oppføringen er gyldig og har samme VPN. Rammen settes foran offset.</li>
          <li>Bom: rammen hentes fra sidetabellen, og legges inn i TLB-en.</li>
        </ul>
        <SimTlb />
        <ProvSelv
          sporsmal={<p>TLB-en har 2 plasser og er tom. Tilgangene er 1, 2, 1, 3. Hvilken side kastes ut når 3 legges inn?</p>}
          svar={<p>Etter 1, 2, 1 er 1 brukt sist, og 2 er lengst siden brukt. Side 2 kastes.</p>}
        />
        <ProvSelv
          sporsmal={<p>Av 10 tilganger gir 7 treff i TLB-en. Hva er treffraten?</p>}
          svar={<p>7 / 10 = 0,7, altså 70 %. Bommene er 30 %.</p>}
        />
      </Kort>

      <Kort nr={2} tittel="Hele veien i ett eksempel">
        <p>
          Eksemplet bruker 16 bit adresser, 2 kB sider og 8 kB fysisk minne. Hurtigbufferen har 128 linjer med 16 byte. Vi antar at TLB-en ikke har VPN {EKSEMPEL.adresse >> 11}.
        </p>
        <HeleVeien />
        <FigurCacheDeling o={EKSEMPEL.oppsett} c={EKSEMPEL.cache} adresse={EKSEMPEL.adresse} ppn={EKSEMPEL.ramme} />
        <p className="t4160-merk">
          Hvis TLB-en hadde VPN {EKSEMPEL.adresse >> 11}, hoppet vi over steg 2. Da var det en treff, og oversettelsen tok 1 klokkesyklus i stedet for {kr(TIDER_OPPSLAG.tabellTid)}.
        </p>
      </Kort>

      <Kort nr={3} tittel="Utvidelse: hurtigbuffer med virtuell indeks">
        <details className="t4160-f11-utvid lec-fold">
          <summary>Les mer om hurtigbuffer som er virtuelt indeksert og fysisk merket</summary>
          <p>
            Hurtigbufferen kan slå opp linja med den virtuelle adressen, så lenge indeks og blokkoffset ligger i sideoffset. Da er de like før og etter oversettelsen.
            Taggen er de fysiske bitene over indeks og blokkoffset, og den sjekkes mot svaret fra TLB-en. To virtuelle adresser for samme fysiske blokk velger
            derfor samme sett, og taggen viser at det er samme blokk.
          </p>
          <p>
            Figur 5.30 i læreboken antar 4 kB sider, men FastMATH har 16 kB sider. Med 16 kB sider er sideoffset 14 bit. Indeks (8 bit) og blokkoffset (6 bit)
            bruker 14 bit, så de får plass i sideoffset.
          </p>
        </details>
      </Kort>

      <Kort nr={4} tittel="Eksamensoppgave">
        <EksamenD25TLB />
      </Kort>
    </div>
  );
}

// ---- Tema 11.4: Sidefeil og beskyttelse ----

export function Tema114() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Det finnes tre ulike ting som kan mangle. Ved TLB-bom står siden i minnet, og bare oversettelsen mangler. Ved sidefeil må operativsystemet hente siden fra disk.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan sidefeil håndteres, hvordan virtuelt minne beskytter prosesser fra hverandre, og hva som skiller
        en TLB-bom fra en sidefeil.
      </Maal>

      <Kort nr={1} tittel="TLB-bom, cache-bom eller sidefeil?">
        <table className="t4160-tabell">
          <thead>
            <tr><th>Hva mangler?</th><th>Tid i modellen (totalt)</th><th>Hva skjer</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>TLB-bom</strong>: oversettelsen</td>
              <td>{kr(TIDER_OPPSLAG.tlbTid + TIDER_OPPSLAG.tabellTid)} klokkesykler</td>
              <td>Rammen hentes fra sidetabellen, og settes inn i TLB-en.</td>
            </tr>
            <tr>
              <td><strong>Cache-bom</strong>: blokka i hurtigbufferen</td>
              <td>{kr(TIDER_OPPSLAG.cacheTid + TIDER_OPPSLAG.minneTid)} klokkesykler</td>
              <td>Blokka hentes fra hovedminnet. Siden er allerede i minnet.</td>
            </tr>
            <tr>
              <td><strong>Sidefeil</strong>: siden i minnet</td>
              <td>{kr(TIDER_OPPSLAG.diskTid)} klokkesykler</td>
              <td>Operativsystemet henter siden fra disk. Bare denne går til disk.</td>
            </tr>
          </tbody>
        </table>
        <FigurUtfall />
      </Kort>

      <Kort nr={2} tittel="Hva skjer ved sidefeil">
        <p>En sidefeil skjer når load-instruksjonen treffer en side som ikke er i minnet. Det skjer i tre steg:</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Prosessoren fullfører de eldre instruksjonene og gir et unntak. PC peker på load-instruksjonen.</li>
          <li><span className="t4160-steg-nr">2</span>Operativsystemet bytter til systemmodus, lagrer tilstanden til prosessen, henter siden fra disk, oppdaterer sidetabellen og TLB-en, og bytter tilbake.</li>
          <li><span className="t4160-steg-nr">3</span>Load-instruksjonen kjøres på nytt, og den treffer nå i TLB-en.</li>
        </ol>
        <p>
          Sidefeil er svært dyr. Forelesningen sier at den tar tusenvis av klokkesykler, og læreboken sier millioner. Modellen bruker {kr(TIDER_OPPSLAG.diskTid)}
          for å vise hvor mye dyrere en sidefeil er enn en TLB-bom.
        </p>
      </Kort>

      <Kort nr={3} tittel="Sideerstatning">
        <p>
          Når minnet er fullt, må operativsystemet velge en ramme å frigjøre. Simuleringen bruker LRU: siden som er lengst siden brukt, kastes ut.
          Hvis siden er endret (dirty-bit = 1), må den skrives tilbake til disk først. Læreboken bruker write-back for virtuelt minne, fordi write-through ville vært for tregt.
        </p>
        <SimSidefeil />
      </Kort>

      <Kort nr={4} tittel="Beskyttelse mellom prosesser">
        <p>
          Hver prosess har sin egen sidetabell. En prosess kan bare lese og skrive sider som står i sin egen tabell. Systemmodus kan endre tabellene, mens brukermodus
          ikke kan. Bytte mellom modus skjer med systemkall (ecall) og systemretur (sret). Bytte mellom prosesser kalles et kontekstbytte.
          Hver rad har også en skrivetilgang-bit. Et forsøk på å skrive til en side som bare har lesetilgang, gir et unntak.
        </p>
        <EksamenD24 />
        <ProvSelv
          sporsmal={<p>Siden står i sidetabellen, men gyldig-bit er 0. Hva er det, og hva må skje før instruksjonen kan kjøres på nytt?</p>}
          svar={<p>Det er en sidefeil. Operativsystemet henter siden fra disk, legger den i en ramme, oppdaterer sidetabellen og TLB-en, og kjører instruksjonen på nytt.</p>}
        />
        <ProvSelv
          sporsmal={<p>Hvorfor kan ikke et brukerprogram endre sidetabellen sin selv?</p>}
          svar={<p>Sidetabellen er beskyttet av systemmodus. Et brukerprogram må be operativsystemet om å gjøre endringen med et systemkall.</p>}
        />
      </Kort>
    </div>
  );
}

// ---- Tema 11.5: Oppslag, ytelse og virtuelle maskiner ----

export function Tema115() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En virtuell adresse går gjennom flere nivåer før dataene er hentet. Hvert nivå har sin tid, og sidefeil er den dyreste av dem.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan virtuelle maskiner bygger på virtuelt minne. <strong>T6.1 · Må kunne selv:</strong> hvordan
        minneaksesstiden påvirker ytelsen, med TLB og sidetabell i regnestykket.
      </Maal>

      <Kort nr={1} tittel="Oppslaget gjennom hele minnehierarkiet">
        <p>Velg et utfall, og se hvilke nivåer som brukes. Tidene er klokkesykler i modellen.</p>
        <SimOppslag />
        <p>
          TLB-en, hurtigbufferen, hovedminnet og disken henger sammen. Ved treff i både TLB og hurtigbuffer er det to oppslag. Ved bom i en av dem må neste nivå hentes.
        </p>
        <details className="t4160-f11-utvid lec-fold">
          <summary>Utvidelse: hvilke kombinasjoner av bom kan skje?</summary>
          <p>Her er alle kombinasjonene der minst ett nivå er en bom. Se på radene der TLB-en treffer, men siden ikke er i minnet. De er umulige.</p>
          <FigurKombinasjoner />
        </details>
      </Kort>

      <Kort nr={2} tittel="Effektiv aksesstid">
        <p>Effektiv aksesstid legger sammen tiden for TLB, sidetabell ved TLB-bom, sidefeil og dataaksessen. Regn med ett ledd om gangen:</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>TLB-oppslaget gjelder alle tilganger: 1 klokkesyklus.</li>
          <li><span className="t4160-steg-nr">2</span>Sidetabellen gjelder bare TLB-bommene. Med 99 % treff er bommene 1 %, og 0,01 · 100 = 1.</li>
          <li><span className="t4160-steg-nr">3</span>Sidefeil: ingen, så 0.</li>
          <li><span className="t4160-steg-nr">4</span>Dataaksessen gjelder alle: 100.</li>
          <li><span className="t4160-steg-nr">5</span>Sum: 1 + 1 + 0 + 100 = <strong>102 klokkesykler</strong>.</li>
        </ol>
        <p>Tallene er verdier i modellen, ikke målinger.</p>
        <SimYtelse />
        <ProvSelv
          sporsmal={<p>TLB-treffrate 99 %, TLB-tid 1, sidetabell 100, data 100, og ingen sidefeil. Hva er effektiv aksesstid?</p>}
          svar={<p>1 + (1 − 0,99) · 100 + 0 + 100 = 102 klokkesykler.</p>}
        />
      </Kort>

      <Kort nr={3} tittel="Eksamensoppgaver">
        <EksamenK23K6 />
        <EksamenK23D1j />
      </Kort>

      <Kort nr={4} tittel="Virtuelle maskiner">
        <p>
          En virtuell maskinmonitor (VMM), også kalt hypervisor, kjører flere operativsystemer på samme maskin. Hvert operativsystem får sitt eget virtuelle maskinvaremiljø.
          VMM-en isolerer gjestene fra hverandre, og beskytter seg selv mot gjestene. Dette brukes mye i skyinfrastruktur.
        </p>
        <div className="t4160-f11-lagdeling" aria-label="Lag i en virtuell maskin">
          <span className="t4160-f11-lag">Applikasjoner</span>
          <span className="t4160-f11-lag">Operativsystem (ett per virtuell maskin)</span>
          <span className="t4160-f11-lag t4160-f11-lag-vmm">Virtuell maskinmonitor (VMM)</span>
          <span className="t4160-f11-lag">Maskinvare og ISA</span>
        </div>
      </Kort>

      <Kort nr={5} tittel="Prøv selv">
        <Pruv>
          <ProvSelv
            sporsmal={<p>Hvor mange rader har en sidetabell for 32 bit adresser og 4 kB sider?</p>}
            svar={<p>32 − 12 = 20 bit VPN, altså 2²⁰ = 1 048 576 rader.</p>}
          />
        </Pruv>
      </Kort>
    </div>
  );
}

// ---- Oversikt ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF11() {
  const oppsett = { adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 };
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f11`}
      intro={<p>Forelesningen handler om virtuelt minne: hvordan programmer får egne adresserom, hvordan adressene oversettes, og hvorfor det er nødvendig å beskytte prosessene fra hverandre.</p>}
      seksjoner={[
        {
          id: 1,
          label: "6.3",
          title: "Virtuelle adresser og sider",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Hvert program får sitt eget virtuelle adresserom. Det er delt i sider, og hver side får en fysisk ramme i minnet.</p>
                  <p>Sidene trenger ikke ligge sammenhengende i det fysiske minnet.</p>
                </>
              }
              figur={<FigurVirtuellFysisk antallVirtuelle={8} rammer={4} kart={{ 0: 3, 2: 0, 3: 1, 5: 2 }} />}
            />
          ),
        },
        {
          id: 2,
          label: "6.3",
          title: "Sidetabellen og oversettelsen",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Sidetabellen oversetter virtuelt sidenummer til fysisk rammenummer. Offsetet er det samme i begge adressene.</p>
                  <p>Adressen deles derfor i to: sidenummer og offset.</p>
                </>
              }
              figur={<FigurVaPa o={oppsett} adresse={10609} ramme={2} />}
            />
          ),
        },
        {
          id: 3,
          label: "6.3",
          title: "TLB: treff, bom og utkastelse",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>TLB-en er en liten cache for sidetabellen. Treff gir oversettelsen med én gang.</p>
                  <p>Ved bom må sidetabellen leses, og en gammel linje i TLB-en kastes ut.</p>
                </>
              }
              figur={<FigurOppslag utfall="tlb-bom" steg={99} />}
            />
          ),
        },
        {
          id: 4,
          label: "6.3",
          title: "Sidefeil og beskyttelse",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En sidefeil betyr at siden ikke ligger i hovedminnet, og må hentes fra disk.</p>
                  <p>Sidetabellen gir også beskyttelse, slik at ett program ikke kan lese et annet programs minne.</p>
                </>
              }
              figur={<FigurUtfall />}
            />
          ),
        },
        {
          id: 5,
          label: "6.3",
          title: "Ytelse, oppslag og virtuelle maskiner",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Ytelsen avhenger av om TLB, sidetabell og hurtigbuffer treffer.</p>
                  <p>En virtuell maskin er et lag som later som om den har egen maskinvare, og bruker de samme mekanismene.</p>
                </>
              }
              figur={<FigurKombinasjoner />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f11}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 5.6 og 5.7 for T6.3.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T6.3:</strong> D25 oppgave 7, D24 oppgave 5.5, K23 oppgave 5 og 6, og D21 oppgave 4.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgave 5.16 og 5.19</strong> i boka for T6.3.</li>
            </ul>
          ),
        },
        {
          tittel: "Forenklinger i modellen",
          children: (
            <ul>
              <li>Sidetabellen er én flat tabell i minnet. Flernivå-sidetabeller (læreboken, figur 5.28) er ikke en del av T6.3, og er utelatt. TLB-en fungerer på samme måte med dem.</li>
              <li>TLB-en er fullt assosiativ og bruker LRU i simuleringene. Maskinvare bruker ofte tilfeldig utkastelse.</li>
              <li>Tidene er typiske verdier, ikke målinger fra en bestemt prosessor. Sidefeil er modellert til {kr(TIDER_OPPSLAG.diskTid)} klokkesykler. Læreboken sier millioner, og forelesningen sier tusenvis.</li>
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
