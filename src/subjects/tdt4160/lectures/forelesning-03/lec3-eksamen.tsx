import { type ReactNode } from "react";
import { BitRad, KodeLinje } from "./lec3-figurer";
import { binaerForklaring, dekod, koding, SUB_MERKNAD } from "./riscv";
import { brikkeStil } from "./lec3-farger";
import { Oppgavekort } from "../shared/oppgavekort";

// Eksamensoppgavene i forelesning 3. Oppgavene er omskrevet, og kilden (eksamen og oppgavenummer) står i hver boks.
// Hver oppgave er et sammenleggbart oppgavekort, lukket som standard, slik som i forelesning 1 og 2.
// Oppgaveteksten står øverst i kortet, løsningen i nummererte steg, og svaret nederst.

// En kjede av fargede brikker. Brikkene har rollefarge, slik at du ser hvor hver verdi kommer fra.
function Kjede({ deler }: { deler: Array<{ tekst: string; rolle?: string }> }) {
  return (
    <div className="t4160-kjede">
      {deler.map((d, n) => (
        <span key={n} className="t4160-kjede-brikke">
          {d.rolle
            ? <span className="t4160-kjede-boks" style={brikkeStil(d.rolle)}>{d.tekst}</span>
            : <span className="t4160-kjede-op">{d.tekst}</span>}
        </span>
      ))}
    </div>
  );
}

// Én instruksjon med kode, bitfelt og heksverdi. Brukes når oppgaven ber om maskinkode.
function Koding({ linje }: { linje: string }) {
  const k = koding(linje);
  return (
    <div className="t4160-eksempel">
      <p className="t4160-sim-linje"><KodeLinje linje={linje} /></p>
      <BitRad felt={k.felt} />
      <p className="t4160-merk">Heks: <code>{k.hex}</code></p>
    </div>
  );
}

function Steg({ children }: { children: ReactNode }) {
  return <ol className="t4160-eksamen-stegliste">{children}</ol>;
}

// Felles oppsett for alle eksamensoppgavene i forelesning 3. Oppgaven, det som er gitt og referansekortet står øverst.
function Eksamen({ kilde, tittel, sporsmal, gitt = [], paaKortet = [], kunne = [], steg, svar, merk }: {
  kilde: string;
  tittel: string;
  sporsmal: string | string[];
  gitt?: string[];
  paaKortet?: string[];
  kunne?: string[];
  steg?: ReactNode;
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
      losning={steg ?? <p>Løsningen står under svaret.</p>}
      svar={<>{svar}{merk}</>}
    />
  );
}

// ---- K24 oppgave 1: instruksjonene forklart med ord. Instruksjonssettet var ikke oppgitt. ----

export function EksamenK24Add() {
  return (
    <Eksamen
      kilde="K24 oppgave 1.1 (5 poeng)"
      tittel="Hva gjør add?"
      sporsmal="Hva gjør instruksjonen add t3, t1, t2? Gjør alle nødvendige antagelser. (5 poeng)"
      paaKortet={["add er format R, med rd, rs1 og rs2.", "Registertabellen: t1 er x6, t2 er x7 og t3 er x28."]}
      kunne={["Lese registernavnene: t1, t2 leses, t3 skrives"]}
      steg={<Steg>
        <li>Les registrene: <KodeLinje linje="add t3, t1, t2" /></li>
        <li>Verdiene i t1 og t2 legges sammen: <Kjede deler={[{ tekst: "t1", rolle: "rs1" }, { tekst: "+" }, { tekst: "t2", rolle: "rs2" }, { tekst: "=" }, { tekst: "t3", rolle: "rd" }]} /></li>
      </Steg>}
      svar={<p>Instruksjonen legger sammen verdiene i t1 og t2, og lagrer summen i t3.</p>}
    />
  );
}

