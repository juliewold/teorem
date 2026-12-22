import { type ReactNode } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { SUB_MERKNAD } from "../forelesning-03/riscv";
import { Oppgavekort } from "../shared/oppgavekort";

// Eksamensoppgavene i forelesning 4. Oppgavene er omskrevet, og kilden (eksamen og oppgavenummer) står i hver boks.
// Hver oppgave er et sammenleggbart oppgavekort, lukket som standard, slik som i forelesning 1–3.
// Oppgaveteksten står øverst i kortet, løsningen i nummererte steg, og svaret nederst.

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

// Felles oppsett for oppgavene i forelesning 4: oppgaven, det som er gitt og referansekortet står øverst.
function Eksamen({ kilde, tittel, sporsmal, gitt = [], paaKortet = [], kunne = [], steg, svar, merk }: {
  kilde: string;
  tittel: string;
  sporsmal: string | string[];
  gitt?: string[];
  paaKortet?: string[];
  kunne?: string[];
  steg: ReactNode;
  svar: ReactNode;
  merk?: ReactNode;
}) {
  const deler = Array.isArray(sporsmal) ? sporsmal : [sporsmal];
  return (
    <Oppgavekort
      kilde={kilde}
      tittel={tittel}
      oppgave={<>
        {deler.map((s, n) => <p key={n}>{s}</p>)}
        {gitt.length > 0 && <p className="t4160-merk">Gitt: {gitt.join(". ")}.</p>}
        {paaKortet.length > 0 && <p className="t4160-merk">Referansekortet: {paaKortet.join(" ")}</p>}
      </>}
      kunne={kunne}
      losning={steg}
      svar={<>{svar}{merk}</>}
    />
  );
}

// ---- K26 oppgave 2: sw og kontrollord ----

export function EksamenK26Sw() {
  return (
    <Eksamen
      kilde="K26 oppgave 2.1–2.2 (4 p + 4 p)"
      tittel="Kontrollsignaler for sw"
      sporsmal={[
        "Hvilke kontrollsignalverdier trengs for sw x4, 32(x7)?",
        "Forklar hvordan signalene fra 2.1 gjør at sw utføres riktig.",
      ]}
      gitt={["Prosessoren vist over i oppgaven", "ALUOp0 er det minst signifikante bitet i ALUOp-signalet"]}
      paaKortet={["sw er format S, med rs2, imm(rs1).", "Bit-diagrammet for S-format: imm delt i bit 31–25 og 11–7."]}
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
          <p>Verdiene følger løsningsforslaget. Verdien i x7 kommer fra Read data 1, og verdien som skal skrives (x4) kommer fra Read data 2.</p>
        </>
      }
    />
  );
}

