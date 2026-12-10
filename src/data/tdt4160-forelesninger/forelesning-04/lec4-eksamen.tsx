import { type ReactNode } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { SUB_MERKNAD } from "../forelesning-03/riscv";

// Eksamensoppgavene i forelesning 4. Spørsmålene er ordrett fra eksamensoppgavene K26, K25, D24 og D25 i den lokale kildemappen.
// Løsningene er de som står i sensorveiledningene. Hver oppgave deler opp informasjonen i tre: hva som er gitt i oppgaven,
// hva som står på referansekortet, og hva du må kunne selv.

function Kategori({ type, liste }: { type: "gitt" | "ref" | "kunne"; liste: string[] }) {
  if (liste.length === 0) return null;
  const etikett = type === "gitt" ? "Gitt" : type === "ref" ? "Referansekortet" : "Må kunne";
  return (
    <span className={`t4160-kat t4160-kat-${type}`}>
      <span className="t4160-kat-navn">{etikett}:</span> {liste.join(" · ")}
    </span>
  );
}

function EksamenBoks({ kilde, sporsmal, gitt = [], ref = [], kunne = [], steg, svar }: {
  kilde: string;
  sporsmal: string | string[];
  gitt?: string[];
  ref?: string[];
  kunne?: string[];
  steg: ReactNode;
  svar: ReactNode;
}) {
  const deler = Array.isArray(sporsmal) ? sporsmal : [sporsmal];
  return (
    <section className="t4160-eksamen" aria-label={kilde}>
      <header className="t4160-eksamen-hode">
        <span className="t4160-eksamen-kilde">{kilde}</span>
        {deler.map((s, n) => <p key={n} className="t4160-eksamen-sporsmal">{s}</p>)}
      </header>
      <div className="t4160-kat-rad">
        <Kategori type="gitt" liste={gitt} />
        <Kategori type="ref" liste={ref} />
        <Kategori type="kunne" liste={kunne} />
      </div>
      <div className="t4160-eksamen-steg">{steg}</div>
      <details className="t4160-svar t4160-svar-eksamen">
        <summary>Forslag til svar</summary>
        <div className="t4160-svar-innhold">{svar}</div>
      </details>
    </section>
  );
}