export function EksamenK24Lw() {
  return (
    <Eksamen
      kilde="K24 oppgave 1.2 (5 poeng)"
      tittel="Hva lw leser fra minnet"
      sporsmal="Hva gjør instruksjonen lw t5, 4(t4)? Verdien i t4 er 0x10000000. Gjør alle nødvendige antagelser. (5 poeng)"
      gitt={["Verdien i t4: 0x10000000"]}
      paaKortet={["lw er format I, med syntaksen rd, imm(rs1)."]}
      kunne={["Skille adresse fra verdi: adressen peker til et sted, verdien står der"]}
      steg={<Steg>
        <li>Adressen er verdien i t4 pluss offset: <Kjede deler={[{ tekst: "t4 = 0x10000000", rolle: "rs1" }, { tekst: "+" }, { tekst: "4", rolle: "imm" }, { tekst: "=" }, { tekst: "0x10000004", rolle: "minne" }]} /></li>
        <li>Minnet er byte-adressert, så ordet ligger på adressene 0x10000004 til 0x10000007.</li>
        <li>Ordet blir lagt i t5: <Kjede deler={[{ tekst: "minne[0x10000004]", rolle: "minne" }, { tekst: "→" }, { tekst: "t5", rolle: "rd" }]} /></li>
      </Steg>}
      svar={<p>Instruksjonen henter et 32-bit ord fra adressen 0x10000004 (t4 + 4) og legger det i t5. Adressen er ikke verdien: adressen peker på minnet, og verdien er det som står der.</p>}
      merk={<p className="t4160-merk">Sensorveiledningen: full uttelling for svar som viste forskjellen mellom adresse og verdi.</p>}
    />
  );
}

export function EksamenK24Beq() {
  return (
    <Eksamen
      kilde="K24 oppgave 1.3 (5 poeng)"
      tittel="Hva beq gjør"
      sporsmal="Hva gjør instruksjonen beq t3, t5, x? Gjør alle nødvendige antagelser. (5 poeng)"
      gitt={["Labelen x er en adresse i programmet"]}
      paaKortet={["beq er format SB. Bit-diagrammet for SB viser hvordan offsetet er delt."]}
      kunne={["Hva PC blir i begge tilfeller: hopp eller PC + 4"]}
      steg={<Steg>
        <li>Sammenlign: <Kjede deler={[{ tekst: "t3", rolle: "rs1" }, { tekst: "=?" }, { tekst: "t5", rolle: "rs2" }]} /></li>
        <li>Like: <Kjede deler={[{ tekst: "PC", rolle: "pc" }, { tekst: "=" }, { tekst: "x", rolle: "imm" }]} /></li>
        <li>Ulike: <Kjede deler={[{ tekst: "PC", rolle: "pc" }, { tekst: "=" }, { tekst: "PC + 4", rolle: "pc" }]} /></li>
      </Steg>}
      svar={<p>Hvis t3 og t5 er like, hopper programmet til x. Hvis de er ulike, fortsetter programmet med neste instruksjon, altså PC + 4.</p>}
      merk={<p className="t4160-merk">Sensorveiledningen: instruksjonssettet var ikke gitt i oppgaven. Det fikk ingen konsekvens for uttelling.</p>}
    />
  );
}

// ---- D22 oppgave 1: byterekkefølge, adresserom og dekoder. ----

export function EksamenD22Endian() {
  const bytes = ["BA", "DD", "F0", "0D"];
  return (
    <Eksamen
      kilde="D22 oppgave 1 (12 poeng, del 1)"
      tittel="Byterekkefølge i minnet"
      sporsmal={"Anta at integeren 0xBADDF00D er lagret i et byte-adressert lager (minne) i big-endian format. Integeren blir så lest ut av en \"little-endian\" prosessor og brukt i et program-- hvilken verdi har integeren?"}
      gitt={["0xBADDF00D lagret big-endian", "Byteadresserbart minne", "Prosessoren er little-endian"]}
      kunne={["Forskjellen på big-endian og little-endian", "Å sette byte sammen i riktig rekkefølge"]}
      steg={<Steg>
        <li>
          Big-endian: den mest signifikante byten ligger på lavest adresse.
          <div className="t4160-bytes" role="img" aria-label="Bytene BA, DD, F0, 0D på adressene i til i+3">
            {bytes.map((b, n) => (
              <div key={n} className="t4160-byte">
                <span className="t4160-byte-adr">i+{n}</span>
                <span className="t4160-byte-verdi" style={brikkeStil("minne")}>{b}</span>
              </div>
            ))}
          </div>
        </li>
        <li>
          Little-endian: prosessoren leser byten på lavest adresse som den minst signifikante.
          <div className="t4160-bytes">
            {[...bytes].reverse().map((b, n) => (
              <div key={n} className="t4160-byte">
                <span className="t4160-byte-adr">{n === 0 ? "mest" : n === 3 ? "minst" : ""}</span>
                <span className="t4160-byte-verdi" style={brikkeStil("minne")}>{b}</span>
              </div>
            ))}
          </div>
        </li>
        <li>Verdien: <strong>0x0DF0DDBA</strong></li>
      </Steg>}
      svar={<p>0x0DF0DDBA.</p>}
    />
  );
}

