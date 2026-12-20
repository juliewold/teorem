import { type ReactNode } from "react";
import { ProvSelv } from "../shared/provselv";
import { FigurAdresse, FigurAmatBidrag, FigurAssosiativ, FigurBegreper, FigurIntegrasjon, FigurSkriving } from "./lec10-visuelt";
import { SimAdresse, SimAssosiativ, SimDirekte, SimLokalitet, SimLRU, SimMisses, SimSkriving, SimYtelse } from "./lec10-sim";
import { EksamenD24, EksamenD24Speedup, EksamenD25, EksamenK21D, EksamenK22D, EksamenK22K, EksamenK23D, EksamenK24, EksamenK24Hierarki, EksamenK24Replacement, EksamenK25, EksamenK25Lokalitet, EksamenK26, EksamenK26Storrelse, ProvAksesstid } from "./lec10-eksamen";
import { EKS_D25, amat } from "./lec10-logikk";

// Temaene 10.2–10.7 (T6.1), bygget på samme måte som 10.1: korte kort, figur først, og ett begrep om gangen.
// Hvert tema har sin egen rekkefølge. Eksamen er først, og resten ligger i utvidelse.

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

function Husk({ children }: { children: ReactNode }) {
  return (
    <div className="t4160-m10-husk">
      <strong>Husk</strong>
      <ul>{children}</ul>
    </div>
  );
}

function Pruv({ children }: { children: ReactNode }) {
  return <div className="t4160-f10-pruv">{children}</div>;
}

// Eksamen i to deler: de viktigste åpne, og resten i utvidelse.
function Mer({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <details className="t4160-utvid lec-fold">
      <summary>{tittel}</summary>
      <div className="t4160-utvid-innhold">{children}</div>
    </details>
  );
}

// ---- Tema 10.2: Adresser og linjer ----

export function Tema102() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Cachen flytter data i blokker. Den må alltid finne ut om blokka allerede er der.</p>

      <Kort nr={1} tittel="Blokk, linje og sett">
        <FigurBegreper />
        <ul className="t4160-m10-liste">
          <li><strong>Blokk</strong>: bytene som flyttes mellom minnet og cachen samtidig.</li>
          <li><strong>Linje</strong>: plassen i cachen som holder én blokk, med tag og gyldig-bit.</li>
          <li><strong>Sett</strong>: en gruppe linjer. Indeksen velger settet.</li>
        </ul>
      </Kort>

      <Kort nr={2} tittel="Adressen deles i tre">
        <p>Eksempel fra D25: adressen er 32 bit, cachen er 256 KiB, blokkene er 128 byte, og det er 2 veier.</p>
        <FigurAdresse f={EKS_D25} />
        <ol className="t4160-m10-steg">
          <li><strong>Offset</strong>: 128 byte = 2⁷, så offset er <strong>7 bit</strong>.</li>
          <li><strong>Indeks</strong>: 256 KiB / (128 · 2) = 1 024 = 2¹⁰, så indeks er <strong>10 bit</strong>.</li>
          <li><strong>Tag</strong>: resten. 32 − 10 − 7 = <strong>15 bit</strong>.</li>
        </ol>
      </Kort>

      <Kort nr={3} tittel="Prøv selv: del adressen">
        <SimAdresse />
      </Kort>

      <Kort nr={4} tittel="Treff eller bom">
        <ol className="t4160-m10-steg">
          <li><strong>Indeks</strong> velger settet.</li>
          <li><strong>Tag</strong> sammenlignes med taggen i hver vei i settet.</li>
          <li>Gyldig-bit 1 og samme tag gir <strong>treff</strong>. Offset velger byten.</li>
          <li>Ellers er det <strong>bom</strong>. Den nye blokka legges inn, og gyldig-bit settes til 1.</li>
        </ol>
      </Kort>

      <Pruv>
        <ProvSelv
          sporsmal={<p>En cache har 64 KiB og 64 byte blokker, og er direktetilordnet. Hvor mange bit er offset, indeks og tag i en 32-bits adresse?</p>}
          svar={<p>Offset 6 bit. Blokker: 64 KiB / 64 byte = 1 024, så indeks 10 bit. Tag: 32 − 10 − 6 = 16 bit.</p>}
        />
      </Pruv>

      <Husk>
        <li>Adresse = <strong>tag · indeks · offset</strong>.</li>
        <li>Offset: log₂(blokkstørrelse). Indeks: log₂(antall sett).</li>
      </Husk>
    </div>
  );
}

