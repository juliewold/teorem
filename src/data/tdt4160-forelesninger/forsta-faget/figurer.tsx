import type { ReactNode } from "react";
import { ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Figurer for «Forstå faget». Samme Algdat-farger som resten av TDT4160 (shared/farger.ts), og samme rollefarger i alle figurene.
// Figurene har fast viewBox og skaleres med bredden. Tekst får fill og fontSize som inline stil,
// slik at den vinner over den delte SVG-regelen i tdt4160.css.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";
const MONO = "ui-monospace, monospace";

type Stil = { bg: string; tekst: string; c: string; side: string };

const NOYTRAL: Stil = { bg: PANEL, tekst: INK, c: LINE, side: MUTED };

function stil(r: Rolle): Stil {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c, side: s.side };
}

// Ramme for alle figurene. Bredden er maks den fastsatte viewBox-bredden, og figuren krymper med kolonnen.
function Svg({ label, w, h, children }: { label: string; w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ display: "block", width: "100%", maxWidth: w, height: "auto" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

function Tx({ x, y, size = 13, bold = false, fill = INK, anchor = "start", mono = false, children }: {
  x: number; y: number; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end"; mono?: boolean; children: ReactNode;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={{ fill, fontSize: size, fontWeight: bold ? 700 : 500, fontFamily: mono ? MONO : undefined }}>
      {children}
    </text>
  );
}

// Rektangel med fyll og kant. Med `av={false}` blir elementet nedtonet, slik at deler som ikke er aktive i steget står tilbake.
function Rekt({ x, y, w, h, s, r = 12, av = true, children }: {
  x: number; y: number; w: number; h: number; s: Stil; r?: number; av?: boolean; children?: ReactNode;
}) {
  return (
    <g opacity={av ? 1 : 0.35}>
      <rect x={x} y={y} width={w} height={h} rx={r} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
      {children}
    </g>
  );
}

// Pil med egen spiss. Fargen er rollefargen for det som flyttes, og opasiteten nedtones når pilen ikke er aktiv.
function Pil({ x1, y1, x2, y2, farge = MUTED, opacity = 1 }: { x1: number; y1: number; x2: number; y2: number; farge?: string; opacity?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengde = Math.hypot(dx, dy) || 1;
  const ux = dx / lengde;
  const uy = dy / lengde;
  const bx = x2 - ux * 9;
  const by = y2 - uy * 9;
  const px = -uy * 5;
  const py = ux * 5;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: farge }} strokeWidth={2.2} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} style={{ fill: farge }} />
    </g>
  );
}

// ---------- 1. Hva handler faget om: fra program til maskinvare ----------

export function FigurNivaer() {
  const nivaaer = [
    { tittel: "Program", kode: "c = a + b;", s: stil(ROLLE_FOR.verdi) },
    { tittel: "Assembly", kode: "add t3, t1, t2", s: stil(ROLLE_FOR.kilde) },
    { tittel: "Maskinkode", kode: "0x00730E33", s: stil(ROLLE_FOR.instruksjon) },
    { tittel: "Instruksjonssett (ISA)", kode: "hva maskinen kan gjøre", s: stil(ROLLE_FOR.tilstand) },
    { tittel: "Maskinvare", kode: "prosessor og minne", s: stil(ROLLE_FOR.minne) },
  ];
  const H = 52;
  const GAP = 18;
  return (
    <Svg label="Fra program til maskinvare: C-kode, assembly, maskinkode, instruksjonssett og maskinvare. Faget går gjennom alle lagene." w={440} h={340}>
      {nivaaer.map((n, i) => {
        const y = 8 + i * (H + GAP);
        return (
          <g key={n.tittel}>
            <Rekt x={10} y={y} w={420} h={H} s={n.s} r={10}>
              <Tx x={28} y={y + 32} bold size={14} fill={n.s.tekst}>{n.tittel}</Tx>
              <Tx x={412} y={y + 32} anchor="end" size={13} mono bold fill={n.s.tekst}>{n.kode}</Tx>
            </Rekt>
            {i < nivaaer.length - 1 && <Pil x1={220} y1={y + H} x2={220} y2={y + H + GAP} />}
          </g>
        );
      })}
    </Svg>
  );
}

// ---------- 2. Hva består en datamaskin av? ----------