export function EksamenD22AdressebussOrd() {
  return (
    <Eksamen
      kilde="D22 oppgave 1 (del 2)"
      tittel="Ord i en 20 bits adressebuss"
      sporsmal="Hvor mange ord kan du adressere med en 20 bits adressebuss?"
      gitt={["20 bits adressebuss"]}
      kunne={["To-potenser: 20 bit gir 2^20 adresser"]}
      steg={<Steg>
        <li>20 bit gir <Kjede deler={[{ tekst: "2^20", rolle: "minne" }, { tekst: "=" }, { tekst: "1 048 576 adresser" }]} /></li>
      </Steg>}
      svar={<p>2^20 = 1 048 576.</p>}
      merk={<p className="t4160-merk">Sensorveiledningen godtar 2**20 og 1048576.</p>}
    />
  );
}

// ---- K26, D25, K25 og D24: instruksjoner som skal kodes. Tabellen i oppgaven gir opcode og funct. ----

export function EksamenK26Sub() {
  const k = koding("sub x2, x29, x17");
  const { forklaring: f29, bin: b29 } = binaerForklaring(29, 5);
  const { forklaring: f17, bin: b17 } = binaerForklaring(17, 5);
  const { forklaring: f2, bin: b2 } = binaerForklaring(2, 5);
  return (
    <Eksamen
      kilde="K26 oppgave 1.1 (6 poeng)"
      tittel="Maskinkode for sub"
      sporsmal="Angi maskinkode for instruksjonen sub x2, x29, x17. Oppgi verdiene i binær med rett antall bit."
      gitt={["Tabellen med opcode, funct3 og funct7 for hver instruksjon"]}
      paaKortet={["sub er format R.", "Bit-diagrammet for R-format: rs1 på bit 19–15, rs2 på bit 24–20, rd på bit 11–7."]}
      kunne={["Gjøre registernumre om til 5 bit", "Sette feltene i riktig rekkefølge"]}
      steg={<Steg>
        <li>Registrene: x29 = {f29} → <code>{b29}</code> (rs1). x17 = {f17} → <code>{b17}</code> (rs2). x2 = {f2} → <code>{b2}</code> (rd).</li>
        <li>Opcode 0110011 og funct3 000 er tabellens verdier. Funct7 i tabellen er 0110000.</li>
        <li>Sett sammen: <Kjede deler={[{ tekst: "funct7", rolle: "funct7" }, { tekst: "rs2", rolle: "rs2" }, { tekst: "rs1", rolle: "rs1" }, { tekst: "funct3", rolle: "funct3" }, { tekst: "rd", rolle: "rd" }, { tekst: "opcode", rolle: "opcode" }]} /></li>
        <li>Med funct7 fra RISC-V-standarden (0100000): <BitRad felt={k.felt} /></li>
      </Steg>}
      svar={<>
        <p>Etter tabellen i oppgaven: opcode 0110011, rs1 11101, rs2 10001, rd 00010, funct3 000, funct7 0110000.</p>
        <p>Etter RISC-V-standarden: funct7 0100000, heks {k.hex}.</p>
        <p>{SUB_MERKNAD}</p>
      </>}
    />
  );
}

// Oppgaver der tabellene i oppgaven gir opcode og funct. Felt og heks vises med koding, slik at du kan kontrollere svaret.
function KodeOppgave({ kilde, tittel, sporsmal, linjer, gitt, kunne, merk, paaKortet }: { kilde: string; tittel: string; sporsmal: string | string[]; linjer: string[]; gitt: string[]; kunne: string[]; merk?: ReactNode; paaKortet?: string[] }) {
  return (
    <Eksamen
      kilde={kilde}
      tittel={tittel}
      sporsmal={sporsmal}
      gitt={gitt}
      paaKortet={paaKortet ?? ["formatet for hver instruksjon, og bitposisjonene for hvert felt."]}
      kunne={kunne}
      steg={<Steg>
        {linjer.map((l, n) => <li key={n}><Koding linje={l} /></li>)}
      </Steg>}
      svar={<ul>{linjer.map((l, n) => <li key={n}><code>{l}</code>: {koding(l).hex}</li>)}</ul>}
      merk={merk}
    />
  );
}

