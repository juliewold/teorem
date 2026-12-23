import { useState } from "react";
import { dekod, kodeDeler, koding, SPEC, type Felt } from "./riscv";
import { rolleStil } from "./lec3-farger";
import { SimIntro } from "../shared/simulering";

// Instruksjonskoding: én figur, fire steg, to retninger. Samme rollefarger som i «Hva gjør instruksjonen?».

type Tok = { tekst: string; rolle: string };

const EKSEMPLER = [
  { linje: "add x9, x20, x21", beskrivelse: "Legg sammen x20 og x21, og skriv resultatet til x9." },
  { linje: "addi x5, x20, -10", beskrivelse: "Legg konstanten −10 til x20, og skriv resultatet til x5." },
  { linje: "sw x30, -16(x14)", beskrivelse: "Lagre verdien i x30 på adressen x14 − 16." },
  { linje: "beq x1, x2, +8", beskrivelse: "Hopp 8 byte framover hvis x1 og x2 er like." },
  { linje: "lui x1, 0xababa", beskrivelse: "Sett de øvre 20 bitene i x1 til 0xABABA." },
  { linje: "jal x1, 2048", beskrivelse: "Hopp 2048 byte fra her, og lagre returadressen i x1." },
];

// Koordinater for figuren. Hver tekst har sin egen plass, så ingenting overlapper.
const W = 760;
const H = 232;
const X0 = 30;
const BITW = (W - 2 * X0) / 32;
const TOK_Y = 10;
const TOK_H = 34;
const BLK_Y = 128;
const BLK_H = 62;

function tokensFra(linje: string): Tok[] {
  return kodeDeler(linje)
    .filter(d => d.rolle !== undefined)
    .map(d => ({ tekst: d.tekst, rolle: d.rolle as string }));
}

function bitTekst(f: Felt): string {
  return f.hoy === f.lav ? `${f.hoy}` : `${f.hoy}…${f.lav}`;
}

const ROLLE_ORD: Record<string, string> = { opcode: "operasjon", rd: "mål", rs1: "kilde", rs2: "kilde", imm: "konstant" };

type FigurValg = {
  tokens: Tok[];
  felt: Felt[];
  verdi: "alle" | "opcode" | "ingen";
  navn: boolean;
  forbindelser: boolean;
  fremhev?: string;
  rolleNavn?: boolean;
};