// Oversikt uten steg (steg er udefinert), eller ett av de fem stegene i «add t3, t1, t2».
// Steg 0–4 er IF, ID, EX, MEM og WB. Kretsen er den samme i begge bruksmåter, slik at leseren kjenner delene igjen.
// Modellen er forenklet: den viser hovedkomponentene, ikke alle detaljene i en moderne prosessor.
export function FigurDatamaskin({ steg }: { steg?: number }) {
  const oversikt = steg === undefined;
  const s = steg ?? -1;
  const hent = s === 0;
  const dekode = s === 1;
  const utfor = s === 2;
  const minneSteg = s === 3;
  const skriv = s === 4;

  const kontroll = stil(ROLLE_FOR.instruksjon);
  const reg = stil(ROLLE_FOR.verdi);
  const alu = stil(ROLLE_FOR.valg);
  const pc = stil(ROLLE_FOR.tilstand);
  const minne = stil(ROLLE_FOR.minne);
  const mal = stil(ROLLE_FOR.mål);

  // Aktive deler og piler i steget. I oversikten er alt aktivt.
  const ja = (aktiv: boolean) => (oversikt || aktiv ? 1 : 0.25);
  const kontrollPaa = oversikt || dekode || skriv;
  const regPaa = oversikt || dekode || skriv;
  const aluPaa = oversikt || utfor;
  const pcPaa = oversikt || hent || skriv;
  const minnePaa = oversikt || hent || minneSteg;

  const label = oversikt
    ? "Prosessoren har kontrollenhet, registre, ALU og programteller. Minnet ligger utenfor og lagrer program og data."
    : "Datastien i ett steg: programteller, minne, kontrollenhet, registre og ALU, med aktive deler fremhevet.";

  return (
    <Svg label={label} w={640} h={320}>
      <rect x={20} y={14} width={400} height={296} rx={16} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={220} y={36} anchor="middle" bold size={14}>Prosessor (CPU)</Tx>

      {/* Kontrollenheten styrer de andre delene */}
      <Rekt x={44} y={52} w={352} h={56} s={kontroll} av={kontrollPaa}>
        <Tx x={220} y={76} anchor="middle" bold size={14} fill={kontroll.tekst}>Kontrollenhet</Tx>
        <Tx x={220} y={96} anchor="middle" size={12} fill={kontroll.tekst}>
          {dekode ? "R-format: funct3 og funct7 velger add" : "styrer hva de andre delene gjør"}
        </Tx>
      </Rekt>

      {/* Registre */}
      <Rekt x={44} y={134} w={170} h={104} s={reg} av={regPaa}>
        <Tx x={129} y={156} anchor="middle" bold size={14} fill={reg.tekst}>Registre</Tx>
        {oversikt ? (
          <>
            <Tx x={129} y={182} anchor="middle" size={12} fill={reg.tekst}>små, raske lagre</Tx>
            <Tx x={129} y={200} anchor="middle" size={12} fill={reg.tekst}>for tallene nå</Tx>
          </>
        ) : (
          <>
            <Tx x={129} y={182} anchor="middle" size={13} mono bold fill={reg.tekst}>t1 = 5</Tx>
            <Tx x={129} y={200} anchor="middle" size={13} mono bold fill={reg.tekst}>t2 = 3</Tx>
            <Tx x={129} y={218} anchor="middle" size={13} mono bold fill={reg.tekst}>{`t3 = ${skriv ? 8 : 0}`}</Tx>
          </>
        )}
      </Rekt>

      {/* ALU */}
      <Rekt x={246} y={134} w={154} h={104} s={alu} av={aluPaa}>
        <Tx x={323} y={156} anchor="middle" bold size={14} fill={alu.tekst}>ALU</Tx>
        {oversikt ? (
          <Tx x={323} y={184} anchor="middle" size={12} fill={alu.tekst}>regner tall</Tx>
        ) : utfor || skriv ? (
          <Tx x={323} y={192} anchor="middle" size={18} bold mono fill={alu.tekst}>5 + 3 = 8</Tx>
        ) : (
          <Tx x={323} y={184} anchor="middle" size={12} fill={MUTED}>venter</Tx>
        )}
      </Rekt>

      {/* Programteller */}
      <Rekt x={44} y={262} w={170} h={40} s={pc} av={pcPaa}>
        {oversikt ? (
          <Tx x={129} y={287} anchor="middle" bold size={12} fill={pc.tekst}>PC: neste instruksjon</Tx>
        ) : (
          <Tx x={129} y={287} anchor="middle" bold size={13} mono fill={pc.tekst}>{skriv ? "PC = 0x00400014" : "PC = 0x00400010"}</Tx>
        )}
      </Rekt>

      {/* Minnet ligger utenfor prosessoren */}
      <Rekt x={470} y={52} w={150} h={250} s={minne} av={minnePaa}>
        <Tx x={545} y={84} anchor="middle" bold size={14} fill={minne.tekst}>Minne</Tx>
        {oversikt ? (
          <>
            <Tx x={545} y={118} anchor="middle" size={12} fill={minne.tekst}>program</Tx>
            <Tx x={545} y={136} anchor="middle" size={12} fill={minne.tekst}>og data</Tx>
          </>
        ) : minneSteg ? (
          <>
            <Tx x={545} y={118} anchor="middle" size={12} fill={minne.tekst}>ikke brukt</Tx>
            <Tx x={545} y={136} anchor="middle" size={12} fill={minne.tekst}>for add</Tx>
          </>
        ) : (
          <>
            <Tx x={545} y={118} anchor="middle" size={12} fill={minne.tekst}>adresse</Tx>
            <Tx x={545} y={136} anchor="middle" size={12} mono bold fill={minne.tekst}>0x00400010</Tx>
            <Tx x={545} y={164} anchor="middle" size={12} fill={minne.tekst}>innhold</Tx>
            <Tx x={545} y={182} anchor="middle" size={12} mono bold fill={minne.tekst}>0x00730E33</Tx>
            <Tx x={545} y={200} anchor="middle" size={12} mono fill={minne.tekst}>add t3, t1, t2</Tx>
          </>
        )}
      </Rekt>

      {/* Piler: kontrollsignaler, dataflyt og adresser */}
      <Pil x1={129} y1={108} x2={129} y2={134} farge={kontroll.side} opacity={ja(dekode)} />
      <Pil x1={323} y1={108} x2={323} y2={134} farge={kontroll.side} opacity={ja(utfor)} />
      <Pil x1={214} y1={176} x2={246} y2={176} farge={reg.side} opacity={ja(utfor)} />
      <Pil x1={246} y1={200} x2={214} y2={200} farge={mal.side} opacity={ja(skriv)} />
      <Pil x1={214} y1={282} x2={470} y2={282} farge={pc.side} opacity={ja(hent)} />
      <Tx x={342} y={272} anchor="middle" size={11} fill={oversikt || hent ? pc.side : MUTED}>adresse</Tx>
      <Pil x1={470} y1={80} x2={398} y2={80} farge={kontroll.side} opacity={ja(hent)} />
    </Svg>
  );
}

