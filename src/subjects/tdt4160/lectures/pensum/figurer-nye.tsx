// Figurer i pensumoppsummeringen som ikke finnes i forelesningene. Fargene er rollefargene fra F3 (rolleStil), slik at de
// samme begrepene har samme farge overalt. Figurene er statiske: de viser ett eksempel med tallene som står i teksten.
import { rolleStil, type Rolle } from "../shared/farger";
import { FigurPort } from "../forelesning-e1/e1-figurer";

const TEKST = { fill: "var(--fg)", fontSize: 13 } as const;
const SVAK = { fill: "var(--muted)", fontSize: 12 } as const;

function farge(r: Rolle) {
  return rolleStil(r).side;
}

// Roofline: ytelsen er begrenset av toppytelsen (flat linje) og av minnebåndbredden ganger operasjonsintensiteten (skrå linje).
// Eksemplet: toppytelse 100 GFLOP/s, båndbredde 20 GB/s. Vendepunktet er der linjene møtes, ved 5 FLOP/byte.
export function FigurRoofline() {
  const x0 = 70;
  const y0 = 270;
  const px = (oi: number) => x0 + oi * 60; // 0–8 FLOP/byte
  const py = (gf: number) => y0 - gf * 2.1; // 0–100 GFLOP/s
  const eksempelOi = 2;
  const eksempelYtelse = Math.min(100, 20 * eksempelOi);
  return (
    <svg className="t4160-figur" viewBox="0 0 600 310" role="img"
      aria-label="Roofline-diagram: skrå linje for minnebundet område, flat linje for beregningsbundet område, og eksempelet ved 2 FLOP per byte">
      <line x1={x0} y1={y0} x2={x0 + 8 * 60} y2={y0} stroke="var(--muted)" />
      <line x1={x0} y1={y0} x2={x0} y2={py(110)} stroke="var(--muted)" />
      {[0, 2, 4, 6, 8].map(v => <text key={v} x={px(v)} y={y0 + 18} textAnchor="middle" style={SVAK}>{v}</text>)}
      {[0, 20, 40, 60, 80, 100].map(v => <text key={v} x={x0 - 8} y={py(v) + 4} textAnchor="end" style={SVAK}>{v}</text>)}
      <text x={x0 + 240} y={y0 + 38} textAnchor="middle" style={TEKST}>Operasjonsintensitet (FLOP per byte)</text>
      <text x={30} y={py(55)} transform={`rotate(-90 30 ${py(55)})`} textAnchor="middle" style={TEKST}>GFLOP/s</text>

      {/* Taket: toppytelsen. Skrå del: båndbredde × operasjonsintensitet. */}
      <polyline points={`${px(0)},${py(0)} ${px(5)},${py(100)} ${px(8)},${py(100)}`} fill="none" stroke={farge("rd")} strokeWidth={3} />
      <text x={px(7.1)} y={py(100) - 8} textAnchor="middle" style={{ ...TEKST, fill: farge("rd") }}>100 GFLOP/s</text>
      <text x={px(3.3)} y={py(66) - 6} style={{ ...TEKST, fill: farge("pc") }} transform={`rotate(-30 ${px(3.3)} ${py(66) - 6})`}>20 GB/s × OI</text>

      {/* Vendepunktet: over her er programmet beregningsbundet. */}
      <line x1={px(5)} y1={py(100)} x2={px(5)} y2={y0} stroke="var(--muted)" strokeDasharray="4 4" />
      <text x={px(5)} y={py(0) - 0} dy={-6} textAnchor="middle" style={SVAK}>vendepunkt 5</text>
      <text x={px(1.2)} y={py(20)} style={TEKST}>Minnebundet</text>
      <text x={px(6.5)} y={py(88)} textAnchor="middle" style={TEKST}>Beregningsbundet</text>

      {/* Eksempelet: OI = 2 gir 40 GFLOP/s, og programmet er minnebundet. */}
      <line x1={px(eksempelOi)} y1={py(eksempelYtelse)} x2={px(eksempelOi)} y2={y0} stroke={farge("imm")} strokeDasharray="3 3" />
      <circle cx={px(eksempelOi)} cy={py(eksempelYtelse)} r={6} fill={farge("imm")} />
      <text x={px(eksempelOi) + 12} y={py(eksempelYtelse) + 22} style={{ ...TEKST, fill: farge("imm") }}>OI = 2: 40 GFLOP/s</text>
    </svg>
  );
}

