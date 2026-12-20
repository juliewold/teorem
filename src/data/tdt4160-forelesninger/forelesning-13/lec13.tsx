import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { KunnskapsTag } from "../shared/innhold";
import { FigurAmatBidrag } from "../forelesning-10/lec10-visuelt";
import { amat } from "../forelesning-10/lec10-logikk";
import { FigurVirtuellFysisk } from "../forelesning-11/lec11-visuelt";
import { FigurAvhengigheter } from "../forelesning-09/lec9-visuelt";
import { REN_EKSEMPEL } from "../forelesning-09/lec9-logikk";
import { type ReactNode } from "react";
import { FL_BASE } from "../routes";
import { ProvSelv } from "../shared/provselv";
import { FigurKontrollord } from "../forelesning-04/lec4-visuelt";
import { KONTROLLORD, type Kontrollord } from "../forelesning-04/datasti";
import { FigurKontrollord as FigurSamlebandKontroll } from "../forelesning-07/lec7-visuelt";
import { SimDivisjon, SimMultiplikasjon } from "../forelesning-05/lec5-sim";
import { FigurMultiplikasjonsmaskin } from "../forelesning-05/lec5-visuelt";
import { SimAdresse, SimAssosiativ, SimDirekte, SimLRU } from "../forelesning-10/lec10-sim";
import { SimOversett, SimTlb } from "../forelesning-11/lec11-sim";
import { SimLoadUse, SimVideresending, SimKontrollfare } from "../forelesning-08/lec8-sim";
import { FigurAvbrudd } from "../forelesning-08/lec8-visuelt";
import { SimRenaming, SimUnntak } from "../forelesning-09/lec9-sim";
import { EksamenD25Multiplikasjon } from "../forelesning-05/lec5-eksamen";
import { EksamenK26 } from "../forelesning-10/lec10-eksamen";
import { EksamenD25TLB } from "../forelesning-11/lec11-eksamen";
import { EksamenK26Flersykel } from "../forelesning-06/lec6-eksamen";
import { EksamenD25Kontroll } from "../forelesning-07/lec7-eksamen";
import { EksamenK26Lokke, EksamenK25Videresending } from "../forelesning-08/lec8-eksamen";
import { EksamenD25Renaming, EksamenD21Avhengigheter } from "../forelesning-09/lec9-eksamen";

// Forelesning 13: repetisjon før eksamen (Ønskereprise). Tema 13.1–13.7 følger ønskene G1–G7 fra den opprinnelige F13.
// Hvert tema viser først en figur eller simulering, og lenker til temaet i forelesningen der stoffet læres.
// Eksamenskortene er de samme komponentene som i forelesningene der stoffet læres. Dermed står hver oppgave bare én gang som kort.

function Maal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f13-mal">{children}</div>;
}

function Se({ children }: { children: ReactNode }) {
  return <p className="t4160-f13-se"><strong>Se også:</strong> {children}</p>;
}

function Lenke({ f, t, children }: { f: string; t: number; children: ReactNode }) {
  return <a href={`${FL_BASE}/${f}/${t}`}>{children}</a>;
}

function Egen() {
  return <span className="t4160-ek-merke">Egenutviklet</span>;
}

// ---- Tema 13.1: hurtigbuffer ----

