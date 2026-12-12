import type { ReactNode } from "react";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import type { Felt } from "../forelesning-03/riscv";
import type { Eksempel, Spor } from "./datasti";

// Introduksjonen over simuleringen: valgt instruksjon, oppgitte verdier, hva instruksjonen betyr, og en kort oppgave.
// Tallene kommer fra samme kjøring som simuleringen, så teksten følger valget av instruksjon.

const tall = (n: number): string => String(n | 0);
// Fortegn foran en konstant, slik at det står som i instruksjonen: x1 − 4 og x4 + 8.
const fortegn = (n: number): string => (n < 0 ? `− ${-n}` : `+ ${n}`);

const OPERASJON: Record<Spor["aluKontroll"]["operasjon"], string> = { add: "+", subtract: "−", AND: "AND", OR: "OR" };

const BETYDNING: Record<string, string> = {
  add: "Legger sammen to registre og skriver summen til et tredje.",
  sub: "Trekker det andre registeret fra det første, og skriver differansen til et tredje.",
  and: "Bitvis AND: et bit blir 1 bare når begge bitene er 1.",
  or: "Bitvis OR: et bit blir 1 når minst ett av bitene er 1.",
  lw: "Henter ett ord fra minnet og legger det i et register.",
  sw: "Skriver verdien i et register til minnet.",
  beq: "Hopper hvis to registre er like. Ellers går programmet videre til neste instruksjon.",
};

// Brikke for en verdi. Valgte verdier har heltrukket kant, og verdier som regnes ut har stiplet kant.
function Brikke({ rolle, beregnet = false, children }: { rolle?: Rolle; beregnet?: boolean; children: ReactNode }) {
  const stil = rolle ? brikkeStil(rolle) : { background: "var(--surface)", color: "var(--fg)", border: "1px solid var(--line)" };
  return <span className="t4160-chip" style={beregnet ? { ...stil, borderStyle: "dashed", fontStyle: "italic" } : stil}>{children}</span>;
}

// Hvilken rolle et register har i instruksjonen, så fargen er den samme som i datastien.
function registerRolle(nr: number, s: Spor): { rolle?: Rolle; merke: string } {
  const f = s.felt;
  const brukerRs2 = s.gruppe === "R" || s.gruppe === "sw" || s.gruppe === "beq";
  const skriverRd = s.gruppe === "R" || s.gruppe === "lw";
  if (nr === f.rs1) return { rolle: "rs1", merke: "leses" };
  if (brukerRs2 && nr === f.rs2) return { rolle: "rs2", merke: "leses" };
  if (skriverRd && nr === f.rd) return { rolle: "rd", merke: "får ny verdi" };
  return { merke: "ikke brukt" };
}

// Instruksjonen med registernavn, for eksempel x3 = x1 + x2.
function oversettelse(s: Spor): string {
  const f = s.felt;
  switch (s.gruppe) {
    case "R": return `x${f.rd} = x${f.rs1} ${OPERASJON[s.aluKontroll.operasjon]} x${f.rs2}`;
    case "lw": return `x${f.rd} = minne[x${f.rs1} ${fortegn(s.imm)}]`;
    case "sw": return `minne[x${f.rs1} ${fortegn(s.imm)}] = x${f.rs2}`;
    case "beq": return `hvis x${f.rs1} = x${f.rs2}: hopp til PC ${fortegn(s.imm)}, ellers PC + 4`;
  }
}

// Kort oppgave: hva vi skal finne ut for denne instruksjonen.
function oppgave(s: Spor): string {
  const f = s.felt;
  switch (s.gruppe) {
    case "R": return `Finn verdien som skrives til x${f.rd}, og neste PC.`;
    case "lw": return `Finn verdien som hentes fra minnet til x${f.rd}, og neste PC.`;
    case "sw": return "Finn adressen og verdien som skrives til minnet, og neste PC.";
    case "beq": return "Finn om hoppet tas, og finn neste PC.";
  }
}