// Kodetokene øverst, bitfelt nederst, og fargede kurver mellom dem. Feltene får pastellbakgrunn og mørk tekst.
function BitFigur({ tokens, felt, verdi, navn, forbindelser, fremhev, rolleNavn = false }: FigurValg) {
  const hoyde = felt.length > 0 ? H : 100;
  const vy = tokens.length === 0 && felt.length > 0 ? 92 : 0;
  const slot = (W - 2 * X0) / Math.max(tokens.length, 1);
  const blokk = felt.map(f => {
    const bredde = (f.hoy - f.lav + 1) * BITW - 2;
    const venstre = X0 + (31 - f.hoy) * BITW + 1;
    return { f, venstre, bredde, cx: venstre + bredde / 2 };
  });
  // Med forbindelser står hvert token rett over sitt felt, så kurvene ikke krysser hverandre.
  const tokPos = tokens.map((t, i) => {
    const felles = forbindelser ? blokk.find(b => b.f.navn === t.rolle) : undefined;
    return { ...t, cx: felles ? felles.cx : X0 + (i + 0.5) * slot, bredde: t.tekst.length * 9 + 18 };
  });
  const midY = (TOK_Y + TOK_H + BLK_Y) / 2;
  const beskrivelse = tokens.map(t => t.tekst).join(" ");
  return (
    <svg viewBox={`0 ${vy} ${W} ${hoyde - vy}`} className="t4160-bitfig" role="img" aria-label={`Figur som viser ${beskrivelse} og bitfeltene`}>
      {forbindelser && tokPos.flatMap((t, i) => blokk.filter(b => b.f.navn === t.rolle).map(b => (
        <g key={`k${i}-${b.f.hoy}`}>
          <path d={`M ${t.cx} ${TOK_Y + TOK_H} C ${t.cx} ${midY}, ${b.cx} ${midY}, ${b.cx} ${BLK_Y - 4}`} fill="none" strokeWidth={2.5} style={{ stroke: rolleStil(t.rolle).side }} />
          <circle cx={b.cx} cy={BLK_Y - 4} r={4} style={{ fill: rolleStil(t.rolle).side }} />
        </g>
      )))}
      {tokPos.map((t, i) => {
        const s = rolleStil(t.rolle);
        return (
          <g key={`t${i}`}>
            <rect x={t.cx - t.bredde / 2} y={TOK_Y} width={t.bredde} height={TOK_H} rx={9} style={{ fill: s.bg, stroke: s.c, strokeWidth: 1.5 }} />
            <text x={t.cx} y={TOK_Y + 23} textAnchor="middle" fontWeight={600} fontFamily="ui-monospace, monospace" style={{ fill: s.tekst, fontSize: 15 }}>{t.tekst}</text>
            {rolleNavn && <text x={t.cx} y={TOK_Y + TOK_H + 20} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, opacity: 0.85 }}>{ROLLE_ORD[t.rolle] ?? ""}</text>}
          </g>
        );
      })}
      {blokk.map(b => {
        const s = rolleStil(b.f.navn);
        const dempet = fremhev !== undefined && b.f.navn !== fremhev;
        const viserVerdi = verdi === "alle" || (verdi === "opcode" && b.f.navn === "opcode");
        const skrift = b.bredde < 30 ? 10 : b.bredde < 70 ? 12 : 14;
        return (
          <g key={b.f.hoy} opacity={dempet ? 0.25 : 1}>
            <rect x={b.venstre} y={BLK_Y} width={b.bredde} height={BLK_H} rx={8} style={{ fill: s.bg, stroke: s.c, strokeWidth: 1.5 }} />
            {navn && <text x={b.cx} y={BLK_Y + (viserVerdi ? 24 : 36)} textAnchor="middle" fontWeight={600} style={{ fill: s.tekst, fontSize: skrift }}>{b.f.navn}</text>}
            {viserVerdi && <text x={b.cx} y={BLK_Y + 49} textAnchor="middle" fontFamily="ui-monospace, monospace" style={{ fill: s.tekst, fontSize: 12, fontWeight: 600 }}>{b.f.verdi}</text>}
            <text x={b.cx} y={BLK_Y + BLK_H + 17} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11, opacity: 0.85 }}>{bitTekst(b.f)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// De 32 bitene i fire-bit-grupper, med heksadesimalt siffer under hver gruppe.
function OrdRad({ bin, hex }: { bin: string; hex: string }) {
  const grupper = bin.match(/.{4}/g) ?? [];
  return (
    <div className="t4160-ord">
      <div className="t4160-ord-hex">{hex}</div>
      <div className="t4160-ord-bits" aria-label={`Binært: ${bin}`}>
        {grupper.map((g, i) => (
          <div key={i} className="t4160-nib">
            <span className="t4160-nib-bits">{g}</span>
            <span className="t4160-nib-hex">{parseInt(g, 2).toString(16).toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function tabellTekst(mnemonic: string): string {
  const s = SPEC[mnemonic];
  const deler = [`opcode ${s.opcode.toString(2).padStart(7, "0")}`];
  if (s.funct3 !== undefined) deler.push(`funct3 ${s.funct3.toString(2).padStart(3, "0")}`);
  if (s.funct7 !== undefined) deler.push(`funct7 ${s.funct7.toString(2).padStart(7, "0")}`);
  return deler.join(" · ");
}

const DEKOD_STEG = ["Ordet", "Opcode", "Feltene", "Assembly"];

export function KodingLab() {
  const [modus, setModus] = useState<"kode" | "dekode">("kode");
  const [ex, setEx] = useState(0);
  const [steg, setSteg] = useState(0);
  const e = EKSEMPLER[ex];
  const k = koding(e.linje);
  const d = dekod(k.hex);
  const opVerdi = k.felt.find(f => f.navn === "opcode")?.verdi ?? "";

  function velgModus(m: "kode" | "dekode") { setModus(m); setSteg(0); }
  function velgEksempel(n: number) { setEx(n); setSteg(0); }

  // Kodingen er én prosess som vises samlet: kode, felt, verdier og heks. Dekoding har flere steg.
  const erDekode = modus === "dekode";
  const tittel = erDekode ? DEKOD_STEG[steg] : "Assembly til maskinkode";
  const tekst = !erDekode
    ? `${e.beskrivelse} Feltene i bitene: ${k.felt.map(f => `${f.navn} ${f.verdi}`).join(" · ")}.`
    : [
        "Maskinkoden er ett 32-bit ord. Les det i fire bit om gangen.",
        `Opcode ${opVerdi} (bit 6–0) gir ${d.format}-format.`,
        "Les ut hvert felt. Registre blir registernummer, og konstanten blir et tall.",
        `Sett feltene sammen til en assembly-linje: ${d.asm}.`,
      ][steg];

  // Hva som vises i hvert steg. Samme figur i begge retninger.
  let figur: FigurValg | null;
  if (!erDekode) {
    figur = { tokens: tokensFra(e.linje), felt: k.felt, verdi: "alle", navn: true, forbindelser: true };
  } else if (steg === 0) {
    figur = null;
  } else if (steg === 1) {
    figur = { tokens: [], felt: d.felt, verdi: "opcode", navn: true, forbindelser: false, fremhev: "opcode" };
  } else if (steg === 2) {
    figur = { tokens: [], felt: d.felt, verdi: "alle", navn: true, forbindelser: false };
  } else {
    figur = { tokens: tokensFra(d.asm), felt: d.felt, verdi: "ingen", navn: true, forbindelser: true };
  }
  const visOrd = true;

  return (
    <section className="t4160-lab is-lett" aria-label="Instruksjonskoding">
      <SimIntro eksempel={"Hvordan en instruksjon blir til bitfelt og en heksadesimal verdi."} gitt={"Eksempelinstruksjonen valgt i listen. Egne eksempler, ikke eksamensoppgave."} finn={"Feltene, bitene og den heksadesimale verdien."} />
      <div className="t4160-lab-velger">
        <div className="t4160-seg" role="group" aria-label="Retning">
          <button type="button" aria-pressed={modus === "kode"} className={modus === "kode" ? "is-valgt" : undefined} onClick={() => velgModus("kode")}>Assembly → maskinkode</button>
          <button type="button" aria-pressed={modus === "dekode"} className={modus === "dekode" ? "is-valgt" : undefined} onClick={() => velgModus("dekode")}>Maskinkode → assembly</button>
        </div>
        <div className="t4160-eksempler" role="group" aria-label={modus === "kode" ? "Velg instruksjon" : "Velg oppgave"}>
          {EKSEMPLER.map((x, n) => (
            <button key={x.linje} type="button" aria-pressed={n === ex} className={`t4160-eks${n === ex ? " is-valgt" : ""}`} onClick={() => velgEksempel(n)}>
              {/* Ved dekoding står ikke assembly-svaret i valget. */}
              {modus === "kode" ? x.linje : `Ord ${n + 1}`}
            </button>
          ))}
        </div>
      </div>

      <div className="t4160-lab-steg">
        {erDekode && <span className="t4160-lab-teller">Steg {steg + 1} av 4</span>}
        <h4 className="t4160-lab-tittel">{tittel}</h4>
      </div>
      <p className="t4160-lab-tekst">{tekst}</p>

      <div className="t4160-lab-figur">
        {figur && (figur.tokens.length > 0 || figur.felt.length > 0) && <BitFigur {...figur} />}
        {visOrd && <OrdRad bin={k.bin} hex={k.hex} />}
        {erDekode && steg === 0 && <p className="t4160-lab-liten">Du ser bare ordet her. Figuren kommer i steg 2.</p>}
      </div>

      {!erDekode && (
        <div className="t4160-lab-ref">
          <span className="t4160-lab-ref-tittel">Referansekortet:</span>
          {k.felt.map((f, n) => {
            const s = rolleStil(f.navn);
            return <span key={n} className="t4160-chip" style={{ background: s.bg, color: s.tekst, border: `1px solid ${s.c}` }}>{f.navn} {bitTekst(f)}</span>;
          })}
          <span className="t4160-lab-ref-tittel">Oppgavetabellen:</span>
          <code>{tabellTekst(k.instruksjon.mnemonic)}</code>
          {k.instruksjon.mnemonic === "sub" && <span className="t4160-merk">K25 og K26 har 0110000 for funct7. Standarden har 0100000.</span>}
        </div>
      )}

      {erDekode && (
        <div className="t4160-lab-kontroll">
          <button type="button" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige</button>
          <button type="button" className="is-primær" onClick={() => setSteg(s => Math.min(3, s + 1))} disabled={steg === 3}>Neste</button>
          <button type="button" onClick={() => setSteg(0)} disabled={steg === 0}>Nullstill</button>
        </div>
      )}
    </section>
  );
}
