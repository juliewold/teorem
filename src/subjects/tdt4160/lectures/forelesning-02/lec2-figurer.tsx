import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Figurer for forelesning 2.
// Farger er Algdat-rollene fra F3 og F4. Tekst på pastellbakgrunn bruker tekstfargen for rollen, så figurene er lesbare i mørk modus.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

type Farge = { bg: string; tekst: string; c: string };

function rollefarge(r: Rolle): Farge {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c };
}

// Et bit som er 1 får verdi-fargen, og et bit som er 0 er nedtonet.
function bitFarge(verdi: number): Farge {
  return verdi === 1 ? rollefarge(ROLLE_FOR.verdi) : { bg: PANEL, tekst: MUTED, c: LINE };
}

function Figure({ label, width, height, children }: { label: string; width: number; height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width, maxWidth: "100%", height: "auto", display: "block" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

// Brikke med rollefarge. Teksten får tekstfargen for rollen, slik at den er lesbar på pastellbakgrunnen.
function Brikke({ x, y, w, h, rolle, tittel, under }: { x: number; y: number; w: number; h: number; rolle: Rolle; tittel: string; under?: string }) {
  const f = rollefarge(rolle);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={f.bg} stroke={f.c} strokeWidth={1.5} />
      <text x={x + w / 2} y={under ? y + h / 2 - 2 : y + h / 2 + 5} textAnchor="middle" style={{ fill: f.tekst }} fontSize={15} fontWeight={650}>{tittel}</text>
      {under && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" style={{ fill: f.tekst }} fontSize={12}>{under}</text>}
    </g>
  );
}

// «The Iron Law» som tre faktorer som ganges sammen. Hver faktor har sin rollefarge.
export function FigurIronLaw() {
  return (
    <Figure label="Tre faktorer ganges sammen og gir kjøretiden" width={640} height={130}>
      <Brikke x={20} y={20} w={170} h={62} rolle={ROLLE_FOR.instruksjon} tittel="Instruksjoner" under="antall i programmet" />
      <text x={205} y={58} textAnchor="middle" style={{ fill: INK }} fontSize={22}>×</text>
      <Brikke x={220} y={20} w={170} h={62} rolle={ROLLE_FOR.valg} tittel="Klokkesykler" under="per instruksjon (CPI)" />
      <text x={405} y={58} textAnchor="middle" style={{ fill: INK }} fontSize={22}>×</text>
      <Brikke x={420} y={20} w={200} h={62} rolle={ROLLE_FOR.tilstand} tittel="Sekunder" under="per klokkesykel (P = 1 / f)" />
      <text x={320} y={122} textAnchor="middle" style={{ fill: MUTED }} fontSize={13}>Produktet er kjøretiden i sekunder</text>
    </Figure>
  );
}

// En klokke som veksler mellom 0 og 1. Klokkeperioden er tiden mellom to like punkter.
export function FigurKlokke() {
  return (
    <Figure label="Firkantsignal for klokken. Klokkeperioden er tiden mellom to stigende kanter." width={560} height={165}>
      <path d="M20 110 L20 50 L120 50 L120 110 L220 110 L220 50 L320 50 L320 110 L420 110 L420 50 L520 50 L520 110 L540 110"
        fill="none" stroke={ledningFarge(true, ROLLE_FOR.tilstand)} strokeWidth={2.6} />
      <line x1={120} y1={24} x2={120} y2={120} stroke={MUTED} strokeDasharray="4 4" />
      <line x1={320} y1={24} x2={320} y2={120} stroke={MUTED} strokeDasharray="4 4" />
      <line x1={120} y1={136} x2={320} y2={136} stroke={ledningFarge(true, ROLLE_FOR.verdi)} strokeWidth={2} />
      <text x={220} y={20} textAnchor="middle" style={{ fill: INK }} fontSize={13}>Stigende kant: tilstanden endres (typisk)</text>
      <text x={220} y={150} textAnchor="middle" style={{ fill: INK }} fontSize={14} fontWeight={650}>Klokkeperiode = 1 / frekvens</text>
    </Figure>
  );
}

// Energi er effekt ganger tid. Arealet av rektangelet er energien.
export function FigurEnergi() {
  const a = { x: 60, y: 170, w: 6 * 40, h: 2 * 40 };
  const b = { x: 340, y: 170, w: 4 * 40, h: 3 * 40 };
  const fa = rollefarge(ROLLE_FOR.kilde);
  const fb = rollefarge(ROLLE_FOR.kilde2);
  return (
    <Figure label="To maskiner med samme energiforbruk: 6 s × 2 W og 4 s × 3 W gir begge 12 J" width={560} height={210}>
      <line x1={40} y1={180} x2={540} y2={180} stroke={MUTED} strokeWidth={1.4} />
      <line x1={40} y1={20} x2={40} y2={180} stroke={MUTED} strokeWidth={1.4} />
      <text x={20} y={22} style={{ fill: MUTED }} fontSize={12}>W</text>
      <text x={486} y={198} style={{ fill: MUTED }} fontSize={12}>tid (s)</text>
      <rect x={a.x} y={a.y - a.h} width={a.w} height={a.h} fill={fa.bg} stroke={fa.c} strokeWidth={1.5} />
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 - 4} textAnchor="middle" style={{ fill: fa.tekst }} fontSize={13} fontWeight={650}>Maskin A</text>
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 + 14} textAnchor="middle" style={{ fill: fa.tekst }} fontSize={13}>6 s · 2 W = 12 J</text>
      <rect x={b.x} y={b.y - b.h} width={b.w} height={b.h} fill={fb.bg} stroke={fb.c} strokeWidth={1.5} />
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 - 4} textAnchor="middle" style={{ fill: fb.tekst }} fontSize={13} fontWeight={650}>Maskin B</text>
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 + 14} textAnchor="middle" style={{ fill: fb.tekst }} fontSize={13}>4 s · 3 W = 12 J</text>
    </Figure>
  );
}