// ---- Tema 10.3: Direktetilordnet hurtigbuffer ----

export function Tema103() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">I en direktetilordnet cache har hver blokk ett sted å ligge. To blokker med samme indeks kaster hverandre ut.</p>

      <Kort nr={1} tittel="Ett sted per blokk">
        <p>Cachen har 4 sett, og hver blokk er 1 byte. Indeksen er adressen mod 4.</p>
        <ol className="t4160-m10-steg">
          <li>Adresse 0: indeks 0. Settet er tomt, så det er <strong>bom</strong>. Blokk 0 legges inn.</li>
          <li>Adresse 4: indeks 0. Samme sett, men tag 1 mot 0. <strong>Bom</strong>. Blokk 0 kastes ut.</li>
          <li>Adresse 0: indeks 0. Nå ligger blokk 4 der. <strong>Bom</strong> igjen.</li>
        </ol>
      </Kort>

      <Kort nr={2} tittel="Prøv selv: treff eller bom">
        <SimDirekte />
      </Kort>

      <Pruv>
        <ProvSelv
          sporsmal={<p>En direktetilordnet cache har 256 byte og 16 byte blokker. Adressene 0x0000 og 0x0100 kommer etter hverandre. Blir det treff på den andre?</p>}
          svar={<p>Nei. Begge gir indeks 0 og offset 0, men tagen er forskjellig (0 og 1), så det blir bom.</p>}
        />
      </Pruv>

      <h3>Eksamen</h3>
      <EksamenK22D />
      <Mer tittel="Flere eksamensoppgaver">
        <EksamenK25 />
      </Mer>

      <Husk>
        <li>Direktetilordnet: indeks = adresse mod antall sett.</li>
        <li>To blokker med samme indeks gir <strong>konfliktbom</strong> når de kommer etter hverandre.</li>
      </Husk>
    </div>
  );
}

// ---- Tema 10.4: Assosiativitet, LRU og bommer ----

export function Tema104() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Med flere veier i et sett kan blokker ligge samtidig. Når settet er fullt, må cachen velge hvem som kastes ut.</p>

      <Kort nr={1} tittel="Flere veier i et sett">
        <FigurAssosiativ />
        <p className="t4160-m10-tekst-liten">Blokka kan ligge i hvilken som helst vei i settet. Taggen sammenlignes med alle.</p>
        <SimAssosiativ />
      </Kort>

      <Kort nr={2} tittel="LRU: kast den som er brukt lengst siden">
        <p>To veier i ett sett. Adressene kommer i rekkefølgen A, B, A, C.</p>
        <ol className="t4160-m10-steg">
          <li>A: bom. A legges i vei 1.</li>
          <li>B: bom. B legges i vei 2.</li>
          <li>A: <strong>treff</strong>. A er nå den nyeste, så B er den som er brukt lengst siden.</li>
          <li>C: bom. Settet er fullt, og <strong>B kastes ut</strong>.</li>
        </ol>
        <SimLRU />
      </Kort>

      <Kort nr={3} tittel="Tre typer bom">
        <div className="t4160-m10-tre">
          <div className="t4160-m10-kort-lite"><strong>Kompulsorisk</strong><p>Første gang blokka hentes.</p></div>
          <div className="t4160-m10-kort-lite"><strong>Kapasitet</strong><p>Cachen er for liten til alle blokkene.</p></div>
          <div className="t4160-m10-kort-lite"><strong>Konflikt</strong><p>Flere blokker deler et sett. En fullt assosiativ cache av samme størrelse ville truffet.</p></div>
        </div>
        <SimMisses />
      </Kort>

      <Pruv>
        <ProvSelv
          sporsmal={<p>En fullt assosiativ cache har fire blokker. Blokkene A, B, C, D, A og E kommer i denne rekkefølgen. Hvilken blokk kastes ut med LRU når E kommer?</p>}
          svar={<p>B. Etter A, B, C og D er alle fire fylt. Den andre A-en gjør A til den nyeste, og da er B den som er brukt lengst siden.</p>}
        />
      </Pruv>

      <h3>Eksamen</h3>
      <EksamenK23D />

      <Husk>
        <li>LRU kaster den som er brukt <strong>lengst siden</strong>.</li>
        <li>Konfliktbom finnes bare i direktetilordnet eller settassosiativ cache.</li>
      </Husk>
    </div>
  );
}

