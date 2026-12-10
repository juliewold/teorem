import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Egne figurer for forelesning 2. De viser ideene fra lysarkene, men er tegnet på nytt og kopierer ikke lysarkene.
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
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}>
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
    <Figure label="Firkantsignal for klokken. Klokkeperioden er tiden mellom to stigende kanter." width={560} height={150}>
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
      <text x={530} y={198} style={{ fill: MUTED }} fontSize={12}>tid (s)</text>
      <rect x={a.x} y={a.y - a.h} width={a.w} height={a.h} fill={fa.bg} stroke={fa.c} strokeWidth={1.5} />
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 - 4} textAnchor="middle" style={{ fill: fa.tekst }} fontSize={13} fontWeight={650}>Maskin A</text>
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 + 14} textAnchor="middle" style={{ fill: fa.tekst }} fontSize={13}>6 s · 2 W = 12 J</text>
      <rect x={b.x} y={b.y - b.h} width={b.w} height={b.h} fill={fb.bg} stroke={fb.c} strokeWidth={1.5} />
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 - 4} textAnchor="middle" style={{ fill: fb.tekst }} fontSize={13} fontWeight={650}>Maskin B</text>
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 + 14} textAnchor="middle" style={{ fill: fb.tekst }} fontSize={13}>4 s · 3 W = 12 J</text>
    </Figure>
  );
}

// Amdahl-quizen fra lysarkene. Hver del av kjøretiden har sin farge, og 5 piksler tilsvarer ett sekund.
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
