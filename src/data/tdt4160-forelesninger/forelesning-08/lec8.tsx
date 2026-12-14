import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { Figur } from "../shared/innhold";
import {
  EksamenD23Diagram, EksamenD24Avhengigheter, EksamenD25Videresending, EksamenK24Verdier, EksamenK25Faredeteksjon,
  EksamenK22Tilpasset, EksamenK25Videresending, EksamenK25Verdier, EksamenK26Liste, EksamenK26Lokke, EksamenK26Optimalisering,
} from "./lec8-eksamen";
import { FigurStrukturfare, FigurUnntakAvbrudd } from "./lec8-interaktiv";
import { Diagram, FigurAvbrudd, FigurFaredeteksjon, FigurHoppstrategier, FigurLoadUse, FigurTreTyperFarer, FigurVideresending, Tegnforklaring } from "./lec8-visuelt";
import { SimDatafarer, SimKontrollfare, SimLoadUse, SimMetoder, SimPrediksjon, SimVideresending } from "./lec8-sim";
import { KONTROLL_PROGRAM, LOAD_USE_PROGRAM, LOAD_USE_START, kjør, simuler, type Statisk } from "./lec8-logikk";

// Forelesning 8: datafarer, kontrollfarer, strukturfarer og avbrudd på samlebåndet. Simuleringene og eksamenskortene
// bruker den samme modellen, som er testet mot eksamensfasitene. Rollefargene og stegfargene er de samme som i F7.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f8-mal">{children}</div>;
}

// Et kort med nummer og tittel, samme oppsett som i F7.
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

// ---- Eksempelsekvensene: samme program med og uten håndtering. Tallene kommer fra samme modell som simuleringene. ----

