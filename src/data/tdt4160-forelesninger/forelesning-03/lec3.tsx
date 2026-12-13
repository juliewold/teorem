import { type ReactNode } from "react";
import { Figur, KunnskapsTag, Svar } from "../shared/innhold";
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

// Forelesning 3: instruksjoner 2. Eksamensoppgavene styrer rekkefølgen. Figurene og simuleringene brukes til å løse dem selv.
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

const TRINN = [
  "Les eksamensoppgaven og finn hva den spør om",
  "Se figuren, og følg utregningen steg for steg",
  "Kjør programmet, og se hva som endres",
  "Løs den tilsvarende oppgaven selv før du åpner svaret",
];

// ---- Tema 2.1: koding og formater ----

export function Tema31() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">En instruksjon er et 32-bit tall. Feltene står alltid på samme sted, og det forteller maskinen hva den skal gjøre.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Koding og dekoding</span>
        <KunnskapsTag type="slaa" /> <span>Opcode og funct fra tabellen i oppgaven</span>
        <KunnskapsTag type="slaa" /> <span>Bitposisjonene for formatene fra referansekortet</span>
      </Mal>
      <Legende />

      <h3>1. Hva gjør instruksjonen?</h3>
      <AddLab />
      <EksamenK24Add />

      <h3>2. Fra assembly til bits, og tilbake</h3>
      <KodingLab />

      <h3>3. Instruksjonsformatene</h3>
      <p>Formatet står i opcode-feltet, og det bestemmer hvor de andre feltene ligger. Samme kolonne betyr det samme i flere formater. rs1 står for eksempel alltid på bit 19–15 i R, I, S og SB.</p>
      <div className="t4160-kort-rad">
        <div className="t4160-kort"><strong>1. Regelmessighet forenkler</strong><span>Alle instruksjoner er 32 bit, og felt som betyr det samme står på samme bit.</span></div>
        <div className="t4160-kort"><strong>2. Mindre er raskere</strong><span>Få registre og enkle instruksjoner gir raskere maskinvare.</span></div>
        <div className="t4160-kort"><strong>3. Gode løsninger krever gode kompromisser</strong><span>R-formatet har ikke plass til konstanter, så RISC-V har flere formater. For eksempel brukes I-format til <code>addi</code> og <code>lw</code>, og S-format til <code>sw</code>.</span></div>
      </div>
      <Figur tekst="De seks formatene med samme bitskala. Bit 31 er til venstre, og bit 0 er til høyre.">
        <FigurFormater />
      </Figur>
      <ReferansekortKnapp sted="bit-diagrammene for R, I, S, SB, U og UJ under Instruksjonsformatene" />
      <p>Eksempel: <code>addi x5, x20, -10</code>. Konstanten ligger i bit 31–20, og rs1, funct3 og rd ligger på samme bit som i R-formatet.</p>
      <BitRad felt={koding("addi x5, x20, -10").felt} />
      <EksamenD24Felt />

      <h3>Full simulator: ett felt om gangen</h3>
      <KodingsSteg />
      <DekodingsSteg />

      <h3>4. Eksamensoppgaver: maskinkode</h3>
      <EksamenK26Sub />
      <EksamenK26Hex />
      <EksamenK25 />
      <EksamenD25 />
      <EksamenD24Koding />

      <h3>Prøv selv: egenutviklede spørsmål</h3>
      <Svar sporsmal="Hva er maskinkoden for addi x1, x0, 5, i heks?">
        <p><code>0x00500093</code>. Opcode 0010011, funct3 000, rs1 00000, rd 00001, imm 000000000101.</p>
      </Svar>
      <Svar sporsmal="Hvilket format har sw x5, 8(x2)?">
        <p>S-format. Den har to registre og en konstant, og konstanten er delt i to felt (bit 31–25 og 11–7).</p>
      </Svar>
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

      <h3>1. Hva skjer med PC?</h3>
      <p>Vanlig flyt gir <code>PC = PC + 4</code>. Et hopp setter PC til PC pluss offsetet. Offsetet er relativt til PC, så programmet kan flyttes uten at hoppene må endres.</p>
      <Figur tekst="beq på PC 8 med offset +8. Verdiene er ulike gir PC 12, og verdiene er like gir PC 16.">
        <FigurBeqHopp />
      </Figur>
      <p>Rekkevidden er ±4 KiB for beq og ±1 MiB for jal. Lengre hopp gjøres med auipc og jalr.</p>
      <ReferansekortKnapp sted="instruksjonslisten (beq er format SB), bit-diagrammet for SB og teksten om hopp under pseudoinstruksjonene" />

      <h3>2. Følg et program med en beslutning</h3>
      <p>Trykk «Neste steg» til beq er på PC 20. Når x3 og x4 er like, hopper beq over addi x5, og PC blir 28.</p>
      <ProgramSteg start="sum" />

      <h3>3. Fra if-setning til assembly</h3>
      <p>En if-setning blir til et hopp. Hvis betingelsen ikke er oppfylt, hopper programmet til else-delen. Egenutviklet eksempel: f er x5, g er x6, h er x7, i er x8 og j er x9.</p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-chip" style={brikkeStil("pc")}>0</span> <KodeLinje linje="bne x8, x9, +12" /> <span>i ≠ j: hopp til else. Adresse 0 + 12 = 12.</span></li>
        <li><span className="t4160-chip" style={brikkeStil("pc")}>4</span> <KodeLinje linje="add x5, x6, x7" /> <span>f = g + h, når i = j.</span></li>
        <li><span className="t4160-chip" style={brikkeStil("pc")}>8</span> <KodeLinje linje="jal x0, +8" /> <span>Hopp over else. Adresse 8 + 8 = 16. Dette er <code>j</code> på referansekortet.</span></li>
        <li><span className="t4160-chip" style={brikkeStil("pc")}>12</span> <KodeLinje linje="sub x5, x6, x7" /> <span>else: f = g − h.</span></li>
        <li><span className="t4160-chip" style={brikkeStil("pc")}>16</span> <span>exit: programmet fortsetter her.</span></li>
      </ol>

      <h3>4. Eksamensoppgave: beq</h3>
      <EksamenK24Beq />
      <p className="t4160-merk">K25 oppgave 2.5 spør om kontrollsignalene for beq i enkeltsykelprosessoren. Det er stoff fra forelesning 4.</p>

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

      <h3>1. Seks steg</h3>
      <Figur tekst="Et funksjonskall i seks steg. Fargen viser hva steget bruker: argumenter, returadresse, stakk eller returverdi.">
        <FigurKallSekvens />
      </Figur>

      <h3>2. Stakken, steg for steg</h3>
      <p>Hver funksjon får sitt område på stakken. Trykk «Neste steg», og legg merke til sp og til verdiene i minnet.</p>
      <StakkSteg />

      <h3>3. Minnekartet</h3>
      <p>Stakken vokser nedover. Heapen vokser oppover, og den brukes av malloc.</p>
      <p>Statiske data er bestemt når programmet kompileres, for eksempel globale variabler og konstanter. Dynamiske data er bestemt mens programmet kjører, for eksempel det malloc og new reserverer.</p>
      <MinneLab />

      <h3>4. Samme program, med registre og minne synlig</h3>
      <ProgramSteg start="stakk" />

      <h3>5. Registrene og kallkonvensjonen</h3>
      <Figur tekst="Registrene etter bruk. En funksjon må la s-registrene ha samme verdi når den returnerer, mens t-registrene kan endres fritt.">
        <FigurRegisterRoller />
      </Figur>
      <ReferansekortKnapp sted="registertabellen: ABI-navnet, x-nummeret og bruken av registeret" />

      <h3>Eksamen</h3>
      <p>Ingen av oppgavene i K25, K26, D24 eller D25 spør om funksjonskall. Temaet tas opp i øvingene og øvingsforelesningene.</p>

      <h3>Prøv selv: egenutviklede spørsmål</h3>
      <Svar sporsmal="Hvilket register har returadressen etter jal ra, +12?">
        <p>ra (x1). Det er PC + 4 på hoppstedet.</p>
      </Svar>
      <Svar sporsmal="sp er 256. Funksjonen reserverer 8 byte. Hva er sp nå?">
        <p>248. Stakken vokser mot lavere adresser, så sp minkes.</p>
      </Svar>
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

      <h3>1. Store konstanter: lui og addi</h3>
      <p>lui setter de øvre 20 bitene. addi legger til de nedre 12. Hvis bit 11 i den nedre delen er 1, må den øvre delen økes med 1.</p>
      <KodeLinje linje="lui x1, 0xababa" />
      <BitRad felt={lui.felt} />
      <KodeLinje linje="addi x1, x1, 0x789" />
      <BitRad felt={addi.felt} />
      <p><code>lui</code> gir <code>0xABABA000</code>. Så legger <code>addi</code> til <code>0x789</code>: 0xABABA000 + 0x789 = <code>0xABABA789</code>.</p>

      <h3>2. Tekst er tall</h3>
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

      <h3>3. Minne: byterekkefølge og adresser</h3>
      <EksamenD22Endian />
      <EksamenD22AdressebussOrd />
      <Utvid tittel="Hvorfor 2^20 og ikke 2^18?">
        <p>En 20-bit adressebuss gir 2^20 adresser, og hver adresse peker på én byte. Løsningsforslaget godtar 2^20 og 1 048 576. Oppgaven gir ingen ordstørrelse. Hvis hvert ord er 4 byte og du regner ord, blir svaret 2^18. Denne forklaringen er vår egen, ikke en del av løsningsforslaget.</p>
      </Utvid>

      <h3>4. De fire adressemodusene</h3>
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

      <h3>5. Eksamensoppgaver: lw</h3>
      <EksamenK24Lw />
      <EksamenD24Adresse />

      <h3>6. Fra kildekode til program i minnet</h3>
      <OppstartFigur />
      <p className="t4160-merk">Blå er verktøy. Grå er filer. Pseudoinstruksjoner som mv og li byttes ut med ekte instruksjoner under assembleringen.</p>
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

      <h3>Prøv selv: egenutviklede spørsmål</h3>
      <Svar sporsmal="Hvilke to instruksjoner setter x5 til 0x12345678?">
        <p><code>lui x5, 0x12345</code> og <code>addi x5, x5, 0x678</code>. Bit 11 i 0x678 er 0, så lui trenger ingen justering.</p>
      </Svar>
      <Svar sporsmal="Hva er forskjellen på lbu og lw?">
        <p>lbu leser én byte og setter resten til 0. lw leser fire byte, som et 32-bit ord.</p>
      </Svar>
    </div>
  );
}

// ---- Oversikt ----

export function OversiktF3() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f3">
      <p className="t4160-ingress">Denne forelesningen lærer deg å lese og skrive RISC-V-instruksjoner, og å følge hva de gjør med registrene, minnet og PC. Start med eksamensoppgaven, og bruk figurene og simuleringene til å løse den selv.</p>

      <h3>Fargeregelen</h3>
      <p>Den samme rollen har samme farge i hele faget. Sett deg inn i den nå, så ser du den igjen i datastien og prosessoren senere.</p>
      <Legende />

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T2.1 Instruksjoner</td><td>Tema 2.1 (to sider)</td><td>K24 1.1–1.3, K25 1.1–1.3, K26 1.1–1.3, D25 1, D24 1.1–1.3</td></tr>
          <tr><td>T2.3 Funksjonskall</td><td>Tema 2.3</td><td>Ingen av oppgavene i K25, K26, D24 og D25.</td></tr>
          <tr><td>T2.4 Diverse</td><td>Tema 2.4</td><td>K24 1.2, D22 oppgave 1, D24 1.3</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Oppgavene i tabellen er hentet fra eksamenene som er gått gjennom. Kortene i hvert tema viser hvilken oppgave og hvilket år hver av dem er fra.</p>
    </div>
  );
}
