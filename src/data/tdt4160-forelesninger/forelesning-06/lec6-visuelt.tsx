import { brikkeStil } from "../forelesning-03/lec3-farger";
import { INAKTIV_STIL, ROLLE_FOR, ledningFarge, type Rolle } from "../shared/farger";
import { LATENS_PS, TILSTANDER, bitsFraFelt, toyPositive, type Felt, type Format, type ToyFelt } from "./lec6-logikk";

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

// Det forenklede 8-bit-formatet: fortegn (oransje), eksponent uten bias (gul) og fraksjon 0,fff (blå).
export function FeltBits8({ x }: { x: ToyFelt }) {
  const eksponent = x.eksp.toString(2).padStart(4, "0");
  const fraksjon = x.frac.toString(2).padStart(3, "0");
  return (
    <div className="t4160-f6-felt" role="group" aria-label="Bitfelt for det forenklede 8-bit-formatet">
      <BitGruppe navn="fortegn (1 bit)" bits={String(x.s)} rolle={ROLLE_FOR.valg} />
      <BitGruppe navn="eksponent (4 bit, uten bias)" bits={eksponent} rolle={ROLLE_FOR.tilstand} />
      <BitGruppe navn="fraksjon (3 bit, 0,fff)" bits={fraksjon} rolle={ROLLE_FOR.verdi} />
    </div>
  );
}