// I1 og I2 gir verdier til x1 og x2. I3 og I4 leser dem rett etter, så det blir farer.
const FARE_PROGRAM: Statisk[] = [
  { adresse: "1", op: "addi", tekst: "addi x1, x0, 5", rd: 1, rs1: 0, imm: 5 },
  { adresse: "2", op: "addi", tekst: "addi x2, x0, 3", rd: 2, rs1: 0, imm: 3 },
  { adresse: "3", op: "add", tekst: "add x3, x1, x2", rd: 3, rs1: 1, rs2: 2 },
  { adresse: "4", op: "sub", tekst: "sub x4, x3, x1", rd: 4, rs1: 3, rs2: 1 },
];
const fareSpor = kjør(FARE_PROGRAM, {});
const fareStans = simuler(fareSpor, { modus: "stans", lesing: "ID", prediksjon: "ikke-tatt" });
const fareVid = simuler(fareSpor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

const luSpor = kjør(LOAD_USE_PROGRAM, LOAD_USE_START);
const luStans = simuler(luSpor, { modus: "stans", lesing: "ID", prediksjon: "ikke-tatt" });
const luVid = simuler(luSpor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

const kontrollTatt = simuler(kjør(KONTROLL_PROGRAM, { regs: { 1: 1 } }), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
const kontrollIkke = simuler(kjør(KONTROLL_PROGRAM, { regs: { 1: 0 } }), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

// ---- Tema 8.1: Datafarer og avhengigheter ----

export function Tema81() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En avhengighet er en egenskap ved programmet. En datafare oppstår bare når samlebåndet ville lest en gammel verdi. Det er avstanden mellom produsent og konsument som avgjør det.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på avhengighet og fare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: når en avhengighet blir en fare på dette samlebåndet</span>
      </Mal>

      <Kort nr={1} tittel="Tre typer farer">
        <p>En fare kan stoppe eller forstyrre samlebåndet. Det finnes tre typer. Denne forelesningen går gjennom datafarer og kontrollfarer, og strukturfarer kommer i tema 8.6.</p>
        <Figur tekst="Datafare er en konflikt i tid, strukturfare er en konflikt om en enhet, og kontrollfare er usikkerhet om hvilken instruksjon som kommer neste.">
          <div className="t4160-f8-scroll"><FigurTreTyperFarer /></div>
        </Figur>
        <p>Datafarer og kontrollfarer håndteres med fire strategier: unngåelse (bygg maskinvaren slik at konflikten ikke oppstår), videresending, stans og prediksjon.</p>
      </Kort>

      <Kort nr={2} tittel="Finn avhengighetene">
        <p>Programmet: I1 og I2 skriver x1 og x2, og I3 og I4 leser dem. Avstanden er hvor mange plasser etter produsenten konsumenten står. Avstand 1 betyr at den står rett etter.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Konsument</th><th>Leser</th><th>Produsent</th><th>Avstand</th><th>Fare uten håndtering?</th></tr></thead>
          <tbody>
            <tr><td>I3 add x3, x1, x2</td><td>x1</td><td>I1</td><td>2</td><td>Ja</td></tr>
            <tr><td>I3 add x3, x1, x2</td><td>x2</td><td>I2</td><td>1</td><td>Ja</td></tr>
            <tr><td>I4 sub x4, x3, x1</td><td>x3</td><td>I3</td><td>1</td><td>Ja</td></tr>
            <tr><td>I4 sub x4, x3, x1</td><td>x1</td><td>I1</td><td>3</td><td>Nei</td></tr>
          </tbody>
        </table>
      </Kort>

      <Kort nr={3} tittel="Når blir en avhengighet en fare?">
        <p>Konsumenten leser i ID. Hvor er produsenten da, og er verdien skrevet?</p>
        <table className="t4160-tabell">
          <thead><tr><th>Avstand</th><th>Produsenten er i</th><th>Fare?</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>EX, og verdien skrives først i WB</td><td>Ja</td></tr>
            <tr><td>2</td><td>MEM, og verdien skrives først i WB</td><td>Ja</td></tr>
            <tr><td>3</td><td>WB. Registerfila skriver i første halvdel av sykelen og leser i andre</td><td>Nei</td></tr>
          </tbody>
        </table>
        <p className="t4160-merk">I3 har to farer, og I4 har én. Avhengigheten fra I1 til I4 har avstand 3, så den er ikke en fare.</p>
      </Kort>

      <Kort nr={4} tittel="Prøv selv: finn avhengighetene">
        <p>Velg programmet, og se hvilke avhengigheter som finnes. Legg merke til hvilke som er farer på dette samlebåndet.</p>
        <SimDatafarer />
      </Kort>

      <Kort nr={5} tittel="Eksamen: uten farehåndtering og med løkke">
        <p>Uten farehåndtering regner programmet riktig, men konsumenten kan få en gammel verdi. Oppgaven viser hvordan det ser ut.</p>
        <EksamenK25Verdier />
        <details className="t4160-utvidelse">
          <summary>Hva med WAR og WAW?</summary>
          <p>Samlebåndet her skriver alltid i programrekkefølge, og leser alltid i ID. Da kan ikke en eldre instruksjon skrive etter en nyere, så WAR og WAW gir ingen farer. De hører til utenfor-rekkefølge-utføring, som ikke er med i denne modellen.</p>
        </details>
        <p>Her skal du finne avhengighetene i et program med løkke, og avgjøre hvilke som er farer.</p>
        <EksamenD24Avhengigheter />
      </Kort>
    </div>
  );
}

// ---- Tema 8.2: Videresending ----

export function Tema82() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresending sender resultatet direkte til ALU i EX, så instruksjonen ikke trenger å vente til verdien er skrevet til registeret. Det fjerner nesten alle stanser. Eneste unntak er load-use.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: kilden til en operand: registerfila, EX/MEM eller MEM/WB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: sykler med og uten videresending</span>
      </Mal>

      <Kort nr={1} tittel="Hvor kommer verdien fra?">
        <p>Mellom stegene ligger samlebåndsregistrene IF/ID, ID/EX, EX/MEM og MEM/WB. De holder verdiene til neste steg. Videresending bruker de to siste, EX/MEM og MEM/WB, fordi verdien der er klar før den er skrevet til registerfila.</p>
        <Figur tekst="Videresending fra EX/MEM og MEM/WB til ALU-inngangene. ALU får verdien fra den nyeste produsenten.">
          <FigurVideresending />
        </Figur>
        <ul>
          <li><strong>EX/MEM:</strong> ALU-resultatet fra forrige instruksjon, klart én sykel før den er skrevet.</li>
          <li><strong>MEM/WB:</strong> verdien som skal skrives i WB, eller verdien fra et lw som har lest minnet.</li>
          <li><strong>Prioritet:</strong> EX/MEM er nyere enn MEM/WB, så den vinner når begge skriver samme register.</li>
        </ul>
      </Kort>

      <Kort nr={2} tittel="Samme program: stans mot videresending">
        <p>Programmet fra tema 8.1. Uten håndtering blir x3 = 0 og x4 = −5, i stedet for 8 og 3. Stans gir riktige verdier, men tar 12 sykler. Videresending gir de samme verdiene på 8 sykler.</p>
        <p><strong>Stans:</strong> I3 er i ID i sykel 4, og produsentene I1 og I2 er ikke skrevet ennå. Den markerte sykelen er der I3 stanser.</p>
        <Diagram sim={fareStans} sykel={4} etikett="Samme program med stans" />
        <p><strong>Videresending:</strong> I3 er i EX i sykel 5. Verdien for x1 kommer fra MEM/WB, og verdien for x2 kommer fra EX/MEM. Ingen stanser trengs.</p>
        <Diagram sim={fareVid} sykel={5} etikett="Samme program med videresending" />
        <Tegnforklaring />
      </Kort>

      <Kort nr={3} tittel="Sykler med og uten videresending">
        <p>Sammenlign tre måter å håndtere farene på. «Uten håndtering» er ikke riktig, men viser hvordan feil verdier oppstår. «Bare stans» er riktig, men tar lang tid.</p>
        <SimMetoder />
      </Kort>

      <Kort nr={4} tittel="Eksamen: samlebåndsdiagram og verdier">
        <p>Tegn diagrammet for et program med avhengigheter, både med stans og med videresending. Diagrammet viser nøyaktig hvor stansene er.</p>
        <EksamenD23Diagram />
        <EksamenK24Verdier />
      </Kort>
    </div>
  );
}

