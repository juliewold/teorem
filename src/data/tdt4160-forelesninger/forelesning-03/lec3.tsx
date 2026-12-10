import { useState } from "react";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { FargeForklaring, FeltRad, MinneTabell, StakkFigur } from "./lec3-figurer";
import { PROGRAMMER } from "./programmer";
import { FELT_FARGE, SUB_MERKNAD, dekod, kjorEnSteg, koding, linjeForPc, nyMaskin, type Felt, type Format, type Koding, type Maskin } from "./riscv";

// Forelesning 3: instruksjoner 2. Koding og dekoding av RISC-V-instruksjoner, beslutninger og kontrollflyt,
// funksjonskall med stakk, og store konstanter, adressering og oppstart av programmer.

const FORMAT_NAVN: Record<Format, string> = {
  R: "R-type: to kilderegistre og ett destinasjonsregister",
  I: "I-type: konstant, lasting og JALR",
  S: "S-type: lagring i minnet",
  B: "B-type (SB på referansekortet): betinget hopp",
  U: "U-type: 20-bit konstant til de øverste bitene",
  J: "J-type (UJ på referansekortet): hopp med lagring av returadresse",
};

// Gruppér 32 bit i grupper på fire, slik at de er enkle å lese av og å gjøre om til hex.
function gruppert(bin: string): string {
  return bin.replace(/(.{4})(?=.)/g, "$1 ");
}

