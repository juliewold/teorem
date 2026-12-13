import { type ReactNode } from "react";
import { FigurAdresseDeling, FigurCacheDeling, FigurKombinasjoner, FigurUtfall, FigurVaPa, FigurVirtuellFysisk } from "./lec11-visuelt";
import { SimAdresseDeling, SimOppslag, SimOversett, SimSidefeil, SimTlb, SimVirtuelt, SimYtelse } from "./lec11-sim";
import { EksamenD24, EksamenD25TLB, EksamenK21D, EksamenK23D1j, EksamenK23K5, EksamenK23K6 } from "./lec11-eksamen";
import { ProvSelv } from "../shared/provselv";
import { EKSEMPEL, beregnOppsett } from "./lec11-logikk";

// Forelesning 11: virtuelt minne (T6.3), og TLB-en som forbinder det med hurtigbufferen (T6.1). Parallelle datamaskiner (T7) står i forelesning 12.
// Simuleringene og eksamenskortene bruker modellen i lec11-logikk.ts. Testene står i tests/tdt4160-forelesning-11.test.mjs.

function Maal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f11-mal">{children}</div>;
}

function Pruv({ children }: { children: ReactNode }) {
  return <div className="t4160-f11-pruv">{children}</div>;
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

      <h3>Hvorfor virtuelt minne</h3>
      <p>
        Flere program kjører samtidig, men de kan ikke få hvert sitt minne. Hvis alle programmer kan skrive hvor som helst, kan de skrive over hverandres data.
        Virtuelt minne gir hvert program sitt eget adresserom. Operativsystemet bestemmer hvilke fysiske sider som brukes.
      </p>
      <p>Vi vil oppnå tre ting:</p>
      <ul className="t4160-f11-liste">
        <li><strong>Isolasjon:</strong> et program kan ikke lese eller skrive andre programmers minne.</li>
        <li><strong>Deling:</strong> flere programmer kan bruke det samme fysiske minnet, uten å vite hvor de andre ligger.</li>
        <li><strong>Større adresserom:</strong> et program kan bruke flere sider enn det fysiske minnet har plass til, fordi sidene kan ligge på disk.</li>
      </ul>

      <h3>Sider i stedet for bytes</h3>
      <p>
        Minnet deles i sider, typisk 4 kB. Den virtuelle adressen deles i to: et <strong>virtuelt sidenummer (VPN)</strong> og en <strong>offset</strong>.
        Ved oversettelse byttes VPN ut med et <strong>fysisk sidenummer (PPN)</strong>. Offset står uendret, fordi den peker til samme byte inni siden,
        og siden har samme størrelse i begge adresserom.
      </p>
      <p>Antall bit i hver del følger av tallene:</p>
      <ul className="t4160-f11-liste">
        <li><strong>Offset</strong> = log₂(sidestørrelse). En side på 4 kB gir 12 bit.</li>
        <li><strong>VPN</strong> = adressebredde − offset. 32 bit og 4 kB gir 20 bit.</li>
        <li><strong>PPN</strong> = log₂(fysisk minne / sidestørrelse). 1 GiB og 4 kB gir 18 bit, som i figur 5.25 i læreboken.</li>
      </ul>
      <FigurAdresseDeling o={{ adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 }} adresse={10609} />
      <FigurVaPa o={{ adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 }} adresse={10609} ramme={2} />

      <h3>Sider i adresserommet og i minnet</h3>
      <p>
        En virtuell side som er i bruk, har en plass i det fysiske minnet. Den plassen kalles en <strong>ramme</strong>, og den har samme størrelse som en side.
        Læreboken kaller den physical page, og eksamen kaller den ramme. Sider som ikke er i minnet, ligger på disk.
      </p>
      <FigurVirtuellFysisk antallVirtuelle={8} rammer={4} kart={{ 0: 3, 2: 0, 3: 1, 5: 2 }} />

      <h3>Hvem gjør hva</h3>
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

      <h3>Prøv selv: sidestørrelsen</h3>
      <p className="t4160-f11-merk">Egenutviklet spørsmål.</p>
      <Pruv>
        <ProvSelv
          sporsmal={<p>En side er 4 kB, og adressen er 32 bit. Hvor mange bit er offset, og hvor mange bit er VPN?</p>}
          svar={<p>4 kB er 2¹² byte, så offset er 12 bit. VPN er de resterende 32 − 12 = 20 bit.</p>}
        />
      </Pruv>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvilke bit endres ved oversettelsen, og hvilke står uendret?</p>}
          svar={<p>VPN-bitene byttes ut med PPN-bitene. Offset-bitene står uendret, fordi de peker til samme byte i siden.</p>}
        />
      </Pruv>

      <h3>Simulering 1: sidene i det fysiske minnet</h3>
      <SimVirtuelt />

      <h3>Simulering 2: del adressen</h3>
      <SimAdresseDeling />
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

      <h3>Oversettelsen steg for steg</h3>
      <p>Oversettelsen har tre steg:</p>
      <ul className="t4160-f11-liste">
        <li>VPN velger raden i sidetabellen.</li>
        <li>Gyldig-bit må være 1. Er den 0, gir det sidefeil.</li>
        <li>Rammen settes foran offset, og offset står uendret.</li>
      </ul>
      <p>Gå gjennom ett eksempel. Hvert steg står igjen, så du kan følge utregningen.</p>
      <SimOversett />

      <h3>Hva radene inneholder</h3>
      <p>
        En rad har et fysisk sidenummer (PPN) og flere kontrollbit. Gyldig-bit viser om siden er i minnet. Dirty-bit viser om siden er endret. Referanse-bit og
        beskyttelsesbit brukes av operativsystemet. Bare PPN og gyldig-bit trengs for å forstå oversettelsen.
      </p>

      <h3>Eksamensoppgaver</h3>
      <EksamenK21D />
      <EksamenK23K5 />

      <h3>Prøv selv: finn VPN og offset</h3>
      <p className="t4160-f11-merk">Egenutviklet spørsmål.</p>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Adressen er 4465, og sidene er 2 kB. Hva er VPN, og hva er offset? (Tips: 2 kB = 2048 byte.)</p>}
          svar={<p>4465 / 2048 gir 2 med rest 369. VPN er 2, og offset er 369.</p>}
        />
      </Pruv>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Rad 2 i sidetabellen har ramme 0 og gyldig-bit 1. Hva blir den fysiske adressen for offset 369 og sider på 2 kB?</p>}
          svar={<p>Rammen er 0, så fysisk adresse = 0 · 2048 + 369 = 369.</p>}
        />
      </Pruv>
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

      <h3>Treff og bom i TLB-en</h3>
      <p>
        <strong>Treff</strong>: oversettelsen finnes i TLB-en. <strong>Bom</strong>: oversettelsen må hentes fra sidetabellen. TLB-en er fullt assosiativ, så
        en side kan ligge i hvilken som helst plass. Når den er full, kastes en side ut etter LRU-regelen. Den siden som er lengst siden brukt, kastes først.
      </p>
      <p>
        Typisk har vi én TLB for instruksjoner og én for data, så de ikke gir strukturfare. Maskinvaren kan også slå opp i sidetabellen selv, som kalles
        en page table walker. Da blir en bom billigere.
      </p>
      <p>Treff eller bom avgjøres i tre steg:</p>
      <ul className="t4160-f11-liste">
        <li>VPN fra adressen sammenlignes med alle oppføringene i TLB-en.</li>
        <li>Treff: oppføringen er gyldig og har samme VPN. Rammen settes foran offset.</li>
        <li>Bom: rammen hentes fra sidetabellen, og legges inn i TLB-en.</li>
      </ul>
      <p>
        Treffraten er andelen av tilgangene som gir treff. En bom er dyr, fordi oversettelsen må hentes fra minnet før minneforespørselen kan starte.
      </p>
      <SimTlb />

      <details className="t4160-f11-utvid">
        <summary>Utvidelse: hurtigbuffer som er virtuelt indeksert og fysisk merket</summary>
        <p>
          Hurtigbuffen kan slå opp linja med den virtuelle adressen, så lenge indeks og blokkoffset ligger i sideoffset. Da er de like før og etter oversettelsen.
          Taggen er de fysiske bitene over indeks og blokkoffset, og den sjekkes mot svaret fra TLB-en. To virtuelle adresser for samme fysiske blokk velger
          derfor samme sett, og taggen viser at det er samme blokk.
        </p>
        <FigurCacheDeling o={EKSEMPEL.oppsett} c={EKSEMPEL.cache} adresse={EKSEMPEL.adresse} ppn={EKSEMPEL.ramme} />
        <p>
          Figur 5.30 i læreboken antar 4 kB sider, men FastMATH har 16 kB sider. Med 16 kB sider er sideoffset 14 bit. Indeks (8 bit) og blokkoffset (6 bit)
          bruker 14 bit, så de får plass i sideoffset.
        </p>
      </details>

      <h3>Eksamensoppgave</h3>
      <EksamenD25TLB />

      <h3>Prøv selv: hvilken side kastes?</h3>
      <p className="t4160-f11-merk">Egenutviklet spørsmål.</p>
      <Pruv>
        <ProvSelv
          sporsmal={<p>TLB-en har 2 plasser og er tom. Tilgangene er 1, 2, 1, 3. Hvilken side kastes ut når 3 legges inn?</p>}
          svar={<p>Etter 1, 2, 1 er 1 brukt sist, og 2 er lengst siden brukt. Side 2 kastes.</p>}
        />
      </Pruv>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Av 10 tilganger gir 7 treff i TLB-en. Hva er treffraten?</p>}
          svar={<p>7 / 10 = 0,7, altså 70 %. Bommene er 30 %.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 11.4: Sidefeil og beskyttelse ----

export function Tema114() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En TLB-bom og en sidefeil er ikke det samme. Ved TLB-bom står siden i minnet, og bare oversettelsen mangler. Ved sidefeil må operativsystemet hente siden fra disk.
      </p>

      <Maal>
        <strong>T6.3 · Må kunne selv:</strong> hvordan sidefeil håndteres, hvordan virtuelt minne beskytter prosesser fra hverandre, og hva som skiller
        en TLB-bom fra en sidefeil.
      </Maal>

      <h3>Tre ting kan mangle</h3>
      <p>
        Det er tre ulike ting som kan mangle, og de må holdes fra hverandre. <strong>TLB-bom</strong>: oversettelsen mangler i TLB-en.
        <strong> Cache-bom</strong>: blokka mangler i hurtigbufferen. <strong>Sidefeil</strong>: siden mangler i minnet. Bare sidefeilen går til disk.
      </p>
      <FigurUtfall />

      <h3>Hva skjer ved sidefeil</h3>
      <p>En sidefeil skjer når load-instruksjonen treffer en side som ikke er i minnet. Lysarkene viser tre steg:</p>
      <ol className="t4160-f11-liste">
        <li>Prosessoren fullfører de eldre instruksjonene og gir et unntak. PC peker på load-instruksjonen.</li>
        <li>Operativsystemet bytter til systemmodus, lagrer tilstanden til prosessen, henter siden fra disk, oppdaterer sidetabellen og TLB-en, og bytter tilbake.</li>
        <li>Load-instruksjonen kjøres på nytt, og den treffer nå i TLB-en.</li>
      </ol>
      <p>
        Sidefeil er svært dyr. Forelesningen sier at den tar tusenvis av klokkesykler, og læreboken sier millioner. Modellen bruker 1 000 000 for å vise
        hvor mye dyrere en sidefeil er enn en TLB-bom.
      </p>

      <h3>Sideerstatning</h3>
      <p>
        Når minnet er fullt, må operativsystemet velge en ramme å frigjøre. En side kan legges i hvilken som helst ramme, så operativsystemet kan velge fritt.
        Simuleringen bruker LRU: siden som er lengst siden brukt, kastes ut. Hvis siden er endret (dirty-bit = 1), må den skrives tilbake til disk først.
        Læreboken bruker write-back for virtuelt minne, fordi write-through ville vært for tregt.
      </p>
      <SimSidefeil />

      <h3>Beskyttelse</h3>
      <p>
        Hver prosess har sin egen sidetabell. En prosess kan bare lese og skrive sider som står i sin egen tabell. Systemmodus kan endre tabellene, mens brukermodus
        ikke kan. Bytte mellom modus skjer med systemkall (ecall) og systemretur (sret). Bytte mellom prosesser kalles et kontekstbytte: operativsystemet lagrer tilstanden
        til den ene prosessen og gjenoppretter den andre. Hver rad har også en skrivetilgang-bit. Et forsøk på å skrive til en side
        som bare har lesetilgang, gir et unntak.
      </p>

      <h3>Eksamensoppgave</h3>
      <EksamenD24 />

      <h3>Prøv selv: hva skjer ved sidefeil?</h3>
      <p className="t4160-f11-merk">Egenutviklet spørsmål.</p>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Siden står i sidetabellen, men gyldig-bit er 0. Hva er det, og hva må skje før instruksjonen kan kjøres på nytt?</p>}
          svar={<p>Det er en sidefeil. Operativsystemet henter siden fra disk, legger den i en ramme, oppdaterer sidetabellen og TLB-en, og kjører instruksjonen på nytt.</p>}
        />
      </Pruv>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvorfor kan ikke et brukerprogram endre sidetabellen sin selv?</p>}
          svar={<p>Sidetabellen er beskyttet av systemmodus. Et brukerprogram må be operativsystemet om å gjøre endringen med et systemkall.</p>}
        />
      </Pruv>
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

      <h3>Oppslaget gjennom hele minnehierarkiet</h3>
      <p>Velg et utfall, og se hvilke nivåer som brukes. Tidene er klokkesykler i modellen.</p>
      <SimOppslag />

      <p>
        TLB-en, hurtigbufferen, hovedminnet og disken henger sammen. TLB-en gir den fysiske adressen, hurtigbufferen gir dataene, hovedminnet holder dataene
        som er i bruk, og disken brukes bare ved sidefeil. Ved treff i både TLB og hurtigbuffer er det to oppslag. Ved bom i en av dem må neste nivå hentes.
      </p>

      <details className="t4160-f11-utvid">
        <summary>Utvidelse: hvilke kombinasjoner av bom kan skje?</summary>
        <p>Her er alle kombinasjonene der minst ett nivå er en bom. Se på radene der TLB-en treffer, men siden ikke er i minnet. De er umulige.</p>
        <FigurKombinasjoner />
      </details>

      <h3>Effektiv aksesstid</h3>
      <p>
        Effektiv aksesstid legger sammen tiden for TLB, sidetabell ved TLB-bom, sidefeil og dataaksessen.
        Med 99 % treff og ingen sidefeil blir det 1 + 0,01 · 100 + 100 = 102 klokkesykler.
      </p>
      <p>
        Hvert ledd svarer til ett trinn. TLB-oppslaget (1) gjelder alle tilganger. Sidetabellen (100) gjelder bare TLB-bommene, altså 1 %. Dataaksessen (100)
        gjelder alle. Tallene er verdier i modellen, ikke målinger.
      </p>
      <SimYtelse />

      <h3>Eksamensoppgaver</h3>
      <EksamenK23K6 />
      <EksamenK23D1j />

      <h3>Virtuelle maskiner</h3>
      <p>
        Når hvert program ser ut til å kjøre alene, kan vi gå ett steg videre. En virtuell maskinmonitor (VMM), også kalt hypervisor, kjører flere operativsystemer
        på samme maskin. Hvert operativsystem får sitt eget virtuelle maskinvaremiljø. VMM-en gir hver gjest et grensesnitt som ligner den fysiske maskinen,
        isolerer gjestene fra hverandre, og beskytter seg selv mot gjestene. Dette brukes mye i skyinfrastruktur.
      </p>
      <div className="t4160-f11-lagdeling" aria-label="Lag i en virtuell maskin">
        <span className="t4160-f11-lag">Applikasjoner</span>
        <span className="t4160-f11-lag">Operativsystem (ett per virtuell maskin)</span>
        <span className="t4160-f11-lag t4160-f11-lag-vmm">Virtuell maskinmonitor (VMM)</span>
        <span className="t4160-f11-lag">Maskinvare og ISA</span>
      </div>

      <h3>Prøv selv: effektiv aksesstid</h3>
      <p className="t4160-f11-merk">Egenutviklet spørsmål.</p>
      <Pruv>
        <ProvSelv
          sporsmal={<p>TLB-treffrate 99 %, TLB-tid 1, sidetabell 100, data 100, og ingen sidefeil. Hva er effektiv aksesstid?</p>}
          svar={<p>1 + (1 − 0,99) · 100 + 0 + 100 = 102 klokkesykler.</p>}
        />
      </Pruv>
      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvor mange rader har en sidetabell for 32 bit adresser og 4 kB sider?</p>}
          svar={<p>32 − 12 = 20 bit VPN, altså 2²⁰ = 1 048 576 rader.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Oversikt ----

const TRINN = [
  "Se hvordan programmer får sine egne adresserom, og hvordan sidene plasseres i fysisk minne",
  "Følg en oversettelse fra virtuell til fysisk adresse, steg for steg",
  "Se hvordan TLB-en gir treff, bom og utkastelse",
  "Se hva som skjer ved sidefeil, og hvordan minnet beskyttes mellom prosesser",
  "Regn ut ytelse og størrelse på sidetabellen, og se hvordan virtuelle maskiner bygger på dette",
];

export function OversiktF11() {
  const bp = beregnOppsett({ adressebit: 32, sidestorrelse: 4096, fysiskStorrelse: 4 * 1024 * 1024 * 1024 }, 12);
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen handler om virtuelt minne. Programmer får sitt eget adresserom, og operativsystemet og maskinvaren samarbeider om å oversette
        adressene. TLB-en gjør oversettelsen rask, og sidefeil håndteres av operativsystemet.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <ul className="t4160-f11-liste">
        <li><strong>T6.3</strong> Oversettelse fra virtuell til fysisk adresse, og arbeidsfordelingen mellom maskinvare og programvare: tema 11.1 og 11.2. Eksamen: 21D oppgave 4, og 23K oppgave 5.</li>
        <li><strong>T6.3</strong> TLB for rask adresseoversettelse: tema 11.3. Eksamen: D25 oppgave 7.5.</li>
        <li><strong>T6.3</strong> Beskyttelse mellom prosesser, og håndtering av sidefeil: tema 11.4. Eksamen: D24 oppgave 5.5.</li>
        <li><strong>T6.3</strong> Virtuell maskin: tema 11.5. Ingen eksamensoppgave er knyttet til den her.</li>
        <li><strong>T6.1</strong> Minneaksesstid og ytelse, med TLB og sidetabell i regnestykket: tema 11.5. Eksamen: 23K oppgave 6 gjelder størrelsen på sidetabellen.
          Effektiv aksesstid har ingen egen eksamensoppgave i denne samlingen.</li>
      </ul>

      <h3>Forenklinger i modellen</h3>
      <ul className="t4160-f11-liste">
        <li>Sidetabellen er én flat tabell i minnet. Flernivå-sidetabeller (læreboken, figur 5.28) er ikke en del av T6.3, og er utelatt. TLB-en fungerer på samme måte med dem.</li>
        <li>TLB-en er fullt assosiativ og bruker LRU i simuleringene. Maskinvare bruker ofte tilfeldig utkastelse.</li>
        <li>Tidene er typiske verdier, ikke målinger fra en bestemt prosessor. Sidefeil er modellert til 1 000 000 klokkesykler. Læreboken sier millioner, og forelesningen sier tusenvis.</li>
        <li>I 21D oppgave 4 peker flere sider på samme ramme. Det betyr delt minne, som ikke tas med her, så tabellen er bare en regneøvelse.</li>
      </ul>

      <p className="t4160-merk">
        Læreboken: kapittel 5.6 og 5.7, med figurene 5.24 til 5.32. Figur 5.25 viser oversettelsen med 4 kB sider og 1 GiB fysisk minne, figur 5.29 viser TLB-en som en cache
        for sidetabellen, og figur 5.32 viser kombinasjonene av bom.
        Tallet {bp.tabellBytes.toLocaleString("nb-NO")} byte er sidetabellen for 32 bit adresser, 4 kB sider og 4 GB minne.
      </p>
    </div>
  );
}