// ---- Tema 8.3: Videresendingsenheten ----

export function Tema83() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresendingsenheten velger hvilken verdi ALU skal bruke. Den sammenligner rd i EX/MEM og MEM/WB med rs1 og rs2 i EX, og styrer to multiplekser. For at den skal kunne sammenligne, må registernummeret rd lagres i EX/MEM og MEM/WB sammen med verdien.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: ForwardA og ForwardB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: prioriteten når flere skriver samme register</span>
      </Mal>

      <Kort nr={1} tittel="Reglene">
        <ul>
          <li><strong>ForwardA = 10</strong> når EX/MEM skriver rs1, og rd ≠ x0.</li>
          <li><strong>ForwardA = 01</strong> når MEM/WB skriver rs1, og EX/MEM ikke gjelder.</li>
          <li><strong>ForwardB</strong> følger samme regler for rs2.</li>
          <li><strong>00</strong> betyr at verdien kommer fra registerfila.</li>
        </ul>
        <p>x0 er alltid 0 og skrives aldri, så det er ingen avhengighet på x0. Derfor må rd ≠ 0 kontrolleres i enheten.</p>
      </Kort>

      <Kort nr={2} tittel="Velg instruksjon, og se multiplekserne">
        <SimVideresending />
      </Kort>

      <Kort nr={3} tittel="Eksamen: videresendingsenheten">
        <EksamenK25Videresending />
        <EksamenD25Videresending />
        <details className="t4160-utvidelse">
          <summary>Hvorfor har EX/MEM prioritet?</summary>
          <p>EX/MEM holder den nyeste verdien. Hvis både EX/MEM og MEM/WB skriver rs1, er EX/MEM den som skriver sist i programrekkefølge, og det er den verdien som skal brukes.</p>
        </details>
      </Kort>
    </div>
  );
}

// ---- Tema 8.4: Stans og load-use ----