// ---- Tema 10.5: Skriving og samlebåndet ----

export function Tema105() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Når prosessoren skriver, må cachen og minnet bli enige. Det finnes to måter å gjøre det på.</p>

      <Kort nr={1} tittel="Eksempel: prosessoren skriver 7">
        <p>Cachen har blokka med verdien 5. Prosessoren skriver 7 til den samme adressen.</p>
      </Kort>

      <Kort nr={2} tittel="Write-through: skriv begge steder">
        <FigurSkriving politikk="gjennom" />
        <p className="t4160-m10-tekst-liten">7 skrives i cachen og i minnet med en gang. Minnet er alltid riktig.</p>
      </Kort>

      <Kort nr={3} tittel="Write-back: skriv bare i cachen">
        <FigurSkriving politikk="tilbake" />
        <p className="t4160-m10-tekst-liten">7 skrives bare i cachen, og blokka merkes med en <strong>dirty-bit</strong>. Minnet får 7 først når blokka kastes ut.</p>
      </Kort>

      <Kort nr={4} tittel="Skrivebom">
        <div className="t4160-m10-tre t4160-m10-to">
          <div className="t4160-m10-kort-lite"><strong>Write-allocate</strong><p>Blokka hentes inn først, og så skrives den.</p></div>
          <div className="t4160-m10-kort-lite"><strong>No-write-allocate</strong><p>Skrivingen går rett til minnet.</p></div>
        </div>
      </Kort>

      <Kort nr={5} tittel="Prøv selv">
        <SimSkriving />
      </Kort>

      <Kort nr={6} tittel="I samlebåndet">
        <p>Instruksjoner hentes fra instruksjonscachen i IF-steget. Data leses og skrives i datacachen i MEM-steget. En bom i ett av disse stegene kan stoppe samlebåndet.</p>
        <FigurIntegrasjon />
      </Kort>

      <Pruv>
        <ProvSelv
          sporsmal={<p>Hvorfor trenger write-back en dirty-bit, mens write-through ikke gjør det?</p>}
          svar={<p>Write-back skriver bare ved utkasting, så cachen må huske hvilke blokker som er endret. Write-through holder minnet oppdatert hele tiden, så det finnes ingen endrede blokker å huske.</p>}
        />
      </Pruv>

      <Husk>
        <li><strong>Write-through</strong>: skriv både i cache og minne. Ingen dirty-bit.</li>
        <li><strong>Write-back</strong>: skriv i cachen, og merk med dirty-bit.</li>
      </Husk>
    </div>
  );
}

// ---- Tema 10.6: AMAT, CPI og flere nivåer ----

// D25-eksempelet: nivå 1 med 3 klokkesykler og 15 % bom, nivå 2 med 10 og 30 %, og minnet med 75.
const AMAT_D25 = amat([{ navn: "Nivå 1", latens: 3, bomrate: 0.15 }, { navn: "Nivå 2", latens: 10, bomrate: 0.3 }], 75);