// Interaktiv Amdahl-oppgave. Hver del av kjøretiden har sin farge, og 5 piksler tilsvarer ett sekund.
export function FigurAmdahl() {
  const skala = 5;
  const rader = [
    { y: 40, tittel: "Før: 100 s", deler: [20, 30, 1, 49] },
    { y: 120, tittel: "Etter 2× multiplikasjon: 90 s", deler: [10, 30, 1, 49] },
  ];
  const farger: Farge[] = [
    rollefarge(ROLLE_FOR.instruksjon),
    rollefarge(ROLLE_FOR.valg),
    rollefarge(ROLLE_FOR.minne),
    { bg: PANEL, tekst: INK, c: LINE },
  ];
  const navn = ["Multiplikasjon", "Addisjon", "Lese inndata", "Annet"];
  return (
    <Figure label="To stolpediagrammer. Multiplikasjon halveres, og totaltiden går fra 100 s til 90 s." width={640} height={222}>
      {rader.map(rad => {
        let x = 20;
        return (
          <g key={rad.tittel}>
            <text x={20} y={rad.y - 12} style={{ fill: INK }} fontSize={13} fontWeight={650}>{rad.tittel}</text>
            {rad.deler.map((s, i) => {
              const bredde = s * skala;
              const f = farger[i];
              const el = (
                <g key={i}>
                  <rect x={x} y={rad.y} width={bredde} height={40} fill={f.bg} stroke={f.c} strokeWidth={1} />
                  {bredde > 24 && <text x={x + bredde / 2} y={rad.y + 25} textAnchor="middle" style={{ fill: f.tekst }} fontSize={12}>{s} s</text>}
                </g>
              );
              x += bredde;
              return el;
            })}
          </g>
        );
      })}
      {navn.map((n, i) => (
        <g key={n} transform={`translate(${20 + i * 150}, 166)`}>
          <rect x={0} y={0} width={14} height={14} fill={farger[i].bg} stroke={farger[i].c} />
          <text x={20} y={12} style={{ fill: INK }} fontSize={12}>{n}</text>
        </g>
      ))}
      <text x={20} y={206} style={{ fill: MUTED }} fontSize={12}>Multiplikasjon halveres i den nederste raden. De andre delene er uendret.</text>
    </Figure>
  );
}

// Et 8-bit tall med fortegn. Fortegnsbiten har vekt −128 og er oransje, og de andre bitene har vanlig vekt.
export function FigurTwosComplement() {
  const vekter = ["−128", "64", "32", "16", "8", "4", "2", "1"];
  const rader = [
    { y: 60, bits: "00000101", tittel: "+5" },
    { y: 130, bits: "11111011", tittel: "−5" },
  ];
  return (
    <Figure label="8 bit med to's komplement: 00000101 er 5, og 11111011 er −5" width={640} height={206}>
      {vekter.map((v, i) => (
        <text key={"v" + i} x={117 + i * 62} y={30} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>{v}</text>
      ))}
      {rader.map(rad => (
        <g key={rad.tittel}>
          <text x={20} y={rad.y + 26} style={{ fill: INK }} fontSize={16} fontWeight={650}>{rad.tittel}</text>
          {rad.bits.split("").map((bit, i) => {
            const f = i === 0 ? rollefarge(ROLLE_FOR.valg) : bitFarge(Number(bit));
            return (
              <g key={i}>
                <rect x={90 + i * 62} y={rad.y} width={54} height={44} rx={6} fill={f.bg} stroke={f.c} strokeWidth={1.4} />
                <text x={117 + i * 62} y={rad.y + 29} textAnchor="middle" style={{ fill: f.tekst }} fontSize={18} fontWeight={650}>{bit}</text>
              </g>
            );
          })}
        </g>
      ))}
      <text x={20} y={198} style={{ fill: MUTED }} fontSize={12}>11111011: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5</text>
    </Figure>
  );
}

// Et 32-bit ord i minnet består av fire byte. Neste ord ligger fire adresser lenger fram.
export function FigurOrdIMinnet() {
  const minne = rollefarge(ROLLE_FOR.minne);
  return (
    <Figure label="Fire byte som til sammen er ett 32-bit ord, med adressene +0 til +3" width={560} height={120}>
      {["B0", "B1", "B2", "B3"].map((navn, i) => (
        <g key={navn}>
          <rect x={60 + i * 110} y={20} width={100} height={44} rx={6} fill={i === 0 ? minne.bg : PANEL} stroke={i === 0 ? minne.c : LINE} strokeWidth={1.4} />
          <text x={110 + i * 110} y={47} textAnchor="middle" style={{ fill: i === 0 ? minne.tekst : INK }} fontSize={15} fontWeight={650}>{navn}</text>
          <text x={110 + i * 110} y={86} textAnchor="middle" style={{ fill: MUTED }} fontSize={13}>+{i}</text>
        </g>
      ))}
      <text x={280} y={112} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>Ett 32-bit ord = 4 byte. Neste ord starter på adresse +4.</text>
    </Figure>
  );
}