// ---------- 3. Hva er en instruksjon? ----------

// Tråden: én instruksjon med konkrete verdier. Samme tall brukes i resten av figurene.
export function FigurAddBetydning() {
  const kilde = stil(ROLLE_FOR.kilde);
  const kilde2 = stil(ROLLE_FOR.kilde2);
  const mal = stil(ROLLE_FOR.mål);
  const valg = stil(ROLLE_FOR.valg);
  return (
    <Svg label="add legger sammen verdien i t1 og verdien i t2, og lagrer summen i t3. Med t1 = 5 og t2 = 3 blir t3 lik 8." w={640} h={150}>
      <Rekt x={10} y={30} w={150} h={80} s={kilde}>
        <Tx x={85} y={62} anchor="middle" bold size={16} fill={kilde.tekst}>t1</Tx>
        <Tx x={85} y={96} anchor="middle" bold size={24} mono fill={kilde.tekst}>5</Tx>
      </Rekt>
      <circle cx={200} cy={70} r={26} style={{ fill: valg.bg, stroke: valg.c }} strokeWidth={2} />
      <Tx x={200} y={79} anchor="middle" bold size={26} fill={valg.tekst}>+</Tx>
      <Tx x={200} y={120} anchor="middle" size={12} fill={MUTED}>ALU</Tx>
      <Rekt x={240} y={30} w={150} h={80} s={kilde2}>
        <Tx x={315} y={62} anchor="middle" bold size={16} fill={kilde2.tekst}>t2</Tx>
        <Tx x={315} y={96} anchor="middle" bold size={24} mono fill={kilde2.tekst}>3</Tx>
      </Rekt>
      <Pil x1={392} y1={70} x2={446} y2={70} farge={mal.side} />
      <Tx x={419} y={58} anchor="middle" size={12} fill={MUTED}>lagres</Tx>
      <Rekt x={450} y={30} w={170} h={80} s={mal}>
        <Tx x={535} y={62} anchor="middle" bold size={16} fill={mal.tekst}>t3</Tx>
        <Tx x={535} y={96} anchor="middle" bold size={24} mono fill={mal.tekst}>8</Tx>
      </Rekt>
      <Tx x={85} y={136} anchor="middle" size={12} fill={MUTED}>kilde</Tx>
      <Tx x={315} y={136} anchor="middle" size={12} fill={MUTED}>kilde</Tx>
      <Tx x={535} y={136} anchor="middle" size={12} fill={MUTED}>mål</Tx>
    </Svg>
  );
}

// ISA og prosessorarkitektur: ISA er kontrakten, arkitekturen er implementasjonen.
export function FigurIsaArkitektur() {
  const isa = stil(ROLLE_FOR.instruksjon);
  const typer = [
    { x: 20, tittel: "Enkeltsyklus", linje: "én lang syklus", s: stil(ROLLE_FOR.valg) },
    { x: 207, tittel: "Flersyklus", linje: "korte sykluser", s: stil(ROLLE_FOR.kilde) },
    { x: 394, tittel: "Samlebånd", linje: "overlappende steg", s: stil(ROLLE_FOR.mål) },
  ];
  return (
    <Svg label="Instruksjonssettet (ISA) beskriver hva maskinen kan gjøre. Prosessorarkitekturen, som enkeltsyklus, flersyklus og samlebånd, er ulike måter å implementere det samme ISA-et på." w={580} h={290}>
      <Rekt x={20} y={12} w={540} h={80} s={isa}>
        <Tx x={290} y={38} anchor="middle" bold size={15} fill={isa.tekst}>Instruksjonssett (ISA): hva maskinen kan</Tx>
        <Tx x={290} y={60} anchor="middle" size={12} fill={isa.tekst}>add, sub, lw, sw, beq · 32 registre · formater · minnemodell</Tx>
        <Tx x={290} y={80} anchor="middle" size={12} fill={isa.tekst}>kontrakten mellom program og maskin</Tx>
      </Rekt>
      {typer.map(t => (
        <g key={t.tittel}>
          <Pil x1={t.x + 83} y1={92} x2={t.x + 83} y2={128} />
          <Rekt x={t.x} y={128} w={166} h={80} s={t.s}>
            <Tx x={t.x + 83} y={160} anchor="middle" bold size={14} fill={t.s.tekst}>{t.tittel}</Tx>
            <Tx x={t.x + 83} y={182} anchor="middle" size={12} fill={t.s.tekst}>{t.linje}</Tx>
          </Rekt>
        </g>
      ))}
      <Tx x={290} y={236} anchor="middle" bold size={13}>Prosessorarkitektur: hvordan ISA-et bygges</Tx>
      <Tx x={290} y={256} anchor="middle" size={12} fill={MUTED}>samme instruksjoner, ulike maskinvarevalg</Tx>
    </Svg>
  );
}