export function EksamenK26Hex() {
  const d = dekod("0xFF6A0293");
  return (
    <Eksamen
      kilde="K26 oppgave 1.2 (7 poeng) og 1.3 (8 poeng)"
      tittel="Instruksjonen 0xFF6A0293"
      sporsmal={[
        "Angi maskinkode for instruksjonen 0xFF6A0293. Oppgi verdiene i binær med rett antall bit. Hvis det er felt som ikke brukes, angir du strengen \"IB\". Vi gir 1 poeng for hvert riktige svar. Feil svar/ubesvart gir 0 poeng.",
        "Forklar hvordan du kom frem til svaret i oppgave 1.2. Angi instruksjonen i assembly.",
      ]}
      gitt={["Maskinkoden 0xFF6A0293", "Tabellen med opcode og funct3 for instruksjonene"]}
      paaKortet={["Bit-diagrammet for I-format: imm på bit 31–20, rs1 på bit 19–15, rd på bit 11–7."]}
      kunne={["Gjøre heks om til binær", "Lese feltene fra bit 6–0 og oppover", "Gjøre et 12-bit tall med fortegn om til desimal"]}
      steg={<Steg>
        <li>Binær: <code>1111 1111 0110 1010 0000 0010 1001 0011</code></li>
        <li>Bit 6–0 = <code>0010011</code>. Det er I-type aritmetikk, og funct3 velger operasjonen.</li>
        <li>Bit 14–12 = <code>000</code> → funct3 for addi.</li>
        <li>Bit 19–15 = <code>10100</code> → x20. Bit 11–7 = <code>00101</code> → x5.</li>
        <li>Bit 31–20 = <code>111111110110</code>: bit 31 er 1, så tallet er negativt. Binærtallet er 4086, og 4086 = 4096 − 10. Konstanten er <strong>−10</strong>.</li>
        <li>Assembly: <KodeLinje linje={d.asm} /></li>
      </Steg>}
      svar={<>
        <p>opcode 0010011, rs1 10100, rs2 IB, rd 00101, imm 111111110110 (−10), funct3 000, funct7 IB. I-format har ingen rs2- eller funct7-felt, så de angis med «IB».</p>
        <p>Assembly: <code>{d.asm}</code>.</p>
      </>}
    />
  );
}

export function EksamenD25() {
  return (
    <KodeOppgave
      kilde="D25 oppgave 1 (slt, andi og sw; 16 poeng)"
      tittel="Maskinkode: slt, andi og sw"
      sporsmal={[
        "Angi maskinkode for instruksjonen slt x10, x15, x20:",
        "Angi maskinkode for instruksjonen andi x5, x4, 0x7fb:",
        "Angi maskinkode for instruksjonen sw x30, -16(x14):",
      ]}
      linjer={["slt x10, x15, x20", "andi x5, x4, 0x7fb", "sw x30, -16(x14)"]}
      gitt={["Tabellen med opcode, funct3 og funct7", "Konstantene 0x7fb og −16"]}
      kunne={["Gjøre konstanten om til binær med riktig antall bit", "Dele imm i S-format: imm[11:5] og imm[4:0]"]}
    />
  );
}

export function EksamenK25() {
  return (
    <KodeOppgave
      kilde="K25 oppgave 1.1 til 1.3 (xor, lw og sw)"
      tittel="Maskinkode: xor, lw og sw"
      sporsmal={[
        "Angi maskinkode for xor x7, x3, x2.",
        "Angi maskinkode for lw x8, 12(x10)",
        "Angi maskinkode for sw x15, 32(x11).",
      ]}
      linjer={["xor x7, x3, x2", "lw x8, 12(x10)", "sw x15, 32(x11)"]}
      gitt={["Tabellen med opcode, funct3 og funct7"]}
      kunne={["Velge riktig format for hver instruksjon", "Dele imm i S-format"]}
    />
  );
}

// ---- D24 oppgave 1: hva feltene betyr, koding og adresse. Figuren med R- og I-format står i oppgaven. ----

export function EksamenD24Felt() {
  return (
    <Eksamen
      kilde="D24 oppgave 1.1 (6 poeng)"
      tittel="Hva hvert felt forteller"
      sporsmal="Figuren viser strukturen til instruksjonsformatene R og I i RISC-V. Hvilken informasjon gir hvert av feltene til datamaskinen?"
      gitt={["Figuren med formatene R og I"]}
      paaKortet={["Bit-diagrammet for R og I: hvilke bit hvert felt står på."]}
      kunne={["Hva opcode, funct3, funct7, rs1, rs2, rd og imm betyr"]}
      steg={<Steg>
        <li><span className="t4160-chip" style={brikkeStil("opcode")}>opcode</span> er operasjonskoden på 7 bit. Den forteller hvilken operasjon som skal utføres.</li>
        <li><span className="t4160-chip" style={brikkeStil("funct3")}>funct3</span> og <span className="t4160-chip" style={brikkeStil("funct7")}>funct7</span> velger variant innen operasjonen.</li>
        <li><span className="t4160-chip" style={brikkeStil("rs1")}>rs1</span> og <span className="t4160-chip" style={brikkeStil("rs2")}>rs2</span> er registernummeret til første og andre operand.</li>
        <li><span className="t4160-chip" style={brikkeStil("rd")}>rd</span> er registernummeret til destinasjonen, der resultatet skrives.</li>
        <li><span className="t4160-chip" style={brikkeStil("imm")}>imm</span> er konstanten. I addi legges den direkte til et register.</li>
      </Steg>}
      svar={<p>opcode: operasjonen. funct3 og funct7: variant. rs1 og rs2: operandene. rd: resultatet. imm: konstanten.</p>}
    />
  );
}

