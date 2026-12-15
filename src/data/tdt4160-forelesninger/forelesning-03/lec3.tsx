import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag, Svar } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { BitRad, KodeLinje, Legende, OppstartFigur } from "./lec3-figurer";
import { KodingLab } from "./lec3-format";
import { AddLab } from "./lec3-add";
import { MinneLab, StakkSteg } from "./lec3-minne";
import { DekodingsSteg, KodingsSteg, ProgramSteg } from "./lec3-sim";
import { EksamenD22AdressebussOrd, EksamenD22Endian, EksamenD24Adresse, EksamenD24Felt, EksamenD24Koding, EksamenD25, EksamenK24Add, EksamenK24Beq, EksamenK24Lw, EksamenK25, EksamenK26Hex, EksamenK26Sub } from "./lec3-eksamen";
import { koding } from "./riscv";
import { brikkeStil } from "./lec3-farger";
import { FigurBeqHopp, FigurFormater, FigurKallSekvens, FigurRegisterRoller } from "./lec3-visuelt";

// Forelesning 3: instruksjoner 2. Samme oppbygging som forelesning 2: ett kort per begrep, figur ved siden av forklaringen,
// og regneeksempler med mellomsteg. Eksamenskortene er uendret. De gjennomgås samlet senere.
// Fargeregelen i alle figurer: samme rolle, samme farge (se docs/tdt4160-pedagogisk-standard.md).

function Utvid({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <details className="t4160-utvid">
      <summary>{tittel}</summary>
      <div className="t4160-utvid-innhold">{children}</div>
    </details>
  );
}

// Til hvert tema: hvilke kunnskapstyper som gjelder, slik at du ser hva du må huske selv.
function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

// Ett kort per begrep, med nummer og tittel. Samme oppsett som i forelesning 2.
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

// Figur og forklaring side om side der skjermen er bred nok. På smal skjerm legges forklaringen under figuren.
function Rad({ figur, tekst, children }: { figur: ReactNode; tekst?: string; children: ReactNode }) {
  return (
    <div className="t4160-rad">
      <figure className="t4160-figur-wrap">
        {figur}
        {tekst && <figcaption>{tekst}</figcaption>}
      </figure>
      <div className="t4160-rad-tekst">{children}</div>
    </div>
  );
}

// Nummererte steg. Hvert steg er én handling, og tallet i feltet er svaret for steget.
function Steg({ children }: { children: ReactNode }) {
  return <ol className="t4160-m10-steg">{children}</ol>;
}

// Hva hver instruksjon gjør, i vanlig språk. Formelen viser hva som skjer med registrene og minnet.
const GJOR = [
  { instruksjon: "add x5, x6, x7", gjor: "x5 = x6 + x7", format: "R" },
  { instruksjon: "sub x5, x6, x7", gjor: "x5 = x6 − x7", format: "R" },
  { instruksjon: "addi x5, x6, 3", gjor: "x5 = x6 + 3. Konstanten er i instruksjonen.", format: "I" },
  { instruksjon: "lw x5, 8(x6)", gjor: "x5 = verdien i minnet på adressen x6 + 8", format: "I" },
  { instruksjon: "sw x5, 8(x6)", gjor: "Verdien i x5 lagres i minnet på adressen x6 + 8", format: "S" },
  { instruksjon: "beq x5, x6, +8", gjor: "Hvis x5 = x6, blir PC = PC + 8. Ellers PC = PC + 4.", format: "SB" },
  { instruksjon: "jal x1, +8", gjor: "x1 = PC + 4, og PC = PC + 8", format: "UJ" },
  { instruksjon: "lui x5, 0x12345", gjor: "De øvre 20 bitene i x5 blir 0x12345, og de nedre blir 0", format: "U" },
];

// ---- Tema 2.1: koding og formater ----