export function Tema84() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresending kan ikke hjelpe i load-use. En verdi fra lw er først klar etter MEM, så konsumenten må vente én sykel. Hazard detection-enheten stanser samlebåndet og setter inn en boble.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor load-use ikke kan løses med videresending alene</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva PCWrite, IF/IDWrite og boblen gjør</span>
      </Mal>

      <Kort nr={1} tittel="Hvorfor én stans?">
        <Figur tekst="Den avhengige add må være i EX i sykel 4, men verdien fra lw er bare klar i sykel 5. Derfor blir det én stans, også med videresending.">
          <FigurLoadUse />
        </Figur>
      </Kort>

      <Kort nr={2} tittel="Load-use: samme sekvens med og uten videresending">
        <p>lw x3, 0(x1) og add x4, x3, x2. Med x1 = 1024 og x2 = 5 blir x3 = 10 og x4 = 15.</p>
        <p><strong>Stans:</strong> add er i ID i sykel 3, og lw er i EX. I sykel 4 er lw i MEM, og verdien er ikke klar. Den markerte sykelen er stansen. Totalt 8 sykler.</p>
        <Diagram sim={luStans} sykel={4} etikett="Load-use med stans" />
        <p><strong>Videresending:</strong> stansen blir én sykel, siden verdien fra lw kommer fra MEM/WB i sykel 5, rett før add går inn i EX. Totalt 7 sykler.</p>
        <Diagram sim={luVid} sykel={5} etikett="Load-use med videresending" />
        <p>Maskinvaren løser alle datafarer, så programmet blir riktig uten at kompilatoren tar hensyn til dem. For ytelse lønner det seg likevel å ordne koden slik at en instruksjon ikke bruker resultatet av en lw rett etter. Da slipper samlebåndet stansen.</p>
      </Kort>

      <Kort nr={3} tittel="Stans og boble i datastien">
        <Figur tekst="Faredeteksjonsenheten sjekker to ting: leser lw fra minnet, og skal konsumenten lese et register som lw skriver? Hvis begge er ja, holdes PC og IF/ID, og 0 settes i kontrollsignalene.">
          <FigurFaredeteksjon />
        </Figur>
        <p>Velg programmet og bla sykel for sykel. Når konsumenten står i ID, og lw står i EX eller MEM, oppdager hazard detection-enheten avhengigheten.</p>
        <SimLoadUse />
        <details className="t4160-utvidelse">
          <summary>Hva gjør boblen?</summary>
          <p>Boblen er en instruksjon som ikke gjør noe. Kontrollsignalene for RegWrite, MemRead, MemWrite og Branch settes til 0 i ID/EX. PC og IF/ID holdes, så den samme instruksjonen blir stående i ID.</p>
        </details>
      </Kort>

      <Kort nr={4} tittel="Eksamen: hazard detection-enheten">
        <EksamenK25Faredeteksjon />
      </Kort>
    </div>
  );
}

// ---- Tema 8.5: Kontrollfarer og prediksjon ----

export function Tema85() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et hopp avgjøres i EX, men samlebåndet henter neste instruksjon før det. Hvis gjetningen er feil, må de hentede instruksjonene tømmes. Prediksjon gjør at feilen blir sjeldnere.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvor mange sykler en feil prediksjon koster</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: 1-bit og 2-bit prediksjon, og tilstandsdiagrammene</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: figur 4.65 i læreboken for 2-bit</span>
      </Mal>

      <Kort nr={1} tittel="Feil prediksjon og flush">
        <p>Uten kontrollfarer ville hver instruksjon fullføre i gjennomsnitt på én sykel (CPI = 1). Hopp er vanlige, så det er viktig å ikke miste sykler på dem. Figuren viser tre måter å håndtere et hopp på.</p>
        <Figur tekst="Grå, stiplede ruter er sykler som går tapt.">
          <div className="t4160-f8-scroll"><FigurHoppstrategier /></div>
        </Figur>
        <p><strong>Stans</strong> er enklest, men venter alltid. <strong>Predict-not-taken</strong> sparer tid når hoppet ikke tas, og tømmer to instruksjoner når det tas. <strong>Avgjør i ID</strong> krever ekstra videresending til ID og faredeteksjon for hopp, men tømmer bare én instruksjon.</p>
        <p>Programmet: bne x1, x0, H, og så to instruksjoner som bare kjøres hvis hoppet ikke tas. Med predict-not-taken hentes B og C etter grenen. Når x1 ≠ 0, tas hoppet i EX i sykel 3, og B og C tømmes.</p>
        <p><strong>Hoppet tas (x1 = 1):</strong> markert sykel er der grenen avgjøres og de to hentede instruksjonene tømmes. Det koster 2 sykler. Totalt 8 sykler.</p>
        <Diagram sim={kontrollTatt} sykel={3} etikett="Kontrollfare, hoppet tas" />
        <p><strong>Hoppet tas ikke (x1 = 0):</strong> ingen flush, og programmet kjører videre på B og C. Totalt 8 sykler.</p>
        <Diagram sim={kontrollIkke} etikett="Kontrollfare, hoppet tas ikke" />
        <SimKontrollfare />
      </Kort>

      <Kort nr={2} tittel="1-bit og 2-bit prediksjon">
        <p>1-bit lagrer forrige utfall. 2-bit har fire tilstander, og prediksjonen endrer seg først etter to feil på rad. I en lang løkke bommer 2-bit normalt bare én gang per runde, ved utgangen. 1-bit bommer både ved utgangen og når løkka starter igjen.</p>
        <SimPrediksjon />
        <details className="t4160-utvidelse">
          <summary>Hva med mer avansert prediksjon?</summary>
          <p>Hopp er ikke tilfeldige, så maskinvaren kan lære mønsteret. En branch target buffer (BTB) husker hvor et hopp gikk sist. Prediktoren kan også huske utfallet av de siste n gangene den samme grenen ble sett (lokal historikk), og/eller utfallet av de siste m grenene (global historikk). Høyytelsesprosessorer gjetter feil i under 5 % av tilfellene.</p>
        </details>
      </Kort>

      <Kort nr={3} tittel="Eksamen: lenket liste i minnet">
        <p>Programmet går gjennom en lenket liste i minnet. Les nodene, og finn verdien i x8 før du ser på neste oppgave.</p>
        <EksamenK26Liste />
      </Kort>

      <Kort nr={4} tittel="Eksamen: løkke, load-use og optimalisering">
        <EksamenK26Lokke />
        <EksamenK26Optimalisering />
      </Kort>

      <Kort nr={5} tittel="Eksamen: stans, flush og registerlesing i EX">
        <p>Programmet har en løkke med lw, slt og bne. Registerlesingen skjer i EX, og samlebåndet kan bare stanse, ikke videresende.</p>
        <EksamenK22Tilpasset />
      </Kort>
    </div>
  );
}

