import { ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import { skriverRegister, stadiumVed, type Resultat, type Spor, type Stadium } from "./lec8-logikk";
import { FEIL_FARGE, fargekart } from "./lec8-stil";

// Den fullstendige samlebåndsprosessoren med videresending, faredeteksjon og flush, etter figurene i forelesningen
// (slide 11, 18, 21–26 og 44). Komponentene er de samme som i F4 og F7: PC, instruksjonsminne, registerfil, Imm Gen,
// ALU, datamine og multipleksere. Samlebåndsregistrene står som stolper. Videresendingsenheten og faredeteksjonsenheten
// er med, og det samme gjelder kontrollsignalene og muxene som nuller dem.
//
// Figuren er tegnet med klokkesyklusen som styres av stegene i gjennomgangen. Den aktive delen (komponent, ledning og
// verdi) får rollefargen for steget den hører til. Stans er tilstandsfarge, videresending er valgfarge, og flush er rødt.

type Tagg = Stadium | "FU" | "FWD_EXMEM" | "FWD_MEMWB" | "HZ" | "FL_IF" | "FL_ID" | "UNNTAK" | "BR" | "PCS";
// `op` viser hvilken operand (A eller B) ledningen bærer. Det brukes for videresending, slik at riktig register får farge.
type Vei = { id: string; d: string; tagg: Tagg; op?: "A" | "B" };

const TOPP = 96;
const BUNN = 510;

// Ledningene. Hver har en tagg som bestemmer når den er aktiv. Rekkefølgen er bare for lesbarhet.
const VEIER: Vei[] = [
  // IF: PC, PC+4 og instruksjonshenting
  { id: "pcmux-pc", d: "M40 288 H56", tagg: "IF" },
  { id: "pc-imem", d: "M92 288 H120", tagg: "IF" },
  { id: "pc-add4", d: "M74 272 V210", tagg: "IF" },
  { id: "add4-mux0", d: "M116 190 H146 V146 H25 V262", tagg: "IF" },
  { id: "imem-ifid", d: "M212 288 H252", tagg: "IF" },
  { id: "branch-mux1", d: "M596 113 V156 H4 V302 H10", tagg: "EX" },
  // ID: instruksjonsfelt til kontroll, registerfil og Imm Gen
  { id: "ifid-kontroll", d: "M266 112 H290", tagg: "ID" },
  { id: "ifid-rs1", d: "M266 226 H290", tagg: "ID" },
  { id: "ifid-rs2", d: "M266 250 H290", tagg: "ID" },
  { id: "ifid-imm", d: "M266 420 H300", tagg: "ID" },
  { id: "kontroll-mux0", d: "M400 112 H428", tagg: "ID" },
  { id: "mux0-idex", d: "M450 112 H451 V140", tagg: "ID" },
  { id: "exflush-idex", d: "M462 160 H466", tagg: "ID" },
  { id: "rd1-fwa", d: "M410 232 H520", tagg: "ID", op: "A" },
  { id: "rd2-fwb", d: "M410 250 H436 V312 H520", tagg: "ID", op: "B" },
  { id: "imm-alusrc", d: "M372 420 H556 V364 H572", tagg: "ID" },
  // Faredeteksjon: stall stopper PC og IF/ID, og nuller kontrollsignalene
  { id: "hz-ifidwrite", d: "M290 54 H259 V90", tagg: "HZ" },
  { id: "hz-pcwrite", d: "M290 58 H48 V282 H56", tagg: "HZ" },
  { id: "hz-mux0", d: "M420 66 H439 V94", tagg: "HZ" },
  { id: "idex-memread", d: "M473 90 V50 H420", tagg: "HZ" },
  // EX: videresending og ALU
  { id: "idex-rs1", d: "M473 510 V566 H540", tagg: "FU" },
  { id: "idex-rs2", d: "M466 510 V584 H540", tagg: "FU" },
  { id: "fwa-alu", d: "M546 246 H600 V250 H612", tagg: "EX", op: "A" },
  { id: "fwb-alusrc", d: "M546 324 V344 H572", tagg: "EX", op: "B" },
  { id: "alusrc-alu", d: "M594 354 H604 V300 H612", tagg: "EX", op: "B" },
  { id: "alu-exmem", d: "M678 281 H716", tagg: "EX" },
  { id: "bus-exmem-a", d: "M723 510 V528 H506 V246 H520", tagg: "FWD_EXMEM", op: "A" },
  { id: "bus-exmem-b", d: "M506 324 H520", tagg: "FWD_EXMEM", op: "B" },
  { id: "bus-memwb-a", d: "M887 510 V540 H498 V258 H520", tagg: "FWD_MEMWB", op: "A" },
  { id: "bus-memwb-b", d: "M498 336 H520", tagg: "FWD_MEMWB", op: "B" },
  { id: "fu-fwa", d: "M556 552 V284 H533 V270", tagg: "FU", op: "A" },
  { id: "fu-fwb", d: "M566 552 V364 H533 V348", tagg: "FU", op: "B" },
  { id: "fu-exmem", d: "M723 520 V560 H680", tagg: "FU" },
  { id: "fu-memwb", d: "M887 520 V586 H680", tagg: "FU" },
  // MEM: datamine og samlebåndsregistre
  { id: "exmem-dm-adr", d: "M730 264 H776", tagg: "MEM" },
  { id: "exmem-dm-data", d: "M730 316 H776", tagg: "MEM" },
  { id: "dm-memwb", d: "M860 264 H880", tagg: "MEM" },
  { id: "exmem-bypass", d: "M730 376 H894 V296", tagg: "MEM" },
  // WB: tilbake til registerfila
  { id: "memwb-wbmux", d: "M894 264 H932", tagg: "WB" },
  { id: "wbmux-regs", d: "M958 288 V600 H270 V340 H290", tagg: "WB" },
  { id: "memwb-rd", d: "M894 470 V612 H262 V352 H290", tagg: "WB" },
  // Branch i EX: komparatoren sjekker om operandene er like. PCSrc = branch og lik, og den velger PC-inngang 1 og flusher.
  { id: "cmp-a", d: "M546 246 H560 V420 H600", tagg: "BR", op: "A" },
  { id: "cmp-b", d: "M546 336 H550 V432 H600", tagg: "BR", op: "B" },
  { id: "cmp-out", d: "M630 438 V458", tagg: "BR" },
  { id: "pcsrc-mux", d: "M640 488 V500 H25 V318", tagg: "PCS" },
  // Flush: PCSrc tømmer IF/ID og ID/EX (EX-flush-muxen nuller kontrollsignalene)
  { id: "flush-ifid", d: "M660 473 H690 V84 H259 V96", tagg: "FL_IF" },
  { id: "flush-idex", d: "M620 473 H451 V180", tagg: "FL_ID" },
];

// Samlebåndsregistrene. IF/ID er stolpen mellom IF og ID, og så videre. Hver står ved begynnelsen av steget den mater.
const REGISTRE: { navn: string; x: number; steg: Stadium }[] = [
  { navn: "IF/ID", x: 252, steg: "ID" },
  { navn: "ID/EX", x: 466, steg: "EX" },
  { navn: "EX/MEM", x: 716, steg: "MEM" },
  { navn: "MEM/WB", x: 880, steg: "WB" },
];

// Hvilken komponent som hører til hvilket steg, for fargen når den er aktiv.
// Tekst får en bakgrunnsfarge rundt bokstavene, så ledninger går bak teksten og ikke over den.
const HALO = { stroke: "var(--surface)", strokeWidth: 3.2, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };

function farge(steg: Stadium) {
  return rolleStil(STEG_ROLLE[steg]);
}

function Bar({ navn, x, aktiv, steg, tekst, tekstFarge, hold = false }: { navn: string; x: number; aktiv: boolean; steg: Stadium; tekst?: string; tekstFarge?: string; hold?: boolean }) {
  const s = farge(steg);
  return (
    <g>
      <rect x={x} y={TOPP} width={14} height={BUNN - TOPP} rx={3}
        style={{ ...HALO, fill: "var(--surface)", stroke: aktiv ? (tekstFarge ?? s.c) : "var(--muted)", strokeWidth: aktiv ? 2.4 : 1.2 }} />
      {hold && <rect x={x - 4} y={TOPP - 4} width={22} height={BUNN - TOPP + 8} rx={6} fill="none" stroke={rolleStil(ROLLE_FOR.tilstand).c} strokeWidth={2.4} strokeDasharray="5 3" />}
      <text x={x + 7} y={BUNN + 16} textAnchor="middle" style={{ ...HALO, fill: aktiv ? s.side : "var(--fg)", opacity: aktiv ? 1 : 0.6, fontSize: 11, fontWeight: 600 }}>{navn}</text>
      {tekst && (
        <text transform={`rotate(-90 ${x + 7} ${TOPP + 90})`} x={x + 7} y={TOPP + 90} textAnchor="middle"
          style={{ ...HALO, fill: tekstFarge ?? s.tekst, fontSize: 12, fontWeight: 600 }}>{tekst}</text>
      )}
    </g>
  );
}

type Form = { x: number; y: number; w: number; h: number };
type Stil = { fill: string; stroke: string; tekst: string; sw: number };

function stilFor(aktiv: boolean, rolle: Rolle): Stil {
  // Aktive komponenter har rollefargen. Inaktive har grå kant og nedtonet flate, som i F4 og F7.
  if (!aktiv) return { fill: "var(--surface)", stroke: "var(--muted)", tekst: "var(--muted)", sw: 1.4 };
  const r = rolleStil(rolle);
  return { fill: r.bg, stroke: r.c, tekst: r.tekst, sw: 2.4 };
}

// Rektangel med tekst: instruksjonsminne, registerfil, datamine og PC.
function Boks({ f, linjer, aktiv, rolle, storrelse = 12 }: { f: Form; linjer: Array<{ t: string; fx?: number; fy: number; fet?: boolean; a?: "start" | "middle" | "end" }>; aktiv: boolean; rolle: Rolle; storrelse?: number }) {
  const st = stilFor(aktiv, rolle);
  return (
    <g>
      <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={3} style={{ ...HALO, fill: st.fill, stroke: st.stroke, strokeWidth: st.sw }} />
      {linjer.map((l, n) => (
        <text key={n} x={f.x + (l.fx ?? 0.5) * f.w} y={f.y + l.fy * f.h} textAnchor={l.a ?? "middle"}
          style={{ fill: st.tekst, fontSize: storrelse, fontWeight: l.fet ? 600 : 400 }}>{l.t}</text>
      ))}
    </g>
  );
}

// Trapes med innhakk, for adderere og ALU, som i F4.
function Trapes({ f, tekst, aktiv, rolle }: { f: Form; tekst: string; aktiv: boolean; rolle: Rolle }) {
  const st = stilFor(aktiv, rolle);
  const { x, y, w, h } = f;
  const p = [[x, y], [x + w, y + 0.25 * h], [x + w, y + 0.75 * h], [x, y + h], [x, y + 0.7 * h], [x + 0.3 * w, y + 0.5 * h], [x, y + 0.3 * h]];
  return (
    <g>
      <polygon points={p.map(([a, b]) => `${a},${b}`).join(" ")} style={{ ...HALO, fill: st.fill, stroke: st.stroke, strokeWidth: st.sw }} />
      <text x={x + 0.42 * w} y={y + 0.56 * h} textAnchor="middle" style={{ fill: st.tekst, fontSize: 12, fontWeight: 600 }}>{tekst}</text>
    </g>
  );
}

// Multiplekser: avrundet pille med M u x, som i F4.
function Mux({ f, aktiv, rolle, topp = "", bunn = "" }: { f: Form; aktiv: boolean; rolle: Rolle; topp?: string; bunn?: string }) {
  const st = stilFor(aktiv, rolle);
  return (
    <g>
      <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.w / 2} style={{ ...HALO, fill: st.fill, stroke: st.stroke, strokeWidth: st.sw }} />
      {["M", "u", "x"].map((t, n) => (
        <text key={t} x={f.x + f.w / 2} y={f.y + f.h * (0.4 + n * 0.2)} textAnchor="middle" style={{ fill: st.tekst, fontSize: 11, fontWeight: 600 }}>{t}</text>
      ))}
      {topp && <text x={f.x + f.w / 2} y={f.y - 3} textAnchor="middle" style={{ ...HALO, fill: "var(--fg)", fontSize: 10, fontWeight: 600 }}>{topp}</text>}
      {bunn && <text x={f.x + f.w / 2} y={f.y + f.h + 10} textAnchor="middle" style={{ ...HALO, fill: "var(--fg)", fontSize: 10, fontWeight: 600 }}>{bunn}</text>}
    </g>
  );
}