// Bitfeltene som en rad med proporsjonal bredde, så hele instruksjonsformatet får plass uten scrolling.
// Med verdi = true vises også bitverdien i hvert felt.
export function Bitrad({ felt, verdi = false }: { felt: Felt[]; verdi?: boolean }) {
  return (
    <div className="t4160-datasti-intro-bits" role="img" aria-label={"Bitfelt: " + felt.map(f => f.navn).join(", ")}>
      {felt.map((f, i) => {
        const bredde = f.hoy - f.lav + 1;
        const st = rolleStil(f.navn);
        return (
          <div key={i} className="t4160-datasti-intro-bitfelt" style={{ flex: `${bredde} 1 0`, background: f.farge, color: st.tekst, border: `1px solid ${st.c}` }}>
            <span className="t4160-datasti-intro-bitnr">{f.hoy === f.lav ? f.hoy : `${f.hoy}…${f.lav}`}</span>
            <strong>{f.navn}</strong>
            {verdi && <span className="t4160-datasti-intro-bitverdi">{f.verdi}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Figuren for beq: PC + 4 er neste instruksjon når hoppet ikke tas, og PC + imm er målet når det tas.
function BeqFigur({ pc, imm, tatt }: { pc: number; imm: number; tatt: boolean }) {
  const pcStil = rolleStil("pc");
  const immStil = rolleStil("imm");
  const aktiv = (on: boolean) => ({ opacity: on ? 1 : 0.35, strokeWidth: on ? 2.4 : 1.4 });
  return (
    <svg viewBox="0 0 360 132" role="img" aria-label={`PC er ${pc}. Hoppet ikke tatt gir neste PC = ${pc + 4}. Hoppet tatt gir neste PC = ${pc + imm}. Her ${tatt ? "tas" : "tas ikke"} hoppet.`} className="t4160-datasti-intro-beqfigur">
      <rect x={4} y={46} width={96} height={40} rx={6} fill={pcStil.bg} stroke={pcStil.c} strokeWidth={2} />
      <text x={52} y={71} textAnchor="middle" style={{ fill: pcStil.tekst, fontSize: 14, fontWeight: 700 }}>PC = {pc}</text>

      <path d="M100 58 H 170 V 26 H 196" fill="none" stroke="var(--muted)" style={aktiv(!tatt)} markerEnd="url(#pil-beq)" />
      <rect x={200} y={6} width={150} height={40} rx={6} fill="var(--surface)" stroke="var(--muted)" strokeWidth={aktiv(!tatt).strokeWidth} opacity={aktiv(!tatt).opacity} />
      <text x={275} y={24} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>PC + 4 = {pc + 4}</text>
      <text x={275} y={40} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>hoppet tas ikke</text>

      <path d="M100 72 H 170 V 102 H 196" fill="none" stroke={immStil.c} style={aktiv(tatt)} markerEnd="url(#pil-beq)" />
      <rect x={200} y={82} width={150} height={40} rx={6} fill={immStil.bg} stroke={immStil.c} strokeWidth={aktiv(tatt).strokeWidth} opacity={aktiv(tatt).opacity} />
      <text x={275} y={100} textAnchor="middle" style={{ fill: immStil.tekst, fontSize: 13, fontWeight: 700 }}>PC + imm = {pc + imm}</text>
      <text x={275} y={116} textAnchor="middle" style={{ fill: immStil.tekst, fontSize: 12 }}>hoppet tas, imm = {imm}</text>

      <defs>
        <marker id="pil-beq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
        </marker>
      </defs>
    </svg>
  );
}

export function DatastiIntro({ e, spor }: { e: Eksempel; spor: Spor }) {
  const f = spor.felt;
  const registre = Object.keys(e.registre).map(Number).sort((a, b) => a - b);
  const minne = Object.entries(e.minne).map(([adr, v]) => [Number(adr), v] as const).sort((a, b) => a[0] - b[0]);
  const harMinne = spor.gruppe === "lw" || spor.gruppe === "sw";
  const like = spor.rs1Verdi === spor.rs2Verdi;

  return (
    <section className="t4160-datasti-intro" aria-label={`Introduksjon til eksemplet ${e.asm}`}>
      <div className="t4160-datasti-intro-spalter">
      <div className="t4160-datasti-intro-spalte">
        <h4>1 · Gitt</h4>
        <p className="t4160-datasti-intro-linje">Instruksjon: <code>{e.asm}</code></p>
        <div className="t4160-datasti-intro-verdier">
          {registre.map(nr => {
            const r = registerRolle(nr, spor);
            return <Brikke key={nr} rolle={r.rolle}>x{nr} = {tall(e.registre[nr])} <span className="t4160-datasti-intro-fra">({r.merke})</span></Brikke>;
          })}
          <Brikke rolle="pc">PC = {spor.pc}</Brikke>
          {harMinne && minne.map(([adr, v]) => <Brikke key={adr} rolle="minne">minne[{adr}] = {v}</Brikke>)}
        </div>
        <p className="t4160-datasti-intro-linje t4160-datasti-intro-fra">PC er adressen til instruksjonen som kjøres nå.</p>
        <p className="t4160-datasti-intro-linje">Regnes ut underveis:</p>
        <div className="t4160-datasti-intro-verdier">
          <Brikke beregnet>imm</Brikke>
          <Brikke beregnet>ALU-resultat</Brikke>
          <Brikke beregnet>Zero</Brikke>
          <Brikke beregnet>neste PC</Brikke>
        </div>
        <p className="t4160-datasti-intro-linje t4160-datasti-intro-fra">imm er konstanten i instruksjonen. Zero er 1 når ALUens resultat er 0.</p>
      </div>

      <div className="t4160-datasti-intro-spalte">
        <h4>2 · Hva betyr instruksjonen?</h4>
        <p className="t4160-datasti-intro-linje">{BETYDNING[spor.navn]}</p>
        <p className="t4160-datasti-intro-linje">Med registernavn: <code>{oversettelse(spor)}</code></p>
        {spor.gruppe === "beq" && (
          <>
            <p className="t4160-datasti-intro-linje">
              <strong>{like ? "Hoppet tas." : "Hoppet tas ikke."}</strong>{" "}
              {like
                ? `x${f.rs1} = x${f.rs2} (${tall(spor.rs1Verdi)}), så Zero = 1 og neste PC = PC + imm.`
                : `x${f.rs1} ≠ x${f.rs2} (${tall(spor.rs1Verdi)} og ${tall(spor.rs2Verdi)}), så Zero = 0 og neste PC = PC + 4.`}
            </p>
            <BeqFigur pc={spor.pc} imm={spor.imm} tatt={like} />
          </>
        )}

        <h4>3 · Oppgave</h4>
        <p className="t4160-datasti-intro-linje">{oppgave(spor)}</p>
      </div>
      </div>
    </section>
  );
}
