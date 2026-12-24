import { rolleStil } from "../shared/farger";
import { signalerIRegister, verdierIRegister, type Instr, type Register, type Steg } from "./lec7-logikk";
import { STEG_ROLLE, mnemonic, stegTilInstruksjon } from "./lec7-oppsett";

// Den fullstendige datastien for den femstegs samlebåndsprosessoren, etter figur 4.43 i læreboken og figuren på
// eksamen (D25 6.1). Med multipleksere, samlebåndsregistre, kontrollsignaler og signalveier.
// Registrene viser instruksjonen som er i steget etter registeret, og kontrollsignalene den bærer videre.
// Forwarding-multipleksere er ikke med. De hører til F8.

const NESTE: Record<Register, Steg> = { "IF/ID": "ID", "ID/EX": "EX", "EX/MEM": "MEM", "MEM/WB": "WB" };

type Boks = { id: string; x: number; y: number; w: number; h: number; steg: Steg; tekst: string[]; rx?: number };
type Ledning = { d: string; steg: Steg };

// Komponentene. Hver komponent får fargen for steget den hører til, og er aktiv når steget har en instruksjon.
const KOMPONENTER: Boks[] = [
  { id: "pcmux", x: 8, y: 262, w: 36, h: 52, steg: "IF", tekst: ["Mux"] },
  { id: "pc", x: 52, y: 270, w: 40, h: 36, steg: "IF", tekst: ["PC"] },
  { id: "add4", x: 52, y: 200, w: 56, h: 28, steg: "IF", tekst: ["Add"] },
  { id: "imem", x: 112, y: 246, w: 96, h: 84, steg: "IF", tekst: ["Instruksjons-", "minne"] },
  { id: "kontroll", x: 258, y: 124, w: 98, h: 34, steg: "ID", tekst: ["Kontroll"], rx: 17 },
  { id: "reg", x: 258, y: 196, w: 106, h: 150, steg: "ID", tekst: ["Registre", "Read register 1", "Read register 2", "Write register", "Write data"] },
  { id: "imm", x: 258, y: 392, w: 66, h: 30, steg: "ID", tekst: ["Imm Gen"] },
  { id: "badd", x: 500, y: 100, w: 56, h: 40, steg: "EX", tekst: ["Add"] },
  { id: "alumux", x: 496, y: 292, w: 34, h: 52, steg: "EX", tekst: ["Mux"] },
  { id: "alu", x: 548, y: 196, w: 64, h: 146, steg: "EX", tekst: ["ALU"] },
  { id: "aluk", x: 524, y: 386, w: 96, h: 28, steg: "EX", tekst: ["ALU-kontroll"], rx: 14 },
  { id: "and", x: 744, y: 124, w: 26, h: 30, steg: "MEM", tekst: ["&"] },
  { id: "dmem", x: 744, y: 230, w: 80, h: 96, steg: "MEM", tekst: ["Data-minne"] },
  { id: "wbmux", x: 936, y: 268, w: 34, h: 76, steg: "WB", tekst: ["Mux"] },
];