export function Tema106() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Gjennomsnittlig aksesstid, AMAT, er hvor lang tid en minneaksess tar i snitt. Hvert nivå har sin latens.</p>

      <Kort nr={1} tittel="Et lite eksempel">
        <p>Cachen treffer 90 % av gangene. Et treff tar 1 sykel. Et bom sjekker cachen (1 sykel) og henter så fra minnet (10 sykler).</p>
        <div className="t4160-m10-mellom">
          Treff: 0,9 · 1 = 0,9<br />
          Bom: 0,1 · (1 + 10) = 1,1<br />
          AMAT = 0,9 + 1,1 = <strong>2 sykler</strong>
        </div>
      </Kort>

      <Kort nr={2} tittel="Bommen betaler begge oppslagene">
        <FigurAmatBidrag trinn={AMAT_D25.trinn} total={AMAT_D25.total} />
      </Kort>

      <Kort nr={3} tittel="Flere nivåer: hvert bom går videre">
        <div className="t4160-m10-mellom">
          AMAT = 3 + 0,15 · (10 + 0,3 · 75) = 3 + 0,15 · 32,5 = <strong>7,875 sykler</strong>
        </div>
        <p className="t4160-m10-tekst-liten">Regn innerst først: nivå 2 står inni bomleddet til nivå 1.</p>
      </Kort>

      <Kort nr={4} tittel="Hvor mye betyr minnet for CPI?">
        <p>
          CPI er summen av beregningsdelen og minnedelen: CPI = C<sub>beregning</sub> / I + C<sub>minne</sub> / I.
          Minnedelen er stor når programmet er minneintensivt, altså når det bruker lite tid på beregning, eller når minnelatensen er høy.
          Jo mer minneintensivt programmet er, jo mer betyr minnelatensen for ytelsen.
        </p>
      </Kort>

      <Kort nr={5} tittel="Prøv selv">
        <SimYtelse />
      </Kort>

      <h3>Eksamen</h3>
      <EksamenK26 />
      <EksamenK26Storrelse />
      <Mer tittel="Flere eksamensoppgaver">
        <EksamenD25 />
        <p className="t4160-merk">D25 oppgave 7.5 handler om TLB og virtuelt minne. Det er T6.3, og det hører til forelesning 11.</p>
        <EksamenD24 />
        <EksamenD24Speedup />
        <EksamenK24Hierarki />
        <EksamenK24 />
        <EksamenK24Replacement />
        <EksamenK21D />
      </Mer>

      <Pruv>
        <ProvAksesstid />
      </Pruv>

      <Husk>
        <li>AMAT = treff · tid + bom · (tid for oppslaget + straffen).</li>
        <li>Regn innerst først, og gå ett nivå ut om gangen.</li>
      </Husk>
    </div>
  );
}

// ---- Tema 10.7: Lokalitet og blokkering ----

export function Tema107() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Programmer bruker minnet på forutsigbare måter. Cachen treffer ofte når koden bruker minnet riktig.</p>

      <Kort nr={1} tittel="To typer lokalitet">
        <div className="t4160-m10-tre t4160-m10-to">
          <div className="t4160-m10-kort-lite"><strong>Tidsmessig</strong><p>Det du brukte nylig, brukes snart igjen.</p></div>
          <div className="t4160-m10-kort-lite"><strong>Romlig</strong><p>Nabo-adressene brukes sammen.</p></div>
        </div>
      </Kort>

      <Kort nr={2} tittel="Radvis eller kolonnevis">
        <p>En matrise lagres radvis, så a[0][0], a[0][1], a[0][2] ligger etter hverandre i minnet. Går du radvis, bruker du hver blokk helt før neste hentes.</p>
        <SimLokalitet />
      </Kort>

      <Pruv>
        <ProvSelv
          sporsmal={<p>En matrise lagres radvis. Hvilken løkkerekkefølge gir færrest bom: å gå radvis eller kolonnevis gjennom matrisen?</p>}
          svar={<p>Radvis. Da følger aksessene minnet i den rekkefølgen det er lagret, så hver blokk brukes helt før neste blokk hentes.</p>}
        />
      </Pruv>

      <h3>Eksamen</h3>
      <EksamenK25Lokalitet />
      <EksamenK22K />

      <Husk>
        <li>Radvis gjennom en radvis lagret matrise gir færrest bom.</li>
        <li>Tidsmessig og romlig lokalitet gjør at cachen treffer.</li>
      </Husk>
    </div>
  );
}