// Ellipse, for Imm Gen.
function Ellipse({ f, linjer, aktiv, rolle }: { f: Form; linjer: string[]; aktiv: boolean; rolle: Rolle }) {
  const st = stilFor(aktiv, rolle);
  return (
    <g>
      <ellipse cx={f.x + f.w / 2} cy={f.y + f.h / 2} rx={f.w / 2} ry={f.h / 2} style={{ ...HALO, fill: st.fill, stroke: st.stroke, strokeWidth: st.sw }} />
      {linjer.map((t, n) => (
        <text key={t} x={f.x + f.w / 2} y={f.y + f.h / 2 + (n - (linjer.length - 1) / 2) * 14 + 4} textAnchor="middle" style={{ fill: st.tekst, fontSize: 11, fontWeight: 600 }}>{t}</text>
      ))}
    </g>
  );
}

// Markering rundt en enhet som virker i denne sykelen, slik foreleseren sirkler den i presentasjonen.
function Sirkel({ cx, cy, rx, ry, farge }: { cx: number; cy: number; rx: number; ry: number; farge: string }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={farge} strokeWidth={2.6} />;
}

// Avrundet pille for kontroll og enheter, med tekst.
function Enhet({ f, linjer, aktiv, rolle }: { f: Form; linjer: string[]; aktiv: boolean; rolle: Rolle }) {
  const st = stilFor(aktiv, rolle);
  return (
    <g>
      <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.h / 2} style={{ ...HALO, fill: st.fill, stroke: st.stroke, strokeWidth: st.sw }} />
      {linjer.map((t, n) => (
        <text key={t} x={f.x + f.w / 2} y={f.y + f.h / 2 + (n - (linjer.length - 1) / 2) * 13 + 4} textAnchor="middle" style={{ fill: st.tekst, fontSize: 11, fontWeight: 600 }}>{t}</text>
      ))}
    </g>
  );
}

