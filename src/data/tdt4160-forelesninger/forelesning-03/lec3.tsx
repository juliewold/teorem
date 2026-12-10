import { type ReactNode } from "react";
import { KunnskapsTag, Svar } from "../shared/innhold";
import { BitRad, FormatKart, KodeLinje, Legende, MinneKart, OppstartFigur, SammenhengFigur, StakkFigur } from "./lec3-figurer";
import { DekodingsSteg, KodingsSteg, ProgramSteg } from "./lec3-sim";
import { EksamenD22AdressebussOrd, EksamenD22Endian, EksamenD24, EksamenD25, EksamenK24Add, EksamenK24Beq, EksamenK24Lw, EksamenK25, EksamenK26Hex, EksamenK26Sub } from "./lec3-eksamen";
import { koding, rolleFarge } from "./riscv";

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
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En instruksjon er et 32-bit tall. Feltene står alltid på samme sted, og det forteller maskinen hva den skal gjøre.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Koding og dekoding</span>
        <KunnskapsTag type="slaa" /> <span>Opcode og funct fra tabellen i oppgaven</span>
      </Mal>
      <Legende />

      <h3>1. Hva gjør instruksjonen?</h3>
      <EksamenK24Add />

      <h3>2. Seks formater, samme byggeklosser</h3>
      <p>Hvert format har felt på faste steder. Feltene som betyr det samme, ligger der det er mulig. Opcode står alltid nederst.</p>
      <FormatKart />

      <h3>3. Referansekortet, tabellen og bitene</h3>
      <p>Tre kilder gir ett 32-bit ord. Kortet gir formatet og plasseringen. Tabellen gir verdiene. Du setter dem sammen.</p>
      <SammenhengFigur linje="add x9, x20, x21" />

      <h3>4. Fra assembly til maskinkode</h3>
      <p>Velg en instruksjon, og trykk «Neste steg». Hvert steg viser utregningen.</p>
      <KodingsSteg />

      <h3>5. Fra maskinkode til assembly</h3>
      <p>Gjør motsatt: les bitene og finn instruksjonen.</p>
      <DekodingsSteg />

      <h3>6. Hvorfor er formatene slik?</h3>
      <div className="t4160-kort-rad">
        <div className="t4160-kort">
          <strong>Konstanter er vanlige</strong>
          <code>addi x5, x20, -10</code>
          <span>R-format har ingen plass til en konstant.</span>
        </div>
        <div className="t4160-kort">
          <strong>Dekoding skal være enkel</strong>
          <code>opcode = bit 6–0</code>
          <span>Maskinen kan lese formatet før resten av ordet.</span>
        </div>
        <div className="t4160-kort">
          <strong>Designprinsipp 3: gode løsninger krever kompromiss</strong>
          <BitRad felt={koding("addi x5, x20, 1").felt} liten />
          <BitRad felt={koding("sw x5, 1(x20)").felt} liten />
          <span>Flere formater, men så like som mulig.</span>
        </div>
      </div>

      <h3>7. Eksamensoppgaver: maskinkode</h3>
      <EksamenK26Sub />
      <EksamenK26Hex />
      <EksamenK25 />
      <EksamenD25 />
      <EksamenD24 />

      <h3>Prøv selv</h3>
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
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Programmet tar beslutninger ved å endre PC. PC er adressen til instruksjonen som kjøres.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>beq og bne endrer PC</span>
        <KunnskapsTag type="grunn" /> <span>jal og jalr</span>
      </Mal>

      <h3>1. PC-regelen</h3>
      <div className="t4160-kort-rad">
        <div className="t4160-kort" style={{ borderColor: "#9e9e9e" }}>
          <strong>Vanlig</strong>
          <span className="t4160-pc-regel">PC = PC + 4</span>
          <span>Neste instruksjon.</span>
        </div>
        <div className="t4160-kort" style={{ borderColor: rolleFarge("pc") }}>
          <strong>Hopp</strong>
          <span className="t4160-pc-regel" style={{ background: rolleFarge("pc") }}>PC = PC + offset</span>
          <span>Offsetet er relativt til PC.</span>
        </div>
      </div>

      <h3>2. Følg et program med en beslutning</h3>
      <p>Trykk «Neste steg» til beq er på PC 20. Når x3 og x4 er like, hopper beq over addi x5, og PC blir 28.</p>
      <ProgramSteg start="sum" />

      <h3>3. Eksamensoppgave: beq</h3>
      <EksamenK24Beq />
      <p className="t4160-merk">K25 oppgave 2.5 og D24 oppgave 2.3 spør om kontrollsignalene for beq i enkeltsykelprosessoren. Det hører til forelesning 4.</p>

      <h3>Prøv selv</h3>
      <Svar sporsmal="beq x1, x2, +8 står på PC 8. x1 og x2 er ulike. Hva er PC etterpå?">
        <p>12. Ingen hopp, så PC = 8 + 4.</p>
      </Svar>
      <Svar sporsmal="Samme instruksjon, men x1 og x2 er like. Hva er PC etterpå?">
        <p>16. Hopp: PC = 8 + 8.</p>
      </Svar>
      <Utvid tittel="Hvorfor er offsetet relativt til PC?">
        <p>Da kan programmet flyttes uten at hoppene må endres. Det er PC-relativ adressering (lysark 43).</p>
      </Utvid>
    </div>
  );
}

