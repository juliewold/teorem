import { brikkeStil } from "../forelesning-03/lec3-farger";
import { INAKTIV_STIL, ROLLE_FOR, ledningFarge, type Rolle } from "../shared/farger";
import { TILSTANDER, TILSTANDSNAVN, bitsFraFelt, type Felt, type Format } from "./lec6-logikk";

// Tegningene i forelesning 6. Fargene følger palettstandarden: fortegn = valg (oransje),
// eksponent = tilstand (gul), fraksjon = verdi (blå). Aktive deler er farget, og resten er nedtonet.

// Chip for ett bit. Et bit som er 1 får rollefargen, og et bit som er 0 blir nedtonet.
function bitStil(bit: string, rolle: Rolle) {
  return bit === "1" ? brikkeStil(rolle) : INAKTIV_STIL;
}

function BitGruppe({ navn, bits, rolle }: { navn: string; bits: string; rolle: Rolle }) {
  return (
    <div className="t4160-f6-gruppe">
      <span className="t4160-f6-navn">{navn}</span>
      <div className="t4160-f6-bitrad">
        {bits.split("").map((b, i) => (
          <span key={i} className="t4160-chip" style={bitStil(b, rolle)} aria-label={`${navn}, bit ${i + 1}, verdi ${b}`}>
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

// Bitfeltet for et flyttall: fortegn, eksponent og fraksjon, med samme farger som i tabellen under.
export function FeltBits({ x, f }: { x: Felt; f: Format }) {
  const streng = bitsFraFelt(x, f).toString(2).padStart(1 + f.eksponentBit + f.fraksjonBit, "0");
  const fortegn = streng.slice(0, 1);
  const eksponent = streng.slice(1, 1 + f.eksponentBit);
  const fraksjon = streng.slice(1 + f.eksponentBit);
  return (
    <div className="t4160-f6-felt" role="group" aria-label={`Bitfelt for ${f.navn}`}>
      <BitGruppe navn="fortegn" bits={fortegn} rolle={ROLLE_FOR.valg} />
      <BitGruppe navn={`eksponent (${f.eksponentBit} bit)`} bits={eksponent} rolle={ROLLE_FOR.tilstand} />
      <BitGruppe navn={`fraksjon (${f.fraksjonBit} bit)`} bits={fraksjon} rolle={ROLLE_FOR.verdi} />
    </div>
  );
}

// ---- Datastien i flersykelprosessoren ----

// Delene i datastien og hvilke kretser som er aktive i hver tilstand. Koordinatene er i SVG-enheter.
const BOKSER = {
  pc: { x: 20, y: 130, w: 60, h: 50, tekst: "PC" },
  minne: { x: 110, y: 80, w: 100, h: 140, tekst: "Minne" },
  ir: { x: 260, y: 30, w: 80, h: 40, tekst: "IR" },
  mdr: { x: 260, y: 220, w: 80, h: 40, tekst: "MDR" },
  registre: { x: 390, y: 80, w: 100, h: 140, tekst: "Registre" },
  a: { x: 530, y: 50, w: 44, h: 36, tekst: "A" },
  b: { x: 530, y: 210, w: 44, h: 36, tekst: "B" },
  alu: { x: 610, y: 110, w: 70, h: 80, tekst: "ALU" },
  aluOut: { x: 610, y: 220, w: 70, h: 36, tekst: "ALUOut" },
} as const;

type Boks = keyof typeof BOKSER;

const LEDNINGER: Record<string, { sti: string; fra: Boks[] }> = {
  "pc-minne": { sti: "M 80 155 L 110 155", fra: ["pc", "minne"] },
  "minne-ir": { sti: "M 210 110 L 260 50", fra: ["minne", "ir"] },
  "ir-reg": { sti: "M 340 50 L 390 90", fra: ["ir", "registre"] },
  "reg-a": { sti: "M 490 110 L 530 75", fra: ["registre", "a"] },
  "reg-b": { sti: "M 490 190 L 530 230", fra: ["registre", "b"] },
  "a-alu": { sti: "M 574 86 L 610 130", fra: ["a", "alu"] },
  "b-alu": { sti: "M 574 228 L 610 170", fra: ["b", "alu"] },
  "alu-aout": { sti: "M 645 190 L 645 220", fra: ["alu", "aluOut"] },
  "aout-reg": { sti: "M 610 238 L 490 180", fra: ["aluOut", "registre"] },
};

// Aktive kretser per tilstand i R-type-løpet. Lysark 46 og læreboken, figur e4.5.2.
const AKTIVE_I_TILSTAND: Record<number, { bokser: Boks[]; ledninger: string[]; tekst: string }> = {
  0: { bokser: ["pc", "minne", "ir", "alu"], ledninger: ["pc-minne", "minne-ir"], tekst: "Hent instruksjon fra minnet til IR. PC + 4 regnes ut i ALU-en." },
  1: { bokser: ["ir", "registre", "a", "b"], ledninger: ["ir-reg", "reg-a", "reg-b"], tekst: "Les de to registrene inn i A og B." },
  6: { bokser: ["a", "b", "alu", "aluOut"], ledninger: ["a-alu", "b-alu", "alu-aout"], tekst: "ALU-en regner ut resultatet, og det lagres i ALUOut." },
  7: { bokser: ["aluOut", "registre"], ledninger: ["aout-reg"], tekst: "Resultatet skrives til målregisteret." },
};

export function FigurDatasti({ tilstand }: { tilstand?: number }) {
  const aktiv = tilstand !== undefined ? AKTIVE_I_TILSTAND[tilstand] : undefined;
  const erAktiv = (k: Boks) => aktiv?.bokser.includes(k) ?? false;
  const boksFarge = (k: Boks) => (erAktiv(k) ? brikkeStil(ROLLE_FOR.tilstand) : INAKTIV_STIL);
  return (
    <svg viewBox="0 0 720 290" role="img" aria-label="Datastien i flersykelprosessoren med PC, minne, IR, MDR, registre, A, B, ALU og ALUOut" className="t4160-f6-svg">
      {Object.entries(LEDNINGER).map(([navn, l]) => (
        <path key={navn} d={l.sti} fill="none" strokeWidth={aktiv?.ledninger.includes(navn) ? 3 : 1.5} stroke={aktiv?.ledninger.includes(navn) ? ledningFarge(true, ROLLE_FOR.tilstand) : "var(--muted)"} />
      ))}
      {(Object.keys(BOKSER) as Boks[]).map(k => {
        const b = BOKSER[k];
        const stil = boksFarge(k);
        return (
          <g key={k}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} style={{ fill: stil.background, stroke: "var(--line)" }} />
            <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 13, fontWeight: 600 }}>{b.tekst}</text>
          </g>
        );
      })}
      <text x={20} y={20} style={{ fill: "var(--muted)", fontSize: 12 }}>Registre og minne deles mellom syklusene, og ALU-en brukes flere ganger.</text>
      {aktiv && <text x={20} y={285} style={{ fill: ledningFarge(true, ROLLE_FOR.tilstand), fontSize: 13 }}>{aktiv.tekst}</text>}
    </svg>
  );
}

// ---- Tilstandsdiagrammet for R-type ----

const TILSTAND_POS: Record<number, { x: number; y: number }> = {
  0: { x: 60, y: 70 },
  1: { x: 190, y: 70 },
  6: { x: 320, y: 70 },
  7: { x: 450, y: 70 },
};

export function FigurTilstander({ tilstand }: { tilstand?: number }) {
  const linjer: [number, number][] = [[0, 1], [1, 6], [6, 7]];
  return (
    <svg viewBox="0 0 540 150" role="img" aria-label="Tilstandsmaskinen for R-type: 0, 1, 6 og 7" className="t4160-f6-svg">
      {linjer.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={TILSTAND_POS[a].x + 26} y1={70} x2={TILSTAND_POS[b].x - 26} y2={70} stroke="var(--muted)" strokeWidth={2} markerEnd="url(#pil)" />
      ))}
      <defs>
        <marker id="pil" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--muted)" />
        </marker>
      </defs>
      {Object.entries(TILSTAND_POS).map(([id, p]) => {
        const n = Number(id);
        const aktiv = n === tilstand;
        return (
          <g key={id}>
            <circle cx={p.x} cy={p.y} r={26} style={aktiv ? { fill: "var(--f3-pc-bg)", stroke: "var(--f3-pc-side)", strokeWidth: 3 } : { fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
            <text x={p.x} y={p.y + 6} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 18, fontWeight: 700 }}>{n}</text>
          </g>
        );
      })}
      <text x={60} y={125} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Hent</text>
      <text x={190} y={125} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Dekod</text>
      <text x={320} y={125} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Utfør</text>
      <text x={450} y={125} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Skriv</text>
      {tilstand !== undefined && TILSTANDER[tilstand] && (
        <text x={270} y={145} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 13, fontWeight: 600 }}>{TILSTANDER[tilstand].navn}</text>
      )}
      {tilstand !== undefined && !TILSTANDER[tilstand] && TILSTANDSNAVN[tilstand] && (
        <text x={270} y={145} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 13, fontWeight: 600 }}>{TILSTANDSNAVN[tilstand]}</text>
      )}
    </svg>
  );
}
