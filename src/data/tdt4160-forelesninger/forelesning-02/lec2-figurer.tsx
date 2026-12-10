import type { ReactNode } from "react";

// Egne figurer for forelesning 2. De viser ideene fra lysarkene, men er tegnet på nytt og kopierer ikke lysarkene.
// Farger kommer fra CSS-variablene i forelesningsmodulen, så figurene følger lys og mørk modus.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";
const ACCENT = "var(--accent)";
const ACCENT_SOFT = "var(--accent-soft)";
const TEAL = "var(--teal)";

function Figure({ label, width, height, children }: { label: string; width: number; height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

// «The Iron Law» som tre faktorer som ganges sammen.
export function FigurIronLaw() {
  return (
    <Figure label="Tre faktorer ganges sammen og gir kjøretiden" width={640} height={130}>
      <Faktor x={20} w={170} tittel="Instruksjoner" under="antall i programmet" />
      <text x={205} y={70} textAnchor="middle" fill={INK} fontSize={22}>×</text>
      <Faktor x={220} w={170} tittel="Klokkesykler" under="per instruksjon (CPI)" />
      <text x={405} y={70} textAnchor="middle" fill={INK} fontSize={22}>×</text>
      <Faktor x={420} w={200} tittel="Sekunder" under="per klokkesykel (1 / frekvens)" accent />
      <text x={320} y={122} textAnchor="middle" fill={MUTED} fontSize={13}>Produktet er kjøretiden i sekunder</text>
    </Figure>
  );
}

function Faktor({ x, w, tittel, under, accent = false }: { x: number; w: number; tittel: string; under: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={20} width={w} height={62} rx={10} fill={accent ? ACCENT_SOFT : PANEL} stroke={accent ? ACCENT : LINE} strokeWidth={1.5} />
      <text x={x + w / 2} y={46} textAnchor="middle" fill={INK} fontSize={15} fontWeight={650}>{tittel}</text>
      <text x={x + w / 2} y={66} textAnchor="middle" fill={MUTED} fontSize={12}>{under}</text>
    </g>
  );
}

// En klokke som veksler mellom 0 og 1. Klokkeperioden er tiden mellom to like punkter.
export function FigurKlokke() {
  return (
    <Figure label="Firkantsignal for klokken. Klokkeperioden er tiden mellom to stigende kanter." width={560} height={150}>
      <path d="M20 110 L20 50 L120 50 L120 110 L220 110 L220 50 L320 50 L320 110 L420 110 L420 50 L520 50 L520 110 L540 110"
        fill="none" stroke={INK} strokeWidth={2.2} />
      <line x1={120} y1={24} x2={120} y2={120} stroke={MUTED} strokeDasharray="4 4" />
      <line x1={320} y1={24} x2={320} y2={120} stroke={MUTED} strokeDasharray="4 4" />
      <line x1={120} y1={136} x2={320} y2={136} stroke={TEAL} strokeWidth={1.8} />
      <text x={220} y={20} textAnchor="middle" fill={INK} fontSize={13}>Stigende kant: tilstanden endres (typisk)</text>
      <text x={220} y={150} textAnchor="middle" fill={INK} fontSize={14} fontWeight={650}>Klokkeperiode = 1 / frekvens</text>
    </Figure>
  );
}

// Energi er effekt ganger tid. Arealet av rektangelet er energien.
export function FigurEnergi() {
  const a = { x: 60, y: 170, w: 6 * 40, h: 2 * 40 };
  const b = { x: 340, y: 170, w: 4 * 40, h: 3 * 40 };
  return (
    <Figure label="To maskiner med samme energiforbruk: 6 s × 2 W og 4 s × 3 W gir begge 12 J" width={560} height={210}>
      <line x1={40} y1={180} x2={540} y2={180} stroke={MUTED} strokeWidth={1.4} />
      <line x1={40} y1={20} x2={40} y2={180} stroke={MUTED} strokeWidth={1.4} />
      <text x={20} y={22} fill={MUTED} fontSize={12}>W</text>
      <text x={530} y={198} fill={MUTED} fontSize={12}>tid (s)</text>
      <rect x={a.x} y={a.y - a.h} width={a.w} height={a.h} fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth={1.5} />
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 - 4} textAnchor="middle" fill={INK} fontSize={13} fontWeight={650}>Maskin A</text>
      <text x={a.x + a.w / 2} y={a.y - a.h / 2 + 14} textAnchor="middle" fill={INK} fontSize={13}>6 s · 2 W = 12 J</text>
      <rect x={b.x} y={b.y - b.h} width={b.w} height={b.h} fill={PANEL} stroke={TEAL} strokeWidth={1.5} />
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 - 4} textAnchor="middle" fill={INK} fontSize={13} fontWeight={650}>Maskin B</text>
      <text x={b.x + b.w / 2} y={b.y - b.h / 2 + 14} textAnchor="middle" fill={INK} fontSize={13}>4 s · 3 W = 12 J</text>
    </Figure>
  );
}

