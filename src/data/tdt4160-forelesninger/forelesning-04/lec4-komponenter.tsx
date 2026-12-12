import { useId, type ReactNode } from "react";
import { rolleFarge } from "../forelesning-03/riscv";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { KOMP } from "./datasti-data";
import { AddSymbol, AluSymbol, DmemSymbol, ImemSymbol, ImmGenSymbol, MuxSymbol, PcSymbol, RegSymbol, type Boks } from "./datasti-symboler";

// Komponentene i datastien, introdusert én om gangen med en liten figur og konkrete verdier.
// Symbolene er de samme som i datastiene i figur 4.19 og 4.21, slik at du kjenner dem igjen når du ser hele datastien.
// Verdiene er fra eksemplet add x3, x1, x2 (x1 = 10, x2 = 20) der det er mulig, slik at du kan følge det videre i datastien.

type Port = { tekst: string; rolle: Rolle };
type Id = "pc" | "add4" | "imem" | "regs" | "immgen" | "amux" | "alu" | "dmem";

// Plasseringen av symbolet i figuren. Innganger står til venstre og utganger til høyre.
const BOKS: Record<Id, Boks> = {
  pc: { x: 128, y: 20, w: 64, h: 110 },
  add4: { x: 118, y: 30, w: 104, h: 90 },
  imem: { x: 118, y: 20, w: 104, h: 110 },
  regs: { x: 108, y: 12, w: 132, h: 126 },
  immgen: { x: 118, y: 32, w: 104, h: 86 },
  amux: { x: 146, y: 14, w: 48, h: 122 },
  alu: { x: 126, y: 22, w: 104, h: 106 },
  dmem: { x: 130, y: 14, w: 110, h: 122 },
};

// Skriften i symbolene er mindre her enn i datastien, fordi figuren er mindre. Registerfila har mer tekst, og er enda mindre.
const U = 0.72;
const SKALA: Partial<Record<Id, number>> = { regs: 0.64 };

function Figur({ id }: { id: Id }) {
  const b = BOKS[id];
  const p = { ...b, aktiv: true, rolle: KOMP[id].rolle, u: SKALA[id] ?? U };
  switch (id) {
    case "pc": return <PcSymbol {...p} />;
    case "add4": return <AddSymbol {...p} />;
    case "imem": return <ImemSymbol {...p} />;
    case "regs": return <RegSymbol {...p} />;
    case "immgen": return <ImmGenSymbol {...p} />;
    case "amux": return <MuxSymbol {...p} topp="0" bunn="1" />;
    case "alu": return <AluSymbol {...p} />;
    case "dmem": return <DmemSymbol {...p} />;
  }
}