export function EksamenD24Koding() {
  const addi = koding("addi x5, x4, -5");
  const b2 = binaerForklaring(2, 5);
  const b3 = binaerForklaring(3, 5);
  const b1 = binaerForklaring(1, 5);
  const b4 = binaerForklaring(4, 5);
  const b5 = binaerForklaring(5, 5);
  const b6 = binaerForklaring(6, 5);
  const b7 = binaerForklaring(7, 5);
  const b8 = binaerForklaring(8, 12);
  return (
    <Eksamen
      kilde="D24 oppgave 1.2 (9 poeng, 1 poeng per riktig felt)"
      tittel="Feltverdiene i binær"
      sporsmal={[
        "Hva blir feltverdiene under i binær for instruksjonen add x1, x2, x3? (3p)",
        "Hva blir feltverdiene under i binær for instruksjonen addi x5, x4, -5? (3p)",
        "Hva blir feltverdiene under i binær for instruksjonen lw x7, 8(x6)? (3p)",
      ]}
      gitt={["Figuren med formatene R og I"]}
      paaKortet={["Bitposisjonene for rs1, rd og imm i R- og I-format."]}
      kunne={["Gjøre registernummer om til 5 bit", "Negative konstanter i 12 bit med to's komplement"]}
      steg={<Steg>
        <li>
          <strong>add x1, x2, x3</strong>. rs1: x2 = {b2.forklaring} → <code>{b2.bin}</code>. rs2: x3 = {b3.forklaring} → <code>{b3.bin}</code>. rd: x1 = {b1.forklaring} → <code>{b1.bin}</code>.
        </li>
        <li>
          <strong>addi x5, x4, -5</strong>. rs1: x4 = {b4.forklaring} → <code>{b4.bin}</code>. rd: x5 = {b5.forklaring} → <code>{b5.bin}</code>.
          Konstanten −5 i 12 bit: 5 er <code>0000 0000 0101</code>. Snu bitene: <code>1111 1111 1010</code>. Legg til 1: <code>1111 1111 1011</code>, som er −5 i to's komplement.
          <BitRad felt={addi.felt} />
        </li>
        <li>
          <strong>lw x7, 8(x6)</strong>. rs1: x6 = {b6.forklaring} → <code>{b6.bin}</code>. rd: x7 = {b7.forklaring} → <code>{b7.bin}</code>. Konstanten 8 i 12 bit: <code>{b8.bin}</code>.
        </li>
      </Steg>}
      svar={<ul>
        <li>add x1, x2, x3: rs1 <code>00010</code>, rs2 <code>00011</code>, rd <code>00001</code>.</li>
        <li>addi x5, x4, -5: rs1 <code>00100</code>, rd <code>00101</code>, imm <code>111111111011</code>.</li>
        <li>lw x7, 8(x6): rs1 <code>00110</code>, rd <code>00111</code>, imm <code>000000001000</code>.</li>
      </ul>}
      merk={<p className="t4160-merk">Sensorveiledningen: 1 poeng per riktig felt. Feltene skal oppgis i binær, med riktig antall bit.</p>}
    />
  );
}

export function EksamenD24Adresse() {
  return (
    <Eksamen
      kilde="D24 oppgave 1.3 (2 poeng)"
      tittel="Adressen i lw"
      sporsmal="Hvordan regner lw x7, 8(x6) ut adressen som skal lastes fra minnet?"
      paaKortet={["Lw er format I med syntaksen rd, imm(rs1)."]}
      kunne={["Adresse = verdien i rs1 pluss offsetet"]}
      steg={<Steg>
        <li>Basisadressen er verdien i x6 (rs1). Offsetet er 8 (imm).</li>
        <li><Kjede deler={[{ tekst: "x6", rolle: "rs1" }, { tekst: "+" }, { tekst: "8", rolle: "imm" }, { tekst: "=" }, { tekst: "adressen", rolle: "minne" }]} /></li>
      </Steg>}
      svar={<p>Adressen er verdien i x6 pluss 8. Lw henter ordet som står på den adressen.</p>}
      merk={<p className="t4160-merk">Adressen er ikke 8 alene. Verdien i x6 må legges til.</p>}
    />
  );
}