// Ledningene. Hver ledning får fargen for steget den hører til. Den ligger i det steget som bruker verdien.
const LEDNINGER: Ledning[] = [
  // IF: PC, instruksjonshenting og PC+4
  { d: "M92 288 H112", steg: "IF" },
  { d: "M208 288 H226", steg: "IF" },
  { d: "M72 270 V228", steg: "IF" },
  { d: "M108 214 H226", steg: "IF" },
  { d: "M52 214 H20 V262", steg: "IF" },
  { d: "M44 288 H52", steg: "IF" },
  // Hoppadressen tilbake til PC, fra EX/MEM og under datastien
  { d: "M678 500 V528 H6 V300 H12", steg: "MEM" },
  // PCSrc, fra AND-porten i MEM og opp over datastien
  { d: "M770 139 H780 V40 H32 V262", steg: "MEM" },
  // ID: instruksjonen deles til kontrollenheten, registrene og Imm Gen
  { d: "M240 141 H258", steg: "ID" },
  { d: "M240 224 H258", steg: "ID" },
  { d: "M240 250 H258", steg: "ID" },
  { d: "M240 407 H258", steg: "ID" },
  { d: "M364 224 H392", steg: "ID" },
  { d: "M364 250 H392", steg: "ID" },
  { d: "M324 407 H392", steg: "ID" },
  { d: "M240 112 H500", steg: "ID" },
  // EX: ALUSrc, ALU, ALU-kontroll og hoppadresse
  { d: "M476 224 H548", steg: "EX" },
  { d: "M476 304 H496", steg: "EX" },
  { d: "M476 332 H496", steg: "EX" },
  { d: "M530 318 H548", steg: "EX" },
  { d: "M476 400 H524", steg: "EX" },
  { d: "M572 386 V342", steg: "EX" },
  { d: "M476 132 H500", steg: "EX" },
  { d: "M556 120 H636", steg: "EX" },
  { d: "M612 220 H636", steg: "EX" },
  { d: "M612 300 H636", steg: "EX" },
  { d: "M476 446 H636", steg: "EX" },
  // MEM: AND-porten, minneadresse og skriving
  { d: "M720 134 H744", steg: "MEM" },
  { d: "M720 146 H744", steg: "MEM" },
  { d: "M720 300 H732 V262 H744", steg: "MEM" },
  { d: "M720 446 H732 V316 H744", steg: "MEM" },
  { d: "M824 278 H840", steg: "MEM" },
  { d: "M720 350 H840", steg: "MEM" },
  // WB: velg mellom minneresultat og ALU-resultat, og skriv tilbake
  { d: "M924 284 H936", steg: "WB" },
  { d: "M924 350 H936 V330", steg: "WB" },
  { d: "M951 344 V560 H250 V330 H258", steg: "WB" },
  { d: "M882 500 V572 H246 V300 H258", steg: "WB" },
];

// Samlebåndsregistrene med innholdet. Bare IF/ID er en smal stolpe, de andre har plass til kontrollsignalene.
const REGISTRE: { navn: Register; x: number; y: number; w: number; h: number }[] = [
  { navn: "ID/EX", x: 392, y: 110, w: 84, h: 390 },
  { navn: "EX/MEM", x: 636, y: 110, w: 84, h: 390 },
  { navn: "MEM/WB", x: 840, y: 110, w: 84, h: 390 },
];

const HODER: { steg: Steg; x: number; tekst: string }[] = [
  { steg: "IF", x: 120, tekst: "IF" },
  { steg: "ID", x: 300, tekst: "ID" },
  { steg: "EX", x: 556, tekst: "EX" },
  { steg: "MEM", x: 784, tekst: "MEM" },
  { steg: "WB", x: 882, tekst: "WB" },
];