// ---------- 4. Fra programkode til assembly og maskinkode ----------

// Felt i en R-format-instruksjon, med bitbredde og rollefarge. Rekkefølgen er den samme som i maskinkoden.
const FELT = [
  { navn: "funct7", bits: "0000000", bredde: 7, rolle: ROLLE_FOR.valg, under: "add" },
  { navn: "rs2", bits: "00111", bredde: 5, rolle: ROLLE_FOR.kilde2, under: "t2 = x7" },
  { navn: "rs1", bits: "00110", bredde: 5, rolle: ROLLE_FOR.kilde, under: "t1 = x6" },
  { navn: "funct3", bits: "000", bredde: 3, rolle: ROLLE_FOR.valg, under: "" },
  { navn: "rd", bits: "11100", bredde: 5, rolle: ROLLE_FOR.mål, under: "t3 = x28" },
  { navn: "opcode", bits: "0110011", bredde: 7, rolle: ROLLE_FOR.instruksjon, under: "R-format" },
] as const;

export function FigurKodeTilMaskin() {
  const instruksjon = stil(ROLLE_FOR.instruksjon);
  const kilde = stil(ROLLE_FOR.kilde);
  const kilde2 = stil(ROLLE_FOR.kilde2);
  const mal = stil(ROLLE_FOR.mål);
  const FELT_X0 = 150;
  const FELT_BREDDE = 470;
  const perBit = FELT_BREDDE / 32;
  // Startposisjonen for hvert felt er summen av bitbreddene foran det.
  const felt = FELT.map((f, i) => {
    const foran = FELT.slice(0, i).reduce((sum, forige) => sum + forige.bredde, 0);
    return { ...f, x: FELT_X0 + foran * perBit, w: f.bredde * perBit };
  });

  return (
    <Svg label="C-koden c = a + b; oversettes til add t3, t1, t2, og til 32 bit maskinkode. Hvert felt i maskinkoden har sin rolle." w={640} h={400}>
      {/* Høynivåkode */}
      <Tx x={16} y={44} bold size={13}>C-kode</Tx>
      <rect x={150} y={12} width={470} height={52} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={385} y={44} anchor="middle" size={18} mono bold>c = a + b;</Tx>
      <Pil x1={385} y1={64} x2={385} y2={90} />
      <Tx x={400} y={81} size={12} fill={MUTED}>kompilator</Tx>

      {/* Assembly */}
      <Tx x={16} y={122} bold size={13}>Assembly</Tx>
      <rect x={150} y={90} width={470} height={52} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <text x={180} y={122} style={{ fontSize: 18, fontFamily: MONO, fill: INK }}>
        <tspan style={{ fill: instruksjon.side, fontWeight: 700 }}>add</tspan>
        <tspan style={{ fill: INK }}> </tspan>
        <tspan style={{ fill: mal.side, fontWeight: 700 }}>t3</tspan>
        <tspan style={{ fill: INK }}>, </tspan>
        <tspan style={{ fill: kilde.side, fontWeight: 700 }}>t1</tspan>
        <tspan style={{ fill: INK }}>, </tspan>
        <tspan style={{ fill: kilde2.side, fontWeight: 700 }}>t2</tspan>
      </text>
      <Pil x1={385} y1={142} x2={385} y2={168} />
      <Tx x={400} y={159} size={12} fill={MUTED}>assembler</Tx>

      {/* Maskinkode: 32 bit i seks felt, hvert med rollefarge */}
      <Tx x={16} y={222} bold size={13}>Maskinkode</Tx>
      {felt.map(f => {
        const s = stil(f.rolle);
        return (
          <g key={f.navn}>
            <Tx x={f.x + f.w / 2} y={186} anchor="middle" size={11} bold fill={s.side}>{f.navn}</Tx>
            <rect x={f.x + 1} y={192} width={f.w - 2} height={44} rx={6} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
            <Tx x={f.x + f.w / 2} y={219} anchor="middle" size={13} mono bold fill={s.tekst}>{f.bits}</Tx>
            {f.under && <Tx x={f.x + f.w / 2} y={254} anchor="middle" size={11} fill={MUTED}>{f.under}</Tx>}
          </g>
        );
      })}
      <Tx x={385} y={290} anchor="middle" size={16} mono bold>0x00730E33</Tx>

      <Pil x1={385} y1={300} x2={385} y2={330} />
      <Tx x={400} y={320} size={12} fill={MUTED}>maskinvaren leser bitene</Tx>

      {/* Utførelse: opcode alene identifiserer ikke add */}
      <Tx x={16} y={372} bold size={13}>Utførelse</Tx>
      <rect x={150} y={340} width={470} height={56} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={385} y={362} anchor="middle" size={12}>Opcode 0110011 betyr R-format, ikke add alene.</Tx>
      <Tx x={385} y={382} anchor="middle" size={12}>funct3 = 000 og funct7 = 0000000 velger add.</Tx>
    </Svg>
  );
}

// ---------- 5. Hvordan utfører prosessoren instruksjonen? ----------
// Figuren over («FigurDatamaskin» med steg) viser de fem stegene. Denne er bare teksten under.