export type ProsessorProps = {
  sim?: Resultat;
  spor?: Spor;
  c?: number;
  // Med unntak = true vises SEPC, SCAUSE og den faste adressen for unntak, slik figuren i forelesningen gjør.
  unntak?: boolean;
  aria?: string;
};

export function FigurSamlebandsprosessor({ sim, spor, c = 1, unntak = false, aria = "Samlebåndsprosessoren" }: ProsessorProps) {
  const st = sim && spor ? stadiumVed(sim, c) : {};
  const kart = spor ? fargekart(spor) : undefined;
  const aktiv = (s: Stadium) => st[s] !== undefined && st[s]!.status !== "flush";
  const flush = (s: Stadium) => st[s]?.status === "flush";
  const stall = st.ID?.status === "stall";
  const rad = (k: number | undefined) => (k === undefined || !sim ? undefined : sim.rader.find(r => r.k === k));
  const dyn = (k: number | undefined) => (k === undefined || !spor ? undefined : spor.dyn[k]);

  const idK = st.ID?.k;
  const exK = st.EX?.k;
  const memK = st.MEM?.k;
  const wbK = st.WB?.k;
  const exD = dyn(exK);
  const exR = rad(exK);
  // Komparatoren og PCSrc virker bare når forgreningen står i EX.
  const beqEX = aktiv("EX") && exD?.op === "beq";
  const idD = dyn(idK);
  const kA = exD?.rs1 !== undefined ? exR?.kilder.find(k => k.reg === exD.rs1) : undefined;
  const kB = exD?.rs2 !== undefined ? exR?.kilder.find(k => k.reg === exD.rs2) : undefined;
  const bruker = (exD?.op === "addi" || exD?.op === "andi" || exD?.op === "lui" || exD?.op === "lw" || exD?.op === "sw");
  const fraA = kA?.fra ?? "register";
  const fraB = bruker ? "register" : kB?.fra ?? "register";
  const fwdA = fraA === "EX/MEM" ? "10" : fraA === "MEM/WB" ? "01" : "00";
  const fwdB = fraB === "EX/MEM" ? "10" : fraB === "MEM/WB" ? "01" : "00";
  const fwdNoe = fwdA !== "00" || fwdB !== "00";
  const aluA = kA?.verdi;
  const aluB = bruker ? exD?.imm : kB?.verdi;
  const aluUt = exD ? (exD.op === "lw" || exD.op === "sw" ? exD.adr : exD.res) : undefined;

  const memD = dyn(memK);
  const memR = rad(memK);
  const memData = memD?.op === "sw" ? memR?.kilder.find(k => k.reg === memD.rs2)?.verdi : undefined;
  const memLes = memD?.op === "lw" ? memD.res : undefined;

  const wbD = dyn(wbK);
  const wbVerdi = wbD && skriverRegister(wbD) ? wbD.res : undefined;

  // Registerfargen: et register som skaper en avhengighet har samme farge i figuren, i klokkesyklusen og i teksten.
  const regFarge = (reg: number | undefined) => (reg !== undefined ? kart?.reg.get(reg) : undefined);
  // Ledningen får registerfargen når den bærer en av operandene til et register som skaper en avhengighet.
  const veiRegFarge = (v: Vei) => {
    if (!v.op) return undefined;
    const reg = v.id.startsWith("rd") ? (v.op === "A" ? idD?.rs1 : idD?.rs2) : (v.op === "A" ? exD?.rs1 : exD?.rs2);
    return regFarge(reg);
  };

  const tekst = (k: number | undefined) => (k === undefined || k < 0 || !spor || !spor.dyn[k] ? "" : `I${k + 1} ${spor.dyn[k].op}`);
  const instrFarge = (k: number | undefined) => (k === undefined || k < 0 ? undefined : kart?.instr[k]);

  const aktivVei = (v: Vei) => {
    switch (v.tagg) {
      case "IF": case "ID": case "EX": case "MEM": case "WB": return aktiv(v.tagg);
      case "FU": {
        if (!aktiv("EX")) return false;
        if (v.op === "A") return fwdA !== "00";
        if (v.op === "B") return fwdB !== "00";
        return fwdNoe;
      }
      case "FWD_EXMEM": return aktiv("EX") && (v.op === "A" ? fwdA === "10" : fwdB === "10");
      case "FWD_MEMWB": return aktiv("EX") && (v.op === "A" ? fwdA === "01" : fwdB === "01");
      case "HZ": return stall;
      case "FL_IF": return flush("IF");
      case "FL_ID": return flush("ID");
      case "BR": return beqEX;
      case "PCS": return flush("IF");
      case "UNNTAK": return unntak;
    }
  };
  const veiFarge = (v: Vei) => {
    if (v.tagg === "FL_IF" || v.tagg === "FL_ID") return FEIL_FARGE;
    if (v.tagg === "HZ") return rolleStil(ROLLE_FOR.tilstand).c;
    if (v.tagg === "FU") return rolleStil(ROLLE_FOR.valg).c;
    if (v.tagg === "UNNTAK") return rolleStil(ROLLE_FOR.tilstand).c;
    if (v.tagg === "BR" || v.tagg === "PCS") return rolleStil(ROLLE_FOR.valg).c;
    return veiRegFarge(v) ?? (v.tagg === "FWD_EXMEM" || v.tagg === "FWD_MEMWB" ? rolleStil(ROLLE_FOR.valg).c : farge(v.tagg as Stadium).c);
  };

  const verdi = (x: number, y: number, t: string | undefined, farge: string, anker: "start" | "middle" | "end" = "start") =>
    t === undefined ? null : <text x={x} y={y} textAnchor={anker} style={{ ...HALO, fill: farge, fontSize: 12, fontWeight: 600 }}>{t}</text>;
  const regEllerRolle = (reg: number | undefined, rolle: string) => regFarge(reg) ?? farge(rolle as Stadium).side;

  return (
    <div className="t4160-f8-prosessor">
      <svg viewBox="0 0 1000 620" role="img" aria-label={aria} className="t4160-f8-svg t4160-f8-prosessor-svg">
        {/* Stegoverskrifter */}
        {(["IF", "ID", "EX", "MEM", "WB"] as Stadium[]).map((s, n) => {
          const x = [120, 330, 600, 800, 940][n];
          return <text key={s} x={x} y={22} textAnchor="middle" style={{ ...HALO, fill: aktiv(s) ? farge(s).side : "var(--muted)", fontSize: 14, fontWeight: 600 }}>{s}</text>;
        })}

        {/* Ledningene. Aktive ledninger får farge etter operanden eller registeret de bærer. */}
        {VEIER.map(v => {
          const on = aktivVei(v);
          return (
            <path key={v.id} d={v.d} fill="none" strokeWidth={on ? 2.6 : 1.4} strokeDasharray={v.tagg === "FL_IF" || v.tagg === "FL_ID" ? "5 3" : undefined}
              style={{ stroke: on ? veiFarge(v) : "var(--muted)", opacity: on ? 1 : 0.4 }} />
          );
        })}

        {/* Komponentene, med symbolene fra F4. Inaktive komponenter er nedtonet. */}
        <Boks f={{ x: 56, y: 272, w: 36, h: 34 }} linjer={[{ t: "PC", fy: 0.6, fet: true }]} aktiv={aktiv("IF") || stall} rolle={stall ? ROLLE_FOR.tilstand : ROLLE_FOR.instruksjon} />
        <Trapes f={{ x: 56, y: 170, w: 60, h: 40 }} tekst="Add" aktiv={aktiv("IF")} rolle={ROLLE_FOR.instruksjon} />
        <Boks f={{ x: 120, y: 246, w: 92, h: 92 }} linjer={[{ t: "Instruksjons-", fy: 0.44, fet: true }, { t: "minne", fy: 0.6, fet: true }]} aktiv={aktiv("IF")} rolle={ROLLE_FOR.instruksjon} />
        {/* PC-mux: ved stans velger den inngang 0, slik at PC beholder verdien sin. */}
        <Mux f={{ x: 10, y: 262, w: 30, h: 56 }} aktiv={aktiv("IF") || stall} rolle={stall ? ROLLE_FOR.tilstand : ROLLE_FOR.instruksjon} topp="0" bunn="1" />
        {/* Faredeteksjonsenheten og kontrollen som nuller signalene. Ved stans er både enheten og mux 0 i bruk. */}
        <Enhet f={{ x: 290, y: 40, w: 130, h: 34 }} linjer={["Faredeteksjon"]} aktiv={stall} rolle={ROLLE_FOR.tilstand} />
        <Enhet f={{ x: 290, y: 96, w: 110, h: 34 }} linjer={["Kontroll"]} aktiv={aktiv("ID")} rolle={ROLLE_FOR.kilde} />
        <Mux f={{ x: 428, y: 94, w: 22, h: 40 }} aktiv={stall || aktiv("ID")} rolle={stall ? ROLLE_FOR.valg : ROLLE_FOR.kilde} bunn="0" />
        <Boks
          f={{ x: 290, y: 200, w: 120, h: 170 }}
          linjer={[
            { t: "Registerfil", fy: 0.07, fet: true },
            { t: "Read reg 1", fx: 0.06, fy: 0.2, a: "start" },
            { t: "Read reg 2", fx: 0.06, fy: 0.32, a: "start" },
            { t: "Write reg", fx: 0.06, fy: 0.6, a: "start" },
            { t: "Write data", fx: 0.06, fy: 0.72, a: "start" },
            { t: "data 1", fx: 0.94, fy: 0.2, a: "end" },
            { t: "data 2", fx: 0.94, fy: 0.32, a: "end" },
          ]}
          aktiv={aktiv("ID") || aktiv("WB")}
          rolle={aktiv("ID") ? ROLLE_FOR.kilde : ROLLE_FOR.mål}
          storrelse={11}
        />
        <Ellipse f={{ x: 300, y: 400, w: 72, h: 40 }} linjer={["Imm", "Gen"]} aktiv={aktiv("ID")} rolle={ROLLE_FOR.kilde} />
        <Trapes f={{ x: 540, y: 96, w: 56, h: 34 }} tekst="Add" aktiv={aktiv("EX")} rolle={ROLLE_FOR.valg} />
        {/* Multiplekserne før ALU velger bare en annen kilde når videresending er i bruk. */}
        <Mux f={{ x: 520, y: 222, w: 26, h: 48 }} aktiv={aktiv("EX") && fwdA !== "00"} rolle={ROLLE_FOR.valg} />
        <Mux f={{ x: 520, y: 300, w: 26, h: 48 }} aktiv={aktiv("EX") && fwdB !== "00"} rolle={ROLLE_FOR.valg} />
        <Mux f={{ x: 572, y: 334, w: 22, h: 40 }} aktiv={aktiv("EX")} rolle={ROLLE_FOR.valg} />
        {/* Branch-komparatoren sjekker om de to operandene er like. PCSrc = branch og lik. */}
        <Boks f={{ x: 600, y: 404, w: 60, h: 34 }} linjer={[{ t: "=", fy: 0.66, fet: true }]} aktiv={beqEX} rolle={ROLLE_FOR.valg} storrelse={16} />
        <Boks f={{ x: 620, y: 458, w: 40, h: 30 }} linjer={[{ t: "&", fy: 0.7, fet: true }]} aktiv={flush("IF")} rolle={ROLLE_FOR.tilstand} storrelse={16} />
        <text x={672} y={478} style={{ ...HALO, fill: flush("IF") ? rolleStil(ROLLE_FOR.tilstand).side : "var(--muted)", fontSize: 11, fontWeight: 600 }}>PCSrc</text>
        {/* EX-flush: nuller kontrollsignalene i ID/EX når PCSrc flusher. */}
        <Mux f={{ x: 440, y: 140, w: 22, h: 40 }} aktiv={flush("ID")} rolle={ROLLE_FOR.tilstand} bunn="0" />
        <Trapes f={{ x: 612, y: 226, w: 66, h: 110 }} tekst="ALU" aktiv={aktiv("EX")} rolle={ROLLE_FOR.valg} />
        <Enhet f={{ x: 540, y: 552, w: 140, h: 50 }} linjer={["Videresending", "enhet"]} aktiv={aktiv("EX") && fwdNoe} rolle={ROLLE_FOR.valg} />
        <Boks
          f={{ x: 776, y: 236, w: 84, h: 96 }}
          linjer={[
            { t: "Data-", fy: 0.46, fet: true },
            { t: "minne", fy: 0.6, fet: true },
            { t: "Adresse", fx: 0.06, fy: 0.16, a: "start" },
            { t: "Skriv", fx: 0.06, fy: 0.86, a: "start" },
            { t: "Les", fx: 0.94, fy: 0.16, a: "end" },
          ]}
          aktiv={aktiv("MEM")}
          rolle={ROLLE_FOR.minne}
          storrelse={11}
        />
        <Mux f={{ x: 932, y: 262, w: 26, h: 52 }} aktiv={aktiv("WB")} rolle={ROLLE_FOR.mål} />

        {/* Markeringer: sirkler rundt enhetene som virker nå, som foreleseren gjør i presentasjonen. */}
        {stall && <Sirkel cx={355} cy={57} rx={82} ry={26} farge={rolleStil(ROLLE_FOR.tilstand).c} />}
        {stall && <Sirkel cx={74} cy={289} rx={34} ry={38} farge={rolleStil(ROLLE_FOR.tilstand).c} />}
        {aktiv("EX") && fwdNoe && <Sirkel cx={610} cy={577} rx={84} ry={34} farge={rolleStil(ROLLE_FOR.valg).c} />}
        {beqEX && <Sirkel cx={630} cy={421} rx={44} ry={26} farge={rolleStil(ROLLE_FOR.valg).c} />}

        {/* Samlebåndsregistrene. IF/ID holdes ved stans, og tømte registre er røde. */}
        {REGISTRE.map(r => {
          const innhold = r.navn === "IF/ID" ? idK : r.navn === "ID/EX" ? exK : r.navn === "EX/MEM" ? memK : wbK;
          const on = innhold !== undefined;
          return <Bar key={r.navn} navn={r.navn} x={r.x} aktiv={on} steg={r.steg} tekst={tekst(innhold)} tekstFarge={instrFarge(innhold)} hold={stall && r.navn === "IF/ID"} />;
        })}

        {/* Verdier og videresendingskoder. Verdiene får registerfargen når de er en avhengighet, ellers rollefargen for steget. */}
        {verdi(414, 228, idD?.rs1 !== undefined ? `x${idD.rs1}` : undefined, regEllerRolle(idD?.rs1, "ID"))}
        {verdi(414, 266, idD?.rs2 !== undefined ? `x${idD.rs2}` : undefined, regEllerRolle(idD?.rs2, "ID"))}
        {verdi(486, 214, exD ? `ForwardA ${fwdA}` : undefined, fwdA !== "00" ? regEllerRolle(exD?.rs1, "EX") : farge("EX").side, "start")}
        {verdi(486, 360, exD ? `ForwardB ${fwdB}` : undefined, fwdB !== "00" ? regEllerRolle(exD?.rs2, "EX") : farge("EX").side, "start")}
        {verdi(552, 238, aluA !== undefined ? String(aluA) : undefined, regEllerRolle(exD?.rs1, "EX"))}
        {verdi(600, 378, aluB !== undefined ? String(aluB) : undefined, bruker ? farge("EX").side : regEllerRolle(exD?.rs2, "EX"))}
        {verdi(684, 272, aluUt !== undefined && aluUt !== null ? String(aluUt) : undefined, farge("EX").side)}
        {verdi(768, 376, memData !== undefined ? `Skriv ${memData}` : memLes !== undefined && memLes !== null ? `Les ${memLes}` : undefined, farge("MEM").side)}
        {verdi(945, 250, wbVerdi !== undefined && wbVerdi !== null && wbD?.rd !== undefined ? `x${wbD.rd} = ${wbVerdi}` : undefined, regFarge(wbD?.rd) ?? farge("WB").side, "middle")}
        {stall && verdi(424, 30, "stans", rolleStil(ROLLE_FOR.tilstand).side)}

        {/* Forklaring av hva som er aktivt i sykelen */}
        {sim && <text x={12} y={612} style={{ ...HALO, fill: "var(--muted)", fontSize: 12 }}>{`Sykel ${c}`}</text>}

        {unntak && (
          <g>
            <rect x={10} y={330} width={60} height={18} rx={3} style={{ ...HALO, fill: "var(--surface)", stroke: "var(--muted)" }} />
            <text x={40} y={343} textAnchor="middle" style={{ ...HALO, fill: "var(--muted)", fontSize: 11, fontWeight: 600 }}>1C090000</text>
            <rect x={730} y={420} width={92} height={40} rx={4} style={{ ...HALO, fill: rolleStil(ROLLE_FOR.tilstand).bg, stroke: rolleStil(ROLLE_FOR.tilstand).c, strokeWidth: 2 }} />
            <text x={776} y={438} textAnchor="middle" style={{ ...HALO, fill: rolleStil(ROLLE_FOR.tilstand).tekst, fontSize: 12, fontWeight: 600 }}>SEPC</text>
            <text x={776} y={454} textAnchor="middle" style={{ ...HALO, fill: rolleStil(ROLLE_FOR.tilstand).tekst, fontSize: 12, fontWeight: 600 }}>SCAUSE</text>
            <path d="M650 336 V386 H740 V420" fill="none" strokeWidth={2} style={{ stroke: rolleStil(ROLLE_FOR.tilstand).c }} />
          </g>
        )}
      </svg>
    </div>
  );
}
