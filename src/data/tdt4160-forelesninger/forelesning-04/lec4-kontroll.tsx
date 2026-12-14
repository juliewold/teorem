import { type ReactNode } from "react";
import { Figur, Svar } from "../shared/innhold";
import type { Kontrollord } from "./datasti";
import { FigurAluKontroll, FigurKontrollord } from "./lec4-visuelt";

// Kontrollenheten: kontrollordet for hver instruksjon (figur 4.22), ALU control, og oppgaver der du identifiserer instruksjonen.
// Verdiene kommer fra datasti.ts, som følger figur 4.22 i læreboken.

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

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

export function Tema43() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Kontrollenheten leser opcode og setter signalene. Alle instruksjoner av samme type får samme signaler.
      </p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: kontrollord for en instruksjon</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: identifisere type fra kontrollord</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: ALU control, som oppgitt i oppgaven</span>
      </Mal>

      <h3>1. Kontrollordet for hver type</h3>
      <Figur tekst="Lys = 1, mørk = 0, og stiplet = X (don’t care). Én rad per instruksjonstype.">
        <FigurKontrollord />
      </Figur>
      <ul className="t4160-merk-liste">
        <li><strong>lw</strong> leser minne: MemRead = 1. Verdien kommer tilbake til registerfila: MemtoReg = 1.</li>
        <li><strong>sw</strong> skriver til minnet: MemWrite = 1. Ingenting skrives til registerfila, så RegWrite = 0.</li>
        <li><strong>beq</strong> bruker ALUen til å sammenligne: ALUOp = 01 gir subtraksjon. Branch = 1 gjør at Zero kan velge PC + imm.</li>
      </ul>

      <h3>2. Når kan et signal være X?</h3>
      <p><span className="t4160-dc">X</span> betyr «don’t care»: verdien får ingen betydning for resultatet. Et signal er X når ingen del av datastien bruker det for denne instruksjonen.</p>
      <div className="t4160-kort-rad">
        <div className="t4160-kort">
          <strong>MemtoReg i sw og beq</strong>
          <span>RegWrite = 0, så registerfila skriver ingenting. Multiplekseren som velger MemtoReg, påvirker derfor ingenting, og verdien er X.</span>
        </div>
        <div className="t4160-kort">
          <strong>Hva X ikke betyr</strong>
          <span>Kretsen må ha en verdi på signalet. Det er bare ikke viktig hvilken. Du kan velge 0 eller 1, og resultatet blir det samme.</span>
        </div>
      </div>

      <h3>3. Hvorfor to kontrollenheter</h3>
      <p>Kontrollenheten leser bare opcode (7 bit), så tabellen har 2^7 = 128 rader. ALU control leser ALUOp, funct7 og funct3 (2 + 7 + 3 = 12 bit), så tabellen har 2^12 = 4096 rader. En samlet tabell måtte ta med begge sett med innganger, og ble mye større.</p>

      <h3>4. ALU control</h3>
      <Figur tekst="ALU control: ALUOp og funct-feltene velger operasjonen i ALUen.">
        <FigurAluKontroll />
      </Figur>
      <p className="t4160-merk">ALUOp-verdiene og operasjonene følger kontrollen i læreboken. Funct-kodene er fra RISC-V-standarden, der sub har funct7 = 0100000. Avviket fra eksamensoppgavene står i tema 4.4.</p>

      <h3>5. Identifiser instruksjonen fra kontrollordet</h3>
      <IdentifiserKontrollord />
    </div>
  );
}