// ---- Tema 8.6: Strukturfarer og avbrudd ----

export function Tema86() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En strukturfare oppstår når to instruksjoner trenger samme enhet i samme sykel. Et unntak eller avbrudd er en hendelse som kommer uventet og avbryter vanlig kjøring. Samlebåndet må da ta vare på tilstanden.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-grunn">Grunnforståelse: strukturfarer, med et eksempel</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: SEPC og SCAUSE, og hvilke instruksjoner som tømmes</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: presise og upresise unntak</span>
      </Mal>

      <Kort nr={1} tittel="Strukturfarer">
        <p>Hvis instruksjonene og dataene ligger i ett minne med én port, må IF og MEM bruke minnet i samme sykel. Den ene må da vente. Det er en strukturfare. Med separat instruksjonsminne og dataminne, som i datastien i F7, oppstår ikke denne strukturfaren.</p>
        <p>Velg om instruksjonene og dataene ligger i ett minne eller i to. Se hvilken sykel konflikten oppstår i, og hvordan boblen løser den.</p>
        <FigurStrukturfare />
      </Kort>

      <Kort nr={2} tittel="Avbrudd og unntak">
        <p><strong>Unntak</strong> er en uventet endring i kontrollflyten som kommer fra instruksjonen selv, for eksempel en ugyldig instruksjon. <strong>Avbrudd</strong> er et unntak der kilden er utenfor prosessoren, for eksempel I/O. Ordene brukes ikke alltid likt, men her skiller vi mellom interne og eksterne kilder.</p>
        <Figur tekst="Et unntak i EX. Eldre instruksjoner fullføres, og nyere tømmes. Adressen til instruksjonen lagres i SEPC.">
          <FigurAvbrudd />
        </Figur>
        <ul>
          <li><strong>SEPC:</strong> adressen til instruksjonen som ble avbrutt, så programmet kan fortsette etter behandlingen.</li>
          <li><strong>SCAUSE:</strong> årsaken, for eksempel en ugyldig instruksjon. Hendelsen kommer fra instruksjonen selv, eller fra utenfor prosessoren.</li>
          <li><strong>Presist unntak:</strong> alle eldre instruksjoner er fullført, og alle nyere er tømt. Det gjør at programmet kan fortsette fra SEPC.</li>
          <li><strong>Upresist unntak:</strong> noen eldre instruksjoner er ikke fullført, eller nyere har endret tilstanden. Det er vanskeligere å gjenopprette.</li>
        </ul>
        <p>Slik håndterer RISC-V et unntak:</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Lagre adressen til instruksjonen i SEPC.</li>
          <li><span className="t4160-steg-nr">2</span>Lagre årsaken i SCAUSE.</li>
          <li><span className="t4160-steg-nr">3</span>Hopp til operativsystemet på en fast adresse.</li>
          <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket, og kan starte programmet på nytt fra SEPC.</li>
        </ol>
        <details className="t4160-utvidelse">
          <summary>Finnes det andre måter å hoppe til unntaksrutinen på?</summary>
          <p>Ja. Med vektoriserte unntak hopper prosessoren til en egen adresse for hver type unntak. Da trenger den ikke lagre årsaken i SCAUSE, siden adressen forteller hva som skjedde. SEPC lagres fortsatt.</p>
        </details>
        <p>Velg hendelsen, og følg den steg for steg. Legg merke til hvilke instruksjoner som fullføres, hvilke som tømmes, og hva som lagres i SEPC og SCAUSE.</p>
        <FigurUnntakAvbrudd />
      </Kort>
    </div>
  );
}

