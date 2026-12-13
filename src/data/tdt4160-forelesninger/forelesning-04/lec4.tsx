import { type ReactNode } from "react";
import { Figur, KunnskapsTag } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { Legende } from "../forelesning-03/lec3-figurer";
import { DatastiLab } from "./lec4-datasti";
import { KomponentGalleri, KomponentKobling } from "./lec4-komponenter";
import { FigurAktiveDeler, FigurMultipleksere, FigurUtvidelse } from "./lec4-visuelt";
import { EksamenD24Kontroll, EksamenD24Pc, EksamenD24Roller, EksamenD24Utvid, EksamenD25Utvidelse, EksamenK25Kontroll, EksamenK25Lw, EksamenK26Identifiser, EksamenK26Sw, SubMerknad } from "./lec4-eksamen";

// Forelesning 4: enkeltsykelprosessor. Eksamen styrer innholdet. Datastien er hovedpunktet, og den vises steg for steg.
// Fargeregelen er den samme som i forelesning 3 (docs/tdt4160-pedagogisk-standard.md).

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

const TRINN = [
  "Les eksamensoppgaven og finn hvilket signal eller hvilken komponent den spør om",
  "Følg instruksjonen gjennom datastien i simuleringen, steg for steg",
  "Se hvilke kontrollsignaler som blir 1, 0 eller X, og hvorfor",
  "Løs den tilsvarende oppgaven selv før du åpner forslaget til svar",
];

// ---- Tema 4.1: komponentene ----

export function Tema41() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Datastien er satt sammen av åtte komponenter. Her er hver av dem, med verdier fra eksemplet add x3, x1, x2 der det går an.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Hva hver komponent gjør, og hvilke verdier den tar og gir</span>
      </Mal>
      <h3>Hva en enkeltsykelprosessor er</h3>
      <p>En enkeltsykelprosessor utfører hver instruksjon i én klokkesyklus. Klokkeperioden må derfor romme den tyngste instruksjonen, og de andre instruksjonene venter.</p>
      <p>Prosessoren må kunne hente instruksjonen fra minnet, lese minst ett register, skrive høyst ett register, lese og skrive minne, og endre PC ved hopp.</p>
      <ul className="t4160-merk-liste">
        <li><strong>Kombinatorisk logikk</strong> har utganger som bare avhenger av inngangene akkurat nå. Den husker ingenting.</li>
        <li><strong>Sekvensiell logikk</strong> husker en verdi mellom klokkesyklusene. PC, registerfila og minnene er sekvensielle.</li>
      </ul>
      <p>En enkeltsykelprosessor er derfor nesten bare kombinatorisk logikk. Unntakene er PC, registerfila og minnene.</p>
      <Legende />
      <KomponentGalleri />
      <h3>Hvordan komponentene henger sammen</h3>
      <KomponentKobling />
      <h3>Multipleksere: valg av signalvei</h3>
      <p>En multiplekser sender én av to innganger videre. Velgesignalet avgjør hvilken. Tre multipleksere velger signalveien i datastien.</p>
      <p className="t4160-merk">Det finnes ingen RegDst-multiplekser her, slik det finnes i MIPS. I RISC-V står rd alltid på bit 11–7 i formatene som skriver til registerfila, så registerfila får alltid rd fra instruksjonen.</p>
      <Figur tekst="ALUSrc velger om ALU-en får rs2 eller imm. MemtoReg velger hva som skrives til registerfila. PCSrc velger neste PC.">
        <FigurMultipleksere />
      </Figur>
      <h3>Zero og AND-porten</h3>
      <p>Et betinget hopp tas bare når to ting er sanne: instruksjonen er et betinget hopp (Branch = 1), og ALUen finner at verdiene er like (Zero = 1). En AND-port gir PCSrc = Branch og Zero, og PCSrc velger PC + imm bare når begge er 1.</p>
    </div>
  );
}

// ---- Tema 4.2: datastien steg for steg ----