export function Tema31() {
  const add = koding("add x5, x6, x7");
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">Prosessoren leser ikke assembly. Den leser et 32-bit tall. Assembly er en lesbar skrivemåte for det samme tallet, og du må kunne gå begge veier.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Koding og dekoding</span>
        <KunnskapsTag type="slaa" /> <span>Opcode og funct fra tabellen i oppgaven</span>
        <KunnskapsTag type="slaa" /> <span>Bitposisjonene for formatene fra referansekortet</span>
      </Mal>
      <Legende />

      <Kort nr={1} tittel="Assembly og maskinkode er det samme">
        <KodeLinje linje="add x5, x6, x7" />
        <BitRad felt={add.felt} />
        <p>Det er samme 32 bit, bare skrevet på to måter. Heksadesimalt blir det <code>{add.hex}</code>. Hvert heksasiffer er fire bit.</p>
      </Kort>

      <Kort nr={2} tittel="Hva gjør instruksjonen?">
        <p>Før du koder en instruksjon, må du vite hva den gjør. Her er de vanligste, med én linje hver.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Instruksjon</th><th>Gjør</th><th>Format</th></tr></thead>
          <tbody>
            {GJOR.map(g => (
              <tr key={g.instruksjon}>
                <td><code>{g.instruksjon}</code></td>
                <td>{g.gjor}</td>
                <td>{g.format}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <AddLab />
        <EksamenK24Add />
      </Kort>

      <Kort nr={3} tittel="Formatene: hvor feltene ligger">
        <p>Formatet står i opcode-feltet. Det bestemmer hvor de andre feltene ligger.</p>
        <Rad figur={<FigurFormater />} tekst="De seks formatene med samme bitskala. Bit 31 er til venstre, og bit 0 er til høyre.">
          <ul className="t4160-m10-liste">
            <li><strong>Samme kolonne, samme betydning.</strong> rs1 står alltid på bit 19–15 i R, I, S og SB.</li>
            <li><strong>R:</strong> tre registre. <strong>I:</strong> to registre og en konstant. <strong>S:</strong> to registre og en konstant delt i to.</li>
          </ul>
        </Rad>
        <div className="t4160-kort-rad">
          <div className="t4160-kort"><strong>1. Regelmessighet forenkler</strong><span>Alle instruksjoner er 32 bit, og felt som betyr det samme står på samme bit.</span></div>
          <div className="t4160-kort"><strong>2. Mindre er raskere</strong><span>Få registre og enkle instruksjoner gir raskere maskinvare.</span></div>
          <div className="t4160-kort"><strong>3. Gode løsninger krever gode kompromisser</strong><span>R-formatet har ikke plass til konstanter, så RISC-V har flere formater. For eksempel brukes I-format til <code>addi</code> og <code>lw</code>, og S-format til <code>sw</code>.</span></div>
        </div>
        <ReferansekortKnapp sted="bit-diagrammene for R, I, S, SB, U og UJ under Instruksjonsformatene" />
        <p>Eksempel: <code>addi x5, x20, -10</code>. Konstanten ligger i bit 31–20, og rs1, funct3 og rd ligger på samme bit som i R-formatet.</p>
        <BitRad felt={koding("addi x5, x20, -10").felt} />
        <EksamenD24Felt />
      </Kort>

      <Kort nr={4} tittel="Koding steg for steg: fra assembly til bits">
        <p>Vi koder <code>add x5, x6, x7</code>. Gå gjennom feltene én om gangen.</p>
        <Steg>
          <li><strong>Opcode:</strong> add er R-format, og R-format har opcode <code>0110011</code>.</li>
          <li><strong>rd:</strong> resultatregisteret er x5 = <code>00101</code>.</li>
          <li><strong>funct3:</strong> add har <code>000</code>.</li>
          <li><strong>rs1:</strong> første kilde er x6 = <code>00110</code>.</li>
          <li><strong>rs2:</strong> andre kilde er x7 = <code>00111</code>.</li>
          <li><strong>funct7:</strong> add har <code>0000000</code>.</li>
        </Steg>
        <p>Sett feltene sammen fra venstre: funct7, rs2, rs1, funct3, rd, opcode. Det gir:</p>
        <BitRad felt={add.felt} />
        <p>Når du har kodet, kontroller ved å dekode tilbake til assembly.</p>
        <KodingLab />
      </Kort>

      <Kort nr={5} tittel="Dekoding: fra bits til assembly">
        <p>Dekoding går i motsatt rekkefølge. Start med opcode, for den forteller formatet.</p>
        <Steg>
          <li><strong>Opcode</strong> <code>0110011</code> gir R-format.</li>
          <li><strong>funct3</strong> <code>000</code> og <strong>funct7</strong> <code>0000000</code> gir add.</li>
          <li><strong>rs2</strong> <code>00111</code> = x7, <strong>rs1</strong> <code>00110</code> = x6, og <strong>rd</strong> <code>00101</code> = x5.</li>
          <li><strong>Svar:</strong> <code>add x5, x6, x7</code>.</li>
        </Steg>
        <KodingsSteg />
        <DekodingsSteg />
      </Kort>

      <Kort nr={6} tittel="Bruk referansekortet">
        <Steg>
          <li><strong>Finn instruksjonen</strong> i instruksjonslisten, og les formatet: R, I, S, SB, U eller UJ.</li>
          <li><strong>Gå til bit-diagrammet</strong> for formatet. Der ser du hvilke bit som er rd, rs1, rs2 og konstanten.</li>
          <li><strong>Opcode, funct3 og funct7</strong> står ikke på kortet. De står i oppgaven. Finn dem der.</li>
          <li><strong>Fyll inn feltene</strong> med registernumrene og konstanten, og sett bitene sammen som i koding steg for steg.</li>
        </Steg>
        <ReferansekortKnapp sted="instruksjonslisten og bit-diagrammene for formatene" />
      </Kort>

      <section>
        <h3>Eksamensoppgaver: maskinkode</h3>
        <EksamenK26Sub />
        <EksamenK26Hex />
        <EksamenK25 />
        <EksamenD25 />
        <EksamenD24Koding />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hva er maskinkoden for addi x1, x0, 5, i heks?">
          <p><code>0x00500093</code>. Opcode 0010011, funct3 000, rs1 00000, rd 00001, imm 000000000101.</p>
        </Svar>
        <Svar sporsmal="Hvilket format har sw x5, 8(x2)?">
          <p>S-format. Den har to registre og en konstant, og konstanten er delt i to felt (bit 31–25 og 11–7).</p>
        </Svar>
        <Svar sporsmal="Hva gjør sub x5, x6, x7?">
          <p>x5 = x6 − x7. Samme opcode og funct3 som add, men funct7 er <code>0100000</code> i RISC-V-standarden. Tabellene i K25 og K26 har en annen verdi. Følg oppgaven på eksamen, og se merknaden i forelesning 2.</p>
        </Svar>
      </section>
    </div>
  );
}

// ---- Tema 2.1: beslutninger og kontrollflyt ----

export function Tema32() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">Programmet tar beslutninger ved å endre PC. PC er adressen til instruksjonen som kjøres.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>beq og bne endrer PC</span>
        <KunnskapsTag type="maa" /> <span>Oversette en if-setning til hopp</span>
        <KunnskapsTag type="grunn" /> <span>jal og jalr</span>
      </Mal>

      <Kort nr={1} tittel="PC: hva er neste instruksjon?">
        <Rad figur={<FigurBeqHopp />} tekst="beq på PC 8 med offset +8. Verdiene er ulike gir PC 12, og verdiene er like gir PC 16.">
          <p>Vanlig flyt: <code>PC = PC + 4</code>. Et hopp: <code>PC = PC + offset</code>.</p>
          <p>Offsetet er relativt til PC, så programmet kan flyttes uten at hoppene må endres.</p>
          <p>Rekkevidden er ±4 KiB for beq og ±1 MiB for jal. Lengre hopp gjøres med auipc og jalr.</p>
        </Rad>
        <ReferansekortKnapp sted="instruksjonslisten (beq er format SB), bit-diagrammet for SB og teksten om hopp under pseudoinstruksjonene" />
      </Kort>

      <Kort nr={2} tittel="Følg et program med en beslutning">
        <p>Trykk «Neste steg» til beq er på PC 20. Når x3 og x4 er like, hopper beq over addi x5, og PC blir 28.</p>
        <ProgramSteg start="sum" />
      </Kort>

      <Kort nr={3} tittel="Fra if-setning til assembly">
        <p>En if-setning blir til et hopp. Hvis betingelsen ikke er oppfylt, hopper programmet til else-delen. Egenutviklet eksempel: f er x5, g er x6, h er x7, i er x8 og j er x9.</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-chip" style={brikkeStil("pc")}>0</span> <KodeLinje linje="bne x8, x9, +12" /> <span>i ≠ j: hopp til else. Adresse 0 + 12 = 12.</span></li>
          <li><span className="t4160-chip" style={brikkeStil("pc")}>4</span> <KodeLinje linje="add x5, x6, x7" /> <span>f = g + h, når i = j.</span></li>
          <li><span className="t4160-chip" style={brikkeStil("pc")}>8</span> <KodeLinje linje="jal x0, +8" /> <span>Hopp over else. Adresse 8 + 8 = 16. Dette er <code>j</code> på referansekortet.</span></li>
          <li><span className="t4160-chip" style={brikkeStil("pc")}>12</span> <KodeLinje linje="sub x5, x6, x7" /> <span>else: f = g − h.</span></li>
          <li><span className="t4160-chip" style={brikkeStil("pc")}>16</span> <span>exit: programmet fortsetter her.</span></li>
        </ol>
      </Kort>

      <section>
        <h3>Eksamensoppgave: beq</h3>
        <EksamenK24Beq />
        <p className="t4160-merk">K25 oppgave 2.5 spør om kontrollsignalene for beq i enkeltsykelprosessoren. Det er stoff fra forelesning 4.</p>
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="beq x1, x2, +8 står på PC 8. x1 og x2 er ulike. Hva er PC etterpå?">
          <p>12. Ingen hopp, så PC = 8 + 4.</p>
        </Svar>
        <Svar sporsmal="Samme instruksjon, men x1 og x2 er like. Hva er PC etterpå?">
          <p>16. Hopp: PC = 8 + 8.</p>
        </Svar>
        <Svar sporsmal="bne x8, x9 på adresse 0 skal hoppe til else på adresse 20. Hva er offsetet?">
          <p>+20. Offsetet er måladressen minus PC: 20 − 0 = 20.</p>
        </Svar>
        <Utvid tittel="Hvorfor er offsetet relativt til PC?">
          <p>Da kan programmet flyttes uten at hoppene må endres. Det er PC-relativ adressering.</p>
        </Utvid>
      </section>
    </div>
  );
}

