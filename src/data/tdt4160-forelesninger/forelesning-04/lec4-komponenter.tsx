import { useId, type ReactNode } from "react";
import { rolleFarge } from "../forelesning-03/riscv";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";

// Komponentene i datastien, introdusert én om gangen med en liten figur og konkrete verdier.
// Verdiene er fra eksemplet add x3, x1, x2 (x1 = 10, x2 = 20) der det er mulig, slik at du kan følge det videre i datastien.

type Port = { tekst: string; rolle: Rolle };

// En komponent som en boks med innganger til venstre og utganger til høyre. Pilene har rollefargen til verdien de bærer.
function Blokk({ navn, inn, ut, linjer = [], mux = false, velg }: {
  navn: string;
  inn: Port[];
  ut: Port[];
  linjer?: string[];
  mux?: boolean;
  velg?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const topp = 26;
  const bunn = 124;
  const hoyde = bunn - topp;
  const posInn = (i: number) => (inn.length === 1 ? 75 : topp + 14 + (i * (hoyde - 28)) / (inn.length - 1));
  const posUt = (j: number) => (ut.length === 1 ? 75 : topp + 14 + (j * (hoyde - 28)) / (ut.length - 1));
  const ROLLER = [...new Set([...inn, ...ut].map(p => p.rolle))];
  const bokX = 120;
  const bokB = 100;
  const bokUt = bokX + bokB;

  return (
    <svg viewBox="0 0 340 150" role="img" aria-label={`${navn}: ${[...inn, ...ut].map(p => p.tekst).join(", ")}`} className="t4160-komp-svg">
      <defs>
        {ROLLER.map(r => (
          <marker key={r} id={`pil-${uid}-${r}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge(r) }} />
          </marker>
        ))}
      </defs>

      {mux ? (
        <polygon points={`${bokX},${topp + 4} ${bokUt},${topp + 26} ${bokUt},${bunn - 26} ${bokX},${bunn - 4}`} fill="var(--surface)" stroke="var(--muted)" strokeWidth={1.6} />
      ) : (
        <rect x={bokX} y={topp} width={bokB} height={hoyde} rx={8} fill="var(--surface)" stroke="var(--muted)" strokeWidth={1.6} />
      )}
      <text x={bokX + bokB / 2} y={mux ? topp + 46 : topp + 22} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 15, fontWeight: 700 }}>{navn}</text>
      {/* Linjene under tittelen står nederst i boksen, så de ikke ligger på pilene som går gjennom midten */}
      {linjer.map((l, i) => (
        <text key={i} x={bokX + bokB / 2} y={mux ? topp + 64 + i * 17 : bunn - 12 - (linjer.length - 1 - i) * 17} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13 }}>{l}</text>
      ))}
      {velg && <text x={bokX + bokB / 2} y={bunn + 14} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13 }}>{velg}</text>}

      {inn.map((p, i) => {
        const y = posInn(i);
        return (
          <g key={`i${i}`}>
            <path d={`M14 ${y} H${bokX}`} fill="none" stroke={rolleFarge(p.rolle)} strokeWidth={2.4} markerEnd={`url(#pil-${uid}-${p.rolle})`} />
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
function Kort({ tittel, children, tekst }: { tittel: string; children: ReactNode; tekst: string }) {
  return (
    <figure className="t4160-komp-kort">
      <figcaption><strong>{tittel}</strong> <span>{tekst}</span></figcaption>
      {children}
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
      <Kort tittel="PC" tekst="Adressen til instruksjonen som kjøres nå. Den endres hver klokkesykel.">
        <Blokk navn="PC" inn={[{ tekst: "neste = 20", rolle: "pc" }]} ut={[{ tekst: "PC = 16", rolle: "pc" }]} linjer={["programteller"]} />
      </Kort>

      <Kort tittel="Adderer" tekst="Legger to tall sammen. Brukes til PC + 4 og til PC + imm.">
        <Blokk navn="Add" inn={[{ tekst: "PC = 16", rolle: "pc" }, { tekst: "4", rolle: "imm" }]} ut={[{ tekst: "20", rolle: "pc" }]} linjer={["PC + 4"]} />
      </Kort>

      <Kort tittel="Instruksjonsminne" tekst="Gir ordet på adressen PC. Ordet er instruksjonen.">
        <Blokk navn="Instr.-minne" inn={[{ tekst: "adr = 16", rolle: "pc" }]} ut={[{ tekst: "0x00208463", rolle: "minne" }]} linjer={["32 bit"]} />
      </Kort>

      <Kort tittel="Registerfil" tekst="To lesinger samtidig, og én skriving. x0 er alltid 0.">
        <Blokk
          navn="Registerfil"
          inn={[{ tekst: "rs1 = 1", rolle: "rs1" }, { tekst: "rs2 = 2", rolle: "rs2" }, { tekst: "rd = 3", rolle: "rd" }, { tekst: "data = 30", rolle: "rd" }]}
          ut={[{ tekst: "RD1 = 10", rolle: "rs1" }, { tekst: "RD2 = 20", rolle: "rs2" }]}
          linjer={["RegWrite"]}
        />
      </Kort>

      <Kort tittel="Fortegnsutvidelse" tekst="Utvider konstanten fra 12 til 32 bit med samme fortegn.">
        <Blokk navn="Imm Gen" inn={[{ tekst: "0xFFC", rolle: "imm" }]} ut={[{ tekst: "0xFFFFFFFC", rolle: "imm" }]} linjer={["12 bit → 32 bit", "−4"]} />
      </Kort>

      <Kort tittel="Multiplekser" tekst="Velger én av to innganger. To utganger kan ikke kobles til samme ledning.">
        <Blokk
          navn="M u x"
          mux
          inn={[{ tekst: "0: rs2 = 20", rolle: "rs2" }, { tekst: "1: imm = 8", rolle: "imm" }]}
          ut={[{ tekst: "valgt", rolle: "imm" }]}
          velg="velg = 1 → imm"
        />
      </Kort>

      <Kort tittel="ALU" tekst="Regner ut operasjonen gitt av ALU control. Zero blir 1 når resultatet er 0.">
        <Blokk
          navn="ALU"
          inn={[{ tekst: "a = 10", rolle: "rs1" }, { tekst: "b = 20", rolle: "rs2" }, { tekst: "kode = 0010", rolle: "funct3" }]}
          ut={[{ tekst: "30", rolle: "rd" }, { tekst: "Zero = 0", rolle: "pc" }]}
          linjer={["add"]}
        />
      </Kort>

      <Kort tittel="Dataminne" tekst="Leser eller skriver ett ord på adressen fra ALUen.">
        <Blokk
          navn="Dataminne"
          inn={[{ tekst: "adr = 1032", rolle: "minne" }, { tekst: "skriv = 2", rolle: "rs2" }, { tekst: "MemRead = 1", rolle: "opcode" }]}
          ut={[{ tekst: "les = 17", rolle: "minne" }]}
          linjer={["MemWrite = 0"]}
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