// ---- Oversikten ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF8() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f8`}
      intro={<p>Forelesningen handler om farene på samlebåndet, og hvordan de håndteres med videresending, stans og prediksjon. Samlebåndet er det samme som i forelesning 7.</p>}
      seksjoner={[
        {
          id: 1,
          label: "5.1",
          title: "Datafarer og avhengigheter",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En avhengighet er en egenskap ved programmet: en instruksjon leser et register som en tidligere instruksjon skriver.</p>
                  <p>Det blir en datafare først når samlebåndet ville lest verdien før den er klar.</p>
                </>
              }
              figur={<OvKjede tittel="Avhengighet" steg={["add skriver x5", "sub leser x5", "Fare hvis sub er for tidlig"]} />}
            />
          ),
        },
        {
          id: 2,
          label: "5.1",
          title: "Videresending",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Verdien finnes allerede i EX/MEM eller MEM/WB, og sendes direkte til inngangene på ALU-en.</p>
                  <p>Da trenger ikke instruksjonen å vente på at verdien skrives til registeret.</p>
                </>
              }
              figur={<FigurVideresending />}
            />
          ),
        },
        {
          id: 3,
          label: "5.1",
          title: "Videresendingsenheten",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Videresendingsenheten sammenligner målregisteret i de to mellomregistrene med rs1 og rs2 i EX.</p>
                  <p>Hvis flere skriver samme register, er det den nyeste som gjelder.</p>
                </>
              }
              figur={<OvKjede tittel="Valg" steg={["Sjekk EX/MEM", "Sjekk MEM/WB", "ForwardA og ForwardB velger"]} />}
            />
          ),
        },
        {
          id: 4,
          label: "5.1",
          title: "Stans og load-use",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Verdien fra <code>lw</code> er først klar i MEM. Hvis neste instruksjon trenger den, må samlebåndet stanse ett steg.</p>
                  <p>Dette kalles load-use, og videresending alene løser det ikke.</p>
                </>
              }
              figur={<FigurLoadUse />}
            />
          ),
        },
        {
          id: 5,
          label: "5.1",
          title: "Kontrollfarer og prediksjon",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et hopp avgjøres i EX, men samlebåndet har allerede hentet neste instruksjon.</p>
                  <p>Ved feil gjetning tømmes de hentede instruksjonene. Prediksjon gjør at det skjer sjeldnere.</p>
                </>
              }
              figur={<OvKjede tittel="Hopp" steg={["Hent neste instruksjon", "Hopp avgjøres i EX", "Feil gjetning: tøm"]} />}
            />
          ),
        },
        {
          id: 6,
          label: "5.2",
          title: "Strukturfarer, unntak og avbrudd",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et unntak er en hendelse som avbryter vanlig kjøring. Et presist unntak betyr at eldre instruksjoner er ferdige og nyere er tømt.</p>
                  <p>Adressen til instruksjonen som ble avbrutt, lagres i SEPC.</p>
                </>
              }
              figur={<FigurAvbrudd />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f8}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 4.8 for datafarer og 4.9 for kontrollfarer (T5.1, delt med forelesning 7), og kapittel 4.10 for unntak og avbrudd (T5.2).</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T5.1</strong> (delt med forelesning 7): se forelesning 7.</li>
              <li><strong>T5.2:</strong> D22 oppgave 10 (litt relevant).</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 5</strong> er felles med forelesning 7.</li>
              <li><strong>Oppgave 4.30</strong> i boka for T5.2.</li>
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