// En komponent som symbolet fra datastien, med innganger til venstre og utganger til høyre. Pilene har rollefargen til verdien de bærer.
function Blokk({ id, navn, inn, ut }: { id: Id; navn: string; inn: Port[]; ut: Port[] }) {
  const uid = useId().replace(/:/g, "");
  const b = BOKS[id];
  const topp = b.y + 10;
  const bunn = b.y + b.h - 10;
  const posInn = (i: number) => (inn.length === 1 ? b.y + b.h / 2 : topp + (i * (bunn - topp)) / (inn.length - 1));
  const posUt = (j: number) => (ut.length === 1 ? b.y + b.h / 2 : topp + (j * (bunn - topp)) / (ut.length - 1));
  const ROLLER = [...new Set([...inn, ...ut].map(p => p.rolle))];
  const bokUt = b.x + b.w;

  return (
    <svg viewBox="0 0 340 150" role="img" aria-label={`${navn}: ${[...inn, ...ut].map(p => p.tekst).join(", ")}`} className="t4160-komp-svg">
      <defs>
        {ROLLER.map(r => (
          <marker key={r} id={`pil-${uid}-${r}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge(r) }} />
          </marker>
        ))}
      </defs>

      <Figur id={id} />

      {inn.map((p, i) => {
        const y = posInn(i);
        return (
          <g key={`i${i}`}>
            <path d={`M14 ${y} H${b.x}`} fill="none" stroke={rolleFarge(p.rolle)} strokeWidth={2.4} markerEnd={`url(#pil-${uid}-${p.rolle})`} />
            <text x={18} y={y - 7} style={{ fill: rolleStil(p.rolle).tekst, fontSize: 14, fontWeight: 700 }}>
              <tspan style={{ fill: rolleFarge(p.rolle) }}>{p.tekst}</tspan>
            </text>
          </g>
        );
      })}
      {ut.map((p, j) => {
        const y = posUt(j);
        return (
          <g key={`o${j}`}>
            <path d={`M${bokUt} ${y} H332`} fill="none" stroke={rolleFarge(p.rolle)} strokeWidth={2.4} markerEnd={`url(#pil-${uid}-${p.rolle})`} />
            <text x={bokUt + 6} y={y - 7} style={{ fill: rolleFarge(p.rolle), fontSize: p.tekst.length > 8 ? 12 : 14, fontWeight: 700 }}>{p.tekst}</text>
          </g>
        );
      })}
    </svg>
  );
}

// En liten figur med en kort forklaring. Figuren og teksten er ett kort.
function Kort({ tittel, children, tekst, linje }: { tittel: string; children: ReactNode; tekst: string; linje?: string }) {
  return (
    <figure className="t4160-komp-kort">
      <figcaption><strong>{tittel}</strong> <span>{tekst}</span></figcaption>
      {children}
      {linje && <p style={{ margin: "2px 0 0", color: "var(--muted)", fontSize: 13 }}>{linje}</p>}
    </figure>
  );
}

// Brikken med verdien til en komponent, i rollefarge. Brukes i tekstlinjer.
function Brikke({ tekst, rolle }: { tekst: string; rolle: Rolle }) {
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{tekst}</span>;
}

export function KomponentGalleri() {
  return (
    <div className="t4160-komp-galleri">
      <Kort tittel="PC" tekst="Adressen til instruksjonen som kjøres nå. Den endres hver klokkesykel." linje="programteller">
        <Blokk id="pc" navn="PC" inn={[{ tekst: "neste = 20", rolle: "pc" }]} ut={[{ tekst: "PC = 16", rolle: "pc" }]} />
      </Kort>

      <Kort tittel="Adderer" tekst="Legger to tall sammen. Brukes til PC + 4 og til PC + imm." linje="PC + 4">
        <Blokk id="add4" navn="Add" inn={[{ tekst: "PC = 16", rolle: "pc" }, { tekst: "4", rolle: "imm" }]} ut={[{ tekst: "20", rolle: "pc" }]} />
      </Kort>

      <Kort tittel="Instruksjonsminne" tekst="Gir ordet på adressen PC. Ordet er instruksjonen." linje="32 bit">
        <Blokk id="imem" navn="Instruction memory" inn={[{ tekst: "adr = 16", rolle: "pc" }]} ut={[{ tekst: "0x00208463", rolle: "minne" }]} />
      </Kort>

      <Kort tittel="Registerfil" tekst="To lesinger samtidig, og én skriving. x0 er alltid 0." linje="RegWrite">
        <Blokk
          id="regs"
          navn="Registers"
          inn={[{ tekst: "rs1 = 1", rolle: "rs1" }, { tekst: "rs2 = 2", rolle: "rs2" }, { tekst: "rd = 3", rolle: "rd" }, { tekst: "data = 30", rolle: "rd" }]}
          ut={[{ tekst: "RD1 = 10", rolle: "rs1" }, { tekst: "RD2 = 20", rolle: "rs2" }]}
        />
      </Kort>

      <Kort tittel="Fortegnsutvidelse" tekst="Utvider konstanten fra 12 til 32 bit med samme fortegn." linje="12 bit → 32 bit. −4 gir 0xFFFFFFFC.">
        <Blokk id="immgen" navn="Imm Gen" inn={[{ tekst: "0xFFC", rolle: "imm" }]} ut={[{ tekst: "0xFFFFFFFC", rolle: "imm" }]} />
      </Kort>

      <Kort tittel="Multiplekser" tekst="Velger én av to innganger. To utganger kan ikke kobles til samme ledning." linje="velg = 1 → imm">
        <Blokk
          id="amux"
          navn="M u x"
          inn={[{ tekst: "0: rs2 = 20", rolle: "rs2" }, { tekst: "1: imm = 8", rolle: "imm" }]}
          ut={[{ tekst: "valgt", rolle: "imm" }]}
        />
      </Kort>

      <Kort tittel="ALU" tekst="Regner ut operasjonen gitt av ALU control. Zero blir 1 når resultatet er 0." linje="add">
        <Blokk
          id="alu"
          navn="ALU"
          inn={[{ tekst: "a = 10", rolle: "rs1" }, { tekst: "b = 20", rolle: "rs2" }, { tekst: "kode = 0010", rolle: "funct3" }]}
          ut={[{ tekst: "30", rolle: "rd" }, { tekst: "Zero = 0", rolle: "pc" }]}
        />
      </Kort>

      <Kort tittel="Dataminne" tekst="Leser eller skriver ett ord på adressen fra ALUen." linje="MemWrite = 0">
        <Blokk
          id="dmem"
          navn="Data memory"
          inn={[{ tekst: "adr = 1032", rolle: "minne" }, { tekst: "skriv = 2", rolle: "rs2" }, { tekst: "MemRead = 1", rolle: "opcode" }]}
          ut={[{ tekst: "les = 17", rolle: "minne" }]}
        />
      </Kort>
    </div>
  );
}

// Oppsummering av hvordan komponentene henger sammen, som tekst med brikker. Brikkene har samme farge som i figurene.
export function KomponentKobling() {
  return (
    <ol className="t4160-kjede-vertikal">
      <li><Brikke tekst="PC" rolle="pc" /> peker ut instruksjonen i instruksjonsminnet.</li>
      <li><Brikke tekst="rs1, rs2" rolle="rs1" /> peker ut to registre i registerfila, og verdiene kommer ut på Read data 1 og 2.</li>
      <li><Brikke tekst="imm" rolle="imm" /> er konstanten, utvidet med fortegn.</li>
      <li>Multiplekseren velger mellom rs2 og imm som inngang til ALUen.</li>
      <li>ALUen regner ut, og resultatet går enten til registerfila eller til dataminnet.</li>
    </ol>
  );
}