// Feltene i en R-type-instruksjon, med eksempelet add x11, x13, x14. Hvert felt har sin rollefarge, og bitene står i rekkefølge fra 31 til 0.
export function FigurInstruksjonsfelt() {
  const felt: Array<{ navn: string; bits: string; verdi: string; rolle: Rolle; bredde: number }> = [
    { navn: "funct7", bits: "0000000", verdi: "", rolle: ROLLE_FOR.valg, bredde: 7 },
    { navn: "rs2", bits: "01110", verdi: "x14", rolle: ROLLE_FOR.kilde2, bredde: 5 },
    { navn: "rs1", bits: "01101", verdi: "x13", rolle: ROLLE_FOR.kilde, bredde: 5 },
    { navn: "funct3", bits: "000", verdi: "", rolle: ROLLE_FOR.valg, bredde: 3 },
    { navn: "rd", bits: "01011", verdi: "x11", rolle: ROLLE_FOR.mål, bredde: 5 },
    { navn: "opcode", bits: "0110011", verdi: "", rolle: ROLLE_FOR.instruksjon, bredde: 7 },
  ];
  const enhet = 18;
  let x = 20;
  const posisjoner = felt.map(f => {
    const p = { x, bredde: f.bredde * enhet };
    x += f.bredde * enhet;
    return p;
  });
  return (
    <Figure label="R-type-instruksjonen add x11, x13, x14 delt i felt: funct7, rs2, rs1, funct3, rd og opcode" width={640} height={200}>
      {felt.map((f, i) => {
        const p = posisjoner[i];
        const farge = rollefarge(f.rolle);
        const tittel = f.verdi ? `${f.navn} · ${f.verdi}` : f.navn;
        return (
          <g key={f.navn}>
            <rect x={p.x} y={60} width={p.bredde} height={62} rx={6} fill={farge.bg} stroke={farge.c} strokeWidth={1.5} />
            <text x={p.x + p.bredde / 2} y={82} textAnchor="middle" style={{ fill: farge.tekst }} fontSize={12} fontWeight={650}>{tittel}</text>
            <text x={p.x + p.bredde / 2} y={106} textAnchor="middle" style={{ fill: farge.tekst }} fontSize={13} fontFamily="ui-monospace, monospace">{f.bits}</text>
          </g>
        );
      })}
      <text x={20} y={52} style={{ fill: MUTED }} fontSize={12}>bit 31–25</text>
      <text x={posisjoner[5].x} y={52} style={{ fill: MUTED }} fontSize={12}>bit 6–0</text>
      <text x={20} y={150} style={{ fill: INK }} fontSize={13}>add x11, x13, x14: legg sammen x13 og x14, og skriv summen til x11.</text>
      <text x={20} y={172} style={{ fill: MUTED }} fontSize={12}>Registernumrene er 5 bit hver, og x11 er 01011. Opcode og funct-feltene står i tabellen i oppgaven.</text>
    </Figure>
  );
}

// lw med adresse: basisregisteret pluss offset gir adressen i minnet. Eksemplet er lw x9, 8(x14) med x14 = 0x10000000.
export function FigurLwAdresse() {
  return (
    <Figure label="Adressen i lw x9, 8(x14) er verdien i x14 pluss offset 8, altså 0x10000008" width={640} height={150}>
      <Brikke x={20} y={30} w={200} h={62} rolle={ROLLE_FOR.kilde} tittel="x14 = 0x10000000" under="basisregisteret" />
      <text x={240} y={68} textAnchor="middle" style={{ fill: INK }} fontSize={22}>+</text>
      <Brikke x={260} y={30} w={120} h={62} rolle={ROLLE_FOR.verdi} tittel="8" under="offset" />
      <text x={400} y={68} textAnchor="middle" style={{ fill: INK }} fontSize={22}>=</text>
      <Brikke x={420} y={30} w={200} h={62} rolle={ROLLE_FOR.minne} tittel="0x10000008" under="adressen i minnet" />
      <text x={20} y={130} style={{ fill: MUTED }} fontSize={12}>Offset kan være negativ, for eksempel −4(x6). Adressen blir da lavere enn basisregisteret.</text>
    </Figure>
  );
}