function feilTekst(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

// Tabellen over bitfeltene, med binærverdi og heltallsverdi for hvert felt.
function FeltTabell({ felt }: { felt: Felt[] }) {
  return (
    <table className="t4160-tabell">
      <thead><tr><th>Felt</th><th>Bit</th><th>Binært</th><th>Heltall (uten fortegn)</th></tr></thead>
      <tbody>
        {felt.map((f, i) => (
          <tr key={i}>
            <td><span className="t4160-farge-prikk" style={{ background: f.farge }} />{f.navn}</td>
            <td>{f.hoy === f.lav ? f.hoy : `${f.hoy}:${f.lav}`}</td>
            <td><code>{f.verdi}</code></td>
            <td>{parseInt(f.verdi, 2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const FORHAND_KODING = [
  "add x9, x20, x21",
  "sub x2, x29, x17",
  "addi x1, x2, 1000",
  "lw x7, 8(x6)",
  "sw x30, -16(x14)",
  "beq x1, x2, +8",
  "lui x1, 0xababa",
  "jal x1, 2048",
];

// Assembly til maskinkode. Feltene vises i farge, og binær og heks vises under.
export function KodingsKalkulator() {
  const [tekst, setTekst] = useState(FORHAND_KODING[0]);
  let k: Koding | null = null;
  let feil: string | null = null;
  try {
    k = koding(tekst);
  } catch (e) {
    feil = feilTekst(e);
  }
  return (
    <div className="t4160-konverter">
      <label>
        Assembly
        <input className="t4160-input" value={tekst} onChange={e => setTekst(e.target.value)} aria-label="Assembly-instruksjon" spellCheck={false} />
      </label>
      <div className="t4160-forhand" role="group" aria-label="Forhåndsvalg">
        {FORHAND_KODING.map(valg => (
          <button key={valg} type="button" onClick={() => setTekst(valg)}>{valg}</button>
        ))}
      </div>
      {feil && <p className="t4160-feil" role="alert">{feil}</p>}
      {k && (
        <>
          <p><strong>{FORMAT_NAVN[k.format]}</strong></p>
          <FeltRad felt={k.felt} tittel={`Bitfelt for ${k.instruksjon.mnemonic}`} />
          <FeltTabell felt={k.felt} />
          <p>Binært: <code>{gruppert(k.bin)}</code></p>
          <p>Heksadesimalt: <code>{k.hex}</code></p>
        </>
      )}
    </div>
  );
}

// Maskinkode til assembly. Du skriver inn et 32-bit ord, og får feltene og instruksjonen tilbake.
export function DekodingsKalkulator() {
  const [tekst, setTekst] = useState("0xFF6A0293");
  let resultat: ReturnType<typeof dekod> | null = null;
  let feil: string | null = null;
  try {
    resultat = dekod(tekst);
  } catch (e) {
    feil = feilTekst(e);
  }
  return (
    <div className="t4160-konverter">
      <label>
        Maskinkode (heks eller binær)
        <input className="t4160-input" value={tekst} onChange={e => setTekst(e.target.value)} aria-label="Maskinkode" spellCheck={false} />
      </label>
      <div className="t4160-forhand" role="group" aria-label="Forhåndsvalg">
        {["0x015A04B3", "0x403100B3", "0xFF6A0293", "0x00208463", "0xABABA0B7"].map(valg => (
          <button key={valg} type="button" onClick={() => setTekst(valg)}>{valg}</button>
        ))}
      </div>
      {feil && <p className="t4160-feil" role="alert">{feil}</p>}
      {resultat && (
        <>
          <p><strong>{resultat.asm}</strong> ({FORMAT_NAVN[resultat.format]})</p>
          <FeltRad felt={resultat.felt} tittel="Bitfelt for den dekodede instruksjonen" />
          <FeltTabell felt={resultat.felt} />
        </>
      )}
    </div>
  );
}

// Stegvis kjøring. Den aktive linjen og registeret som endres, vises i de samme fargene som bitfeltene.
export function StegKjoring() {
  const [programId, setProgramId] = useState(PROGRAMMER[0].id);
  const program = PROGRAMMER.find(p => p.id === programId) ?? PROGRAMMER[0];
  const [historikk, setHistorikk] = useState<Maskin[]>([nyMaskin(0)]);
  const maskin = historikk[historikk.length - 1];
  const forrige = historikk.length > 1 ? historikk[historikk.length - 2] : null;
  const linje = linjeForPc(program.linjer, maskin.pc);
  const ferdig = linje === undefined;
  const aktivKoding = linje !== undefined ? koding(linje) : null;

  function byttProgram(id: string) {
    setProgramId(id);
    setHistorikk([nyMaskin(0)]);
  }

  function neste() {
    if (linje === undefined) return;
    setHistorikk(h => [...h, kjorEnSteg(h[h.length - 1], linje)]);
  }

  function angre() {
    setHistorikk(h => (h.length > 1 ? h.slice(0, -1) : h));
  }

  const endredeRegistre = maskin.regs.map((v, n) => (forrige && forrige.regs[n] !== v ? n : -1)).filter(n => n >= 0);
  const minneRader = Object.keys(maskin.minne).map(Number).sort((a, b) => a - b);

  return (
    <div className="t4160-konverter">
      <div className="t4160-forhand" role="group" aria-label="Velg program">
        {PROGRAMMER.map(p => (
          <button key={p.id} type="button" aria-pressed={p.id === program.id} onClick={() => byttProgram(p.id)}>{p.tittel}</button>
        ))}
      </div>
      <p>{program.forklaring}</p>

      <table className="t4160-tabell">
        <thead><tr><th>Adresse (PC)</th><th>Assembly</th><th>Maskinkode</th></tr></thead>
        <tbody>
          {program.linjer.map((l, n) => {
            const adresse = n * 4;
            const hex = koding(l).hex;
            return (
              <tr key={n} className={adresse === maskin.pc ? "is-aktiv" : undefined}>
                <td>{adresse}</td>
                <td><code>{l}</code></td>
                <td><code>{hex}</code></td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {aktivKoding && (
        <>
          <p>Neste instruksjon bruker disse bitfeltene:</p>
          <FeltRad felt={aktivKoding.felt} tittel="Bitfelt for neste instruksjon" />
        </>
      )}

      <p>
        <strong>PC = {maskin.pc}</strong>{ferdig ? " (programmet er ferdig: PC peker utenfor programmet)" : ""}.
        {maskin.sisteEndring ? ` Sist endret: ${maskin.sisteEndring.tekst}.` : " Ingen endringer ennå."}
      </p>

      <div className="t4160-forhand" role="group" aria-label="Kjøring">
        <button type="button" onClick={neste} disabled={ferdig}>Neste steg</button>
        <button type="button" onClick={angre} disabled={historikk.length <= 1}>Angre</button>
        <button type="button" onClick={() => setHistorikk([nyMaskin(0)])}>Start på nytt</button>
      </div>

      <h4>Registre</h4>
      <div className="t4160-regnett" role="table" aria-label="Registre x0 til x31">
        {maskin.regs.map((v, n) => (
          <div key={n} className={`t4160-regcelle${endredeRegistre.includes(n) ? " is-endret" : ""}`} style={endredeRegistre.includes(n) ? { background: FELT_FARGE.rd } : undefined}>
            <span>x{n}</span>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <p className="t4160-merk">Et register som endres i siste steg, får fargen for rd. Verdiene vises med fortegn (2’s komplement).</p>

      <h4>Minne</h4>
      {minneRader.length === 0 ? <p>Ingen minneendringer ennå.</p> : <MinneTabell minne={maskin.minne} rader={minneRader} />}
    </div>
  );
}

// ---- Tema 2.1: koding og formater ----

export function Tema31() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">En instruksjon er et 32-bit tall. Maskinen tolker bitene etter et format, og formatet avgjør hvor opcode, registrene og konstanten ligger.</p>

      <h3>Hva du må kunne til eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
        <tbody>
          <tr><td>Oversette fra assembly til maskinkode, og omvendt</td><td><KunnskapsTag type="maa" /></td><td>Du må gjøre det uten hjelp, ved hjelp av bitfeltene.</td></tr>
          <tr><td>Formatene R, I, S og U, og hvilke felt de har</td><td><KunnskapsTag type="maa" /></td><td>Feltene står på referansekortet, men du må vite hvilke som finnes.</td></tr>
          <tr><td>Opcode, funct3 og funct7 for en instruksjon</td><td><KunnskapsTag type="slaa" /></td><td>Verdiene står i tabellen i oppgaven. Du må vite hvor de er.</td></tr>
          <tr><td>Designprinsipp 3: gode løsninger krever gode kompromisser</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne forklare det med et eksempel.</td></tr>
          <tr><td>Hvordan instruksjoner lagres i minnet</td><td><KunnskapsTag type="grunn" /></td><td>Det er grunnlaget for kontrollflyt og hopp.</td></tr>
        </tbody>
      </table>

      <h3>Enkel forklaring fra grunnen</h3>
      <p>En instruksjon har et fast format. Det betyr at opcode alltid står på samme sted, og at feltene som betyr det samme, ligger på samme bit der det er mulig. Det gjør dekodingen enkel: maskinen leser opcode først, og finner formatet og de andre feltene derfra.</p>
      <ul>
        <li><strong>Opcode</strong> (bit 6–0) velger gruppen av instruksjoner.</li>
        <li><strong>funct3</strong> og <strong>funct7</strong> velger varianten innen gruppen, for eksempel add og sub.</li>
        <li><strong>rd</strong>, <strong>rs1</strong> og <strong>rs2</strong> er registernumrene, 5 bit hver. Det gir 32 registre.</li>
        <li><strong>imm</strong> er konstanten eller offsetet. Den er i 2’s komplement, så den kan være både positiv og negativ.</li>
      </ul>
      <p>Designprinsipp 3 forklarer hvorfor formatene ikke er like for alt. R-type har ikke plass til en konstant, men konstanter er vanlige. Løsningen er flere formater, som er så like som mulig. Da blir dekodingen enkel, uten at det blir for mange instruksjoner for å uttrykke et program.</p>

      <h3>Visuelt og interaktivt</h3>
      <p>Fargene er de samme i hele forelesningen. Samme felt har samme farge i alle figurene.</p>
      <FargeForklaring />
      <Figur tekst="Formatene for R-, I- og S-type. Feltene som betyr det samme, ligger på samme bit der det er mulig.">
        <FeltRad felt={koding("add x9, x20, x21").felt} tittel="R-type" />
        <FeltRad felt={koding("addi x1, x2, 1000").felt} tittel="I-type" />
        <FeltRad felt={koding("sw x1, 1000(x2)").felt} tittel="S-type" />
      </Figur>
      <h4>Assembly til maskinkode</h4>
      <KodingsKalkulator />
      <h4>Maskinkode til assembly</h4>
      <DekodingsKalkulator />

      <h3>Metode steg for steg</h3>
      <Boks tittel="Assembly til maskinkode" variant="tips">
        <ol>
          <li>Finn formatet fra navnet. For eksempel er addi I-type, og sw er S-type.</li>
          <li>Finn opcode, funct3 og funct7 fra tabellen i oppgaven. Hvis en verdi ikke er med, står den i standarden.</li>
          <li>Gjør hvert registernummer om til 5 bit. For eksempel er x21 = 10101.</li>
          <li>Gjør konstanten om til 12 bit i 2’s komplement, eller til riktig antall bit for B-, J- og U-type.</li>
          <li>Sett feltene sammen i rekkefølgen fra referansekortet, fra bit 31 til bit 0.</li>
          <li>Gruppér i fire bit og gjør om til hex. Kontroller at det er 32 bit.</li>
        </ol>
      </Boks>
      <Boks tittel="Maskinkode til assembly" variant="tips">
        <ol>
          <li>Les opcode (bit 6–0). Den gir formatet.</li>
          <li>Les funct3, og funct7 hvis det er R-type. Det gir navnet på instruksjonen.</li>
          <li>Les rd, rs1 og rs2 som tall, og skriv dem som x-registre.</li>
          <li>Les konstanten. Hvis bit 31 er 1, er tallet negativt: inverter og legg til 1.</li>
          <li>Skriv assembly i formen som står i oppgaven.</li>
        </ol>
      </Boks>

      <h3>Eksamensoppgaver og løsningsmetode</h3>
      <Boks tittel="K26 oppgave 1.1: maskinkode for sub x2, x29, x17" variant="eksamen">
        <p>Oppgaven spør etter opcode, rs1, rs2, rd, funct3 og funct7 i binær, med riktig antall bit. Tabellen i oppgaven gir opcode, funct3 og funct7 for hver instruksjon.</p>
        <p>Registernumrene er x29 = 11101, x17 = 10001 og x2 = 00010. Opcode og funct3 er 0110011 og 000.</p>
        <Svar sporsmal="Vis forslag til svar">
          <ul>
            <li>opcode: 0110011</li>
            <li>rs1: 11101, rs2: 10001, rd: 00010</li>
            <li>funct3: 000</li>
            <li>funct7: 0110000 etter tabellen i oppgaven. Etter standarden er den 0100000.</li>
          </ul>
          <p>{SUB_MERKNAD}</p>
        </Svar>
      </Boks>
      <Boks tittel="K26 oppgave 1.2 og 1.3: maskinkode 0xFF6A0293" variant="eksamen">
        <p>Oppgaven gir maskinkoden i hex og spør om feltene i binær. Den skal også forklares i assembly.</p>
        <ol>
          <li>Gjør 0xFF6A0293 om til binær: 1111 1111 0110 1010 0000 0010 1001 0011.</li>
          <li>De siste 7 bitene er 0010011. Det er opcode for I-type som addi.</li>
          <li>Bit 14–12 er 000, altså addi. Bit 11–7 er rd, og bit 19–15 er rs1.</li>
          <li>Bit 31–20 er konstanten: 1111 1111 0110, som er −10 i 2’s komplement.</li>
        </ol>
        <Svar sporsmal="Vis forslag til svar">
          <p>opcode 0010011, rs1 10100, rd 00101, imm 111111110110, funct3 000. Ingen funct7 finnes for I-type, så feltet er IB. Assembly: <code>addi x5, x20, -10</code>.</p>
        </Svar>
      </Boks>
      <Boks tittel="D25 oppgave 1: slt, andi og sw" variant="eksamen">
        <p>Oppgaven ber om maskinkode for tre instruksjoner, med feltene opcode, rs1, rs2, rd, funct3 og funct7. For andi og sw må du gjøre om en konstant til binær.</p>
        <Svar sporsmal="Vis forslag til svar">
          <ul>
            <li><code>slt x10, x15, x20</code>: opcode 0110011, rs1 01111, rs2 10100, rd 01010, funct3 010, funct7 0000000.</li>
            <li><code>andi x5, x4, 0x7fb</code>: 0x7fb er 0111 1111 1011, så imm = 011111111011, rs1 00100, rd 00101, funct3 111, opcode 0010011.</li>
            <li><code>sw x30, -16(x14)</code>: −16 i 12 bit er 1111 1111 0000. Imm[11:5] = 1111111 og imm[4:0] = 10000. rs1 01110, rs2 11110, funct3 010, opcode 0100011.</li>
          </ul>
        </Svar>
      </Boks>
      <Boks tittel="K25 oppgave 1.1 til 1.3: xor, lw og sw" variant="eksamen">
        <p>Tabellen i oppgaven gir funct3 og funct7 for hver instruksjon. Referansekortet gir formatene.</p>
        <Svar sporsmal="Vis forslag til svar">
          <ul>
            <li><code>xor x7, x3, x2</code>: 0x0021C3B3. Feltene er funct7 0000000, rs2 00010, rs1 00011, funct3 100, rd 00111, opcode 0110011.</li>
            <li><code>lw x8, 12(x10)</code>: 0x00C52403. Imm = 000000001100, rs1 01010, funct3 010, rd 01000, opcode 0000011.</li>
            <li><code>sw x15, 32(x11)</code>: 0x02F5A023. Imm[11:5] = 0000001, rs2 01111, rs1 01011, funct3 010, imm[4:0] = 00000, opcode 0100011.</li>
          </ul>
        </Svar>
      </Boks>
      <Boks tittel="D24 oppgave 1.2 og 1.3: add, addi og lw" variant="eksamen">
        <p>Oppgaven spør om feltverdiene for add x1, x2, x3, addi x5, x4, −5 og lw x7, 8(x6), og hvordan lw regner ut adressen.</p>
        <Svar sporsmal="Vis forslag til svar">
          <ul>
            <li><code>add x1, x2, x3</code>: rs1 00010, rs2 00011, rd 00001.</li>
            <li><code>addi x5, x4, -5</code>: rs1 00100, rd 00101, imm 111111111011.</li>
            <li><code>lw x7, 8(x6)</code>: rs1 00110, rd 00111, imm 000000001000.</li>
            <li>Adressen er verdien i x6 pluss 8.</li>
          </ul>
        </Svar>
      </Boks>

      <h3>Prøv selv</h3>
      <Svar sporsmal="Hva er maskinkoden for add x1, x2, x3, i hex?">
        <p><code>0x003100B3</code>. Feltene er 0000000 00011 00010 000 00001 0110011.</p>
      </Svar>
      <Svar sporsmal="Hva er assembly for 0x00500093?">
        <p><code>addi x1, x0, 5</code>. Opcode er 0010011, funct3 er 000, og konstanten er 5.</p>
      </Svar>
      <Svar sporsmal="Hva er imm-feltet for addi x1, x2, −1, i binær?">
        <p>111111111111. Det er −1 i 12 bit i 2’s komplement.</p>
      </Svar>

      <h3>Oppsummering</h3>
      <ul>
        <li>Instruksjonen er et 32-bit tall med fast format, og opcode står alltid på samme sted.</li>
        <li>Formatene R, I, S, B, U og J har ulike felt, og de holdes så like som mulig.</li>
        <li>Assembly oversettes til maskinkode ved hjelp av opcode, funct3, funct7, registernumre og konstanten.</li>
        <li>Konstanter er i 2’s komplement, og bit 31 gir fortegnet.</li>
      </ul>
    </div>
  );
}

// ---- Tema 2.1: beslutninger og kontrollflyt ----

export function Tema32() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Programmer tar beslutninger. Maskinen gjør det ved å endre PC, og PC er adressen til den neste instruksjonen.</p>

      <h3>Hva du må kunne til eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
        <tbody>
          <tr><td>Hvordan beq og bne endrer PC</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne forklare hopp og neste instruksjon.</td></tr>
          <tr><td>Hvordan offsetet i en gren lagres i B-type</td><td><KunnskapsTag type="slaa" /></td><td>Bitfeltet er på referansekortet, men du må kunne bruke det.</td></tr>
          <tr><td>Ubetingede hopp med jal og jalr</td><td><KunnskapsTag type="grunn" /></td><td>Det brukes i funksjonskall i tema 2.3.</td></tr>
        </tbody>
      </table>

      <h3>Enkel forklaring fra grunnen</h3>
      <p>Det finnes to typer beslutninger: betingede og ubetingede. En betinget gren, for eksempel <code>beq x1, x2, merkelapp</code>, sammenlikner to registre. Er de like, hopper programmet til merkelappen. Er de ulike, går det videre til neste instruksjon.</p>
      <p>Neste instruksjon ligger på PC + 4. Et hopp endrer PC til PC + offset. Offsetet er relativt til PC, og det kan være både positivt og negativt. Det gjør at programmet kan flyttes uten å endre hoppene.</p>

      <h3>Visuelt og interaktivt</h3>
      <Figur tekst="Minneutdraget: beq x1, x2, +8 på adresse 8 hopper til adresse 16, og add-instruksjonen på 12 hoppes over.">
        <MinneTabell minne={{ 8: 0x63, 9: 0x84, 10: 0x20, 11: 0x00 }} rader={[8, 9, 10, 11]} />
      </Figur>
      <h4>Stegvis kjøring av programmet med beslutning</h4>
      <StegKjoring />

      <h3>Metode steg for steg</h3>
      <Boks tittel="Finn neste instruksjon etter en gren" variant="tips">
        <ol>
          <li>Finn PC for grenen, for eksempel 8.</li>
          <li>Sammenlikn registrene. Er de like for beq, eller ulike for bne?</li>
          <li>Hvis betingelsen er oppfylt, blir PC = PC + offset. Ellers blir PC = PC + 4.</li>
          <li>Kontroller at PC peker på en instruksjon som finnes i programmet.</li>
        </ol>
      </Boks>

      <h3>Eksamensoppgaver og løsningsmetode</h3>
      <Boks tittel="K25 oppgave 2.5 og D24 oppgave 2.3: beq i enkeltsykelprosessoren" variant="eksamen">
        <p>K25 oppgave 2.5 ber om kontrollsignalene for <code>beq x1, x2, 1024</code>. D24 oppgave 2.3 spør om rollen til PC, ALU, begge adderne og PCSrc for <code>beq x4, x5, -16</code>. Det hører til enkeltsykelprosessoren i forelesning 4.</p>
        <p>Kodingen av offsetet er tema 2.1. For <code>beq x4, x5, -16</code> er maskinkoden 0xFE5208E3. Offsetbitene er imm[12] = 1, imm[10:5] = 111111, imm[4:1] = 1000 og imm[11] = 1.</p>
      </Boks>

      <h3>Prøv selv</h3>
      <Svar sporsmal="Hvor hopper beq x1, x2, +8 til hvis PC er 8 og x1 = x2?">
        <p>Til PC = 8 + 8 = 16.</p>
      </Svar>
      <Svar sporsmal="Hva skjer med PC hvis x1 og x2 er ulike for beq x1, x2, +8 på adresse 8?">
        <p>PC blir 12, altså PC + 4.</p>
      </Svar>

      <h3>Oppsummering</h3>
      <ul>
        <li>Beslutninger er grener og hopp, og de endrer PC.</li>
        <li>Offsetet er relativt til PC, og det kan være både positivt og negativt.</li>
        <li>Neste instruksjon er PC + 4 når det ikke hopper.</li>
      </ul>
    </div>
  );
}

// ---- Tema 2.3: funksjonskall og stakk ----

export function Tema33() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Et funksjonskall må huske hvor det kom fra, og må ta vare på registrene den kallende funksjonen bruker. Stakken er stedet der det gjøres.</p>

      <h3>Hva du må kunne til eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
        <tbody>
          <tr><td>Oppgavene ved et funksjonskall og kallkonvensjonen</td><td><KunnskapsTag type="maa" /></td><td>Du må gjengi de seks stegene og hvilke registre som bevares.</td></tr>
          <tr><td>RISC-V-minnekartet, figur 2.13</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne gjengi og forklare figuren.</td></tr>
          <tr><td>Forskjellen på statiske og dynamiske data</td><td><KunnskapsTag type="grunn" /></td><td>Statisk er bestemt når programmet kompileres, og dynamisk mens det kjører.</td></tr>
        </tbody>
      </table>

      <h3>Enkel forklaring fra grunnen</h3>
      <p>En funksjon må gjøre seks ting: legge parameterne et sted funksjonen kan få tak i dem, overføre kontroll til funksjonen, allokere ressurser, utføre oppgaven, legge returverdien et sted den kallende funksjonen kan finne den, og overføre kontroll tilbake. Overføringen gjøres med jal og jalr. Returadressen lagres i x1 (ra).</p>
      <p>Funksjoner kan kalle andre funksjoner, og da må vi vite hvilke registre som har samme verdi etter returen. Det løses med stakken: fp peker på det første ordet i funksjonens område, og sp peker på det siste.</p>

      <h3>Visuelt og interaktivt</h3>
      <Figur tekst="Stakken for et funksjonskall, etter lysark 27. Det som må huskes, lagres på stakken.">
        <StakkFigur />
      </Figur>
      <h4>Stegvis kjøring av et kall og retur</h4>
      <StegKjoring />

      <h3>Kallkonvensjon</h3>
      <p>For at kompilatorer, bibliotek og annen kode skal kunne samarbeide, må det finnes regler for hvilken tilstand som bevares etter et funksjonskall (lysark 28). Registerne har fysiske navn (x0–x31) og logiske navn som sier hvordan de brukes. Hvilke registre kallet bevarer, står i referansekortet, og det må du bruke når du skriver funksjoner.</p>

      <h3>Metode steg for steg</h3>
      <Boks tittel="Gjør et funksjonskall" variant="tips">
        <ol>
          <li>Legg argumentene i a0–a7 (x10–x17).</li>
          <li>Kall med <code>jal x1, funksjon</code>. Det lagrer returadressen i x1.</li>
          <li>Funksjonen lagrer ra, fp og de lagrede registrene på stakken, og flytter sp.</li>
          <li>Funksjonen gjør oppgaven og legger returverdien i a0.</li>
          <li>Funksjonen henter tilbake ra og fp fra stakken, og returnerer med <code>jalr x0, 0(x1)</code>.</li>
        </ol>
      </Boks>

      <h3>Eksamensoppgaver og løsningsmetode</h3>
      <p>Ingen av oppgavene i K26, D25, K25 eller D24 spør om funksjonskall eller stakk. Læringsutbyttet for T2.3 viser til øvingene 2.30 til 2.32, og praktisk øving 2 i kurset handler om funksjoner i Ripes.</p>

      <h3>Prøv selv</h3>
      <Svar sporsmal="Hvilket register inneholder returadressen etter jal x1, funksjon?">
        <p>x1 (ra). Det er standard for returadressen i RISC-V.</p>
      </Svar>
      <Svar sporsmal="Hvilke registre må en funksjon lagre på stakken hvis den bruker x18?">
        <p>x18 er et lagret register (s2). Funksjonen må lagre det hvis den endrer det, og gjenopprette det før retur.</p>
      </Svar>

      <h3>Oppsummering</h3>
      <ul>
        <li>Et funksjonskall overfører kontroll med jal og jalr, og bruker stakken til å huske det som må huskes.</li>
        <li>fp peker på øverste ord i funksjonens område, og sp på nederste.</li>
        <li>Kallkonvensjonen sier hvilke registre som bevares, og gjør at ulik kode kan brukes sammen.</li>
      </ul>
    </div>
  );
}

// ---- Tema 2.4: tekst, store konstanter, adressering og oppstart ----

export function Tema34() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Ikke alle verdier og adresser får plass i en instruksjon. RISC-V løser det med noen faste teknikker, og programmer blir til kjørbare filer i flere steg.</p>

      <h3>Hva du må kunne til eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
        <tbody>
          <tr><td>Fire adressemoduser i RISC-V</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne forklare dem og gi eksempel.</td></tr>
          <tr><td>Store konstanter med lui og addi</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne sette sammen en 32-bit konstant.</td></tr>
          <tr><td>Stegene fra kildekode til oppstart av et program (figur 2.20)</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne gjengi figuren.</td></tr>
          <tr><td>Tekst som bit og byte</td><td><KunnskapsTag type="grunn" /></td><td>Du må vite hva lbu og lhu gjør.</td></tr>
        </tbody>
      </table>

      <h3>Enkel forklaring fra grunnen</h3>
      <p>Et 32-bit tall kan ikke alltid få plass som konstant i en instruksjon. I I-type er det 12 bit, og i U-type er det 20 bit. Løsningen er å sette sammen flere instruksjoner. Tekst er tall: ASCII bruker 8 bit per bokstav, og Unicode bruker typisk 16 bit. Derfor finnes det egne instruksjoner for byte og halvord, som lbu og lhu.</p>
      <p>Hoppene er ofte til statisk kjente adresser. Da er det mest effektivt å bruke PC-relativ adressering, altså offset fra PC. Det gjør at programmet kan flyttes.</p>

      <h3>Visuelt og interaktivt</h3>
      <Figur tekst="Store konstanter: lui og addi setter sammen 0xABABA789. Tallene er lysark 42.">
        <table className="t4160-tabell t4160-kode">
          <tbody>
            <tr><td><code>lui x1, 0xababa</code></td><td><code>1010 1011 1010 1011 1010 0000 0000 0000</code></td></tr>
            <tr><td><code>addi x1, x1, 0x789</code></td><td><code>0000 0000 0000 0000 0000 0111 1000 1001</code></td></tr>
            <tr><td>Verdien i x1</td><td><code>1010 1011 1010 1011 1010 0111 1000 1001</code></td></tr>
          </tbody>
        </table>
      </Figur>
      <h4>Maskinkode for store konstanter</h4>
      <KodingsKalkulator />

      <h3>Metode steg for steg</h3>
      <Boks tittel="Sett sammen en 32-bit konstant" variant="tips">
        <ol>
          <li>Del konstanten i to: de øverste 20 bitene og de nederste 12 bitene.</li>
          <li>Bruk <code>lui rd, øvre20</code> for de øverste bitene.</li>
          <li>Bruk <code>addi rd, rd, nedre12</code> for de nederste bitene.</li>
          <li>Merk: addi utvider fortegnet av de nederste 12 bitene. Hvis bit 11 er 1, må den øvre delen økes med 1.</li>
        </ol>
      </Boks>
      <Boks tittel="De fire adressemodusene" variant="tips">
        <ol>
          <li><strong>Konstantbasert:</strong> konstanten står i instruksjonen, for eksempel addi.</li>
          <li><strong>Registerbasert:</strong> operandene er registre, for eksempel add.</li>
          <li><strong>Grunnadressebasert:</strong> adressen er et register pluss en konstant, for eksempel lw x7, 8(x6).</li>
          <li><strong>PC-relativ:</strong> adressen er PC pluss en konstant, for eksempel beq og jal.</li>
        </ol>
      </Boks>

      <h3>Oversettelse og oppstart av programmer</h3>
      <p>Kildekoden oversettes av kompilatoren til assembly, og assembleren gjør den om til maskinkode i en objektfil. Pseudoinstruksjoner, som mv og li, byttes ut med ekte instruksjoner. Linkeren setter sammen objektfilene og bibliotekene til en kjørbar fil. Loaderen laster den inn i minnet.</p>
      <p>Ved statisk linking kopieres bibliotekene inn i den kjørbare filen. Det er ineffektivt, fordi biblioteket ikke kan oppdateres uten å lage et nytt program, og fordi de samme funksjonene lastes flere ganger. Dynamisk linking løser det. Loaderen setter opp en tabell med pekere til bibliotekfunksjonene, og første kall laster inn funksjonen. Alle senere kall går direkte via tabellen.</p>

      <h3>Eksamensoppgaver og løsningsmetode</h3>
      <p>Ingen av oppgavene i K26, D25, K25 eller D24 spør om store konstanter, adressemoduser eller oppstart. Læringsutbyttet for T2.4 viser til lysark 41 til 51 og til øvingene 2.22 og 2.34.</p>

      <h3>Prøv selv</h3>
      <Svar sporsmal="Hvilke to instruksjoner setter x5 til 0x12345678?">
        <p><code>lui x5, 0x12345</code> og <code>addi x5, x5, 0x678</code>. Bit 11 i 0x678 er 0, så lui trenger ingen justering.</p>
      </Svar>
      <Svar sporsmal="Hva er forskjellen på statisk og dynamisk linking?">
        <p>Statisk linking kopierer biblioteket inn i den kjørbare filen. Dynamisk linking laster biblioteket ved behov, og programmet bruker en tabell med pekere.</p>
      </Svar>

      <h3>Oppsummering</h3>
      <ul>
        <li>Store konstanter settes sammen med lui og addi.</li>
        <li>RISC-V har fire adressemoduser, og PC-relativ adressering gjør hopp flyttbare.</li>
        <li>Tekst er tall, og byte- og halvordinstruksjoner brukes til bokstaver.</li>
        <li>Programmer går fra kildekode via kompilator, assembler, linker og loader før de kjører.</li>
      </ul>
    </div>
  );
}

// Oversikten for forelesningen: læringsmål, eksamen, pensum, øvinger og referansekortet.
export function OversiktF3() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen fullfører tema 2.1 fra forelesning 2, og dekker funksjonskall, tekst, store konstanter og oppstart av programmer.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 2.1:</strong> oversette mellom assembly og maskinkode, formatene, og hvordan kontrollflyt lagres i minnet. Designprinsipp 3 forklares.</li>
        <li><strong>Tema 2.3:</strong> funksjonskall, kallkonvensjon og statisk og dynamisk data.</li>
        <li><strong>Tema 2.4:</strong> tekst, store konstanter og adressemoduser, og oppstart av programmer.</li>
      </ul>

      <h3>Eksamen og læringsmål</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Eksamensoppgaver (fra læringsutbyttedokumentet)</th></tr></thead>
        <tbody>
          <tr><td>T2.1 Instruksjoner</td><td>K26 oppgave 1, D25 oppgave 1, K25 oppgave 1, D24 oppgave 1.2 og 1.3.</td></tr>
          <tr><td>T2.3 Funksjonskall</td><td>Ingen av de undersøkte oppgavene. Praktiske øvinger 2.30 til 2.32.</td></tr>
          <tr><td>T2.4 Instruksjoner, diverse</td><td>Ingen av de undersøkte oppgavene. Praktiske øvinger 2.22 og 2.34.</td></tr>
        </tbody>
      </table>

      <h3>Pensum og øvinger</h3>
      <p>Læringsutbyttet gir pensum: kapittel 2.1 til 2.7 for tema 2.1, kapittel 2.8 for tema 2.3, og kapittel 2.9 til 2.10 og 2.12 for tema 2.4. Øvingene og forelesningene er pensum.</p>
      <ul>
        <li><strong>Teoretisk øving 2</strong> dekker koding av add, sub, addi, sw, sb og lui, og den viser kontrollord. Øvingene er obligatoriske, så svarene står ikke her.</li>
        <li><strong>Praktisk øving 2</strong> handler om funksjoner i Ripes. Du må ikke endre ra (x1), og funksjonen avsluttes med ret.</li>
        <li><strong>Øvingsforelesning 2</strong> gjennomgår typene instruksjoner: beregning, minne og kontrollflyt. Minne er adressert i word på fire bytes.</li>
      </ul>

      <h3>Referansekortet</h3>
      <p>Referansekortet gir navnene og formatene til instruksjonene, med bitfeltene for R, I, S, SB, U og UJ. Det gir ikke opcode-, funct3- eller funct7-verdiene. De står i tabellen i oppgaven. Standarden for sub er funct7 0100000, og den avviker fra tabellen i K25 og K26.</p>

      <Boks tittel="Sammenheng med andre forelesninger" variant="tips">
        <p>Forelesning 2 setter opp formatene og designprinsippene. Ekstraforelesning 1 viser kombinatorisk logikk, som brukes i forelesning 4 og 5 til datastien og ALU-en. Kodingene og bitfeltene i denne forelesningen brukes igjen når datastien skal bygges.</p>
      </Boks>
    </div>
  );
}