export function FigurKomplettDatasti({ program, sykel }: { program: Instr[]; sykel: number }) {
  const pa = stegTilInstruksjon(program, sykel);
  const aktivt = (s: Steg) => pa[s] !== undefined;
  const farge = (s: Steg) => rolleStil(STEG_ROLLE[s]);
  // Instruksjonen som er i et register: den i steget etter registeret.
  const iRegister = (reg: Register) => pa[NESTE[reg]];
  const kontrollFor = (reg: Register) => {
    const i = iRegister(reg);
    if (i === undefined) return [];
    const v = verdierIRegister(program[i].type, reg);
    return signalerIRegister(reg).map(s => ({ navn: s, verdi: String(v[s] ?? "") }));
  };
  const wbVerdi = iRegister("MEM/WB") !== undefined ? verdierIRegister(program[iRegister("MEM/WB")!].type, "MEM/WB").RegWrite : undefined;
  const memVerdi = iRegister("EX/MEM") !== undefined ? verdierIRegister(program[iRegister("EX/MEM")!].type, "EX/MEM") : undefined;

  return (
    <div className="t4160-f7-scroll">
      <svg viewBox="0 0 1000 596" role="img" aria-label={`Den fullstendige datastien ved sykel ${sykel}`} className="t4160-f6-svg t4160-f7-datasti t4160-f7-komplett">
        {HODER.map(h => (
          <text key={h.steg} x={h.x} y={22} textAnchor="middle" style={{ fill: aktivt(h.steg) ? farge(h.steg).side : "var(--muted)", fontSize: 15, fontWeight: 600 }}>{h.tekst}</text>
        ))}

        {LEDNINGER.map((l, n) => {
          const on = aktivt(l.steg);
          return (
            <path key={n} d={l.d} fill="none" strokeWidth={on ? 2.5 : 1.5}
              style={{ stroke: on ? farge(l.steg).c : "var(--muted)", opacity: on ? 1 : 0.5 }} />
          );
        })}

        {KOMPONENTER.map(b => {
          const on = aktivt(b.steg);
          const s = farge(b.steg);
          return (
            <g key={b.id}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.rx ?? 6}
                style={{ fill: on ? s.bg : "var(--surface)", stroke: on ? s.c : "var(--line)", strokeWidth: on ? 2 : 1 }} />
              {b.tekst.map((linje, n) => (
                <text key={n} x={b.x + b.w / 2} y={b.y + b.h / 2 + (n - (b.tekst.length - 1) / 2) * 15 + 4} textAnchor="middle"
                  style={{ fill: on ? s.tekst : "var(--muted)", fontSize: b.tekst.length > 1 || b.tekst[0].length > 8 ? 12 : 13, fontWeight: 600 }}>{linje}</text>
              ))}
            </g>
          );
        })}

        {/* IF/ID er en smal stolpe. Instruksjonen står på tvers av stolpen. */}
        <rect x={226} y={110} width={14} height={390} rx={2}
          style={{ fill: aktivt("ID") ? farge("ID").bg : "var(--surface)", stroke: aktivt("ID") ? farge("ID").c : "var(--muted)", strokeWidth: aktivt("ID") ? 2 : 1 }} />
        <text x={233} y={102} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13, fontWeight: 600 }}>IF/ID</text>
        {iRegister("IF/ID") !== undefined && (
          <text transform="rotate(-90 233 300)" x={233} y={300} textAnchor="middle" style={{ fill: farge("ID").tekst, fontSize: 13, fontWeight: 600 }}>
            {`I${iRegister("IF/ID")! + 1} ${mnemonic(program[iRegister("IF/ID")!])}`}
          </text>
        )}

        {REGISTRE.map(r => {
          const i = iRegister(r.navn);
          const on = i !== undefined;
          const s = farge(NESTE[r.navn]);
          const signaler = kontrollFor(r.navn);
          return (
            <g key={r.navn}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4}
                style={{ fill: on ? s.bg : "var(--surface)", stroke: on ? s.c : "var(--line)", strokeWidth: on ? 2 : 1 }} />
              <text x={r.x + 8} y={r.y + 18} style={{ fill: on ? s.tekst : "var(--fg)", fontSize: 13, fontWeight: 600 }}>{r.navn}</text>
              {on && (
                <text x={r.x + 8} y={r.y + 36} style={{ fill: s.tekst, fontSize: 13, fontWeight: 600 }}>{`I${i! + 1} ${mnemonic(program[i!])}`}</text>
              )}
              {signaler.map((sig, n) => (
                <text key={sig.navn} x={r.x + 8} y={r.y + 58 + n * 16} style={{ fill: s.tekst, fontSize: 13, fontWeight: 600 }}>{`${sig.navn} ${sig.verdi}`}</text>
              ))}
            </g>
          );
        })}

        {/* Registerfila og MemtoReg-multiplekseren viser signalene som er i bruk i sykelen. */}
        {wbVerdi !== undefined && (
          <text x={268} y={334} style={{ fill: farge("ID").side, fontSize: 13, fontWeight: 600 }}>{`RegWrite ${wbVerdi}`}</text>
        )}
        {memVerdi !== undefined && (
          <>
            <text x={752} y={300} style={{ fill: farge("MEM").c, fontSize: 13, fontWeight: 600 }}>{`MemRead ${memVerdi.MemRead}`}</text>
            <text x={752} y={316} style={{ fill: farge("MEM").c, fontSize: 13, fontWeight: 600 }}>{`MemWrite ${memVerdi.MemWrite}`}</text>
          </>
        )}

        <text x={44} y={34} style={{ fill: farge("MEM").side, fontSize: 13, fontWeight: 600 }}>PCSrc</text>
        <text x={14} y={520} style={{ fill: farge("MEM").side, fontSize: 13, fontWeight: 600 }}>Hoppadresse</text>
        <text x={620} y={590} textAnchor="middle" style={{ fill: farge("WB").side, fontSize: 13, fontWeight: 600 }}>Skriv tilbake til registrene</text>
        <text x={330} y={106} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>PC+4</text>
      </svg>
    </div>
  );
}