// Amdahl-quizen fra lysarkene. Hvert stykke er en del av kjøretiden, og 5 piksler tilsvarer ett sekund.
export function FigurAmdahl() {
  const skala = 5;
  const rader = [
    { y: 40, tittel: "Før: 100 s", deler: [20, 30, 1, 49] },
    { y: 120, tittel: "Etter 2× multiplikasjon: 90 s", deler: [10, 30, 1, 49] },
  ];
  const farger = [ACCENT, ACCENT_SOFT, LINE, PANEL];
  const navn = ["Multiplikasjon", "Addisjon", "Lese inndata", "Annet"];
  return (
    <Figure label="To stolpediagrammer. Multiplikasjon halveres, og totaltiden går fra 100 s til 90 s." width={640} height={222}>
      {rader.map(rad => {
        let x = 20;
        return (
          <g key={rad.tittel}>
            <text x={20} y={rad.y - 12} fill={INK} fontSize={13} fontWeight={650}>{rad.tittel}</text>
            {rad.deler.map((s, i) => {
              const bredde = s * skala;
              const el = (
                <g key={i}>
                  <rect x={x} y={rad.y} width={bredde} height={40} fill={farger[i]} stroke={LINE} strokeWidth={1} />
                  {bredde > 24 && <text x={x + bredde / 2} y={rad.y + 25} textAnchor="middle" fill={INK} fontSize={12}>{s} s</text>}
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
          <rect x={0} y={0} width={14} height={14} fill={farger[i]} stroke={LINE} />
          <text x={20} y={12} fill={INK} fontSize={12}>{n}</text>
        </g>
      ))}
      <text x={20} y={206} fill={MUTED} fontSize={12}>Multiplikasjon halveres i den nederste raden. De andre delene er uendret.</text>
    </Figure>
  );
}

// Et 8-bit tall med fortegn. Fortegnsbiten har vekt −128, og de andre bitene har vanlig vekt.
export function FigurTwosComplement() {
  const vekter = ["−128", "64", "32", "16", "8", "4", "2", "1"];
  const rader = [
    { y: 60, bits: "00000101", tittel: "+5" },
    { y: 130, bits: "11111011", tittel: "−5" },
  ];
  return (
    <Figure label="8 bit med to's komplement: 00000101 er 5, og 11111011 er −5" width={640} height={206}>
      {vekter.map((v, i) => (
        <text key={"v" + i} x={110 + i * 62} y={30} textAnchor="middle" fill={MUTED} fontSize={12}>{v}</text>
      ))}
      {rader.map(rad => (
        <g key={rad.tittel}>
          <text x={20} y={rad.y + 26} fill={INK} fontSize={16} fontWeight={650}>{rad.tittel}</text>
          {rad.bits.split("").map((bit, i) => (
            <g key={i}>
              <rect x={90 + i * 62} y={rad.y} width={54} height={44} rx={6}
                fill={i === 0 ? ACCENT_SOFT : PANEL} stroke={i === 0 ? ACCENT : LINE} strokeWidth={1.4} />
              <text x={117 + i * 62} y={rad.y + 29} textAnchor="middle" fill={INK} fontSize={18} fontWeight={650}>{bit}</text>
            </g>
          ))}
        </g>
      ))}
      <text x={20} y={198} fill={MUTED} fontSize={12}>11111011: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5</text>
    </Figure>
  );
}

// Et 32-bit ord i minnet består av fire byte. Neste ord ligger fire adresser lenger fram.
export function FigurOrdIMinnet() {
  return (
    <Figure label="Fire byte som til sammen er ett 32-bit ord, med adressene +0 til +3" width={560} height={120}>
      {["B0", "B1", "B2", "B3"].map((navn, i) => (
        <g key={navn}>
          <rect x={60 + i * 110} y={20} width={100} height={44} rx={6} fill={i === 0 ? ACCENT_SOFT : PANEL} stroke={i === 0 ? ACCENT : LINE} strokeWidth={1.4} />
          <text x={110 + i * 110} y={47} textAnchor="middle" fill={INK} fontSize={15} fontWeight={650}>{navn}</text>
          <text x={110 + i * 110} y={86} textAnchor="middle" fill={MUTED} fontSize={13}>+{i}</text>
        </g>
      ))}
      <text x={280} y={112} textAnchor="middle" fill={MUTED} fontSize={12}>Ett 32-bit ord = 4 byte. Neste ord starter på adresse +4.</text>
    </Figure>
  );
}