export function Tema131() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Hurtigbufferen gjør minnet raskere for programmer som bruker de samme adressene om igjen. Repetisjonen gjelder hvordan en adresse deles i tre felt,
        hvordan treff og bom gir gjennomsnittlig aksesstid, og forskjellen mellom direktetilordnet, to-veis og fullt assosiativ.
      </p>

      <Maal>
        <strong>Repetisjon fra F10.</strong> Adresseformat, treff og bom, AMAT og assosiativitet.
      </Maal>

      <h3>Først: hvordan en adresse deles</h3>
      <p>
        Adressen deles i tre felt. Offset er log₂ av blokkstørrelsen i byte, indeks er log₂ av antall sett, og taggen er resten av bitene.
        Simuleringen under viser feltene for en adresse.
      </p>
      <SimAdresse />

      <h3>Gjennomsnittlig minneaksesstid (AMAT)</h3>
      <p>
        AMAT er treffrate · treffsyklus + bomrate · bomkost. Med treffrate 90 % og en bom som koster 10 sykler ekstra blir AMAT
        0,9 · 1 + 0,1 · (1 + 10) = 2 sykler. Lenge uten bom gjør AMAT nær treffsyklusen.
      </p>

      <h3>Direkte, to-veis og fullt assosiativ</h3>
      <p>
        Direktetilordnet har én plass per indeks. Det er rask, men programmer med to adresser i samme indeks bommer hele tiden.
        Assosiativitet gir flere plasser per indeks, og da må en av dem skiftes ut når det kommer en bom. Simuleringene viser forskjellen.
        Det samme prinsippet kan utvides til fire plasser per sett (4-veis settassosiativ), som er neste steg etter 2-veis i F13.
      </p>
      <SimDirekte />
      <SimAssosiativ />
      <SimLRU />

      <h3>Eksamensoppgave</h3>
      <EksamenK26 />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Treffraten er 95 %, treffsyklusen er 1, og minnet bruker 20 sykler. Hva er AMAT?
          </>
        }
        svar={<p>0,95 · 1 + 0,05 · (1 + 20) = 0,95 + 1,05 = <strong>2,0 sykler</strong>. Samme formel som i eksemplet over.</p>}
      />

      <Se>
        adresseformat og AMAT i <Lenke f="f10" t={2}>tema 10.2</Lenke> til <Lenke f="f10" t={6}>tema 10.6</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.2: ALU, multiplikasjon og divisjon ----

export function Tema132() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        ALU-en gjør addisjon og subtraksjon i én krets. Multiplikasjon og divisjon kan gjøres med de samme kretsene, ett skritt om gangen.
      </p>

      <Maal>
        <strong>Repetisjon fra F5.</strong> Multiplikasjon med skift og addisjon, divisjon med subtraksjon, fortegn i tallformatet og divisjon med null.
      </Maal>

      <h3>Multiplikasjon med skift og addisjon</h3>
      <p>
        Multiplikatoren leses bit for bit. Hver gang bit er 1, legges multiplikanden til produktet, og den skiftes ett steg til venstre før neste bit.
        Maskinvaren gjør det samme med en produktregister.
      </p>
      <FigurMultiplikasjonsmaskin />
      <SimMultiplikasjon />

      <h3>Divisjon med subtraksjon</h3>
      <p>
        Divisjon trekker divisoren fra utbyttet mens det fortsatt er plass. Hvert steg gir ett bit i kvotienten. Hvis resten blir negativ, må subtraksjonen
        angres, eller regnes på en annen måte.
      </p>
      <SimDivisjon />

      <h3>Fortegn og divisjon med null</h3>
      <p>
        Negative tall lagres i totalkomplement, og da gjelder de samme reglene for addisjon og subtraksjon. Divisjon med 0 er ikke lovlig.
        Maskinvaren må da gi et unntak i stedet for å regne videre.
      </p>

      <details className="t4160-f13-utvid lec-fold">
        <summary>Utvidelse: raskere multiplikasjon med addertre</summary>
        <p>
          Skift og addisjon kan gjøres i parallell, og da trenger ikke ALU-en å være like bred. Den raskeste varianten legger alle delproduktene
          sammen i et tre av adderere. F13 sier at multiplikasjon da tar typisk ca. 3 klokkesykler i høyytelsesprosessorer.
        </p>
        <p>
          En carry-save-adder tar tre innganger og gir to utganger, en sum og et bærtall. Bærtallene spres først helt til slutt, med én vanlig adder.
          Læreboken beskriver dette i appendiks A.14. T3.3 krever at du kan beskrive hvordan multiplikasjon implementeres i maskinvare. Carry-save-delen
          står ikke i pensumlisten for T3.3, så den er utvidelse.
        </p>
        <p>
          Fortegn håndteres ved å huske fortegnene og korrigere etterpå. ++ og -- gir +, og +- og -+ gir -. Ingen eksamensoppgave i 2021–2026-settene
          bruker addertre.
        </p>
      </details>

      <h3>Eksamensoppgave</h3>
      <EksamenD25Multiplikasjon />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Multiplikasjon av 0011 og 0101 med 4-bit tall. Hva er produktet som 8-bit tall? Hva blir 0111 delt på 0010 med rest?
          </>
        }
        svar={
          <>
            <p>3 · 5 = 15, altså <strong>0000 1111</strong>.</p>
            <p>7 / 2 gir kvotient 3 og rest 1, altså <strong>0011</strong> og <strong>0001</strong>.</p>
          </>
        }
      />

      <Se>
        ALU-en og multiplikasjon i <Lenke f="f5" t={1}>tema 5.1</Lenke> til <Lenke f="f5" t={5}>tema 5.5</Lenke>. Flyttall er <Lenke f="f6" t={1}>tema 6.1</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.3: virtuelt minne og TLB ----