// ---- Tema 2.3: funksjonskall og stakk ----

export function Tema33() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">En funksjon må huske hvor den ble kalt fra, og må ikke ødelegge det den kallende funksjonen trenger. Stakken gjør det.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Seks steg ved et funksjonskall</span>
        <KunnskapsTag type="maa" /> <span>Minnekartet (figur 2.13)</span>
        <KunnskapsTag type="grunn" /> <span>Statiske og dynamiske data</span>
      </Mal>

      <Kort nr={1} tittel="Seks steg ved et funksjonskall">
        <Rad figur={<FigurKallSekvens />} tekst="Et funksjonskall i seks steg. Fargen viser hva steget bruker: argumenter, returadresse, stakk eller returverdi.">
          <p>Kallet er ikke bare et hopp. Den kallende funksjonen legger argumentene i registrene, lagrer returadressen, og hopper. Den kalte funksjonen ordner stakken, gjør jobben, og hopper tilbake.</p>
        </Rad>
      </Kort>

      <Kort nr={2} tittel="Stakken, steg for steg">
        <p>Hver funksjon får sitt område på stakken. Trykk «Neste steg», og legg merke til sp og til verdiene i minnet.</p>
        <StakkSteg />
      </Kort>

      <Kort nr={3} tittel="Minnekartet">
        <p>Stakken vokser nedover. Heapen vokser oppover, og den brukes av malloc.</p>
        <p>Statiske data er bestemt når programmet kompileres, for eksempel globale variabler og konstanter. Dynamiske data er bestemt mens programmet kjører, for eksempel det malloc og new reserverer.</p>
        <MinneLab />
      </Kort>

      <Kort nr={4} tittel="Samme program, med registre og minne synlig">
        <ProgramSteg start="stakk" />
      </Kort>

      <Kort nr={5} tittel="Registrene og kallkonvensjonen">
        <Rad figur={<FigurRegisterRoller />} tekst="Registrene etter bruk. En funksjon må la s-registrene ha samme verdi når den returnerer, mens t-registrene kan endres fritt.">
          <p>Kallkonvensjonen er avtalen om hvem som kan endre hvilket register.</p>
        </Rad>
        <ReferansekortKnapp sted="registertabellen: ABI-navnet, x-nummeret og bruken av registeret" />
      </Kort>

      <section>
        <h3>Eksamen</h3>
        <p>Ingen av oppgavene i K25, K26, D24 eller D25 spør om funksjonskall. Temaet tas opp i øvingene og øvingsforelesningene.</p>
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hvilket register har returadressen etter jal ra, +12?">
          <p>ra (x1). Det er PC + 4 på hoppstedet.</p>
        </Svar>
        <Svar sporsmal="sp er 256. Funksjonen reserverer 8 byte. Hva er sp nå?">
          <p>248. Stakken vokser mot lavere adresser, så sp minkes.</p>
        </Svar>
      </section>
    </div>
  );
}

