import { type ReactNode } from "react";
import { Svar } from "../shared/innhold";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { KONTROLLORD, aluKontroll, type Gruppe, type Kontrollord, type Signal } from "./datasti";

// Kontrollenheten: kontrollordet for hver instruksjon (figur 4.22), ALU control (lysark 38), og oppgaver der du identifiserer instruksjonen.
// Verdiene kommer fra datasti.ts, som er testet mot læreboken og lysarkene.

const SIGNALER: Array<keyof Kontrollord> = ["Branch", "MemRead", "MemtoReg", "ALUOp", "MemWrite", "ALUSrc", "RegWrite"];

// Én celle i kontrolltabellen. 1 har rollefargen for kontrollsignaler, 0 er nedtonet, og X er «don't care».
function Verdi({ v }: { v: Signal | string }) {
  if (v === "X") return <span className="t4160-dc" title="Don’t care: verdien brukes ikke">X</span>;
  if (v === 1 || v === "1") return <span className="t4160-chip" style={brikkeStil("opcode")}>1</span>;
  if (v === 0 || v === "0") return <span className="t4160-chip" style={{ background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" }}>0</span>;
  return <span className="t4160-chip">{v}</span>;
}

const GRUPPER: Array<{ gruppe: Gruppe; eksempel: string; opcode: string }> = [
  { gruppe: "R", eksempel: "add, sub, and, or", opcode: "0110011" },
  { gruppe: "lw", eksempel: "lw", opcode: "0000011" },
  { gruppe: "sw", eksempel: "sw", opcode: "0100011" },
  { gruppe: "beq", eksempel: "beq", opcode: "1100011" },
];

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

// Kontrollord for hver gruppe, med signalnavnene som kolonner.
export function KontrollTabell() {
  return (
    <div className="t4160-tabell-rull">
      <table className="t4160-tabell t4160-kontrolltabell">
        <thead>
          <tr>
            <th>Instruksjon</th>
            <th>Opcode</th>
            {SIGNALER.map(s => <th key={s}>{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {GRUPPER.map(g => (
            <tr key={g.gruppe}>
              <td><code>{g.eksempel}</code></td>
              <td><code>{g.opcode}</code></td>
              {SIGNALER.map(s => <td key={s}><Verdi v={KONTROLLORD[g.gruppe][s] as Signal | string} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ALU control: ALUOp og funct-feltene gir operasjonen. Tabellen viser de instruksjonene prosessoren støtter (lysark 38).
const ALU_RADER: Array<{ instr: string; aluOp: "00" | "01" | "10"; funct7?: number; funct3?: number }> = [
  { instr: "lw, sw", aluOp: "00" },
  { instr: "beq", aluOp: "01" },
  { instr: "add", aluOp: "10", funct7: 0b0000000, funct3: 0b000 },
  { instr: "sub", aluOp: "10", funct7: 0b0100000, funct3: 0b000 },
  { instr: "and", aluOp: "10", funct7: 0b0000000, funct3: 0b111 },
  { instr: "or", aluOp: "10", funct7: 0b0000000, funct3: 0b110 },
];

export function AluKontrollTabell() {
  return (
    <div className="t4160-tabell-rull">
      <table className="t4160-tabell">
        <thead>
          <tr>
            <th>Instruksjon</th>
            <th>ALUOp</th>
            <th>funct7</th>
            <th>funct3</th>
            <th>ALU control</th>
            <th>Operasjon</th>
          </tr>
        </thead>
        <tbody>
          {ALU_RADER.map(r => {
            const k = aluKontroll(r.aluOp, r.funct7 ?? 0, r.funct3 ?? 0);
            return (
              <tr key={r.instr}>
                <td><code>{r.instr}</code></td>
                <td><code>{r.aluOp}</code></td>
                <td>{r.funct7 === undefined ? <span className="t4160-dc">X</span> : <code>{r.funct7.toString(2).padStart(7, "0")}</code>}</td>
                <td>{r.funct3 === undefined ? <span className="t4160-dc">X</span> : <code>{r.funct3.toString(2).padStart(3, "0")}</code>}</td>
                <td><code>{k.kode}</code></td>
                <td>{k.operasjon === "add" ? "Addisjon" : k.operasjon === "subtract" ? "Subtraksjon" : k.operasjon === "AND" ? "Logisk og" : "Logisk eller"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// Oppgaver der du får kontrollordet og må finne instruksjonen. Kontrollordet bestemmer typen, men ikke alltid den nøyaktige instruksjonen.
const IDENTIFISER: Array<{ ord: Partial<Kontrollord>; svar: string }> = [
  {
    ord: { RegWrite: 0, ALUSrc: 1, MemWrite: 1, MemRead: 0, ALUOp: "00", Branch: 0 },
    svar: "sw. Den skriver til minnet (MemWrite = 1), og skriver ikke til registerfila (RegWrite = 0). ALUSrc = 1 gir adressen fra imm.",
  },
  {
    ord: { RegWrite: 0, ALUSrc: 0, MemWrite: 0, MemRead: 0, ALUOp: "01", Branch: 1 },
    svar: "beq. Branch = 1 og ALUOp = 01 gir subtraksjon, og Zero avgjør om hoppet tas.",
  },
  {
    ord: { RegWrite: 1, ALUSrc: 1, MemWrite: 0, MemRead: 1, MemtoReg: 1, ALUOp: "00", Branch: 0 },
    svar: "lw. MemRead = 1 og MemtoReg = 1 gir verdien fra minnet til registerfila.",
  },
  {
    ord: { RegWrite: 1, ALUSrc: 0, MemWrite: 0, MemRead: 0, MemtoReg: 0, ALUOp: "10", Branch: 0 },
    svar: "En R-type: add, sub, and eller or. Kontrollordet kan ikke skille dem, for ALUOp = 10 gjør at funct7 og funct3 må leses i tillegg. Det er bare funct-feltene som avgjør hvilken av dem det er.",
  },
];

export function IdentifiserKontrollord() {
  return (
    <div className="t4160-kort-rad">
      {IDENTIFISER.map((o, n) => (
        <div key={n} className="t4160-kort">
          <strong>Kontrollord {n + 1}</strong>
          <div className="t4160-datasti-signaler">
            {Object.entries(o.ord).map(([s, v]) => (
              <span key={s} className="t4160-chip" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                {s} = {String(v)}
              </span>
            ))}
          </div>
          <Svar sporsmal="Hvilken instruksjon?">
            <p>{o.svar}</p>
          </Svar>
        </div>
      ))}
    </div>
  );
}

export function Tema43() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Kontrollenheten leser opcode og setter signalene for hver instruksjon. Signalene er like for alle instruksjoner av samme type, og det er derfor nok med én rad per gruppe.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: kontrollord for en instruksjon</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: identifisere type fra kontrollord</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: ALU control, som oppgitt i oppgaven</span>
      </Mal>

      <h3>1. Kontrollordet for hver instruksjon</h3>
      <KontrollTabell />
      <ul className="t4160-merk-liste">
        <li><strong>lw</strong> leser minne: MemRead = 1. Verdien kommer tilbake til registerfila: MemtoReg = 1.</li>
        <li><strong>sw</strong> skriver til minnet: MemWrite = 1. Ingenting skrives til registerfila, så RegWrite = 0.</li>
        <li><strong>beq</strong> bruker ALUen til å sammenligne: ALUOp = 01 gir subtraksjon. Branch = 1 gjør at Zero kan velge PC + imm.</li>
        <li><span className="t4160-dc">X</span> betyr «don’t care». MemtoReg er X når RegWrite er 0, fordi verdien aldri skrives noe sted.</li>
      </ul>

      <h3>2. ALU control</h3>
      <AluKontrollTabell />
      <p className="t4160-merk">ALUOp-verdiene og operasjonene følger kontrollen i læreboken. Funct-kodene er fra RISC-V-standarden, der sub har funct7 = 0100000. Avviket fra eksamensoppgavene står i tema 4.4.</p>

      <h3>3. Identifiser instruksjonen fra kontrollordet</h3>
      <IdentifiserKontrollord />
    </div>
  );
}