export function Tema133() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Virtuelt minne lar hvert program ha sin egen adresseverdens. Sidetabellen oversetter virtuelle adresser til fysiske, og TLB-en er en liten cache
        for de siste oversettelsene.
      </p>

      <Maal>
        <strong>Repetisjon fra F11.</strong> Virtuell og fysisk adresse, sidetabell, TLB og sidefeil.
      </Maal>

      <h3>Oversettelse</h3>
      <p>
        Den lave delen av adressen, sideoffset, er lik i begge adresseverdenene. Den høye delen, virtuelt sidenummer, slås opp i sidetabellen.
        Resultatet er et fysisk sidenummer. Simuleringen viser oppslaget.
      </p>
      <SimOversett />

      <h3>TLB</h3>
      <p>
        Hver oversettelse kan trenge en ekstra minneaksess til sidetabellen. TLB-en lagrer de siste oversettelsene, så en TLB-bom er dyr og en TLB-treff er nesten gratis.
      </p>
      <SimTlb />

      <h3>Eksamensoppgave</h3>
      <EksamenD25TLB />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Adressen er 32 bit, og sidestørrelsen er 4 KiB. Hvor mange bit er sideoffset, og hvor mange bit er virtuelt sidenummer?
          </>
        }
        svar={<p>4 KiB = 2<sup>12</sup> byte, så sideoffset er <strong>12 bit</strong>. Virtuelt sidenummer blir 32 − 12 = <strong>20 bit</strong>.</p>}
      />

      <Se>
        virtuelt minne i <Lenke f="f11" t={1}>tema 11.1</Lenke> til <Lenke f="f11" t={5}>tema 11.5</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.4: prosessortyper ----

const PROSESSORTYPER = [
  { type: "Enkeltsyklusprosessor", cpi: "Lav", sykeltid: "Høy", areal: "Lav", kompleksitet: "Lav" },
  { type: "Flersyklusprosessor", cpi: "Høy", sykeltid: "Lav", areal: "Lavere", kompleksitet: "Litt høyere" },
  { type: "Samlebåndsprosessor", cpi: "Lav til lavere", sykeltid: "Lav til lavere", areal: "Lav til høy", kompleksitet: "Middels til høy" },
];