// Tallinjen for det forenklede formatet. Aksen er logaritmisk (2^k), så hver oktav får like mange punkter.
// Tettheten av punkter viser presisjonen: den er størst nær null og blir mindre for store tall.
export function FigurTallinje({ valgt }: { valgt?: number }) {
  const punkter = toyPositive();
  const bredde = 520;
  const x = (v: number) => 30 + ((Math.log2(v) + 3) / 18) * (bredde - 40);
  const merker = [-3, 0, 5, 10, 15];
  return (
    <svg viewBox={`0 0 ${bredde} 120`} role="img" aria-label="Tallinjen for det forenklede 8-bit-formatet fra 0,125 til 28 672" className="t4160-f6-svg">
      <line x1={30} y1={70} x2={bredde - 10} y2={70} stroke="var(--muted)" strokeWidth={1.5} />
      {merker.map(k => (
        <g key={k}>
          <line x1={x(2 ** k)} y1={64} x2={x(2 ** k)} y2={76} stroke="var(--muted)" strokeWidth={1} />
          <text x={x(2 ** k)} y={92} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>2<tspan dy={-5} fontSize={9}>{k}</tspan></text>
        </g>
      ))}
      {punkter.map(p => {
        const aktiv = valgt !== undefined && p.verdi === valgt;
        return <circle key={p.verdi} cx={x(p.verdi)} cy={70} r={aktiv ? 6 : 3} style={{ fill: ledningFarge(true, aktiv ? ROLLE_FOR.tilstand : ROLLE_FOR.verdi) }} />;
      })}
      <text x={30} y={18} style={{ fill: "var(--muted)", fontSize: 12 }}>Positive verdier, logaritmisk akse. Under 0,0625 rundes tallet ned til null.</text>
    </svg>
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

const LEDNINGER: Record<string, { sti: string }> = {
  "pc-minne": { sti: "M 80 155 L 110 155" },
  "minne-ir": { sti: "M 210 110 L 260 50" },
  "ir-reg": { sti: "M 340 50 L 390 90" },
  "reg-a": { sti: "M 490 110 L 530 75" },
  "reg-b": { sti: "M 490 190 L 530 230" },
  "a-alu": { sti: "M 574 86 L 610 130" },
  "b-alu": { sti: "M 574 228 L 610 170" },
  "alu-aout": { sti: "M 645 190 L 645 220" },
  "aout-reg": { sti: "M 610 238 L 490 180" },
  "alu-pc": { sti: "M 645 110 L 645 14 L 50 14 L 50 130" },
  "aout-minne": { sti: "M 610 256 L 610 272 L 160 272 L 160 220" },
  "aout-pc": { sti: "M 610 256 L 610 288 L 50 288 L 50 180" },
  "minne-mdr": { sti: "M 210 200 L 260 240" },
  "mdr-reg": { sti: "M 340 240 L 420 220" },
  "b-minne": { sti: "M 530 228 L 530 262 L 190 262 L 190 220" },
};

// Aktive kretser per tilstand, for alle ni tilstandene i læreboken (figur e4.5.4 og e4.5.12).
const AKTIVE_I_TILSTAND: Record<number, { bokser: Boks[]; ledninger: string[]; tekst: string }> = {
  0: { bokser: ["pc", "minne", "ir", "alu"], ledninger: ["pc-minne", "minne-ir", "alu-pc"], tekst: "Hent instruksjonen til IR. ALU-en regner PC + 4, og PC oppdateres." },
  1: { bokser: ["ir", "registre", "a", "b"], ledninger: ["ir-reg", "reg-a", "reg-b"], tekst: "Les de to registrene inn i A og B." },
  2: { bokser: ["a", "alu", "aluOut"], ledninger: ["a-alu", "alu-aout"], tekst: "ALU-en regner ut minneadressen: A + offset. Resultatet lagres i ALUOut." },
  3: { bokser: ["aluOut", "minne", "mdr"], ledninger: ["aout-minne", "minne-mdr"], tekst: "Adressen fra ALUOut leses fra minnet, og verdien lagres i MDR." },
  4: { bokser: ["mdr", "registre"], ledninger: ["mdr-reg"], tekst: "Verdien i MDR skrives til målregisteret." },
  5: { bokser: ["aluOut", "minne", "b"], ledninger: ["aout-minne", "b-minne"], tekst: "Adressen fra ALUOut og verdien fra B skrives til minnet." },
  6: { bokser: ["a", "b", "alu", "aluOut"], ledninger: ["a-alu", "b-alu", "alu-aout"], tekst: "ALU-en regner ut resultatet, og det lagres i ALUOut." },
  7: { bokser: ["aluOut", "registre"], ledninger: ["aout-reg"], tekst: "Resultatet skrives til målregisteret." },
  8: { bokser: ["a", "b", "alu", "pc", "aluOut"], ledninger: ["a-alu", "b-alu", "aout-pc"], tekst: "ALU-en sammenligner A og B. Er de like, settes PC til målet i ALUOut." },
};

export function FigurDatasti({ tilstand }: { tilstand?: number }) {
  const aktiv = tilstand !== undefined ? AKTIVE_I_TILSTAND[tilstand] : undefined;
  const erAktiv = (k: Boks) => aktiv?.bokser.includes(k) ?? false;
  const boksFarge = (k: Boks) => (erAktiv(k) ? brikkeStil(ROLLE_FOR.tilstand) : INAKTIV_STIL);
  return (
    <svg viewBox="0 0 720 310" role="img" aria-label="Datastien i flersykelprosessoren med PC, minne, IR, MDR, registre, A, B, ALU og ALUOut" className="t4160-f6-svg">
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
      {aktiv && <text x={20} y={304} style={{ fill: ledningFarge(true, ROLLE_FOR.tilstand), fontSize: 13 }}>{aktiv.tekst}</text>}
    </svg>
  );
}

// ---- Tilstandsdiagrammet ----

// Posisjonene til de ni tilstandene. Pilene følger læreboken (figur e4.5.12), og kantene tilsvarer instruksjonstypene.
const TILSTAND_POS: Record<number, { x: number; y: number }> = {
  0: { x: 40, y: 40 },
  1: { x: 150, y: 40 },
  2: { x: 90, y: 130 },
  6: { x: 210, y: 130 },
  8: { x: 340, y: 130 },
  3: { x: 40, y: 220 },
  5: { x: 150, y: 220 },
  7: { x: 210, y: 220 },
  4: { x: 40, y: 300 },
};

const PILER: { fra: number; til: number; merke: string; mx: number; my: number }[] = [
  { fra: 0, til: 1, merke: "", mx: 0, my: 0 },
  { fra: 1, til: 2, merke: "lw / sw", mx: -40, my: 0 },
  { fra: 1, til: 6, merke: "R", mx: 16, my: 0 },
  { fra: 1, til: 8, merke: "beq", mx: 10, my: -18 },
  { fra: 2, til: 3, merke: "lw", mx: -22, my: 0 },
  { fra: 2, til: 5, merke: "sw", mx: 16, my: 0 },
  { fra: 3, til: 4, merke: "", mx: 0, my: 0 },
  { fra: 6, til: 7, merke: "", mx: 0, my: 0 },
];

export function FigurTilstander({ tilstand }: { tilstand?: number }) {
  return (
    <svg viewBox="0 0 400 330" role="img" aria-label="Tilstandsmaskinen i flersykelprosessoren med tilstandene 0 til 8" className="t4160-f6-svg">
      <defs>
        <marker id="pil" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--muted)" />
        </marker>
      </defs>
      {PILER.map(p => {
        const a = TILSTAND_POS[p.fra];
        const b = TILSTAND_POS[p.til];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lengde = Math.hypot(dx, dy);
        const k = 26 / lengde;
        const aktiv = tilstand !== undefined && (p.fra === tilstand || p.til === tilstand);
        return (
          <g key={`${p.fra}-${p.til}`}>
            <line x1={a.x + dx * k} y1={a.y + dy * k} x2={b.x - dx * k} y2={b.y - dy * k} stroke={aktiv ? ledningFarge(true, ROLLE_FOR.tilstand) : "var(--muted)"} strokeWidth={aktiv ? 2.5 : 1.5} markerEnd="url(#pil)" />
            {p.merke && <text x={(a.x + b.x) / 2 + p.mx} y={(a.y + b.y) / 2 + p.my} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>{p.merke}</text>}
          </g>
        );
      })}
      {Object.entries(TILSTAND_POS).map(([id, p]) => {
        const n = Number(id);
        const aktiv = n === tilstand;
        return (
          <g key={id}>
            <circle cx={p.x} cy={p.y} r={22} style={aktiv ? { fill: "var(--f3-pc-bg)", stroke: "var(--f3-pc-side)", strokeWidth: 3 } : { fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
            <text x={p.x} y={p.y + 6} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 17, fontWeight: 700 }}>{n}</text>
          </g>
        );
      })}
      <text x={120} y={296} textAnchor="start" style={{ fill: "var(--muted)", fontSize: 12 }}>Etter 4, 5, 7 og 8 går</text>
      <text x={120} y={311} textAnchor="start" style={{ fill: "var(--muted)", fontSize: 12 }}>tilbake til tilstand 0.</text>
      {tilstand !== undefined && TILSTANDER[tilstand] && (
        <text x={390} y={24} textAnchor="end" style={{ fill: "var(--ink)", fontSize: 13, fontWeight: 600 }}>{tilstand}: {TILSTANDER[tilstand].navn}</text>
      )}
    </svg>
  );
}

// ---- Den kritiske stien for lw ----

// Stolpen viser latensene etter hverandre på den kritiske stien for lw, med slacken til slutt.
// Lengdene er proporsjonale med latensene i ps.
const STI_LW: { navn: string; ps: number; rolle: Rolle }[] = [
  { navn: "Instruksjonsminne", ps: LATENS_PS.instruksjonsminne, rolle: ROLLE_FOR.instruksjon },
  { navn: "Registre, les", ps: LATENS_PS.registerLes, rolle: ROLLE_FOR.kilde },
  { navn: "ALU", ps: LATENS_PS.alu, rolle: ROLLE_FOR.tilstand },
  { navn: "Datminne", ps: LATENS_PS.datminne, rolle: ROLLE_FOR.minne },
  { navn: "Registre, skriv", ps: LATENS_PS.registerSkriv, rolle: ROLLE_FOR.mål },
];

export function FigurLwSti({ slack = 200 }: { slack?: number }) {
  const total = STI_LW.reduce((s, d) => s + d.ps, 0) + slack;
  return (
    <div className="t4160-f6-sti" role="img" aria-label={`Lengste sti for lw: ${STI_LW.reduce((s, d) => s + d.ps, 0)} ps, med ${slack} ps slack`}>
      {STI_LW.map(d => (
        <div key={d.navn} style={{ ...brikkeStil(d.rolle), flexGrow: d.ps, flexBasis: 0, padding: "6px 4px", fontSize: 12, textAlign: "center", borderRadius: 4 }}>
          {d.navn}<br />{d.ps} ps
        </div>
      ))}
      <div style={{ flexGrow: slack, flexBasis: 0, padding: "6px 4px", fontSize: 12, textAlign: "center", border: "1px dashed var(--line)", borderRadius: 4, color: "var(--muted)" }}>
        Slack<br />{slack} ps
      </div>
      <span className="t4160-sim-merk" style={{ flexBasis: "100%" }}>Klokkeperiode: {total - slack} ps + {slack} ps slack = {total} ps</span>
    </div>
  );
}
