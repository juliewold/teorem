import { type ReactNode } from "react";
import { BitRad, KodeLinje } from "./lec3-figurer";
import { binaerForklaring, dekod, koding, rolleFarge, SUB_MERKNAD } from "./riscv";

// Eksamensoppgavene i forelesning 3. Oppgavene er gjengitt med egne ord og kildehenvisning, og løsningene vises som steg.
// Hver oppgave deler opp informasjonen i tre: hva som er gitt i oppgaven, hva som står på referansekortet, og hva du må kunne selv.

function Kategori({ type, liste }: { type: "gitt" | "ref" | "kunne"; liste: string[] }) {
  if (liste.length === 0) return null;
  const etikett = type === "gitt" ? "Gitt i oppgaven" : type === "ref" ? "Står på referansekortet" : "Må du kunne selv";
  return (
    <div className={`t4160-kat t4160-kat-${type}`}>
      <span className="t4160-kat-navn">{etikett}</span>
      <ul>{liste.map((t, n) => <li key={n}>{t}</li>)}</ul>
    </div>
  );
}

function EksamenBoks({ kilde, sporsmal, gitt = [], ref = [], kunne = [], steg, svar, merk }: {
  kilde: string;
  sporsmal: string;
  gitt?: string[];
  ref?: string[];
  kunne?: string[];
  steg: ReactNode;
  svar: ReactNode;
  merk?: ReactNode;
}) {
  return (
    <section className="t4160-eksamen" aria-label={kilde}>
      <header className="t4160-eksamen-hode">
        <span className="t4160-eksamen-kilde">{kilde}</span>
        <p className="t4160-eksamen-sporsmal">{sporsmal}</p>
      </header>
      <div className="t4160-kat-rad">
        <Kategori type="gitt" liste={gitt} />
        <Kategori type="ref" liste={ref} />
        <Kategori type="kunne" liste={kunne} />
      </div>
      <div className="t4160-eksamen-steg">{steg}</div>
      {merk}
      <details className="t4160-svar t4160-svar-eksamen">
        <summary>Forslag til svar</summary>
        <div className="t4160-svar-innhold">{svar}</div>
      </details>
    </section>
  );
}