// To-bit prediktor: fire tilstander. Predikter «tatt» i tilstand 10 og 11, og «ikke tatt» i 00 og 01.
// Hvert utfall flytter én tilstand, og en tilstand som allerede er ytterst, blir der.
export function FigurToBitPrediktor() {
  const tilstander = [
    { x: 90, kode: "00", tekst: "sterk ikke tatt" },
    { x: 260, kode: "01", tekst: "svak ikke tatt" },
    { x: 430, kode: "10", tekst: "svak tatt" },
    { x: 600, kode: "11", tekst: "sterk tatt" },
  ];
  const y = 120;
  return (
    <svg className="t4160-figur" viewBox="0 0 690 230" role="img"
      aria-label="To-bit prediktor med fire tilstander 00, 01, 10 og 11. Tatt flytter mot høyre, ikke tatt flytter mot venstre.">
      <defs>
        <marker id="pil-tatt" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={farge("rd")} />
        </marker>
        <marker id="pil-ikke" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={farge("funct3")} />
        </marker>
      </defs>
      {tilstander.map((t, i) => {
        const predikerTatt = t.kode.startsWith("1");
        return (
          <g key={t.kode}>
            <circle cx={t.x} cy={y} r={38} fill={"var(--surface)"} stroke={predikerTatt ? farge("rd") : farge("imm")} strokeWidth={2.5} />
            <text x={t.x} y={y + 6} textAnchor="middle" style={{ ...TEKST, fontWeight: 700, fontSize: 18 }}>{t.kode}</text>
            <text x={t.x} y={y + 62} textAnchor="middle" style={TEKST}>{t.tekst}</text>
            <text x={t.x} y={y + 80} textAnchor="middle" style={{ ...SVAK, fill: predikerTatt ? farge("rd") : farge("imm") }}>
              {predikerTatt ? "predikerer tatt" : "predikerer ikke tatt"}
            </text>
            {i < 3 && (
              <line x1={t.x + 40} y1={y - 12} x2={tilstander[i + 1].x - 40} y2={y - 12} stroke={farge("rd")} strokeWidth={2} markerEnd="url(#pil-tatt)" />
            )}
            {i < 3 && (
              <line x1={tilstander[i + 1].x - 40} y1={y + 12} x2={t.x + 40} y2={y + 12} stroke={farge("funct3")} strokeWidth={2} markerEnd="url(#pil-ikke)" />
            )}
          </g>
        );
      })}
      <text x={345} y={y - 34} textAnchor="middle" style={{ ...TEKST, fill: farge("rd") }}>tatt →</text>
      <text x={345} y={y + 34} textAnchor="middle" style={{ ...TEKST, fill: farge("funct3") }}>← ikke tatt</text>
      <text x={345} y={222} textAnchor="middle" style={SVAK}>Start i 01 eller 10. Ett feil gjett flytter bare én tilstand, så den må gjettes to ganger på rad før prediksjonen endres.</text>
    </svg>
  );
}