// ---- Tema 2.4: tekst, store konstanter, adressering og oppstart ----

export function Tema34() {
  const lui = koding("lui x1, 0xababa");
  const addi = koding("addi x1, x1, 0x789");
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">Ikke alt får plass i én instruksjon. Store konstanter settes sammen i to steg, og tekst er bare tall i minnet.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Store konstanter med lui og addi</span>
        <KunnskapsTag type="maa" /> <span>De fire adressemodusene</span>
        <KunnskapsTag type="grunn" /> <span>Tekst og byterekkefølge</span>
      </Mal>

      <Kort nr={1} tittel="Store konstanter: lui og addi">
        <p>lui setter de øvre 20 bitene. addi legger til de nedre 12. Hvis bit 11 i den nedre delen er 1, må den øvre delen økes med 1.</p>
        <Steg>
          <li><KodeLinje linje="lui x1, 0xababa" /> gir <code>0xABABA000</code>.</li>
          <li><KodeLinje linje="addi x1, x1, 0x789" /> legger til <code>0x789</code>.</li>
          <li>Resultat: 0xABABA000 + 0x789 = <code>0xABABA789</code>.</li>
        </Steg>
        <BitRad felt={lui.felt} />
        <BitRad felt={addi.felt} />
      </Kort>

      <Kort nr={2} tittel="Tekst er tall">
        <div className="t4160-kort-rad">
          <div className="t4160-kort">
            <strong>Bokstaven A</strong>
            <span>ASCII: 8 bit. 0x41 = 0100 0001</span>
            <div className="t4160-bitrad-enkel">
              {"01000001".split("").map((b, n) => (
                <span key={n} className={`t4160-bit-celle${b === "1" ? " is-on" : ""}`} style={b === "1" ? brikkeStil("minne") : undefined}>{b}</span>
              ))}
            </div>
          </div>
          <div className="t4160-kort">
            <strong>Unicode</strong>
            <span>UTF-16 bruker typisk 16 bit per tegn. RISC-V har instruksjonene</span>
            <code>lbu</code> og <code>lhu</code> for å laste én byte eller et halvord uten fortegn.
          </div>
        </div>
      </Kort>

      <Kort nr={3} tittel="Minne: byterekkefølge og adresser">
        <EksamenD22Endian />
        <EksamenD22AdressebussOrd />
        <Utvid tittel="Hvorfor 2^20 og ikke 2^18?">
          <p>En 20-bit adressebuss gir 2^20 adresser, og hver adresse peker på én byte. Løsningsforslaget godtar 2^20 og 1 048 576. Oppgaven gir ingen ordstørrelse. Hvis hvert ord er 4 byte og du regner ord, blir svaret 2^18. Denne forklaringen er vår egen, ikke en del av løsningsforslaget.</p>
        </Utvid>
      </Kort>

      <Kort nr={4} tittel="De fire adressemodusene">
        <div className="t4160-kort-rad">
          <div className="t4160-kort">
            <strong>Konstant</strong>
            <KodeLinje linje="addi x5, x0, 7" />
            <span className="t4160-chip" style={brikkeStil("imm")}>konstanten</span>
          </div>
          <div className="t4160-kort">
            <strong>Register</strong>
            <KodeLinje linje="add x3, x1, x2" />
            <span className="t4160-chip" style={brikkeStil("rs1")}>rs1</span>
            <span className="t4160-chip" style={brikkeStil("rs2")}>rs2</span>
          </div>
          <div className="t4160-kort">
            <strong>Grunnadresse</strong>
            <KodeLinje linje="lw x7, 8(x6)" />
            <span className="t4160-chip" style={brikkeStil("rs1")}>x6</span>
            <span className="t4160-chip" style={brikkeStil("imm")}>+ 8</span>
          </div>
          <div className="t4160-kort">
            <strong>PC-relativ</strong>
            <KodeLinje linje="beq x1, x2, +8" />
            <span className="t4160-chip" style={brikkeStil("pc")}>PC</span>
            <span className="t4160-chip" style={brikkeStil("imm")}>+ 8</span>
          </div>
        </div>
        <p>Lange hopp bruker auipc og jalr i stedet for beq eller jal. Referansekortet viser det under pseudoinstruksjonen <code>call</code>.</p>
      </Kort>

      <section>
        <h3>Eksamensoppgaver: lw</h3>
        <EksamenK24Lw />
        <EksamenD24Adresse />
      </section>

      <Kort nr={5} tittel="Fra kildekode til program i minnet">
        <OppstartFigur />
        <p className="t4160-merk">Blå er verktøy. Grå er filer. Pseudoinstruksjoner som mv og li byttes ut med ekte instruksjoner under assembleringen. Krysskompilering betyr at du kompilerer for et annet instruksjonssett enn maskinen du står på.</p>
        <div className="t4160-kort-rad">
          <div className="t4160-kort">
            <strong>Statisk linking</strong>
            <span>Hele biblioteket kopieres inn i den kjørbare filen, også funksjoner som ikke brukes. Biblioteket kan ikke oppdateres uavhengig av programmet.</span>
          </div>
          <div className="t4160-kort">
            <strong>Dynamisk linking</strong>
            <span>Loaderen lager en tabell med pekere. Biblioteket deles mellom programmer på samme system, og lastes ved første kall.</span>
          </div>
        </div>
      </Kort>

      <Kort nr={6} tittel="Synkronisering: bare én prosessor av gangen">
        <p>Når to prosessorer kan skrive til samme minnested, må lesing og skriving av en verdi skje uten at noen skriver imellom. Den koden kalles en <span className="t4160-nokkel">kritisk seksjon</span>.</p>
        <div className="t4160-kort-rad">
          <div className="t4160-kort">
            <strong>lr.w</strong>
            <span>Leser minneverdien og reserverer adressen.</span>
            <code className="t4160-kodelinje">lr.w x5, (x10)</code>
          </div>
          <div className="t4160-kort">
            <strong>sc.w</strong>
            <span>Skriver bare hvis ingen har skrevet til adressen etter lr.w. Resultatet i rd er 0 ved suksess, og ikke 0 ved feil.</span>
            <code className="t4160-kodelinje">sc.w x6, x7, (x10)</code>
          </div>
        </div>
        <p className="t4160-merk">Grunnforståelse: du må vite hva parene gjør. Du trenger ikke kunne skrive dem utenat.</p>
      </Kort>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hvilke to instruksjoner setter x5 til 0x12345678?">
          <p><code>lui x5, 0x12345</code> og <code>addi x5, x5, 0x678</code>. Bit 11 i 0x678 er 0, så lui trenger ingen justering.</p>
        </Svar>
        <Svar sporsmal="Hva er forskjellen på lbu og lw?">
          <p>lbu leser én byte og setter resten til 0. lw leser fire byte, som et 32-bit ord.</p>
        </Svar>
      </section>
    </div>
  );
}