// ---------- 6. Enkeltsyklus, flersyklus og samlebånd i samme tidsskala ----------

// Ett steg er 200 ps. Hver kolonne er ett steg. Alle tre viser fem add-instruksjoner.
const CW = 24;
const X0 = 34;
type Stadium = "IF" | "ID" | "EX" | "MEM" | "WB";
const STADIUM_ROLLE: Record<Stadium, Rolle> = {
  IF: ROLLE_FOR.tilstand,
  ID: ROLLE_FOR.instruksjon,
  EX: ROLLE_FOR.valg,
  MEM: ROLLE_FOR.minne,
  WB: ROLLE_FOR.mål,
};

function Celle({ x, y, tekst, rolle, w = CW - 2 }: { x: number; y: number; tekst: string; rolle?: Rolle; w?: number }) {
  const s = rolle ? stil(rolle) : NOYTRAL;
  return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={3} style={{ fill: s.bg, stroke: s.c }} strokeWidth={1.2} />
      <Tx x={x + w / 2} y={y + 12} anchor="middle" size={9} bold fill={s.tekst}>{tekst}</Tx>
    </g>
  );
}

export function FigurArkitekturTid() {
  const I = [0, 1, 2, 3, 4];
  const blokk = (yStart: number, tittel: string, rad: (i: number, y: number) => ReactNode) => (
    <g key={tittel}>
      <Tx x={8} y={yStart + 10} bold size={13}>{tittel}</Tx>
      {I.map(i => (
        <g key={i}>
          <Tx x={8} y={yStart + 42 + i * 20} size={11} bold>{`I${i + 1}`}</Tx>
          {rad(i, yStart + 28 + i * 20)}
        </g>
      ))}
    </g>
  );

  return (
    <Svg label="Fem add-instruksjoner i tre prosessorarkitekturer. Enkeltsyklus bruker 5000 ps, flersyklus 4000 ps og samlebånd 1800 ps." w={640} h={428}>
      {blokk(14, "Enkeltsyklus: 5 · 1000 ps = 5000 ps", (i, y) => (
        <Celle x={X0 + i * 5 * CW} y={y} tekst="én lang syklus" w={5 * CW - 2} />
      ))}
      {blokk(146, "Flersyklus: 5 · 800 ps = 4000 ps", (i, y) =>
        (["IF", "ID", "EX", "WB"] as Stadium[]).map((st, s) => (
          <Celle key={st} x={X0 + (i * 4 + s) * CW} y={y} tekst={st} rolle={STADIUM_ROLLE[st]} />
        )),
      )}
      {blokk(278, "Samlebånd: (5 + 5 − 1) · 200 ps = 1800 ps", (i, y) =>
        (["IF", "ID", "EX", "MEM", "WB"] as Stadium[]).map((st, s) => (
          <Celle key={st} x={X0 + (i + s) * CW} y={y} tekst={st} rolle={STADIUM_ROLLE[st]} />
        )),
      )}
      <Tx x={8} y={420} size={11} fill={MUTED}>IF hent · ID dekode og les registre · EX regn i ALU · MEM minnetilgang · WB skriv til registeret</Tx>
    </Svg>
  );
}

// ---------- Samlebånd: datafare og stopp ----------

// add skriver t3 i WB. sub leser t3 i ID, og må vente til verdien er skrevet.
// Kolonnene er steg i samme tidsskala som figuren over (ett steg = 200 ps).
export function FigurFarer() {
  const KOL = 30;
  const X0F = 110;
  const add: Array<{ k: string; rolle: Rolle }> = [
    { k: "IF", rolle: ROLLE_FOR.tilstand },
    { k: "ID", rolle: ROLLE_FOR.instruksjon },
    { k: "EX", rolle: ROLLE_FOR.valg },
    { k: "MEM", rolle: ROLLE_FOR.minne },
    { k: "WB", rolle: ROLLE_FOR.mål },
  ];
  // sub: IF i kolonne 1, venter i ID i kolonne 2 og 3, og leser t3 i kolonne 4.
  const sub: Array<{ k: string; rolle?: Rolle }> = [
    { k: "", rolle: undefined },
    { k: "IF", rolle: ROLLE_FOR.tilstand },
    { k: "stopp", rolle: undefined },
    { k: "stopp", rolle: undefined },
    { k: "ID", rolle: ROLLE_FOR.instruksjon },
    { k: "EX", rolle: ROLLE_FOR.valg },
    { k: "MEM", rolle: ROLLE_FOR.minne },
    { k: "WB", rolle: ROLLE_FOR.mål },
  ];
  const celle = (x: number, y: number, k: string, rolle?: Rolle) => {
    if (!rolle) {
      return (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={KOL - 4} height={22} rx={4} style={{ fill: PANEL, stroke: MUTED }} strokeWidth={1.2} strokeDasharray="4 3" />
          {k && <Tx x={x + (KOL - 4) / 2} y={y + 14} anchor="middle" size={9} fill={MUTED}>{k}</Tx>}
        </g>
      );
    }
    const s = stil(rolle);
    return (
      <g key={`${x}-${y}`}>
        <rect x={x} y={y} width={KOL - 4} height={22} rx={4} style={{ fill: s.bg, stroke: s.c }} strokeWidth={1.5} />
        <Tx x={x + (KOL - 4) / 2} y={y + 14} anchor="middle" size={9} bold fill={s.tekst}>{k}</Tx>
      </g>
    );
  };
  return (
    <Svg label="add skriver t3 i WB. sub leser t3 i ID og må vente, med stopp i to steg. Det gir to tomme steg i samlebåndet." w={360} h={140}>
      <Tx x={6} y={30} bold size={11}>add t3, t1, t2</Tx>
      {add.map((c, i) => celle(X0F + i * KOL, 16, c.k, c.rolle))}
      <Tx x={6} y={88} bold size={11}>sub t4, t3, t1</Tx>
      {sub.map((c, i) => celle(X0F + i * KOL, 74, c.k, c.rolle))}
      <Pil x1={X0F + 4 * KOL + (KOL - 4) / 2} y1={40} x2={X0F + 4 * KOL + (KOL - 4) / 2} y2={72} farge={stil(ROLLE_FOR.mål).side} />
      <Tx x={6} y={122} size={11} fill={MUTED}>sub venter til t3 er skrevet.</Tx>
    </Svg>
  );
}