// Adressen 0x12345678 delt for en direktetilordnet hurtigbuffer med 64 sett og 16 byte per blokk (1 KiB).
// Offset: 4 bit, indeks: 6 bit, tag: resten, 22 bit.
export function FigurAdressedeling() {
  const felter = [
    { navn: "Tag", bits: 22, verdi: "0x48D15", forklaring: "bit 31–10", rolle: "minne" as Rolle },
    { navn: "Indeks", bits: 6, verdi: "39", forklaring: "bit 9–4", rolle: "rs1" as Rolle },
    { navn: "Offset", bits: 4, verdi: "8", forklaring: "bit 3–0", rolle: "imm" as Rolle },
  ];
  return (
    <div className="pens-adresse" role="img" aria-label="Adressen 0x12345678 delt i tag 0x48D15, indeks 39 og offset 8">
      <div className="pens-adresse-rad">
        <span className="pens-adresse-hex">0x12345678</span>
        {felter.map(f => (
          <div key={f.navn} className="pens-adresse-felt" style={{ flexGrow: f.bits, background: rolleStil(f.rolle).bg, color: rolleStil(f.rolle).tekst, borderColor: rolleStil(f.rolle).c }}>
            <strong>{f.navn}</strong>
            <span>{f.bits} bit</span>
          </div>
        ))}
      </div>
      <div className="pens-adresse-rad pens-adresse-verdier">
        <span />
        {felter.map(f => (
          <div key={f.navn} className="pens-adresse-verdi" style={{ flexGrow: f.bits }}>
            <code>{f.verdi}</code>
            <span>{f.forklaring}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Virtuell til fysisk adresse: VPN slås opp i TLB først. Ved bom leses sidetabellen i minnet, og resultatet legges i TLB.
export function FigurVirtuellTilFysisk() {
  const boks = (x: number, y: number, w: number, h: number, tekst: string, rolle: Rolle, under?: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={rolleStil(rolle).bg} stroke={rolleStil(rolle).c} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ ...TEKST, fill: rolleStil(rolle).tekst, fontWeight: 700 }}>{tekst}</text>
      {under && <text x={x + w / 2} y={y + h + 16} textAnchor="middle" style={SVAK}>{under}</text>}
    </g>
  );
  const pil = (x1: number, y1: number, x2: number, y2: number, rolle: Rolle, tekst?: string, tx?: number, ty?: number) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={farge(rolle)} strokeWidth={2} markerEnd="url(#pil-virt)" />
      {tekst && <text x={tx} y={ty} textAnchor="middle" style={{ ...SVAK, fill: farge(rolle) }}>{tekst}</text>}
    </g>
  );
  return (
    <svg className="t4160-figur" viewBox="0 0 700 300" role="img"
      aria-label="Oversettelse: VPN slås opp i TLB. Treff gir PPN direkte. Bom leser sidetabellen i minnet, og resultatet legges i TLB.">
      <defs>
        <marker id="pil-virt" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--muted)" />
        </marker>
      </defs>
      {boks(20, 110, 130, 56, "VPN | offset", "minne", "virtuell adresse")}
      {boks(210, 110, 120, 56, "TLB", "rs2", "rask, liten")}
      {boks(400, 50, 130, 56, "PPN", "rd", "treff: bruk direkte")}
      {boks(400, 170, 150, 56, "Sidetabell i minnet", "imm", "bom: les og lagre i TLB")}
      {boks(580, 110, 110, 56, "PPN | offset", "rd", "fysisk adresse")}
      {pil(150, 138, 210, 138, "minne", "VPN", 180, 128)}
      {pil(330, 128, 400, 78, "rd", "treff", 360, 96)}
      {pil(330, 150, 400, 190, "imm", "bom", 352, 186)}
      {pil(475, 106, 475, 170, "funct3")}
      {pil(550, 78, 580, 122, "rd")}
      {pil(550, 198, 580, 150, "imm")}
      <text x={20} y={260} style={SVAK}>Offsetet er uendret. Det er bare sidenummeret (VPN) som oversettes til et rammenummer (PPN).</text>
      <text x={20} y={278} style={SVAK}>En sidefeil betyr at siden ikke er i minnet, og operativsystemet må hente den fra disk.</text>
    </svg>
  );
}

// SRAM og DRAM: én minnecelle hver. SRAM bruker seks transistorer og holder verdien uten oppfrisking.
// DRAM bruker én transistor og én kondensator, og må friskes opp fordi ladningen lekker bort.
export function FigurSramDram() {
  return (
    <svg className="t4160-figur" viewBox="0 0 680 260" role="img" aria-label="En SRAM-celle med seks transistorer og en DRAM-celle med én transistor og én kondensator">
      <rect x={20} y={20} width={300} height={220} rx={10} fill="none" stroke="var(--line)" />
      <text x={170} y={46} textAnchor="middle" style={{ ...TEKST, fontWeight: 700 }}>SRAM-celle</text>
      <rect x={70} y={70} width={200} height={70} rx={8} fill={rolleStil("rd").bg} stroke={rolleStil("rd").c} />
      <text x={170} y={100} textAnchor="middle" style={{ ...TEKST, fill: rolleStil("rd").tekst }}>2 kryssforbundne invertere</text>
      <text x={170} y={120} textAnchor="middle" style={{ ...SVAK, fill: rolleStil("rd").tekst }}>(4 transistorer)</text>
      <rect x={70} y={160} width={200} height={40} rx={8} fill={rolleStil("minne").bg} stroke={rolleStil("minne").c} />
      <text x={170} y={185} textAnchor="middle" style={{ ...TEKST, fill: rolleStil("minne").tekst }}>2 tilgangstransistorer (ordlinje)</text>
      <text x={170} y={218} textAnchor="middle" style={SVAK}>Holder verdien så lenge det er strøm.</text>
      <text x={170} y={234} textAnchor="middle" style={SVAK}>Raskt, men dyrt per bit.</text>

      <rect x={360} y={20} width={300} height={220} rx={10} fill="none" stroke="var(--line)" />
      <text x={510} y={46} textAnchor="middle" style={{ ...TEKST, fontWeight: 700 }}>DRAM-celle</text>
      <rect x={410} y={70} width={200} height={70} rx={8} fill={rolleStil("minne").bg} stroke={rolleStil("minne").c} />
      <text x={510} y={100} textAnchor="middle" style={{ ...TEKST, fill: rolleStil("minne").tekst }}>1 transistor</text>
      <text x={510} y={120} textAnchor="middle" style={{ ...SVAK, fill: rolleStil("minne").tekst }}>(styrt av ordlinjen)</text>
      <rect x={410} y={160} width={200} height={40} rx={8} fill={rolleStil("rd").bg} stroke={rolleStil("rd").c} />
      <text x={510} y={185} textAnchor="middle" style={{ ...TEKST, fill: rolleStil("rd").tekst }}>1 kondensator</text>
      <text x={510} y={218} textAnchor="middle" style={SVAK}>Billig og tett, men tregere.</text>
      <text x={510} y={234} textAnchor="middle" style={SVAK}>Ladningen lekker, så cellen må friskes opp.</text>
    </svg>
  );
}

// Portene AND, OR, NAND og NOR, med verdiene 1 og 0 på inngangene. Hver port har sin egen rad.
export function FigurPorter() {
  return (
    <div className="pens-porter">
      <FigurPort port="AND" a={1} b={1} />
      <FigurPort port="OR" a={1} b={0} />
      <FigurPort port="NAND" a={1} b={1} />
      <FigurPort port="NOR" a={0} b={0} />
    </div>
  );
}