// ---- Oversikt ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF3() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f3`}
      intro={<p>Forelesningen viser hvordan en instruksjon blir til bits, hvordan programmet hopper, og hvordan funksjonskall og minne henger sammen.</p>}
      seksjoner={[
        {
          id: 1,
          label: "2.1",
          title: "Koding og formater",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Hver RISC-V-instruksjon er ett 32-bit ord. Bitene deles i felt for operasjon, registre og konstanter.</p>
                  <p>Formatet bestemmer hvilke felt som finnes. Det er et kompromiss: flere formater gir plass til ulike instruksjoner, og de er like nok til at avkodingen blir enkel.</p>
                </>
              }
              figur={<FigurFormater />}
            />
          ),
        },
        {
          id: 2,
          label: "2.1",
          title: "Beslutninger og kontrollflyt",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Programmet hopper ved å endre PC. <code>beq</code> hopper når to registre er like, og offsetet legges til PC.</p>
                  <p>Når betingelsen ikke er oppfylt, fortsetter PC til neste instruksjon.</p>
                </>
              }
              figur={<FigurBeqHopp />}
            />
          ),
        },
        {
          id: 3,
          label: "2.3",
          title: "Funksjonskall og stakk",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et funksjonskall sender argumenter, lagrer returadressen og hopper tilbake når funksjonen er ferdig.</p>
                  <p>Kallkonvensjonen bestemmer hvilke registre som brukes til hva, og stakken holder data som må overleve kallet.</p>
                </>
              }
              figur={<FigurKallSekvens />}
            />
          ),
        },
        {
          id: 4,
          label: "2.4",
          title: "Tekst, store konstanter og oppstart",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Tekst lagres som bytes, ett tegn per byte. En stor konstant settes sammen av to instruksjoner.</p>
                  <p>Et program lastes inn i minnet og starter i flere steg før det kjører sin første instruksjon.</p>
                </>
              }
              figur={<OppstartFigur />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f3}
      supplerende={[
        {
          tittel: "Pensum",
          children: (
            <p>Patterson og Hennessy, kapittel 2.1–2.7 for T2.1, kapittel 2.8 for T2.3, og kapittel 2.9–2.10 og 2.12 for T2.4.</p>
          ),
        },
        {
          tittel: "Referansekortet",
          children: (
            <>
              <p>Referansekortet viser formatene med feltene. Verdiene til <code>opcode</code> og <code>funct</code> for hver instruksjon står ikke der.</p>
              <ReferansekortKnapp />
            </>
          ),
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T2.1</strong> (delt med forelesning 2): K26 oppgave 1, K25 oppgave 1, D25 oppgave 1, D24 oppgave 1, K24 oppgave 1 og D22 oppgave 11.</li>
              <li><strong>T2.3:</strong> ingen spesielt relevante eksamensoppgaver.</li>
              <li><strong>T2.4:</strong> ingen spesielt relevante eksamensoppgaver.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgaver i boka:</strong> 2.1–2.4, 2.12 og 2.13 for T2.1, 2.30–2.32 for T2.3, og 2.22 og 2.34 for T2.4.</li>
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