export function EksamenK26Identifiser() {
  return (
    <Eksamen
      kilde="K26 oppgave 2.3 (4 p)"
      tittel="Hvilken instruksjon gir disse signalene?"
      sporsmal="Gitt kontrollsignalene RegWrite 1, ALUSrc 0, PCSrc 0, MemWrite 0, MemRead 0, MemtoReg 0 og ALUOp 10: hva gjør prosessoren, og hvilken instruksjon er det?"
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
    <Eksamen
      kilde="K25 oppgave 2.1, 2.3 og 2.5 (kontrollsignaler; 3 p, 3 p og 2,5 p)"
      tittel="Kontrollsignaler for sub, lw og beq"
      sporsmal={[
        "Hvilke kontrollsignalverdier trengs for sub x3, x1, x2?",
        "Hvilke kontrollsignalverdier trengs for lw x3, 16(x1)?",
        "Hvilke kontrollsignalverdier trengs for beq x1, x2, 1024?",
      ]}
      gitt={["Prosessoren vist over i oppgaven", "Oppgaven bruker don’t care (X) der det er mulig"]}
      paaKortet={["sub er R-type, lw er I-type, beq er SB-type (B-type).", "Bit-diagrammene for R, I og SB i referansekortet."]}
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
    <Eksamen
      kilde="D24 oppgave 2.1 (3 p + 3 p)"
      tittel="Kontrollsignaler for add og sw"
      sporsmal={[
        "Hvilke kontrollsignalverdier trengs for add x1, x2, x3?",
        "Hvilke kontrollsignalverdier trengs for sw x7, 8(x6)?",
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
    <Eksamen
      kilde="D24 oppgave 2.3 (8 p)"
      tittel="PC når beq hopper"
      sporsmal="Forklar rollen til PC, ALU, begge adderene og PCSrc når beq x4, x5, -16 utføres. Gjør nødvendige antagelser."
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
      svar={<p>Sensorveiledningen forventer de to adressene PC + 4 og PC − 16, og at PCSrc velger mellom dem.</p>}
    />
  );
}

// ---- K25 oppgave 2.4: veien gjennom datastien for lw ----

export function EksamenK25Lw() {
  return (
    <Eksamen
      kilde="K25 oppgave 2.4 (5 p)"
      tittel="Veien gjennom datastien for lw"
      sporsmal="Forklar hvordan kontrollsignalene for lw x3, 16(x1) gjør at instruksjonen utføres korrekt."
      kunne={["ALUen regner ut adressen, og minnet gir verdien", "Veien fra dataminnet til registeret x3"]}
      steg={
        <Steg>
          <li><strong>Hent og les:</strong> instruksjonen hentes fra adressen i PC. Verdien i x1 leses som Read data 1.</li>
          <li><strong>Konstanten:</strong> 16 hentes ut av instruksjonen, og Imm Gen utvider den med fortegn.</li>
          <li><strong>Adressen:</strong> ALUSrc = 1 velger 16, så ALUen regner ut x1 + 16.</li>
          <li><strong>Minnet:</strong> MemRead = 1 leser ordet på adressen, og MemWrite = 0.</li>
          <li><strong>Skrivingen:</strong> MemtoReg = 1 sender verdien fra minnet til registerfila, og RegWrite = 1 skriver den til x3.</li>
          <li><strong>Neste PC:</strong> PCSrc = 0, så neste PC er PC + 4.</li>
        </Steg>
      }
      svar={
        <>
          <Signaler rader={[["RegWrite", "1"], ["ALUSrc", "1"], ["PCSrc", "0"], ["MemWrite", "0"], ["MemRead", "1"], ["MemtoReg", "1"]]} />
          <p>Verdien i x3 blir ordet som lå i minnet på adressen x1 + 16. Neste instruksjon er PC + 4.</p>
        </>
      }
    />
  );
}

// ---- D24 oppgave 2.2: rollene til registerfila, ALU og dataminne for sw ----

export function EksamenD24Roller() {
  return (
    <Eksamen
      kilde="D24 oppgave 2.2 (6 p)"
      tittel="Rollene i datastien for sw"
      sporsmal="Forklar rollen til registerfila («Registers»), ALU og «Data Memory» når prosessoren utfører sw x7, 8(x6). Gjør alle nødvendige antagelser."
      kunne={["Read data 1 er grunnadressen, og Read data 2 er verdien som skrives", "ALUen regner ut x6 + 8, og dataminnet skriver"]}
      steg={
        <Steg>
          <li><strong>Registerfila:</strong> Read data 1 gir x6, som er grunnadressen. Read data 2 gir x7, som er verdien som skal skrives.</li>
          <li><strong>ALU:</strong> ALUSrc = 1 velger imm = 8, så ALUen legger 8 til x6 og gir adressen x6 + 8.</li>
          <li><strong>Dataminne:</strong> MemWrite = 1 skriver x7 til adressen x6 + 8. MemRead = 0, fordi minnet ikke leses.</li>
        </Steg>
      }
      svar={<p>Registerfila leverer grunnadressen og verdien som skal skrives. ALUen regner ut adressen x6 + 8, og dataminnet skriver x7 til den adressen.</p>}
    />
  );
}

// ---- D25 oppgave 2: utvidelse med slt og sb ----

export function EksamenD25Utvidelse() {
  return (
    <Eksamen
      kilde="D25 oppgave 2.1 og 2.3 (3 p + 3 p)"
      tittel="Kontrollsignaler for slt og sb"
      sporsmal={[
        "Hvilke kontrollsignalverdier trengs for slt?",
        "Hvilke kontrollsignalverdier trengs for sb?",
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
          <p>Verdiene følger løsningsforslaget. slt er R-type: begge registerverdiene går til ALUen (ALUSrc = 0), og resultatet sendes til registerfila (MemtoReg = 0, RegWrite = 1). sb er S-type: ALUen regner ut adressen (ALUSrc = 1), og minnet skrives (MemWrite = 1, MemRead = 0).</p>
        </>
      }
    />
  );
}

// ---- D24 oppgave 2.4: utvidelse med multiplikasjon ----

export function EksamenD24Utvid() {
  return (
    <Eksamen
      kilde="D24 oppgave 2.4 (7 p)"
      tittel="Multiplikasjon i ALUen"
      sporsmal="Beskriv kort hvordan du ville endret ALUen for å støtte multiplikasjon. Må du endre andre ting i arkitekturen? Begrunn svaret."
      kunne={["Multiplikasjon av to 32-bit tall gir 64 bit", "En enkeltsykelprosessor må gjøre alt på én klokkesyklus"]}
      steg={
        <Steg>
          <li><strong>ALUen:</strong> legge til en multiplikator i ALUen, og et nytt ALU control-valg for den.</li>
          <li><strong>64 bit:</strong> resultatet får 64 bit, men registrene er 32 bit. RISC-V løser dette med to instruksjoner: én for de nedre 32 bitene og én for de øvre.</li>
          <li><strong>Tid:</strong> en multiplikator bruker flere klokkesykler. I en enkeltsykelprosessor må den være ferdig i samme sykel, så prosessoren må endres til flersykel eller samlebånd.</li>
        </Steg>
      }
      svar={<p>Sensorveiledningen gir inntil 4 poeng for en beskrivelse av multiplikasjon i maskinvare, for eksempel som figur 3.3 i læreboken, og inntil 3 poeng for en begrunnet endring. Den nevner at to 32-bit tall gir 64 bit, og at en multiplikator bruker flere klokkesykler. Løsningen er flersykel eller samlebånd.</p>}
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