// ---------- Tema 1: Ytelse. Iron law med konkrete tall ----------

export function FigurYtelse() {
  const boks = [
    { x: 0, tittel: "Instr.", verdi: "2·10⁹", s: stil(ROLLE_FOR.instruksjon) },
    { x: 72, tittel: "CPI", verdi: "1,5", s: stil(ROLLE_FOR.valg) },
    { x: 144, tittel: "Klokke", verdi: "2 GHz", s: stil(ROLLE_FOR.tilstand) },
    { x: 216, tittel: "Tid", verdi: "1,5 s", s: stil(ROLLE_FOR.mål) },
  ];
  const ops = ["×", "×", "="];
  return (
    <Svg label="Tid = antall instruksjoner × CPI × tid per syklus. Med 2 milliarder instruksjoner, CPI 1,5 og 2 GHz blir tiden 1,5 sekunder." w={300} h={120}>
      {boks.map((b, i) => (
        <g key={b.tittel}>
          <Rekt x={b.x} y={14} w={52} h={50} s={b.s} r={8}>
            <Tx x={b.x + 26} y={32} anchor="middle" bold size={11} fill={b.s.tekst}>{b.tittel}</Tx>
            <Tx x={b.x + 26} y={52} anchor="middle" bold size={11} mono fill={b.s.tekst}>{b.verdi}</Tx>
          </Rekt>
          {i < ops.length && <Tx x={b.x + 62} y={44} anchor="middle" bold size={16}>{ops[i]}</Tx>}
        </g>
      ))}
      <Tx x={0} y={92} size={11} fill={MUTED}>tid per syklus = 1 / klokkefrekvens, her 0,5 ns</Tx>
      <Tx x={0} y={110} size={11} fill={MUTED}>2·10⁹ × 1,5 × 0,5 ns = 1,5 s</Tx>
    </Svg>
  );
}

// ---------- Tema 2: instruksjonsformat, R- og I-format ----------

export function FigurInstrFormat() {
  const R = [
    { navn: "funct7", bits: 7, rolle: ROLLE_FOR.valg },
    { navn: "rs2", bits: 5, rolle: ROLLE_FOR.kilde2 },
    { navn: "rs1", bits: 5, rolle: ROLLE_FOR.kilde },
    { navn: "funct3", bits: 3, rolle: ROLLE_FOR.valg },
    { navn: "rd", bits: 5, rolle: ROLLE_FOR.mål },
    { navn: "opcode", bits: 7, rolle: ROLLE_FOR.instruksjon },
  ];
  const I = [
    { navn: "imm", bits: 12, rolle: ROLLE_FOR.verdi },
    { navn: "rs1", bits: 5, rolle: ROLLE_FOR.kilde },
    { navn: "funct3", bits: 3, rolle: ROLLE_FOR.valg },
    { navn: "rd", bits: 5, rolle: ROLLE_FOR.mål },
    { navn: "opcode", bits: 7, rolle: ROLLE_FOR.instruksjon },
  ];
  const BIT = 10;
  const rad = (felt: Array<{ navn: string; bits: number; rolle: Rolle }>, y: number) => {
    let x = 0;
    return felt.map(f => {
      const w = f.bits * BIT;
      const s = stil(f.rolle);
      const el = (
        <g key={f.navn + x}>
          <Tx x={x + w / 2} y={y - 6} anchor="middle" size={10} bold fill={s.side}>{f.navn}</Tx>
          <rect x={x + 1} y={y} width={w - 2} height={34} rx={5} style={{ fill: s.bg, stroke: s.c }} strokeWidth={1.8} />
          <Tx x={x + w / 2} y={y + 21} anchor="middle" size={10} fill={s.tekst}>{`${f.bits} bit`}</Tx>
        </g>
      );
      x += w;
      return el;
    });
  };
  return (
    <Svg label="R-format for add: funct7, rs2, rs1, funct3, rd og opcode. I-format for lw: imm, rs1, funct3, rd og opcode. Begge er 32 bit." w={320} h={140}>
      <Tx x={0} y={14} bold size={12}>add · R-format</Tx>
      {rad(R, 34)}
      <Tx x={0} y={72} bold size={12}>lw · I-format</Tx>
      {rad(I, 94)}
    </Svg>
  );
}

// ---------- Tema 3: ALU ----------