export function Tema42() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Velg en instruksjon, og gå gjennom den steg for steg. Aktive komponenter og ledninger har rollefargen sin, og det inaktive er nedtonet.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Datastien, og hva hvert steg gjør</span>
        <KunnskapsTag type="slaa" /> <span>Kontrollsignalene, slik de står i figur 4.22</span>
      </Mal>
      <p>Alle de sju stegene under skjer i én klokkesyklus. Stegene viser bare hvilken rekkefølge signalene påvirker hverandre i.</p>
      <DatastiLab />
      <h3>Hvilke deler som er aktive</h3>
      <p>De sju stegene er de samme for alle instruksjonene. Det som endrer seg er hvilke komponenter som brukes.</p>
      <p><strong>Slik leser du tabellen:</strong> hver rad er en del av datastien, og hver kolonne er en type instruksjon. Fylt sirkel betyr at delen brukes av denne typen. Tom sirkel betyr at den ikke brukes.</p>
      <ul className="t4160-datasti-liste">
        <li><strong>R</strong> er instruksjoner som bruker tre registre, som add, sub, and og or. Registerfila leser rs1 og rs2, ALUen regner, og resultatet skrives til rd.</li>
        <li><strong>lw</strong> (load word) leser et ord fra minnet. ALUen regner ut adressen, dataminnet leses, og verdien skrives til rd.</li>
        <li><strong>sw</strong> (store word) skriver et register til minnet. ALUen regner ut adressen, og verdien fra rs2 skrives til dataminnet.</li>
        <li><strong>beq</strong> (branch if equal) hopper hvis to registre er like. ALUen sammenligner dem, og adderen regner ut hoppadressen.</li>
      </ul>
      <Figur tekst="Aktive deler per instruksjonstype. Fylt sirkel betyr at delen brukes, og tom sirkel at den ikke brukes.">
        <FigurAktiveDeler />
      </Figur>
      <ReferansekortKnapp sted="bit-diagrammet for I-format, der opcode står på bit 6–0" />
    </div>
  );
}

// ---- Tema 4.3: kontrollenheten ----

export { Tema43 } from "./lec4-kontroll";

// ---- Tema 4.4: eksamensoppgaver og utvidelse ----

export function Tema44() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Eksamensoppgavene i denne forelesningen gjelder kontrollsignaler, veien en instruksjon går gjennom datastien, og utvidelser av prosessoren. Løs dem selv før du åpner forslaget til svar.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Sette opp kontrollordet og forklare hvordan instruksjonen utføres</span>
        <KunnskapsTag type="slaa" /> <span>Figuren og ALU control-tabellen i oppgaven</span>
      </Mal>

      <h3>1. Kontrollsignaler</h3>
      <EksamenK26Sw />
      <EksamenK26Identifiser />
      <EksamenK25Kontroll />
      <EksamenD24Kontroll />

      <h3>2. Å følge en instruksjon gjennom datastien</h3>
      <EksamenK25Lw />
      <EksamenD24Roller />
      <EksamenD24Pc />

      <h3>3. Utvidelser av prosessoren</h3>
      <EksamenD25Utvidelse />
      <EksamenD24Utvid />
      <h3>4. Slik utvider du prosessoren</h3>
      <Figur tekst="Fire steg for å legge til en ny instruksjon. Stegene bygger på hverandre.">
        <FigurUtvidelse />
      </Figur>

      <SubMerknad />
    </div>
  );
}

export function OversiktF4() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen viser hvordan en enkeltsykelprosessor utfører én instruksjon på én klokkesyklus. Du får se komponentene enkeltvis, deretter datastien steg for steg, og til slutt kontrollenheten og eksamensoppgavene.
      </p>

      <h3>Fargeregelen</h3>
      <p>Samme rolle har samme farge i hele faget, også i datastien. Read data 1 har rs1-farge, Read data 2 har rs2-farge, og verdien som skrives tilbake til registerfila har rd-farge.</p>
      <Legende />

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T3.1 Datasti og kontrollenhet</td><td>Tema 4.1 og 4.2</td><td>K26 2.2, D24 2.3</td></tr>
          <tr><td>T3.1 Mikroarkitekturen (figur 4.21)</td><td>Tema 4.2</td><td>D24 2.3</td></tr>
          <tr><td>T3.1 Kontrollord og «don’t care»</td><td>Tema 4.3 og 4.4</td><td>K26 2.1, K25 2.1, 2.3, 2.5, D24 2.1</td></tr>
          <tr><td>T3.1 Instruksjonstype fra kontrollord</td><td>Tema 4.3 og 4.4</td><td>K26 2.3</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Utvidelse av prosessoren (D25 2.1 og 2.3, D24 2.4) står ikke som eget læringsmål i T3.1, men er tatt med fordi eksamen spør om det.</p>
    </div>
  );
}