export function FigurProsessortyper() {
  return (
    <div className="t4160-f13-tabell-wrap">
      <table className="t4160-f13-tabell">
        <caption>Sammenligning av prosessortyper (kvalitativt, etter F13)</caption>
        <thead>
          <tr>
            <th scope="col">Type</th>
            <th scope="col">CPI</th>
            <th scope="col">Sykeltid</th>
            <th scope="col">Areal</th>
            <th scope="col">Kompleksitet</th>
          </tr>
        </thead>
        <tbody>
          {PROSESSORTYPER.map(r => (
            <tr key={r.type}>
              <th scope="row">{r.type}</th>
              <td>{r.cpi}</td>
              <td>{r.sykeltid}</td>
              <td>{r.areal}</td>
              <td>{r.kompleksitet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Tema134() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Hvilken prosessortype som er best, avhenger av hva som måles. Tabellen viser hvordan CPI, sykeltid, areal og kompleksitet ligger i de tre typene.
      </p>

      <Maal>
        <strong>Repetisjon fra F6 og F7.</strong> Kjøretid = instruksjoner · CPI · sykeltid.
      </Maal>

      <h3>Tabellen først</h3>
      <FigurProsessortyper />

      <h3>Hvorfor den ene typen ikke er best</h3>
      <p>
        Enkeltsyklusprosessoren bruker én sykel per instruksjon, så CPI er lav. Sykelen må likevel være lang nok for den tregeste instruksjonen.
        Flersyklusprosessoren deler arbeidet i steg, så sykelen blir kortere, men hver instruksjon bruker flere sykler. Samlebåndet
        gir kort sykel og lav CPI, men koster mer areal og kompleksitet.
      </p>
      <p>
        Kjøretiden er <strong>instruksjoner · CPI · sykeltid</strong>. Ta alle tre med når du sammenligner prosessorer.
      </p>

      <h3>Eksamensoppgave</h3>
      <EksamenK26Flersykel />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Et program har 1000 instruksjoner. Enkeltsyklusprosessoren har CPI 1 og sykeltid 800 ps. Flersyklusprosessoren har CPI 4 og sykeltid 200 ps.
            Hvilken er raskest, og hvor mye raskere?
          </>
        }
        svar={
          <p>
            Enkeltsyklus: 1000 · 1 · 800 ps = 800 000 ps. Flersyklus: 1000 · 4 · 200 ps = 800 000 ps. De er like raske, altså speedup 1.
          </p>
        }
      />

      <Se>
        flersykelprosessoren i <Lenke f="f6" t={4}>tema 6.4</Lenke> til <Lenke f="f6" t={6}>tema 6.6</Lenke>, og samlebånd i <Lenke f="f7" t={1}>tema 7.1</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.5: datasti og kontrollenhet ----

// Signalene for add og sw. Verdiene leses fra KONTROLLORD i F4 (datasti.ts), og er ikke skrevet inn på nytt her.
const SIGNALER_ADD_SW: Array<{ signal: keyof Kontrollord; hvorfor: string }> = [
  { signal: "Branch", hvorfor: "Ingen av dem hopper. Neste instruksjon er PC + 4." },
  { signal: "MemRead", hvorfor: "add leser ikke minne. sw skriver til minnet og leser ikke fra det." },
  { signal: "MemtoReg", hvorfor: "add skriver ALU-resultatet til et register. sw skriver ingen register, så verdien brukes ikke." },
  { signal: "ALUOp", hvorfor: "add trenger funct3 og funct7 for å velge operasjon. sw skal bare legge sammen basisadressen og offsetet." },
  { signal: "MemWrite", hvorfor: "sw skriver verdien i rs2 til minnet. add skriver ikke til minnet." },
  { signal: "ALUSrc", hvorfor: "add sender rs2 inn i ALU-en. sw sender offsetet fra instruksjonen inn i ALU-en." },
  { signal: "RegWrite", hvorfor: "add skriver resultatet til rd. sw skriver ingen register." },
];

export function KontrollAddSw() {
  const add = KONTROLLORD.R;
  const sw = KONTROLLORD.sw;
  const vis = (v: unknown) => (v === "X" ? "X (ikke brukt)" : String(v));
  return (
    <div className="t4160-f13-tabell-wrap">
      <table className="t4160-f13-tabell">
        <caption>Kontrollsignalene for add og sw i enkeltsykelprosessoren (fra F4)</caption>
        <thead>
          <tr>
            <th scope="col">Signal</th>
            <th scope="col">add</th>
            <th scope="col">sw</th>
            <th scope="col">Hvorfor</th>
          </tr>
        </thead>
        <tbody>
          {SIGNALER_ADD_SW.map(({ signal, hvorfor }) => (
            <tr key={signal}>
              <th scope="row">{signal}</th>
              <td>{vis(add[signal])}</td>
              <td>{vis(sw[signal])}</td>
              <td>{hvorfor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Tema135() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Datastien er maskinvaren, og kontrollenheten bestemmer hvilke signaler som er aktive for hver instruksjon. Kontrollordet er listen over
        disse signalene.
      </p>

      <Maal>
        <strong>Repetisjon fra F4 og F7.</strong> Komponentene i datastien, og kontrollsignalene for en instruksjon.
      </Maal>

      <h3>Kontrollordet</h3>
      <p>
        Kontrollenheten leser opcode og andre felt fra instruksjonen, og lager et kontrollord. Hvert signal i ordet styrer én komponent, for eksempel
        registerskriving, ALU-operasjon eller minneskriving. Figuren viser hvilke signaler som finnes.
      </p>
      <FigurKontrollord />

      <h3>add og sw: samme datasti, ulike signaler</h3>
      <p>
        add og sw bruker begge ALU-en, men til ulike ting. add skal skrive et resultat til et register. sw skal skrive en verdi til minnet.
        Tabellen viser signalene for hver av dem, med en forklaring på hvorfor de har den verdien.
      </p>
      <KontrollAddSw />

      <h3>Samme signaler i samlebåndsprosessoren</h3>
      <p>
        I samlebåndet lages kontrollordet i ID og sendes videre i samlebåndsregistrene. Figurene viser hvilke signaler som er aktive i hvert register,
        først for add (R-type) og deretter for sw.
      </p>
      <FigurSamlebandKontroll type="R" />
      <FigurSamlebandKontroll type="sw" />

      <h3>Eksamensoppgave</h3>
      <EksamenD25Kontroll />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Hvilke to signaler skiller add fra sw mest, og hva er verdiene for hver av dem?
          </>
        }
        svar={
          <p>
            <strong>RegWrite:</strong> 1 for add, 0 for sw. <strong>MemWrite:</strong> 0 for add, 1 for sw. Disse to bestemmer om et register eller minnet
            skrives, så de skiller instruksjonene mest.
          </p>
        }
      />

      <Se>
        datastien og kontrollordet i <Lenke f="f4" t={2}>tema 4.2</Lenke> og <Lenke f="f4" t={3}>tema 4.3</Lenke>, og kontrollsignaler i samlebånd i <Lenke f="f7" t={4}>tema 7.4</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.6: samlebånd, farer, videresending, stans og avbrudd ----

export function Tema136() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Samlebåndet er raskt, men farer gjør at instruksjoner må vente. Videresending løser de fleste datafarene uten stans.
        Load-use krever en stans, og kontrollfarer tømmer instruksjoner som ble hentet for tidlig.
      </p>

      <Maal>
        <strong>Repetisjon fra F8.</strong> Datafarer, videresending, load-use, kontrollfarer, tømming og avbrudd.
      </Maal>

      <h3>Videresending</h3>
      <p>
        Videresendingsenheten sender resultatet fra EX eller MEM rett til EX der det trengs. Det gjør at de fleste RAW-farer ikke krever stans.
        Simuleringen viser når videresending er nødvendig.
      </p>
      <SimVideresending />

      <h3>Load-use og stans</h3>
      <p>
        Verdien fra <code>lw</code> finnes først i MEM. En instruksjon som bruker den i neste sykel må vente én sykel, selv med videresending.
        Dette kalles bruk-etter-les-farer («load-use»). Videresending hjelper bare når verdien er produsert når den trengs.
      </p>
      <SimLoadUse />

      <h3>Kontrollfarer og tømming</h3>
      <p>
        Når en gren er tatt, er instruksjonene som ble hentet etter den feil. De må tømmes, og det koster sykler. Simuleringen viser tømmingen.
      </p>
      <SimKontrollfare />

      <h3>Avbrudd og unntak</h3>
      <p>
        Ved et unntak lagres adressen til instruksjonen i SEPC og årsaken i SCAUSE. Instruksjoner før den avbrutte fullføres, og de etter tømmes.
        Figuren viser forløpet.
      </p>
      <p>
        Ekstra maskinvare for unntak er registrene SEPC og SCAUSE, en forhåndsdefinert adresse som kontrollen overføres til, og tømming
        (flush) av instruksjonene i samlebåndet som ikke skal fullføres.
      </p>
      <p>
        Et alternativ til å lese årsaken fra SCAUSE er vektoriserte unntak. Da hopper prosessoren til en egen adresse for hver type unntak, og
        hopper over oppslaget av årsaken.
      </p>
      <FigurAvbrudd />

      <h3>Eksamensoppgaver</h3>
      <EksamenK26Lokke />
      <EksamenK25Videresending />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Instruksjonen <code>lw x1, 0(x2)</code> etterfølges av <code>add x3, x1, x4</code>. Hvor mange stanssykler trengs med videresending?
          </>
        }
        svar={<p><strong>1 sykel.</strong> Verdien fra lw er ikke klar før MEM, så add må vente én sykel.</p>}
      />

      <Se>
        samlebånd og farer i <Lenke f="f7" t={1}>tema 7.1</Lenke> til <Lenke f="f7" t={6}>tema 7.6</Lenke>, og <Lenke f="f8" t={1}>tema 8.1</Lenke> til <Lenke f="f8" t={6}>tema 8.6</Lenke>.
      </Se>
    </div>
  );
}

// ---- Tema 13.7: høyere ytelse, ut-av-rekkefølge og presise unntak ----

export function Tema137() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Ut-av-rekkefølge-utførelse finner parallellitet som samlebåndet ikke finner. Det krever at avhengigheter behandles riktig, og at
        unntak fortsatt blir presise. Registerrenaming og ROB er de viktigste tingene å kunne.
      </p>

      <Maal>
        <strong>Repetisjon fra F9.</strong> RAW, WAR og WAW, registerrenaming, ROB og presise unntak.
      </Maal>

      <h3>Tre typer avhengighet</h3>
      <p>
        RAW er en ekte avhengighet: en instruksjon trenger en verdi fra en tidligere. WAR og WAW er navneavhengigheter: samme register brukes til ulike verdier.
        Renaming gir hver verdi sitt eget fysiske register, og da forsvinner WAR og WAW. Bare RAW er igjen.
      </p>
      <SimRenaming />

      <h3>ROB og presise unntak</h3>
      <p>
        Instruksjoner kan fullføres ut av rekkefølge, men de skrives til arkitektur-tilstanden i rekkefølge fra ROB-en. Da kan et unntak
        ses som om alle eldre instruksjoner var fullført og alle nyere ikke var det.
      </p>
      <p>
        Issue-steget er delt i Dispatch og en Issue buffer per funksjonell enhet. En instruksjon forlater Issue buffer når den har dataene den
        trenger, og det kalles dynamisk issue. ROB holder styr på rekkefølgen, og instruksjonene fullføres i rekkefølge.
        Ekstra maskinvare for presise unntak er altså ROB-en, som bare fullfører eldre instruksjoner, og som forkaster instruksjonene etter unntaket.
      </p>
      <SimUnntak />

      <h3>Eksamensoppgaver</h3>
      <EksamenD25Renaming />
      <EksamenD21Avhengigheter />

      <ProvSelv
        sporsmal={
          <>
            <Egen /> Instruksjonene <code>add x1, x2, x3</code> og <code>add x1, x4, x5</code> står etter hverandre. Hvilken avhengighet er det mellom dem, og
            fjerner renaming den?
          </>
        }
        svar={<p>Det er <strong>WAW</strong> på x1. Renaming gir hver verdi sitt eget register, så WAW fjernes.</p>}
      />

      <Se>
        superskalar prosessor og ut-av-rekkefølge i <Lenke f="f9" t={1}>tema 9.1</Lenke> til <Lenke f="f9" t={4}>tema 9.4</Lenke>.
      </Se>
    </div>
  );
}

// ---- Oversikt ----

// Må kunne uten referansekortet, per tema. Referansekortet har ikke disse, og de må læres utenat.
const MA_KUNNE_UTEN_KORT = [
  "G1: AMAT = treffrate · treffsyklus + bomrate · bomkostnad, og adressedelingen i offset, indeks og tag.",
  "G2: sideoffset og virtuelt sidenummer, hva TLB-en gjør, og at en sidefeil er et unntak.",
  "G3: multiplikasjon med skift og addisjon, divisjon med subtraksjon, og at divisjon med 0 gir et avbrudd.",
  "G4: kjøretid = instruksjoner · CPI · sykeltid, og hvilken prosessortype som har høy CPI og lav sykeltid.",
  "G5: kontrollsignalene for add og sw, med RegWrite og MemWrite som de viktigste forskjellene.",
  "G6: load-use-stansen på én sykel, videresending, tømming etter gren, og SEPC, SCAUSE og flush for unntak.",
  "G7: RAW, WAR og WAW, og at renaming fjerner WAR og WAW. ROB gir presise unntak.",
];

// Forenklinger og avgrensninger for repetisjonen.
const FORENKLINGER = [
  "Ytelse, RISC-V-instruksjoner, binære tall, kombinatorikk og flyttall er ikke med her. De står i sine egne forelesninger.",
  "Addertre er med som utvidelse i tema 13.3, fordi læringsmålet T3.3 nevner det. Carry-save-detaljene står i læreboken, utenfor T3.3.",
  "Ingen av eksamensoppgavene fra 2021 til 2026 som er gått gjennom, handler om unntak. Tema 13.6 viser SEPC og SCAUSE, men har ingen oppgave.",
  "Referansekortet har ikke SEPC og SCAUSE, så de må læres utenat.",
  "Eksamenskortene er de samme komponentene som i forelesningene der stoffet læres. Samme oppgave har derfor samme løsning og samme kilde.",
];

// Eksempel for AMAT i repetisjonen. Samme nivåer som i forelesning 10, slik at tallene kan sammenlignes.
const NIVAER_F13 = [
  { navn: "L1", latens: 1, bomrate: 0.05 },
  { navn: "L2", latens: 10, bomrate: 0.2 },
];
const AMAT_F13 = amat(NIVAER_F13, 100);

// Oversikten for repetisjonen: en kort innledning, en kort gjennomgang av hvert av de sju temaene og sammenleggbare seksjoner.
export function OversiktF13() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f13`}
      intro={<p>Denne forelesningen er repetisjon før eksamen. Den går gjennom det viktigste fra F1 til F12 i sju temaer, og lenker til der stoffet læres. Den dekker ikke alt.</p>}
      seksjoner={[
        {
          id: 1,
          label: "G1",
          title: "Hurtigbuffer og AMAT",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Hurtigbufferen er et lite, raskt minne mellom prosessoren og hovedminnet. Adressen deles i tag, indeks og offset.</p>
                  <p>AMAT summerer bidragene fra hvert nivå. Hvert nivå bidrar ut fra hvor ofte det når.</p>
                </>
              }
              figur={<FigurAmatBidrag trinn={AMAT_F13.trinn} total={AMAT_F13.total} />}
            />
          ),
        },
        {
          id: 2,
          label: "G2",
          title: "Virtuelt minne og TLB",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Virtuelt minne oversetter virtuelle sidenummer til fysiske rammer. TLB-en er en cache for oversettelsene.</p>
                  <p>En sidefeil er et unntak, og siden må hentes fra disk.</p>
                </>
              }
              figur={<FigurVirtuellFysisk antallVirtuelle={8} rammer={4} kart={{ 0: 3, 2: 0, 3: 1, 5: 2 }} />}
            />
          ),
        },
        {
          id: 3,
          label: "G3",
          title: "ALU, multiplikasjon og divisjon",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Multiplikasjon er skift og addisjon. Divisjon er subtraksjon og skift.</p>
                  <p>Divisjon med 0 gir et avbrudd.</p>
                </>
              }
              figur={<FigurMultiplikasjonsmaskin />}
            />
          ),
        },
        {
          id: 4,
          label: "G4",
          title: "Prosessortyper",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Kjøretid er antall instruksjoner, ganget med CPI, ganget med sykeltiden.</p>
                  <p>Enkeltsykelprosessoren har lav CPI og høy sykeltid. Flersykelprosessoren har det motsatte.</p>
                </>
              }
              figur={<FigurProsessortyper />}
            />
          ),
        },
        {
          id: 5,
          label: "G5",
          title: "Datasti og kontrollenhet",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Kontrollordet er signalene som styrer datastien for én instruksjonstype.</p>
                  <p>RegWrite og MemWrite er de viktigste forskjellene mellom add og sw.</p>
                </>
              }
              figur={<FigurKontrollord />}
            />
          ),
        },
        {
          id: 6,
          label: "G6",
          title: "Samlebånd, farer og unntak",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Samlebåndet stanser ved load-use, videresender der det går, og tømmer etter en gren.</p>
                  <p>Ved et unntak lagres årsaken i SCAUSE og adressen i SEPC.</p>
                </>
              }
              figur={<FigurAvbrudd />}
            />
          ),
        },
        {
          id: 7,
          label: "G7",
          title: "Høyere ytelse og renaming",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>RAW er en ekte avhengighet. WAR og WAW er falske avhengigheter fra gjenbruk av registernavn.</p>
                  <p>Renaming fjerner WAR og WAW, og ROB gir presise unntak.</p>
                </>
              }
              figur={<FigurAvhengigheter prog={REN_EKSEMPEL} />}
            />
          ),
        },
      ]}
      supplerende={[
        {
          tittel: "Læringsmål",
          children: (
            <p>Læringsutbyttedokumentet for 2026 har ingen egne mål for denne forelesningen. Temaene følger ønskene for repetisjon, G1 til G7, i samme rekkefølge som i ønskelisten.</p>
          ),
        },
        {
          tittel: "Må kunne uten referansekortet",
          children: (
            <ul className="t4160-f13-liste">
              {MA_KUNNE_UTEN_KORT.map(t => <li key={t}>{t}</li>)}
            </ul>
          ),
        },
        {
          tittel: "Forenklinger og avgrensninger",
          children: (
            <ul className="t4160-f13-liste">
              {FORENKLINGER.map(t => <li key={t}>{t}</li>)}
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