// En kjede av fargede brikker. Brikkene har rollefarge, slik at du ser hvor hver verdi kommer fra.
function Kjede({ deler }: { deler: Array<{ tekst: string; rolle?: string }> }) {
  return (
    <div className="t4160-kjede">
      {deler.map((d, n) => (
        <span key={n} className="t4160-kjede-brikke">
          {d.rolle
            ? <span className={`t4160-kjede-boks${d.rolle === "pc" ? " is-lys" : ""}`} style={{ background: rolleFarge(d.rolle) }}>{d.tekst}</span>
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

// ---- K24 oppgave 1: instruksjonene forklart med ord. Instruksjonssettet var ikke oppgitt. ----

export function EksamenK24Add() {
  return (
    <EksamenBoks
      kilde="K24 oppgave 1.1 (5 poeng)"
      sporsmal="Hva gjør instruksjonen add t3, t1, t2?"
      gitt={["Ingen. Instruksjonen er ikke definert i oppgaven."]}
      ref={["add: legg sammen to registre og skriv til et tredje"]}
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
    <EksamenBoks
      kilde="K24 oppgave 1.2 (5 poeng)"
      sporsmal="Hva gjør instruksjonen lw t5, 4(t4)? Verdien i t4 er 0x10000000."
      gitt={["Verdien i t4: 0x10000000"]}
      ref={["lw: offset(rs1). Adressen er rs1 + offset."]}
      kunne={["Skille adresse fra verdi: adressen peker til et sted, verdien står der"]}
      steg={<Steg>
        <li>Adressen er verdien i t4 pluss offset: <Kjede deler={[{ tekst: "t4 = 0x10000000", rolle: "rs1" }, { tekst: "+" }, { tekst: "4", rolle: "imm" }, { tekst: "=" }, { tekst: "0x10000004", rolle: "minne" }]} /></li>
        <li>Minnet er byte-adressert, så ordet ligger på adressene 0x10000004 til 0x10000007.</li>
        <li>Ordet blir lagt i t5: <Kjede deler={[{ tekst: "minne[0x10000004]", rolle: "minne" }, { tekst: "→" }, { tekst: "t5", rolle: "rd" }]} /></li>
      </Steg>}
      svar={<p>Instruksjonen henter et 32-bit ord fra adressen 0x10000004 (t4 + 4) og legger det i t5. Adressen er ikke verdien: adressen peker på minnet, og verdien er det som står der.</p>}
      merk={<p className="t4160-merk">Sensor godtok svar som forklarte forskjellen på adresse og verdi.</p>}
    />
  );
}

export function EksamenK24Beq() {
  return (
    <EksamenBoks
      kilde="K24 oppgave 1.3 (5 poeng)"
      sporsmal="Hva gjør instruksjonen beq t3, t5, x?"
      gitt={["Labelen x er en adresse i programmet"]}
      ref={["beq: hopp hvis rs1 og rs2 er like"]}
      kunne={["Hva PC blir i begge tilfeller: hopp eller PC + 4"]}
      steg={<Steg>
        <li>Sammenlign: <Kjede deler={[{ tekst: "t3", rolle: "rs1" }, { tekst: "=?" }, { tekst: "t5", rolle: "rs2" }]} /></li>
        <li>Like: <Kjede deler={[{ tekst: "PC", rolle: "pc" }, { tekst: "=" }, { tekst: "x", rolle: "imm" }]} /></li>
        <li>Ulike: <Kjede deler={[{ tekst: "PC", rolle: "pc" }, { tekst: "=" }, { tekst: "PC + 4", rolle: "pc" }]} /></li>
      </Steg>}
      svar={<p>Hvis t3 og t5 er like, hopper programmet til x. Hvis de er ulike, fortsetter programmet med neste instruksjon, altså PC + 4.</p>}
      merk={<p className="t4160-merk">Sensorveiledningen: instruksjonssettet var ikke gitt i oppgaven. Det ble ikke trekt poeng for det, men du må kunne beq selv.</p>}
    />
  );
}

// ---- D22 oppgave 1: byterekkefølge, adresserom og dekoder. ----

export function EksamenD22Endian() {
  const bytes = ["BA", "DD", "F0", "0D"];
  return (
    <EksamenBoks
      kilde="D22 oppgave 1 (12 poeng, del 1)"
      sporsmal="Integeren 0xBADDF00D er lagret i minnet i big-endian. En little-endian prosessor leser den. Hvilken verdi får den?"
      gitt={["0xBADDF00D lagret big-endian", "Byteadresserbart minne", "Prosessoren er little-endian"]}
      ref={["Ingen. Rekkefølgen av byte må du vite selv."]}
      kunne={["Forskjellen på big-endian og little-endian", "Å sette byte sammen i riktig rekkefølge"]}
      steg={<Steg>
        <li>
          Big-endian: den mest signifikante byten ligger på lavest adresse.
          <div className="t4160-bytes" role="img" aria-label="Bytene BA, DD, F0, 0D på adressene i til i+3">
            {bytes.map((b, n) => (
              <div key={n} className="t4160-byte">
                <span className="t4160-byte-adr">i+{n}</span>
                <span className="t4160-byte-verdi" style={{ background: rolleFarge("minne") }}>{b}</span>
              </div>
            ))}
          </div>
        </li>
        <li>
          Little-endian: prosessoren leser byten på lavest adresse som den minst signifikante.
          <div className="t4160-bytes">
            {[...bytes].reverse().map((b, n) => (
              <div key={n} className="t4160-byte">
                <span className="t4160-byte-adr">{n === 0 ? "minst" : n === 3 ? "mest" : ""}</span>
                <span className="t4160-byte-verdi" style={{ background: rolleFarge("minne") }}>{b}</span>
              </div>
            ))}
          </div>
        </li>
        <li>Verdien: <strong>0x0DF0DDBA</strong></li>
      </Steg>}
      svar={<p>0x0DF0DDBA. Sensor godtok den verdien med byteene i omvendt rekkefølge.</p>}
    />
  );
}

export function EksamenD22AdressebussOrd() {
  return (
    <EksamenBoks
      kilde="D22 oppgave 1 (del 2)"
      sporsmal="Hvor mange ord kan du adressere med en 20-bit adressebuss?"
      gitt={["20 bit adressebuss"]}
      ref={["Ingen."]}
      kunne={["To-potenser: 20 bit gir 2^20 adresser", "Byteadresserbart minne: et ord er 4 byte"]}
      steg={<Steg>
        <li>20 bit gir <Kjede deler={[{ tekst: "2^20", rolle: "minne" }, { tekst: "=" }, { tekst: "1 048 576 adresser" }]} /></li>
        <li>Minnet er byteadresserbart. Hvert ord er 4 byte, så ett ord er 4 adresser: <Kjede deler={[{ tekst: "2^20 / 4 = 2^18" }, { tekst: "=" }, { tekst: "262 144 ord" }]} /></li>
      </Steg>}
      svar={<>
        <p>Sensorveiledningen oppgir <strong>2^20</strong> (1 048 576) og godtar alle baser. Det er adressene bussen gir.</p>
        <p>Hvis minnet er byteadresserbart og et ord er 4 byte, blir det <strong>2^18 ord</strong>. Begge tallene bør forklares i besvarelsen.</p>
      </>}
      merk={<p className="t4160-merk">Sensorveiledningen og denne forelesningen er ikke helt like her. Forklaringen med byte og ord er den som stemmer med lærebokens minnemodell.</p>}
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
    <EksamenBoks
      kilde="K26 oppgave 1.1 (maskinkode for sub)"
      sporsmal="Angi maskinkoden for sub x2, x29, x17 i binær, med riktig antall bit."
      gitt={["Tabellen med opcode, funct3 og funct7 for hver instruksjon", "Instruksjonsformatene"]}
      ref={["R-formatet og bitposisjonene", "Hvilke felt som er rs1, rs2, rd"]}
      kunne={["Gjøre registernumre om til 5 bit", "Sette feltene i riktig rekkefølge"]}
      steg={<Steg>
        <li>Registrene: x29 = {f29} → <code>{b29}</code> (rs1). x17 = {f17} → <code>{b17}</code> (rs2). x2 = {f2} → <code>{b2}</code> (rd).</li>
        <li>Opcode 0110011 og funct3 000 er tabellens verdier. Funct7 i tabellen er 0110000.</li>
        <li>Sett sammen: <Kjede deler={[{ tekst: "funct7", rolle: "funct7" }, { tekst: "rs2", rolle: "rs2" }, { tekst: "rs1", rolle: "rs1" }, { tekst: "funct3", rolle: "funct3" }, { tekst: "rd", rolle: "rd" }, { tekst: "opcode", rolle: "opcode" }]} /></li>
        <li><BitRad felt={k.felt} /></li>
      </Steg>}
      svar={<>
        <p>opcode 0110011, rs1 11101, rs2 10001, rd 00010, funct3 000, funct7 0110000 etter tabellen. Hex {k.hex}.</p>
        <p>{SUB_MERKNAD}</p>
      </>}
      merk={<p className="t4160-merk">Avviket: tabellen i K26 har funct7 0110000, men standarden har 0100000. Det gir 0x411E8133 i standarden.</p>}
    />
  );
}

// Oppgaver der tabellene i oppgaven gir opcode og funct. Felt og heks vises med koding, slik at du kan kontrollere svaret.
function KodeOppgave({ kilde, sporsmal, linjer, gitt, kunne, merk }: { kilde: string; sporsmal: string; linjer: string[]; gitt: string[]; kunne: string[]; merk?: ReactNode }) {
  return (
    <EksamenBoks
      kilde={kilde}
      sporsmal={sporsmal}
      gitt={gitt}
      ref={["Formatet for hver instruksjon", "Bitposisjonene i feltene"]}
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
    <EksamenBoks
      kilde="K26 oppgave 1.2 og 1.3 (maskinkode i heks)"
      sporsmal="Gitt maskinkoden 0xFF6A0293. Hva er feltene i binær, og hva er instruksjonen?"
      gitt={["Maskinkoden i heks"]}
      ref={["I-formatet og bitposisjonene", "Opcode og funct3 for I-format"]}
      kunne={["Gjøre heks om til binær", "Lese feltene fra bit 6–0 og oppover", "Gjøre et 12-bit tall med fortegn om til desimal"]}
      steg={<Steg>
        <li>Binær: <code>1111 1111 0110 1010 0000 0010 1001 0011</code></li>
        <li>Bit 6–0 = <code>0010011</code> → I-format (opcode for addi).</li>
        <li>Bit 14–12 = <code>000</code> → addi.</li>
        <li>Bit 19–15 = <code>10100</code> → x20. Bit 11–7 = <code>00101</code> → x5.</li>
        <li>Bit 31–20 = <code>111111110110</code>: bit 31 er 1, så tallet er negativt. Binærtallet er 4086, og 4086 = 4096 − 10. Konstanten er <strong>−10</strong>.</li>
        <li>Assembly: <KodeLinje linje={d.asm} /></li>
      </Steg>}
      svar={<p>opcode 0010011, rs1 10100, rd 00101, imm 111111110110 (−10), funct3 000. Assembly: <code>{d.asm}</code>. I-format har ikke funct7, så feltet mangler.</p>}
    />
  );
}

export function EksamenD25() {
  return (
    <KodeOppgave
      kilde="D25 oppgave 1 (slt, andi og sw)"
      sporsmal="Angi maskinkoden for slt x10, x15, x20, andi x5, x4, 0x7fb og sw x30, -16(x14)."
      linjer={["slt x10, x15, x20", "andi x5, x4, 0x7fb", "sw x30, -16(x14)"]}
      gitt={["Tabellen med opcode, funct3 og funct7", "Konstantene 0x7fb og −16"]}
      kunne={["Gjøre konstanten om til binær med riktig antall bit", "Dele opp imm i S-format: imm[11:5] og imm[4:0]"]}
    />
  );
}

export function EksamenK25() {
  return (
    <KodeOppgave
      kilde="K25 oppgave 1.1 til 1.3 (xor, lw og sw)"
      sporsmal="Angi maskinkoden for xor x7, x3, x2, lw x8, 12(x10) og sw x15, 32(x11)."
      linjer={["xor x7, x3, x2", "lw x8, 12(x10)", "sw x15, 32(x11)"]}
      gitt={["Tabellen med opcode, funct3 og funct7"]}
      kunne={["Velge riktig format for hver instruksjon", "Dele imm i S-format"]}
    />
  );
}

export function EksamenD24() {
  return (
    <KodeOppgave
      kilde="D24 oppgave 1.2 og 1.3 (add, addi og lw)"
      sporsmal="Angi feltverdiene for add x1, x2, x3, addi x5, x4, −5 og lw x7, 8(x6). Hvordan regner lw ut adressen?"
      linjer={["add x1, x2, x3", "addi x5, x4, -5", "lw x7, 8(x6)"]}
      gitt={["Tabellen med opcode, funct3 og funct7"]}
      kunne={["Feltene for rs1, rs2, rd og imm", "Adresse = verdien i rs1 + offset"]}
      merk={<p className="t4160-merk">Adressen i lw er verdien i x6 pluss 8. Den er ikke 8 alene.</p>}
    />
  );
}