// Heksadesimalt siffer og binært: hvert siffer er fire bit. Eksemplet er 0x7FB.
export function FigurHexBit() {
  const siffer = ["7", "F", "B"];
  const grupper = ["0111", "1111", "1011"];
  return (
    <Figure label="0x7FB er 0111 1111 1011 i binær. Hvert heksasiffer er fire bit." width={640} height={180}>
      {siffer.map((s, g) => {
        const x0 = 60 + g * 190;
        return (
          <g key={s}>
            <text x={x0 + 70} y={34} textAnchor="middle" style={{ fill: INK }} fontSize={22} fontWeight={700}>{s}</text>
            {grupper[g].split("").map((bit, i) => {
              const f = bitFarge(Number(bit));
              const x = x0 + i * 40;
              return (
                <g key={i}>
                  <rect x={x} y={52} width={36} height={40} rx={5} fill={f.bg} stroke={f.c} strokeWidth={1.3} />
                  <text x={x + 18} y={78} textAnchor="middle" style={{ fill: f.tekst }} fontSize={17} fontWeight={650}>{bit}</text>
                  <text x={x + 18} y={108} textAnchor="middle" style={{ fill: MUTED }} fontSize={11}>{[8, 4, 2, 1][i]}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x={20} y={150} style={{ fill: INK }} fontSize={13}>0x7FB = 0111 1111 1011, som er 2043 uten fortegn.</text>
    </Figure>
  );
}

// Fortegnsutvidelse: −5 i 8 bit blir 12 bit ved å kopiere fortegnsbiten til venstre. Verdien endrer seg ikke.
export function FigurFortegnsutvidelse() {
  const atte = "11111011".split("");
  const tolv = "111111111011".split("");
  const kopiert = tolv.length - atte.length;
  return (
    <Figure label="−5 i 8 bit er 11111011, og i 12 bit er den 111111111011. De fire nye bitene er kopier av fortegnsbiten." width={640} height={220}>
      <text x={20} y={58} style={{ fill: INK }} fontSize={14} fontWeight={650}>8 bit</text>
      {atte.map((bit, i) => {
        const f = i === 0 ? rollefarge(ROLLE_FOR.valg) : bitFarge(Number(bit));
        return (
          <g key={"a" + i}>
            <rect x={130 + i * 62} y={36} width={54} height={44} rx={6} fill={f.bg} stroke={f.c} strokeWidth={1.4} />
            <text x={157 + i * 62} y={65} textAnchor="middle" style={{ fill: f.tekst }} fontSize={18} fontWeight={650}>{bit}</text>
          </g>
        );
      })}
      <text x={20} y={138} style={{ fill: INK }} fontSize={14} fontWeight={650}>12 bit</text>
      {tolv.map((bit, i) => {
        const f = i < kopiert ? rollefarge(ROLLE_FOR.valg) : bitFarge(Number(bit));
        const x = 130 + i * 40;
        return (
          <g key={"t" + i}>
            <rect x={x} y={116} width={36} height={40} rx={5} fill={f.bg} stroke={f.c} strokeWidth={i < kopiert ? 1.8 : 1.3} strokeDasharray={i < kopiert ? "3 2" : undefined} />
            <text x={x + 18} y={142} textAnchor="middle" style={{ fill: f.tekst }} fontSize={16} fontWeight={650}>{bit}</text>
          </g>
        );
      })}
      <text x={20} y={190} style={{ fill: MUTED }} fontSize={12}>De stiplede bitene er kopier av fortegnsbiten. Begge er −5: −128 + 123 = −5, og −2048 + 2043 = −5.</text>
    </Figure>
  );
}

// Samme endring, to måter å si det på. u = 100 s er før, og n = 80 s er etter. Den tapte tiden er oransje.
export function FigurSammeEndring() {
  const u = 100;
  const n = 80;
  const skala = 4;
  const x0 = 170;
  const minne = rollefarge(ROLLE_FOR.minne);
  const ny = rollefarge(ROLLE_FOR.verdi);
  const tapt = rollefarge(ROLLE_FOR.valg);
  return (
    <Figure label="Før 100 s og etter 80 s. Kjøretiden er redusert med 20 s, og speedupen er 1,25." width={640} height={190}>
      <text x={20} y={52} style={{ fill: INK }} fontSize={14} fontWeight={650}>Før (u)</text>
      <rect x={x0} y={30} width={u * skala} height={40} rx={5} fill={minne.bg} stroke={minne.c} strokeWidth={1.4} />
      <text x={x0 + 10} y={55} style={{ fill: minne.tekst }} fontSize={14} fontWeight={650}>{u} s</text>
      <text x={20} y={112} style={{ fill: INK }} fontSize={14} fontWeight={650}>Etter (n)</text>
      <rect x={x0} y={90} width={n * skala} height={40} rx={5} fill={ny.bg} stroke={ny.c} strokeWidth={1.4} />
      <text x={x0 + 10} y={115} style={{ fill: ny.tekst }} fontSize={14} fontWeight={650}>{n} s</text>
      <rect x={x0 + n * skala} y={90} width={(u - n) * skala} height={40} rx={5} fill={tapt.bg} stroke={tapt.c} strokeWidth={1.4} strokeDasharray="4 3" />
      <text x={x0 + n * skala + ((u - n) * skala) / 2} y={115} textAnchor="middle" style={{ fill: tapt.tekst }} fontSize={13} fontWeight={650}>−20 s</text>
      <text x={20} y={160} style={{ fill: INK }} fontSize={13}>Speedup u / n = 100 / 80 = 1,25 (et forhold uten enhet)</text>
      <text x={20} y={180} style={{ fill: INK }} fontSize={13}>Prosentvis ytelsesforbedring: u / n − 1 = 25 %. Redusert kjøretid er 20 %.</text>
    </Figure>
  );
}

// Tekst i figurene. Fargen settes som inline stil, slik at den vinner over den delte regelen for SVG-tekst.
function Tx({ x, y, fill = INK, size = 13, bold = false, anchor = "start", mono = false, children }: { x: number; y: number; fill?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; mono?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 650 : 400} fontFamily={mono ? "ui-monospace, monospace" : undefined} style={{ fill }}>
      {children}
    </text>
  );
}

// Kjøretid er tiden for ett program. Gjennomstrømning er hvor mange programmer som blir ferdige per sekund.
// Eksempelet er illustrasjon med egne tall: én kjerne bruker 2 s per program, og fire kjerner bruker 4 s per program.
export function FigurKjoretidOgGjennomstromning() {
  const x0 = 200;
  const perSek = 60;
  const a = rollefarge(ROLLE_FOR.kilde);
  const b = rollefarge(ROLLE_FOR.mål);
  return (
    <Figure label="En kjerne fullfører to programmer på 4 s, og fire kjerner fullfører fire programmer på 4 s. Kjøretiden per program er 2 s og 4 s." width={640} height={262}>
      <Tx x={20} y={26} bold>Én kjerne, to program etter hverandre</Tx>
      {[0, 1].map(i => (
        <g key={"a" + i}>
          <rect x={x0 + i * 2 * perSek} y={36} width={2 * perSek} height={30} rx={6} fill={a.bg} stroke={a.c} strokeWidth={1.4} />
          <Tx x={x0 + i * 2 * perSek + perSek} y={56} fill={a.tekst} anchor="middle" size={12}>program {i + 1}</Tx>
        </g>
      ))}
      <Tx x={455} y={50} size={12}>Kjøretid: 2 s</Tx>
      <Tx x={455} y={66} size={12}>Gjennomstrømning: 0,5/s</Tx>

      <Tx x={20} y={110} bold>Fire kjerner, fire program samtidig</Tx>
      {[0, 1, 2, 3].map(i => (
        <g key={"b" + i}>
          <rect x={x0} y={122 + i * 26} width={4 * perSek} height={20} rx={6} fill={b.bg} stroke={b.c} strokeWidth={1.4} />
          <Tx x={x0 + 8} y={136 + i * 26} fill={b.tekst} size={11}>program {i + 1}</Tx>
        </g>
      ))}
      <Tx x={455} y={150} size={12}>Kjøretid: 4 s</Tx>
      <Tx x={455} y={166} size={12}>Gjennomstrømning: 1/s</Tx>

      {[0, 2, 4].map(s => (
        <Tx key={s} x={x0 + s * perSek} y={246} anchor="middle" fill={MUTED} size={11}>{s} s</Tx>
      ))}
    </Figure>
  );
}

// Iron Law med fargekodede mellomregninger. Eksempel: 2 · 10⁹ instruksjoner, CPI 1,5 og f = 2 GHz.
export function FigurIronLawSteg() {
  return (
    <Figure label="Eksempel på The Iron Law: 2 milliarder instruksjoner, CPI 1,5 og 2 GHz gir 1,5 sekunder." width={640} height={246}>
      <Brikke x={20} y={24} w={170} h={58} rolle={ROLLE_FOR.instruksjon} tittel="I = 2 · 10⁹" under="instruksjoner" />
      <Tx x={204} y={60} anchor="middle" size={22}>×</Tx>
      <Brikke x={220} y={24} w={170} h={58} rolle={ROLLE_FOR.valg} tittel="CPI = 1,5" under="sykler per instruksjon" />
      <Tx x={404} y={60} anchor="middle" size={22}>=</Tx>
      <Brikke x={420} y={24} w={200} h={58} rolle={ROLLE_FOR.tilstand} tittel="3 · 10⁹ sykler" under="I · CPI" />

      <Brikke x={20} y={122} w={170} h={58} rolle={ROLLE_FOR.tilstand} tittel="3 · 10⁹ sykler" under="fra raden over" />
      <Tx x={204} y={158} anchor="middle" size={22}>÷</Tx>
      <Brikke x={220} y={122} w={170} h={58} rolle={ROLLE_FOR.verdi} tittel="f = 2 GHz" under="= 2 · 10⁹ sykler/s" />
      <Tx x={404} y={158} anchor="middle" size={22}>=</Tx>
      <Brikke x={420} y={122} w={200} h={58} rolle={ROLLE_FOR.mål} tittel="T = 1,5 s" under="kjøretiden" />

      <Tx x={20} y={220} fill={MUTED} size={12}>Klokkeperioden er P = 1 / f = 0,5 ns. Hz betyr sykler per sekund, så svaret blir i sekunder.</Tx>
    </Figure>
  );
}

// Amdahls lov som tidslinjer før og etter. Bare multiplikasjonen er forbedret, og den blir to ganger raskere.
export function FigurAmdahlTidslinje() {
  const x0 = 120;
  const k = 4.5;
  const v = rollefarge(ROLLE_FOR.valg);
  const i = rollefarge(ROLLE_FOR.instruksjon);
  const m = rollefarge(ROLLE_FOR.minne);
  const rest: Farge = { bg: PANEL, tekst: INK, c: LINE };
  return (
    <Figure label="Tidslinjer før og etter: multiplikasjon 20 s, addisjon 30 s, lesing 1 s og resten 49 s. Etter forbedringen blir multiplikasjonen 10 s, og totalt 90 s." width={640} height={230}>
      <Tx x={20} y={62} bold>Før</Tx>
      <Tx x={20} y={80} fill={MUTED} size={12}>100 s</Tx>
      <rect x={x0} y={40} width={20 * k} height={40} rx={4} fill={v.bg} stroke={v.c} strokeWidth={1.4} />
      <Tx x={x0 + 10 * k} y={64} fill={v.tekst} anchor="middle" size={12}>mult. 20 s</Tx>
      <rect x={x0 + 20 * k} y={40} width={30 * k} height={40} rx={4} fill={i.bg} stroke={i.c} strokeWidth={1.4} />
      <Tx x={x0 + 35 * k} y={64} fill={i.tekst} anchor="middle" size={12}>addisjon 30 s</Tx>
      <rect x={x0 + 50 * k} y={40} width={1 * k} height={40} fill={m.c} />
      <rect x={x0 + 51 * k} y={40} width={49 * k} height={40} rx={4} fill={rest.bg} stroke={rest.c} strokeWidth={1.4} />
      <Tx x={x0 + 75.5 * k} y={64} anchor="middle" size={12}>resten 49 s</Tx>

      <Tx x={20} y={162} bold>Etter</Tx>
      <Tx x={20} y={180} fill={MUTED} size={12}>90 s</Tx>
      <rect x={x0} y={140} width={10 * k} height={40} rx={4} fill={v.bg} stroke={v.c} strokeWidth={2.2} />
      <Tx x={x0 + 5 * k} y={164} fill={v.tekst} anchor="middle" size={12}>10 s</Tx>
      <rect x={x0 + 10 * k} y={140} width={30 * k} height={40} rx={4} fill={i.bg} stroke={i.c} strokeWidth={1.4} />
      <Tx x={x0 + 25 * k} y={164} fill={i.tekst} anchor="middle" size={12}>addisjon 30 s</Tx>
      <rect x={x0 + 40 * k} y={140} width={1 * k} height={40} fill={m.c} />
      <rect x={x0 + 41 * k} y={140} width={49 * k} height={40} rx={4} fill={rest.bg} stroke={rest.c} strokeWidth={1.4} />
      <Tx x={x0 + 65.5 * k} y={164} anchor="middle" size={12}>resten 49 s</Tx>

      <Tx x={20} y={214} size={13}>Speedup = 100 / 90 = 1,11, altså 11 % forbedring. Bare multiplikasjonen er forbedret.</Tx>
    </Figure>
  );
}

// Samme arbeid på én kjerne og på fire kjerner. Hver oppgave tar 4 s.
export function FigurKjerner() {
  const k = 30;
  const x0 = 120;
  const c = rollefarge(ROLLE_FOR.kilde);
  const d = rollefarge(ROLLE_FOR.mål);
  return (
    <Figure label="Fire oppgaver på 4 s hver. På én kjerne tar det 16 s, og på fire kjerner tar det 4 s." width={640} height={268}>
      <Tx x={20} y={68} bold>Én kjerne</Tx>
      <Tx x={20} y={86} fill={MUTED} size={12}>16 s totalt</Tx>
      {[0, 1, 2, 3].map(i => (
        <g key={"e" + i}>
          <rect x={x0 + i * 4 * k} y={52} width={4 * k} height={30} rx={4} fill={c.bg} stroke={c.c} strokeWidth={1.4} />
          <Tx x={x0 + i * 4 * k + 2 * k} y={72} fill={c.tekst} anchor="middle" size={12}>oppgave {i + 1}</Tx>
        </g>
      ))}

      <Tx x={20} y={160} bold>Fire kjerner</Tx>
      <Tx x={20} y={178} fill={MUTED} size={12}>4 s totalt</Tx>
      {[0, 1, 2, 3].map(i => (
        <g key={"f" + i}>
          <rect x={x0} y={130 + i * 28} width={4 * k} height={22} rx={4} fill={d.bg} stroke={d.c} strokeWidth={1.4} />
          <Tx x={x0 + 2 * k} y={145 + i * 28} fill={d.tekst} anchor="middle" size={11}>oppgave {i + 1}</Tx>
        </g>
      ))}
      <Tx x={20} y={262} fill={MUTED} size={12}>Oppgavene er uavhengige av hverandre. Hvis de ikke er det, kan de ikke kjøres samtidig.</Tx>
    </Figure>
  );
}

// Registre og en add-instruksjon. Verdiene i kildene leses, ALU-en legger dem sammen, og resultatet skrives til rd.
export function FigurRegistre() {
  const rs1 = rollefarge(ROLLE_FOR.kilde);
  const rs2 = rollefarge(ROLLE_FOR.kilde2);
  const rd = rollefarge(ROLLE_FOR.mål);
  const alu = rollefarge(ROLLE_FOR.valg);
  return (
    <Figure label="add x11, x13, x14 leser x13 = 5 og x14 = 7, legger dem sammen i ALU-en, og skriver 12 til x11." width={640} height={244}>
      <rect x={20} y={40} width={140} height={48} rx={8} fill={rs1.bg} stroke={rs1.c} strokeWidth={1.5} />
      <Tx x={90} y={62} fill={rs1.tekst} anchor="middle" bold mono>x13 = 5</Tx>
      <Tx x={90} y={78} fill={rs1.tekst} anchor="middle" size={11}>rs1: første kilde</Tx>

      <rect x={20} y={104} width={140} height={48} rx={8} fill={rs2.bg} stroke={rs2.c} strokeWidth={1.5} />
      <Tx x={90} y={126} fill={rs2.tekst} anchor="middle" bold mono>x14 = 7</Tx>
      <Tx x={90} y={142} fill={rs2.tekst} anchor="middle" size={11}>rs2: andre kilde</Tx>

      <line x1={160} y1={64} x2={230} y2={80} stroke={MUTED} strokeWidth={1.8} />
      <line x1={160} y1={128} x2={230} y2={112} stroke={MUTED} strokeWidth={1.8} />

      <rect x={230} y={66} width={110} height={60} rx={10} fill={alu.bg} stroke={alu.c} strokeWidth={1.5} />
      <Tx x={285} y={92} fill={alu.tekst} anchor="middle" bold size={18}>+</Tx>
      <Tx x={285} y={112} fill={alu.tekst} anchor="middle" size={11}>ALU</Tx>

      <line x1={340} y1={96} x2={400} y2={96} stroke={MUTED} strokeWidth={1.8} />

      <rect x={400} y={70} width={150} height={52} rx={8} fill={rd.bg} stroke={rd.c} strokeWidth={1.5} />
      <Tx x={475} y={93} fill={rd.tekst} anchor="middle" bold mono>x11 = 12</Tx>
      <Tx x={475} y={110} fill={rd.tekst} anchor="middle" size={11}>rd: resultatet</Tx>

      <rect x={20} y={176} width={140} height={44} rx={8} fill={PANEL} stroke={LINE} strokeWidth={1.4} />
      <Tx x={90} y={198} anchor="middle" bold mono>x0 = 0</Tx>
      <Tx x={90} y={214} anchor="middle" fill={MUTED} size={11}>kan ikke endres</Tx>

      <Tx x={190} y={204} size={13}>add x11, x13, x14 gjør Reg[11] = Reg[13] + Reg[14] = 5 + 7 = 12.</Tx>
    </Figure>
  );
}

// Plassverdiene i et binært tall. Hver bit har verdien 2 i potens av posisjonen, og tallet er summen av plassverdiene som er 1.
export function FigurPlassverdi() {
  const bits: Array<0 | 1> = [0, 1, 0, 1, 1, 0, 1, 0];
  const vekt = [128, 64, 32, 16, 8, 4, 2, 1];
  const verdi = rollefarge(ROLLE_FOR.verdi);
  return (
    <Figure label="Tallet 01011010 er 64 + 16 + 8 + 2, altså 90. Hver bit har plassverdi 2 i potens av posisjonen." width={640} height={196}>
      {bits.map((b, i) => {
        const x = 40 + i * 74;
        const f = b === 1 ? verdi : { bg: PANEL, tekst: MUTED, c: LINE };
        return (
          <g key={i}>
            <Tx x={x + 26} y={30} fill={MUTED} anchor="middle" size={12}>{vekt[i]}</Tx>
            <rect x={x} y={40} width={52} height={40} rx={6} fill={f.bg} stroke={f.c} strokeWidth={1.4} />
            <Tx x={x + 26} y={66} fill={f.tekst} anchor="middle" bold mono size={16}>{b}</Tx>
            <Tx x={x + 26} y={100} fill={b === 1 ? INK : MUTED} anchor="middle" size={12}>{b === 1 ? `+${vekt[i]}` : "0"}</Tx>
          </g>
        );
      })}
      <Tx x={40} y={150} bold size={15}>64 + 16 + 8 + 2 = 90</Tx>
      <Tx x={40} y={176} fill={MUTED} size={12}>Plassverdiene er 2<tspan dy="-5" fontSize={9}>7</tspan> til 2<tspan dy="-5" fontSize={9}>0</tspan> fra venstre mot høyre.</Tx>
    </Figure>
  );
}

// To's komplement for −5 i 8 bit: start med 5, inverter alle bit, og legg til 1.
// To's komplement av 5 i 8 bit, steg for steg. Hvert trinn viser bitmønsteret etter trinnet, og steget styres av forelesningens knapper.
const TWOS_TRINN_BITS = ["00000101", "11111010", "11111011"];
const TWOS_TRINN_TITTEL = ["Start: 5 med 8 bit", "Inverter alle bit", "Legg til 1, som gir −5"];
export function FigurTwosTrinn({ steg }: { steg: number }) {
  const bits = TWOS_TRINN_BITS[steg];
  const tittel = TWOS_TRINN_TITTEL[steg];
  return (
    <Figure label={`To's komplement av 5 i 8 bit, trinn ${steg + 1} av 3: ${tittel}. Bitmønsteret er ${bits.replace(/(.{4})(?=.)/g, "$1 ")}.`} width={640} height={130}>
      <Tx x={20} y={28} bold size={15}>{tittel}</Tx>
      {bits.split("").map((bit, i) => {
        const f = i === 0 ? rollefarge(ROLLE_FOR.valg) : bitFarge(Number(bit));
        const x = 90 + i * 62;
        return (
          <g key={i}>
            <rect x={x} y={44} width={54} height={50} rx={6} fill={f.bg} stroke={f.c} strokeWidth={1.6} />
            <Tx x={x + 27} y={76} anchor="middle" bold size={20} fill={f.tekst} mono>{bit}</Tx>
          </g>
        );
      })}
      <Tx x={20} y={118} size={12} fill={MUTED}>Fortegnsbiten er oransje. Den har vekt −128 i 8 bit.</Tx>
    </Figure>
  );
}

// Overflyt med 8 bit og fortegn. 127 + 1 får ikke plass, og resultatet blir −128.
export function FigurOverflyt() {
  const x0 = 40;
  const x1 = 600;
  const skala = (x1 - x0) / 255;
  const xv = (v: number) => x0 + (v + 128) * skala;
  const valg = rollefarge(ROLLE_FOR.valg);
  return (
    <Figure label="Tallområdet for 8 bit med fortegn går fra −128 til 127. 127 + 1 blir −128, altså overflyt." width={640} height={210}>
      <line x1={x0} y1={130} x2={x1} y2={130} stroke={MUTED} strokeWidth={2} />
      {[-128, 0, 127].map(v => (
        <g key={v}>
          <line x1={xv(v)} y1={124} x2={xv(v)} y2={136} stroke={MUTED} strokeWidth={1.6} />
          <Tx x={xv(v)} y={156} anchor="middle" size={12} fill={MUTED}>{v}</Tx>
        </g>
      ))}
      <path d={`M ${xv(127)} 122 Q 320 -10 ${xv(-128)} 122`} fill="none" stroke={valg.c} strokeWidth={2.2} strokeDasharray="6 4" />
      <Tx x={320} y={26} anchor="middle" fill={valg.tekst} bold size={14}>overflyt: 127 + 1 = 128</Tx>
      <Tx x={320} y={44} anchor="middle" fill={valg.tekst} size={13}>128 får ikke plass, og bitmønsteret 1000 0000 er −128</Tx>
      <Tx x={20} y={196} size={13}>Overflyt er når resultatet ligger utenfor området −128 til 127. Summen blir da feil.</Tx>
    </Figure>
  );
}

// Uttrykket f = (g + h) − (i + j) som et tre. Hver operasjon blir én instruksjon, og registrene er valgt i metoden.
export function FigurUttrykkTre() {
  return (
    <Figure label="Uttrykket f = (g + h) − (i + j) som tre: sub x10 får summene fra add x5 og add x6" width={640} height={240}>
      <Brikke x={260} y={14} w={120} h={52} rolle={ROLLE_FOR.instruksjon} tittel="sub x10, x5, x6" under="f" />
      <line x1={320} y1={66} x2={160} y2={104} stroke={MUTED} strokeWidth={1.4} />
      <line x1={320} y1={66} x2={480} y2={104} stroke={MUTED} strokeWidth={1.4} />
      <Brikke x={90} y={104} w={140} h={52} rolle={ROLLE_FOR.valg} tittel="add x5, x11, x12" under="x5 = g + h" />
      <Brikke x={410} y={104} w={140} h={52} rolle={ROLLE_FOR.valg} tittel="add x6, x13, x14" under="x6 = i + j" />
      <line x1={160} y1={156} x2={100} y2={190} stroke={MUTED} strokeWidth={1.2} />
      <line x1={160} y1={156} x2={220} y2={190} stroke={MUTED} strokeWidth={1.2} />
      <line x1={480} y1={156} x2={420} y2={190} stroke={MUTED} strokeWidth={1.2} />
      <line x1={480} y1={156} x2={540} y2={190} stroke={MUTED} strokeWidth={1.2} />
      <Brikke x={40} y={190} w={110} h={38} rolle={ROLLE_FOR.kilde} tittel="g = x11" />
      <Brikke x={170} y={190} w={110} h={38} rolle={ROLLE_FOR.kilde} tittel="h = x12" />
      <Brikke x={360} y={190} w={110} h={38} rolle={ROLLE_FOR.kilde} tittel="i = x13" />
      <Brikke x={490} y={190} w={110} h={38} rolle={ROLLE_FOR.kilde} tittel="j = x14" />
    </Figure>
  );
}

// R-format slik feltene står på referansekortet. Bitposisjonene er fra bit-feltdiagrammet på kortet.
// Opcode- og funct-verdiene står ikke på kortet, og er derfor ikke med i figuren.
export function FigurRefKortRFormat() {
  const felt: Array<{ navn: string; bits: string; rolle: Rolle; bredde: number }> = [
    { navn: "func7", bits: "31–25", rolle: ROLLE_FOR.valg, bredde: 7 },
    { navn: "rs2", bits: "24–20", rolle: ROLLE_FOR.kilde2, bredde: 5 },
    { navn: "rs1", bits: "19–15", rolle: ROLLE_FOR.kilde, bredde: 5 },
    { navn: "func3", bits: "14–12", rolle: ROLLE_FOR.valg, bredde: 3 },
    { navn: "rd", bits: "11–7", rolle: ROLLE_FOR.mål, bredde: 5 },
    { navn: "opcode", bits: "6–0", rolle: ROLLE_FOR.instruksjon, bredde: 7 },
  ];
  const enhet = 18;
  let x = 20;
  const pos = felt.map(f => {
    const p = { x, bredde: f.bredde * enhet };
    x += f.bredde * enhet;
    return p;
  });
  return (
    <Figure label="R-format på referansekortet: func7 bit 31–25, rs2 bit 24–20, rs1 bit 19–15, func3 bit 14–12, rd bit 11–7 og opcode bit 6–0" width={640} height={170}>
      {felt.map((f, i) => {
        const p = pos[i];
        const farge = rollefarge(f.rolle);
        return (
          <g key={f.navn}>
            <rect x={p.x} y={56} width={p.bredde} height={58} rx={6} fill={farge.bg} stroke={farge.c} strokeWidth={1.5} />
            <text x={p.x + p.bredde / 2} y={80} textAnchor="middle" style={{ fill: farge.tekst }} fontSize={12} fontWeight={650}>{f.navn}</text>
            <text x={p.x + p.bredde / 2} y={102} textAnchor="middle" style={{ fill: farge.tekst }} fontSize={12} fontFamily="ui-monospace, monospace">{f.bits}</text>
          </g>
        );
      })}
      <text x={20} y={140} style={{ fill: INK }} fontSize={13}>Finn formatet i instruksjonslisten på kortet, og les bitposisjonene fra bit-diagrammet.</text>
      <text x={20} y={160} style={{ fill: MUTED }} fontSize={12}>Opcode og funct-verdiene står ikke på kortet. De oppgis i oppgaven.</text>
    </Figure>
  );
}

// Amdahls tak: med 90 % av kjøretiden forbedret går speedupen mot 10, uansett hvor stor forbedringsfaktoren er.
const AMDAHL_TAK_DATA = [
  { s: "2", verdi: 1 / (0.1 + 0.9 / 2) },
  { s: "4", verdi: 1 / (0.1 + 0.9 / 4) },
  { s: "10", verdi: 1 / (0.1 + 0.9 / 10) },
  { s: "100", verdi: 1 / (0.1 + 0.9 / 100) },
];
export function FigurAmdahlTak() {
  const skala = 16;
  const basis = 200;
  return (
    <Figure label="Speedup med 90 % forbedret: 1,82 for s = 2, 3,08 for s = 4, 5,26 for s = 10 og 9,17 for s = 100. Taket er 10." width={640} height={250}>
      <line x1={40} y1={basis} x2={600} y2={basis} stroke={MUTED} strokeWidth={1.4} />
      <line x1={40} y1={basis - 10 * skala} x2={600} y2={basis - 10 * skala} stroke={MUTED} strokeDasharray="5 4" />
      <text x={44} y={basis - 10 * skala + 18} textAnchor="start" style={{ fill: INK }} fontSize={12} fontWeight={650}>Tak: 1 / (1 − f) = 10</text>
      {AMDAHL_TAK_DATA.map((d, i) => {
        const x = 90 + i * 130;
        const h = d.verdi * skala;
        const f = rollefarge(ROLLE_FOR.verdi);
        return (
          <g key={d.s}>
            <rect x={x} y={basis - h} width={70} height={h} rx={5} fill={f.bg} stroke={f.c} strokeWidth={1.4} />
            <text x={x + 35} y={basis - h - 6} textAnchor="middle" style={{ fill: f.tekst }} fontSize={13} fontWeight={650}>{d.verdi.toFixed(2).replace(".", ",")}</text>
            <text x={x + 35} y={basis + 20} textAnchor="middle" style={{ fill: INK }} fontSize={13}>s = {d.s}</text>
          </g>
        );
      })}
      <text x={20} y={22} style={{ fill: MUTED }} fontSize={12}>Speedup</text>
      <text x={320} y={242} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>Forbedringsfaktoren s øker, men speedupen stopper under 10</text>
    </Figure>
  );
}

// Logisk og aritmetisk høyreskift av 1111 0000 med to plasser. Den aritmetiske kopierer fortegnsbiten.
export function FigurSkift() {
  const rader = [
    { tittel: "Utgangspunkt", bits: "11110000", tekst: "−16 med fortegn (8 bit)" },
    { tittel: "Logisk høyreskift 2", bits: "00111100", tekst: "Nye bit til venstre er 0" },
    { tittel: "Aritmetisk høyreskift 2", bits: "11111100", tekst: "Fortegnsbiten kopieres: −4" },
  ];
  return (
    <Figure label="1111 0000 flyttes to plasser til høyre. Logisk gir 0011 1100, og aritmetisk gir 1111 1100." width={640} height={210}>
      {rader.map((r, ri) => {
        const y = 30 + ri * 62;
        return (
          <g key={r.tittel}>
            <text x={20} y={y + 17} style={{ fill: INK }} fontSize={13} fontWeight={650}>{r.tittel}</text>
            {r.bits.split("").map((b, i) => {
              const f = bitFarge(Number(b));
              return (
                <g key={i}>
                  <rect x={220 + i * 40} y={y} width={34} height={30} rx={5} fill={f.bg} stroke={f.c} strokeWidth={1} />
                  <text x={237 + i * 40} y={y + 20} textAnchor="middle" style={{ fill: f.tekst }} fontSize={14} fontFamily="ui-monospace, monospace">{b}</text>
                </g>
              );
            })}
            <text x={220} y={y + 48} style={{ fill: MUTED }} fontSize={12}>{r.tekst}</text>
          </g>
        );
      })}
    </Figure>
  );
}

// Fra instruksjoner til sekunder: tre tall ganges sammen, og enhetene forkortes bort. Samme tall som i Iron Law-eksemplet.
export function FigurFraInstruksjonTilSekund() {
  const felt = [
    { x: 0, w: 110, tittel: "2 · 10⁹", under: "instruksjoner", rolle: ROLLE_FOR.instruksjon },
    { x: 138, w: 110, tittel: "1,5", under: "CPI", rolle: ROLLE_FOR.valg },
    { x: 276, w: 110, tittel: "3 · 10⁹", under: "sykler", rolle: ROLLE_FOR.kilde },
    { x: 414, w: 110, tittel: "0,5 ns", under: "per sykel (P)", rolle: ROLLE_FOR.tilstand },
    { x: 552, w: 88, tittel: "1,5 s", under: "kjøretid", rolle: ROLLE_FOR.verdi },
  ];
  const tegn = ["×", "=", "×", "="];
  return (
    <Figure label="Instruksjoner ganger CPI gir sykler. Sykler ganger klokkeperioden gir kjøretid i sekunder: 2 · 10⁹ · 1,5 = 3 · 10⁹ sykler, og 3 · 10⁹ · 0,5 ns = 1,5 s." width={640} height={112}>
      {felt.map((f, i) => (
        <g key={f.tittel}>
          <Brikke x={f.x} y={14} w={f.w} h={66} rolle={f.rolle} tittel={f.tittel} under={f.under} />
          {i < tegn.length && <text x={f.x + f.w + 14} y={50} textAnchor="middle" style={{ fill: INK }} fontSize={22}>{tegn[i]}</text>}
        </g>
      ))}
      <text x={320} y={102} textAnchor="middle" style={{ fill: MUTED }} fontSize={13}>Enheten sykel forkortes bort: sykler · sekunder per sykel = sekunder</text>
    </Figure>
  );
}