// ---- Tema 2.3: funksjonskall og stakk ----

const KALL_STEG = [
  { nr: 1, tekst: "Legg argumentene i a0–a7" },
  { nr: 2, tekst: "Hopp med jal. ra får returadressen" },
  { nr: 3, tekst: "Lagre det som må huskes på stakken" },
  { nr: 4, tekst: "Utfør oppgaven" },
  { nr: 5, tekst: "Legg returverdien i a0" },
  { nr: 6, tekst: "Hent tilbake, og hopp tilbake med jalr" },
];

export function Tema33() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En funksjon må huske hvor den ble kalt fra, og må ikke ødelegge det den kallende funksjonen trenger. Stakken gjør det.</p>
      <Mal>
        <KunnskapsTag type="maa" /> <span>Seks steg ved et funksjonskall</span>
        <KunnskapsTag type="maa" /> <span>Minnekartet (figur 2.13)</span>
        <KunnskapsTag type="grunn" /> <span>Statiske og dynamiske data</span>
      </Mal>

      <h3>1. Seks steg</h3>
      <ol className="t4160-kjede-vertikal">
        {KALL_STEG.map(s => (
          <li key={s.nr}><span className="t4160-steg-nr">{s.nr}</span>{s.tekst}</li>
        ))}
      </ol>

      <h3>2. Stakken: hva som ligger hvor</h3>
      <StakkFigur />
      <p>FP peker på det første ordet i funksjonens område, og SP på det siste. Lokale variabler adresseres som faste avstander fra SP eller FP.</p>

      <h3>3. Følg et funksjonskall, steg for steg</h3>
      <p>Trykk «Neste steg». Legg merke til sp, og til hvilke ord i minnet som endres.</p>
      <ProgramSteg start="stakk" />

      <h3>4. Minnekartet</h3>
      <MinneKart />
      <p className="t4160-merk">Figuren i læreboka bruker 64-bit adresser. I RV32 er adressene 32 bit, men oppbygningen er den samme.</p>

      <h3>5. Kallkonvensjon</h3>
      <p>Alle funksjoner må bruke registrene på samme måte. Referansekortet viser hvilke registre som bevares ved et kall og hvilke som ikke gjør det.</p>
      <table className="t4160-tabell">
        <thead><tr><th>Register</th><th>Brukes til</th></tr></thead>
        <tbody>
          <tr><td>a0–a7</td><td>Argumenter og returverdi</td></tr>
          <tr><td>ra (x1)</td><td>Returadresse</td></tr>
          <tr><td>sp (x2), fp (x8)</td><td>Stakk og rammen for funksjonen</td></tr>
          <tr><td>s0–s11</td><td>Lagrede registre: en funksjon må gjenopprette dem</td></tr>
          <tr><td>t0–t6</td><td>Midlertidige registre: kan endres fritt</td></tr>
        </tbody>
      </table>

      <h3>Eksamen</h3>
      <p>Ingen av de undersøkte oppgavene i K26, D25, K25 eller D24 spør om funksjonskall. Praktisk øving 2 bygger på denne delen.</p>

      <h3>Prøv selv</h3>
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
    <div className="t4160-tema t4160-visuell">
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
      <p>Verdien i x1 blir <code>0xABABA789</code>.</p>

      <h3>2. Tekst er tall</h3>
      <div className="t4160-kort-rad">
        <div className="t4160-kort">
          <strong>Bokstaven A</strong>
          <span>ASCII: 8 bit. 0x41 = 0100 0001</span>
          <div className="t4160-bitrad-enkel">
            {"01000001".split("").map((b, n) => (
              <span key={n} className={`t4160-bit-celle${b === "1" ? " is-on" : ""}`} style={b === "1" ? { background: rolleFarge("minne") } : undefined}>{b}</span>
            ))}
          </div>
        </div>
        <div className="t4160-kort">
          <strong>Unicode</strong>
          <span>Typisk 16 bit per tegn. Egne instruksjoner for byte og halvord:</span>
          <code>lbu</code> og <code>lhu</code>
        </div>
      </div>

      <h3>3. Minne: byterekkefølge og adresser</h3>
      <EksamenD22Endian />
      <EksamenD22AdressebussOrd />
      <Utvid tittel="Hvorfor 2^20 og ikke 2^18?">
        <p>En 20-bit adressebuss gir 2^20 adresser. Med byteadresserbart minne er hver adresse én byte. Først når vi teller ord på 4 byte, blir det 2^18.</p>
      </Utvid>

      <h3>4. De fire adressemodusene</h3>
      <div className="t4160-kort-rad">
        <div className="t4160-kort">
          <strong>Konstant</strong>
          <KodeLinje linje="addi x5, x0, 7" />
          <span className="t4160-chip" style={{ background: rolleFarge("imm") }}>konstanten</span>
        </div>
        <div className="t4160-kort">
          <strong>Register</strong>
          <KodeLinje linje="add x3, x1, x2" />
          <span className="t4160-chip" style={{ background: rolleFarge("rs1") }}>rs1</span>
          <span className="t4160-chip" style={{ background: rolleFarge("rs2") }}>rs2</span>
        </div>
        <div className="t4160-kort">
          <strong>Grunnadresse</strong>
          <KodeLinje linje="lw x7, 8(x6)" />
          <span className="t4160-chip" style={{ background: rolleFarge("rs1") }}>x6</span>
          <span className="t4160-chip" style={{ background: rolleFarge("imm") }}>+ 8</span>
        </div>
        <div className="t4160-kort">
          <strong>PC-relativ</strong>
          <KodeLinje linje="beq x1, x2, +8" />
          <span className="t4160-chip is-lys" style={{ background: rolleFarge("pc") }}>PC</span>
          <span className="t4160-chip" style={{ background: rolleFarge("imm") }}>+ 8</span>
        </div>
      </div>

      <h3>5. Eksamensoppgave: lw</h3>
      <EksamenK24Lw />

      <h3>6. Fra kildekode til program i minnet</h3>
      <OppstartFigur />
      <p className="t4160-merk">Blå er verktøy. Grå er filer. Pseudoinstruksjoner som mv og li byttes ut med ekte instruksjoner under assembleringen.</p>
      <div className="t4160-kort-rad">
        <div className="t4160-kort">
          <strong>Statisk linking</strong>
          <span>Biblioteket kopieres inn i den kjørbare filen. Det blir stort, og biblioteket kan ikke oppdateres uten å bygge programmet på nytt.</span>
        </div>
        <div className="t4160-kort">
          <strong>Dynamisk linking</strong>
          <span>Loaderen lager en tabell med pekere. Biblioteket lastes ved første kall, og brukes av alle programmene på maskinen.</span>
        </div>
      </div>

      <h3>Prøv selv</h3>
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
    <div className="t4160-tema t4160-visuell">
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
          <tr><td>T2.1 Instruksjoner</td><td>Tema 2.1 (to sider)</td><td>K24 1.1–1.3, K26 1.1–1.3, D25, K25, D24 1.2–1.3</td></tr>
          <tr><td>T2.3 Funksjonskall</td><td>Tema 2.3</td><td>Ingen av de undersøkte oppgavene. Lysark 22–28.</td></tr>
          <tr><td>T2.4 Diverse</td><td>Tema 2.4</td><td>K24 1.2, D22 1. Lysark 41–51.</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Denne oversikten dekker de undersøkte oppgavene. K24 og D22 er nå gjennomgått.</p>
    </div>
  );
}