// Kontrollsignalene som en rad med brikker. 1 og 0 har samme stil som i kontrolltabellen, og X er «don't care».
function Signaler({ rader }: { rader: Array<[string, string]> }) {
  return (
    <div className="t4160-datasti-signaler">
      {rader.map(([navn, v]) => (
        <span key={navn} className="t4160-chip" style={v === "1" ? brikkeStil("opcode") : { background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" }}>
          {navn} = {v}
        </span>
      ))}
    </div>
  );
}

function Steg({ children }: { children: ReactNode }) {
  return <ol className="t4160-eksamen-stegliste">{children}</ol>;
}

// ---- K26 oppgave 2: sw og kontrollord ----

export function EksamenK26Sw() {
  return (
    <EksamenBoks
      kilde="K26 oppgave 2.1–2.2 (4 p + 4 p)"
      sporsmal={[
        "Du skal utføre instruksjonen sw x4, 32(x7). Hva blir kontrollsignalene under?",
        "Forklar hvordan kontrollsignalene du oppga i oppgave 2.1 fører til at sw-instruksjonen utføres korrekt.",
      ]}
      gitt={["Prosessoren vist over i oppgaven", "ALUOp0 er det minst signifikante bitet i ALUOp-signalet"]}
      ref={["S-format: sw rs2, imm(rs1)"]}
      kunne={["sw skriver til minnet og ikke til registerfila", "X der signalet ikke brukes"]}
      steg={
        <Steg>
          <li><strong>Hva gjør sw?</strong> Skriver verdien i x4 til minneadressen x7 + 32.</li>
          <li><strong>Adressen:</strong> ALUen regner ut x7 + 32, så ALUSrc = 1 og ALUOp = 00.</li>
          <li><strong>Skrivingen:</strong> MemWrite = 1 og MemRead = 0.</li>
          <li><strong>Registerfila:</strong> RegWrite = 0. MemtoReg blir da X.</li>
          <li><strong>Ingen hopp:</strong> PCSrc = 0.</li>
        </Steg>
      }
      svar={
        <>
          <Signaler rader={[["RegWrite", "0"], ["ALUSrc", "1"], ["PCSrc", "0"], ["MemWrite", "1"], ["MemRead", "0"], ["MemtoReg", "X"], ["ALUOp0", "0"], ["ALUOp1", "0"]]} />
          <p>Verdiene er de sensorveiledningen oppgir. Forklaringen under er vår egen: verdien i x7 kommer fra Read data 1, og verdien som skal skrives (x4) kommer fra Read data 2.</p>
        </>
      }
    />
  );
}

export function EksamenK26Identifiser() {
  return (
    <EksamenBoks
      kilde="K26 oppgave 2.3 (4 p)"
      sporsmal="Anta følgende kontrollsignaler: RegWrite 1, ALUSrc 0, PCSrc 0, MemWrite 0, MemRead 0, MemtoReg 0, ALUOp 10. Forklar hva disse kontrollsignalene får prosessoren til å gjøre. Kan du identifisere instruksjonen?"
      kunne={["ALUOp = 10 betyr R-type", "Kontrollordet alene gir ikke den nøyaktige instruksjonen"]}
      steg={
        <Steg>
          <li><strong>R-type:</strong> ALUOp = 10, og ALUen bruker funct7 og funct3 for operasjonen.</li>
          <li><strong>Skriver til registerfila:</strong> RegWrite = 1, med verdien fra ALUen (MemtoReg = 0).</li>
          <li><strong>To registre inn:</strong> ALUSrc = 0 gir rs2 til ALUen.</li>
          <li><strong>Ingen minne, ingen hopp:</strong> MemRead = MemWrite = 0 og PCSrc = 0.</li>
        </Steg>
      }
      svar={
        <p>Dette er en R-type. Kontrollsignalene gjelder add, sub, and og or, og de kan ikke skilles fra hverandre. For å identifisere den nøyaktige instruksjonen trenger vi funct7 og funct3, og rs1, rs2 og rd i selve instruksjonen.</p>
      }
    />
  );
}

// ---- K25 oppgave 2: sub, lw og beq ----

export function EksamenK25Kontroll() {
  return (
    <EksamenBoks
      kilde="K25 oppgave 2.1–2.6 (3 p + 5 p + 3 p + 5 p + 2,5 p + 5,5 p)"
      sporsmal={[
        "Prosessoren skal utføre instruksjonen sub x3, x1, x2. Hvilke verdier må kontrollsignalene ha?",
        "Prosessoren skal utføre instruksjonen lw x3, 16(x1). Hvilke verdier må kontrollsignalene ha?",
        "Prosessoren skal utføre instruksjonen beq x1, x2, 1024. Hvilke verdier må kontrollsignalene under ha?",
      ]}
      gitt={["Prosessoren vist over i oppgaven", "Du må bruke «don’t care» (X) når du kan"]}
      ref={["Formatene R, I, S og SB (B-type), med bitfelt"]}
      kunne={["Hvilke signaler som er 1 for R, I og B", "Hvordan Zero og Branch gir PCSrc"]}
      steg={
        <Steg>
          <li><strong>sub (R-type):</strong> RegWrite = 1, ALUSrc = 0, MemRead = 0, MemWrite = 0, MemtoReg = 0.</li>
          <li><strong>lw (I-type):</strong> RegWrite = 1, ALUSrc = 1, MemRead = 1, MemWrite = 0, MemtoReg = 1.</li>
          <li><strong>beq (B-type):</strong> RegWrite = 0, ALUSrc = 0, MemRead = 0, MemWrite = 0, MemtoReg = X.</li>
          <li><strong>Hopp:</strong> PCSrc er ikke et signal fra kontrollenheten. PCSrc = Branch og Zero, og er 0 for sub og lw.</li>
        </Steg>
      }
      svar={
        <>
          <Signaler rader={[["RegWrite", "1"], ["ALUSrc", "0"], ["PCSrc", "0"], ["MemWrite", "0"], ["MemRead", "0"], ["MemtoReg", "0"]]} />
          <Signaler rader={[["RegWrite", "1"], ["ALUSrc", "1"], ["PCSrc", "0"], ["MemWrite", "0"], ["MemRead", "1"], ["MemtoReg", "1"]]} />
          <Signaler rader={[["RegWrite", "0"], ["ALUSrc", "0"], ["MemWrite", "0"], ["MemRead", "0"], ["MemtoReg", "X"]]} />
          <p>For beq subtraherer ALUen x1 − x2. Zero blir 1 når verdiene er like. Zero går til en AND-port sammen med Branch, og AND-porten gir PCSrc. Konstanten 1024 går via Imm Gen.</p>
        </>
      }
    />
  );
}

// ---- D24 oppgave 2: add, sw og PC ----

export function EksamenD24Kontroll() {
  return (
    <EksamenBoks
      kilde="D24 oppgave 2.1 (3 p + 3 p)"
      sporsmal={[
        "Enkeltsykelprosessoren utfører instruksjonen add x1, x2, x3. Hvilke verdier har kontrollsignalene?",
        "Enkeltsykelprosessoren utfører instruksjonen sw x7, 8(x6). Hvilke verdier har kontrollsignalene?",
      ]}
      gitt={["Figuren over", "Et utdrag fra ALU control-tabellen"]}
      kunne={["ALUOp for R-type og for sw", "Når MemtoReg er X"]}
      steg={
        <Steg>
          <li><strong>add:</strong> R-type, så ALUOp = 10, ALUSrc = 0 og RegWrite = 1.</li>
          <li><strong>sw:</strong> S-type, så ALUOp = 00, ALUSrc = 1, MemWrite = 1 og RegWrite = 0.</li>
          <li><strong>Felles:</strong> PCSrc = 0, fordi ingen av dem er hopp. MemRead = 0 i begge.</li>
        </Steg>
      }
      svar={
        <>
          <Signaler rader={[["RegWrite", "1"], ["ALUSrc", "0"], ["ALUOp", "10"], ["PCSrc", "0"], ["MemWrite", "0"], ["MemRead", "0"], ["MemtoReg", "0"]]} />
          <Signaler rader={[["RegWrite", "0"], ["ALUSrc", "1"], ["ALUOp", "00"], ["PCSrc", "0"], ["MemWrite", "1"], ["MemRead", "0"], ["MemtoReg", "X"]]} />
        </>
      }
    />
  );
}

export function EksamenD24Pc() {
  return (
    <EksamenBoks
      kilde="D24 oppgave 2.3 (8 p)"
      sporsmal="Forklar rollen til programtelleren («PC»), ALU, begge adderene, og «PCSrc» når enkeltsykelprosessoren utfører instruksjonen beq x4, x5, -16. Gjør alle nødvendige antagelser."
      kunne={["PC + 4 og PC + imm (hopp-adderen)", "Zero og AND-porten til PCSrc"]}
      steg={
        <Steg>
          <li><strong>PC:</strong> inneholder adressen til beq i starten av klokkesyklusen.</li>
          <li><strong>ALU:</strong> subtraherer x4 fra x5 (ALUSrc = 0, ALUOp = 01). Zero = 1 når de er like.</li>
          <li><strong>PC + 4:</strong> adressen til neste instruksjon hvis verdiene er ulike.</li>
          <li><strong>PC + imm:</strong> adressen til hoppmålet, PC − 16, hvis verdiene er like.</li>
          <li><strong>PCSrc:</strong> Branch og Zero går til en AND-port. Utgangen går til PCSrc.</li>
        </Steg>
      }
      svar={<p>Dette svaret samsvarer med sensorveiledningen: PC + 4 og PC − 16 er de to mulige neste adressene, og PCSrc velger mellom dem.</p>}
    />
  );
}

// ---- D25 oppgave 2: utvidelse med slt og sb ----

export function EksamenD25Utvidelse() {
  return (
    <EksamenBoks
      kilde="D25 oppgave 2.1 og 2.3 (3 p + 3 p)"
      sporsmal={[
        "Prosessoren skal utføre instruksjonen slt. Hvilke verdier skal kontrollsignalene under ha?",
        "Prosessoren skal utføre instruksjonen sb. Hvilke verdier skal kontrollsignalene under ha?",
      ]}
      gitt={["Prosessoren i figuren i oppgaven"]}
      kunne={["slt er R-type, og sb er S-type", "Kontrollordet for en ny instruksjon utledes fra typen"]}
      steg={
        <Steg>
          <li><strong>slt (R-type):</strong> begge registerverdiene går til ALUen, og resultatet skrives til rd.</li>
          <li><strong>sb (S-type):</strong> adressen regnes ut av rs1 og imm, og verdien i rs2 skrives til minnet.</li>
          <li>Begge er ikke hopp, så PCSrc = 0.</li>
        </Steg>
      }
      svar={
        <>
          <Signaler rader={[["RegWrite", "1"], ["ALUSrc", "0"], ["PCSrc", "0"], ["MemWrite", "0"], ["MemRead", "0"], ["MemtoReg", "0"]]} />
          <Signaler rader={[["RegWrite", "0"], ["ALUSrc", "1"], ["PCSrc", "0"], ["MemWrite", "1"], ["MemRead", "0"], ["MemtoReg", "X"]]} />
          <p>Sensorveiledningen oppgir disse verdiene. slt har samme kontrollord som add, og sb har samme kontrollord som sw. Forklaringen under er vår egen: det som er nytt er operasjonen i ALUen (slt) og at minnet må skrive én byte i stedet for ett ord.</p>
        </>
      }
    />
  );
}

// ---- D24 oppgave 2.4: utvidelse med multiplikasjon ----

export function EksamenD24Utvid() {
  return (
    <EksamenBoks
      kilde="D24 oppgave 2.4 (7 p)"
      sporsmal="Vi ønsker å utvide enkeltsykelprosessoren med maskinvarestøtte for multiplikasjon. Beskriv kort hvordan du ville endret ALUen. Må du endre andre ting i arkitekturen? Begrunn svaret."
      kunne={["Multiplikasjon av to 32-bit tall gir 64 bit", "En enkeltsykelprosessor må gjøre alt på én klokkesyklus"]}
      steg={
        <Steg>
          <li><strong>ALUen:</strong> legge til en multiplikator i ALUen, og et nytt ALU control-valg for den.</li>
          <li><strong>64 bit:</strong> resultatet får 64 bit, men registrene er 32 bit. RISC-V løser dette med to instruksjoner: én for de nedre 32 bitene og én for de øvre.</li>
          <li><strong>Tid:</strong> en multiplikator bruker flere klokkesykler. I en enkeltsykelprosessor må den være ferdig i samme sykel, så prosessoren må endres til flersykel eller samlebånd.</li>
        </Steg>
      }
      svar={<p>Sensorveiledningen forventer en beskrivelse av hvordan multiplikasjon utføres i maskinvare, for eksempel som i figur 3.3 i læreboken. Den ber også om en forklaring på hva som må endres. Den nevner 64-bit-resultatet og at en multiplikator bruker flere klokkesykler, og at det løses med flersykel eller samlebånd.</p>}
    />
  );
}

export function SubMerknad() {
  return (
    <div className="t4160-merk-boks">
      <strong>Avvik i sub:</strong> {SUB_MERKNAD}
    </div>
  );
}