export function FigurAlu() {
  const a = stil(ROLLE_FOR.kilde);
  const b = stil(ROLLE_FOR.kilde2);
  const alu = stil(ROLLE_FOR.valg);
  const res = stil(ROLLE_FOR.mål);
  return (
    <Svg label="ALU-en får to inn, A = 5 og B = 3, og funct3 velger operasjonen. Resultatet er 8. Zero og Overflow er 0." w={300} h={170}>
      <Rekt x={8} y={34} w={70} h={40} s={a} r={8}>
        <Tx x={43} y={52} anchor="middle" bold size={11} fill={a.tekst}>A</Tx>
        <Tx x={43} y={68} anchor="middle" bold size={14} mono fill={a.tekst}>5</Tx>
      </Rekt>
      <Rekt x={8} y={96} w={70} h={40} s={b} r={8}>
        <Tx x={43} y={114} anchor="middle" bold size={11} fill={b.tekst}>B</Tx>
        <Tx x={43} y={130} anchor="middle" bold size={14} mono fill={b.tekst}>3</Tx>
      </Rekt>
      <Pil x1={78} y1={54} x2={108} y2={72} />
      <Pil x1={78} y1={116} x2={108} y2={100} />
      <Rekt x={108} y={48} w={92} h={76} s={alu} r={10}>
        <Tx x={154} y={76} anchor="middle" bold size={13} fill={alu.tekst}>ALU</Tx>
        <Tx x={154} y={100} anchor="middle" bold size={18} fill={alu.tekst}>+</Tx>
        <Tx x={154} y={116} anchor="middle" size={10} fill={alu.tekst}>funct3 velger</Tx>
      </Rekt>
      <Pil x1={200} y1={86} x2={222} y2={86} />
      <Rekt x={222} y={60} w={72} h={56} s={res} r={8}>
        <Tx x={258} y={82} anchor="middle" bold size={11} fill={res.tekst}>Resultat</Tx>
        <Tx x={258} y={104} anchor="middle" bold size={18} mono fill={res.tekst}>8</Tx>
      </Rekt>
      <Tx x={8} y={160} size={11} fill={MUTED}>Zero = 0 · Overflow = 0</Tx>
    </Svg>
  );
}

// ---------- Tema 4: kontrollenhet og signaler ----------

export function FigurKontrollDatasti() {
  const kontroll = stil(ROLLE_FOR.instruksjon);
  const deler = [
    { x: 0, tittel: "Registre", s: stil(ROLLE_FOR.kilde) },
    { x: 79, tittel: "ALU", s: stil(ROLLE_FOR.valg) },
    { x: 158, tittel: "Minne", s: stil(ROLLE_FOR.minne) },
    { x: 237, tittel: "PC", s: stil(ROLLE_FOR.tilstand) },
  ];
  return (
    <Svg label="Kontrollenheten sender signaler til registre, ALU, minne og PC. Hvert steg bruker de delene det trenger." w={300} h={170}>
      <Rekt x={50} y={10} w={200} h={44} s={kontroll}>
        <Tx x={150} y={29} anchor="middle" bold size={13} fill={kontroll.tekst}>Kontrollenhet</Tx>
        <Tx x={150} y={46} anchor="middle" size={11} fill={kontroll.tekst}>setter signalene</Tx>
      </Rekt>
      {deler.map(d => (
        <g key={d.tittel}>
          <Pil x1={150} y1={56} x2={d.x + 31} y2={98} farge={kontroll.side} />
          <Rekt x={d.x} y={100} w={62} h={44} s={d.s}>
            <Tx x={d.x + 31} y={127} anchor="middle" bold size={11} fill={d.s.tekst}>{d.tittel}</Tx>
          </Rekt>
        </g>
      ))}
      <Tx x={0} y={164} size={11} fill={MUTED}>signalene styrer hvilke deler som brukes i steget</Tx>
    </Svg>
  );
}

// ---------- Tema 6: hurtigbuffer mellom prosessor og minne ----------

export function FigurCache() {
  const cpu = stil(ROLLE_FOR.kilde);
  const buf = stil(ROLLE_FOR.mål);
  const minne = stil(ROLLE_FOR.minne);
  return (
    <Svg label="Prosessoren henter data først fra hurtigbufferet. Ved bom hentes dataene fra minnet, som er mye tregere." w={300} h={170}>
      <Rekt x={6} y={50} w={70} h={56} s={cpu}>
        <Tx x={41} y={74} anchor="middle" bold size={12} fill={cpu.tekst}>CPU</Tx>
        <Tx x={41} y={92} anchor="middle" size={10} fill={cpu.tekst}>registre</Tx>
      </Rekt>
      <Rekt x={106} y={50} w={86} h={56} s={buf}>
        <Tx x={149} y={74} anchor="middle" bold size={11} fill={buf.tekst}>Hurtigbuffer</Tx>
        <Tx x={149} y={92} anchor="middle" size={10} fill={buf.tekst}>kopier nær CPU</Tx>
      </Rekt>
      <Rekt x={222} y={50} w={72} h={56} s={minne}>
        <Tx x={258} y={74} anchor="middle" bold size={12} fill={minne.tekst}>Minne</Tx>
        <Tx x={258} y={92} anchor="middle" size={10} fill={minne.tekst}>hele dataene</Tx>
      </Rekt>
      <Pil x1={76} y1={70} x2={106} y2={70} farge={cpu.side} />
      <Pil x1={106} y1={80} x2={76} y2={80} farge={cpu.side} />
      <Tx x={91} y={44} anchor="middle" size={11} bold>ca. 1 ns</Tx>
      <Pil x1={192} y1={70} x2={222} y2={70} farge={minne.side} />
      <Pil x1={222} y1={80} x2={192} y2={80} farge={minne.side} />
      <Tx x={207} y={44} anchor="middle" size={11} bold>ca. 100 ns</Tx>
      <Tx x={6} y={132} size={11} fill={MUTED}>Treff: dataene finnes i hurtigbufferet.</Tx>
      <Tx x={6} y={150} size={11} fill={MUTED}>Bom: de hentes fra minnet og lagres der.</Tx>
    </Svg>
  );
}

