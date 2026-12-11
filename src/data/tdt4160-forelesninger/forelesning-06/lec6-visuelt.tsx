import { type ReactNode } from "react";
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
        {bits.split("").map((b, i, alle) => (
          // Bitene står i grupper på fire, så heksadesimal-sifrene er lette å finne igjen.
          <span
            key={i}
            className="t4160-chip"
            style={{ ...bitStil(b, rolle), marginRight: (i + 1) % 4 === 0 && i < alle.length - 1 ? 10 : 0 }}
            aria-label={`${navn}, bit ${i + 1}, verdi ${b}`}
          >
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

// Delene i datastien. Koordinatene er i SVG-enheter, og ledningene går i rette vinkler mellom boksene.
// Boksene med verdi viser registerinnholdet i syklusen direkte.
const BOKSER = {
  pc: { x: 10, y: 150, w: 66, h: 60, tittel: "PC" },
  minne: { x: 110, y: 40, w: 100, h: 250, tittel: "Minne", under: "instr. og data" },
  ir: { x: 250, y: 30, w: 120, h: 54, tittel: "IR" },
  mdr: { x: 250, y: 240, w: 120, h: 54, tittel: "MDR" },
  registre: { x: 410, y: 40, w: 100, h: 250, tittel: "Registre", under: "x0 til x31" },
  a: { x: 550, y: 50, w: 80, h: 54, tittel: "A" },
  b: { x: 550, y: 220, w: 80, h: 54, tittel: "B" },
  alu: { x: 670, y: 110, w: 80, h: 90, tittel: "ALU" },
  aluOut: { x: 670, y: 226, w: 80, h: 50, tittel: "ALUOut" },
} as const;

type Boks = keyof typeof BOKSER;

// Hver ledning går mellom to bokser. Ledningene er rette linjer med rette vinkler.
const LEDNINGER: Record<string, { sti: string }> = {
  "pc-minne": { sti: "M 76 180 H 110" },
  "minne-ir": { sti: "M 210 57 H 250" },
  "ir-reg": { sti: "M 370 57 H 390 V 110 H 410" },
  "reg-a": { sti: "M 510 77 H 550" },
  "reg-b": { sti: "M 510 247 H 550" },
  "a-alu": { sti: "M 630 77 H 650 V 140 H 670" },
  "b-alu": { sti: "M 630 247 H 650 V 170 H 670" },
  "alu-aout": { sti: "M 710 200 V 226" },
  "aout-reg": { sti: "M 690 276 V 300 H 460 V 290" },
  "alu-pc": { sti: "M 710 110 V 14 H 43 V 150" },
  "aout-minne": { sti: "M 720 276 V 326 H 160 V 290" },
  "aout-pc": { sti: "M 670 276 V 312 H 43 V 210" },
  "minne-mdr": { sti: "M 210 267 H 250" },
  "mdr-reg": { sti: "M 370 267 H 410" },
  "b-minne": { sti: "M 590 274 V 336 H 185 V 290" },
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

type Verdier = Record<"PC" | "IR" | "A" | "B" | "ALUOut" | "MDR", string>;

// Registerverdiene og kontrollsignalene i syklusen vises i figuren og rett under den.
// Et signal som ikke er 0 eller X er aktivt.
export function FigurDatasti({ tilstand, verdier, ord }: { tilstand?: number; verdier?: Verdier; ord?: Record<string, unknown> }) {
  const aktiv = tilstand !== undefined ? AKTIVE_I_TILSTAND[tilstand] : undefined;
  const erAktiv = (k: Boks) => aktiv?.bokser.includes(k) ?? false;
  const boksFarge = (k: Boks) => (erAktiv(k) ? brikkeStil(ROLLE_FOR.tilstand) : INAKTIV_STIL);
  const verdiFor = (k: Boks): string | undefined => {
    if (!verdier) return undefined;
    const nokkel = k === "aluOut" ? "ALUOut" : k.toUpperCase();
    return nokkel in verdier ? verdier[nokkel as keyof Verdier] : undefined;
  };
  return (
    <div className="t4160-f6-datapanel">
      {aktiv && <p className="t4160-f6-forklaring" style={{ color: ledningFarge(true, ROLLE_FOR.tilstand) }}>{aktiv.tekst}</p>}
      <svg viewBox="0 0 760 345" role="img" aria-label="Datastien i flersykelprosessoren med PC, minne, IR, MDR, registre, A, B, ALU og ALUOut" className="t4160-f6-svg">
        {Object.entries(LEDNINGER).map(([navn, l]) => {
          const aktivLedning = aktiv?.ledninger.includes(navn) ?? false;
          return (
            <path key={navn} d={l.sti} fill="none" strokeWidth={aktivLedning ? 3 : 1.5} stroke={aktivLedning ? ledningFarge(true, ROLLE_FOR.tilstand) : "var(--muted)"} />
          );
        })}
        {(Object.keys(BOKSER) as Boks[]).map(k => {
          const b = BOKSER[k];
          const stil = boksFarge(k);
          const v = verdiFor(k);
          const senterX = b.x + b.w / 2;
          const harVerdi = v !== undefined;
          const under = "under" in b ? b.under : undefined;
          const tittelY = harVerdi ? b.y + 18 : b.y + b.h / 2 + (under ? -2 : 5);
          return (
            <g key={k}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} style={{ fill: stil.background, stroke: "var(--line)" }} />
              <text x={senterX} y={tittelY} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: 14, fontWeight: 700 }}>{b.tittel}</text>
              {harVerdi && (
                <text x={senterX} y={b.y + 38} textAnchor="middle" style={{ fill: "var(--ink)", fontSize: k === "ir" ? 11 : 13, fontFamily: "ui-monospace, monospace", fontWeight: 600 }}>{v}</text>
              )}
              {under && (
                <text x={senterX} y={b.y + b.h / 2 + 14} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>{under}</text>
              )}
            </g>
          );
        })}
      </svg>
      {ord && (
        <div className="t4160-f6-kontroll" aria-label="Kontrollsignalene i syklusen">
          {Object.entries(ord).map(([signal, v]) => {
            const tekst = String(v);
            const aktivt = !/^[0X]+$/.test(tekst);
            return (
              <span key={signal} className="t4160-chip" style={aktivt ? brikkeStil(ROLLE_FOR.tilstand) : INAKTIV_STIL}>
                {signal} = {tekst}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Ett flyttall som en rad med 32 bit. Fortegn er oransje, eksponent gul og mantisse blå, som i bitfeltet over.
export function FeltRad({ navn, x, f }: { navn: string; x: Felt; f: Format }) {
  const streng = bitsFraFelt(x, f).toString(2).padStart(1 + f.eksponentBit + f.fraksjonBit, "0");
  return (
    <div className="t4160-f6-linje">
      <span className="t4160-f6-rad-navn">{navn}</span>
      <div className="t4160-f6-bitrad t4160-f6-kompakt" aria-label={`${navn}, ${streng}`}>
        {streng.split("").map((b, i, alle) => {
          const rolle = i === 0 ? ROLLE_FOR.valg : i <= f.eksponentBit ? ROLLE_FOR.tilstand : ROLLE_FOR.verdi;
          return (
            <span key={i} className="t4160-chip" style={{ ...bitStil(b, rolle), marginRight: (i + 1) % 4 === 0 && i < alle.length - 1 ? 8 : 0 }}>{b}</span>
          );
        })}
      </div>
    </div>
  );
}

// En mellomregning som en rad med bit, høyrejustert til samme lengde som de andre radene. Da ser man skiftene.
export function MellomRad({ navn, bits, lengde, rolle }: { navn: string; bits: string; lengde: number; rolle: Rolle }) {
  const p = bits.padStart(lengde, "0");
  return (
    <div className="t4160-f6-linje">
      <span className="t4160-f6-rad-navn">{navn}</span>
      <div className={`t4160-f6-bitrad t4160-f6-kompakt${lengde > 32 ? " t4160-f6-bryt" : ""}`}>
        {p.split("").map((b, i, alle) => (
          <span key={i} className="t4160-chip" style={{ ...bitStil(b, rolle), marginRight: (alle.length - 1 - i) % 4 === 0 && i < alle.length - 1 ? 8 : 0 }}>{b}</span>
        ))}
      </div>
    </div>
  );
}

// En brikke som merker et steg med samme farge som feltet det gjelder.
export function Merke({ rolle, children }: { rolle: Rolle; children: ReactNode }) {
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{children}</span>;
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