// ---------- Tema 7: flere kjerner og akseleratorer ----------

export function FigurAkselerator() {
  const kjerne = stil(ROLLE_FOR.kilde2);
  const gpu = stil(ROLLE_FOR.valg);
  return (
    <Svg label="Fire CPU-kjerner med få, sterke enheter, og en GPU med mange små enheter som gjør samme operasjon." w={300} h={170}>
      <Tx x={0} y={14} bold size={11}>CPU: fire kjerner</Tx>
      {[0, 1, 2, 3].map(i => (
        <Rekt key={i} x={i * 76} y={22} w={68} h={36} s={kjerne} r={7}>
          <Tx x={i * 76 + 34} y={44} anchor="middle" size={11} fill={kjerne.tekst}>kjerne</Tx>
        </Rekt>
      ))}
      <Tx x={0} y={86} bold size={11}>GPU: mange små enheter</Tx>
      {Array.from({ length: 16 }, (_, k) => {
        const col = k % 8;
        const row = Math.floor(k / 8);
        return <rect key={k} x={col * 28} y={96 + row * 28} width={22} height={22} rx={4} style={{ fill: gpu.bg, stroke: gpu.c }} strokeWidth={1.5} />;
      })}
      <Tx x={0} y={162} size={11} fill={MUTED}>få, sterke kjerner mot mange enkle enheter</Tx>
    </Svg>
  );
}

// ---------- Kort: ulike maskiner ----------

export function FigurMaskinTyper() {
  const mobil = stil(ROLLE_FOR.kilde);
  const pc = stil(ROLLE_FOR.mål);
  const sky = stil(ROLLE_FOR.valg);
  return (
    <Svg label="Mobil, PC og datasenter. Ulike maskiner har ulike mål for effekt og ytelse." w={240} h={130}>
      <Tx x={0} y={14} bold size={11}>Ulike behov</Tx>
      <Rekt x={14} y={40} w={34} h={60} s={mobil} r={6} />
      <Tx x={31} y={118} anchor="middle" size={10}>Mobil</Tx>
      <Rekt x={84} y={56} w={62} h={44} s={pc} r={6} />
      <Tx x={115} y={118} anchor="middle" size={10}>PC</Tx>
      <Rekt x={164} y={30} w={68} h={70} s={sky} r={6} />
      <Tx x={198} y={118} anchor="middle" size={10}>Datasenter</Tx>
    </Svg>
  );
}

// ---------- Kort: virtuelt minne ----------

// Hvert program har sine egne virtuelle sider. Sidetabellen, som operativsystemet styrer, peker hver side til en ramme i det fysiske minnet.
// Maskinvaren oversetter adressen. Det gir isolasjon: program A kan ikke lese program B sitt minne.
export function FigurVirtuell() {
  const a = stil(ROLLE_FOR.kilde);
  const b = stil(ROLLE_FOR.mål);
  const fys = stil(ROLLE_FOR.minne);
  const virtuelle = [
    { t: "A · side 0", s: a, til: 2 },
    { t: "A · side 1", s: a, til: 0 },
    { t: "B · side 0", s: b, til: 3 },
    { t: "B · side 1", s: b, til: 1 },
  ];
  return (
    <Svg label="Virtuelle sider fra to programmer peker til ulike rammer i det fysiske minnet. Sidetabellen styres av operativsystemet, og maskinvaren oversetter adressene." w={320} h={180}>
      <Tx x={0} y={14} bold size={11}>Virtuelle sider</Tx>
      <Tx x={230} y={14} bold size={11}>Fysisk minne</Tx>
      {virtuelle.map((v, i) => (
        <g key={v.t}>
          <Rekt x={0} y={24 + i * 34} w={110} h={26} s={v.s} r={6}>
            <Tx x={55} y={41 + i * 34} anchor="middle" size={11} bold fill={v.s.tekst}>{v.t}</Tx>
          </Rekt>
          <Pil x1={110} y1={37 + i * 34} x2={228} y2={37 + v.til * 34} farge={v.s.side} />
        </g>
      ))}
      {[0, 1, 2, 3].map(r => (
        <Rekt key={r} x={230} y={24 + r * 34} w={90} h={26} s={fys} r={6}>
          <Tx x={275} y={41 + r * 34} anchor="middle" size={11} fill={fys.tekst}>{`ramme ${r}`}</Tx>
        </Rekt>
      ))}
      <Tx x={0} y={172} size={11} fill={MUTED}>Sidetabellen styres av operativsystemet.</Tx>
    </Svg>
  );
}
