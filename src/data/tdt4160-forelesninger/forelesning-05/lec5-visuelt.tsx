import { rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { ledningFarge, ROLLE_FOR } from "../shared/farger";
import { enBitAlu, overflytSjekk, tilBitsMsf, type Bit } from "./lec5-logikk";

// Figurer for forelesning 5 (ALU). Fargene er rollefargene fra forelesning 3 og 4:
// A-verdien er grønn (kilde), B-verdien rosa (kilde2), operasjonen lilla (valg), resultatet blått (mål)
// og bærtallet oransje (tilstand). Figurene følger figur A.5.6–A.5.12 i læreboken, og eksamensfiguren i D25.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

const RA = ROLLE_FOR.kilde;
const RB = ROLLE_FOR.kilde2;
const RR = ROLLE_FOR.mål;
const RK = ROLLE_FOR.valg;
const RC = ROLLE_FOR.tilstand;

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: 800, height: "auto", display: "block" }}>
      {children}
    </svg>
  );
}

function Tx({ x, y, children, anchor = "start", bold = false, fill = INK, size = 13 }: { x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end"; bold?: boolean; fill?: string; size?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} style={{ fill }}>
      {children}
    </text>
  );
}

// En bit i en rad. Lys farge for 1 i rollefargen, nedtonet for 0.
function Celle({ x, y, v, rolle, w = 26 }: { x: number; y: number; v: Bit; rolle: string; w?: number }) {
  const s = v === 1 ? rolleStil(rolle) : { bg: PANEL, tekst: MUTED, c: LINE };
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={5} fill={s.bg} stroke={s.c} strokeWidth={1.2} />
      <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: s.tekst }}>{v}</text>
    </g>
  );
}

// Et tall som rad med bit, mest signifikant bit først.
function BitRad({ x, y, bits, rolle, w = 26, gap = 4 }: { x: number; y: number; bits: Bit[]; rolle: string; w?: number; gap?: number }) {
  return (
    <g>
      {bits.map((b, i) => <Celle key={i} x={x + i * (w + gap)} y={y} v={b} rolle={rolle} w={w} />)}
    </g>
  );
}

// 1-bit ALU som figur A.5.8 i læreboken: omramme, Binvert-multiplekser med inverter, AND, OR, adder med CarryIn
// og CarryOut, og Operation-multiplekseren med 0 = AND, 1 = OR og 2 = sum. Koordinatene er fra figuren,
// og verdiene settes på ledningene.
export function FigurEnBitAlu({ a, b, cin, binvert, op }: { a: Bit; b: Bit; cin: Bit; binvert: Bit; op: 0 | 1 | 2 }) {
  const s = enBitAlu(a, b, cin, binvert, op);
  // Ledninger med signal får rollefargen for signalet, og ledninger uten signal er grå (ledningFarge).
  const verdiFarge = (v: Bit, rolle: Rolle) => ledningFarge(v === 1, rolle);
  return (
    <Svg w={600} h={500} label={`1-bit ALU med a = ${a}, b = ${b}, CarryIn = ${cin}, Binvert = ${binvert} og Operation = ${op}. Resultat ${s.res}, CarryOut ${s.cout}.`}>
      <g transform="translate(-455 -915)">
        {/* Omrammen og styresignalene Binvert og Operation */}
        <rect x={490} y={992} width={445} height={348} fill="none" stroke={INK} strokeWidth={1.4} />
        <Tx x={615} y={936} anchor="middle" size={13} fill={rolleStil(RK).c}>{`Binvert = ${binvert}`}</Tx>
        <path d="M615 950 V1198" stroke={rolleStil(RK).c} strokeWidth={1.4} fill="none" />
        <Tx x={891} y={936} anchor="middle" size={13} fill={rolleStil(RK).c}>{`Operation = ${op}`}</Tx>
        <path d="M891 950 V1010" stroke={rolleStil(RK).c} strokeWidth={1.4} fill="none" />

        {/* Inngangene a og b. b går til Binvert-multiplekseren, og ¬b via inverteren */}
        <Tx x={456} y={1016} size={13} bold>{`a = ${a}`}</Tx>
        <Tx x={456} y={1218} size={13} bold>{`b = ${b}`}</Tx>
        <path d="M475 1022 H720" stroke={verdiFarge(a, ROLLE_FOR.kilde)} strokeWidth={1.4} fill="none" />
        <path d="M475 1222 H513" stroke={verdiFarge(b, ROLLE_FOR.kilde2)} strokeWidth={1.4} fill="none" />
        <path d="M513 1222 H589" stroke={verdiFarge(b, ROLLE_FOR.kilde2)} strokeWidth={1.2} fill="none" />
        <path d="M513 1222 V1284 H527" stroke={INK} strokeWidth={1.2} fill="none" />
        <path d="M527 1262 V1306 L563 1284 Z" fill={PANEL} stroke={INK} strokeWidth={1.2} />
        <circle cx={568} cy={1284} r={4} fill={PANEL} stroke={INK} strokeWidth={1.2} />
        <path d="M572 1284 H589" stroke={INK} strokeWidth={1.2} fill="none" />
        <rect x={589} y={1198} width={56} height={122} rx={28} fill={PANEL} stroke={INK} strokeWidth={1.4} />
        <Tx x={617} y={1226} anchor="middle" size={13} bold>0</Tx>
        <Tx x={617} y={1288} anchor="middle" size={13} bold>1</Tx>
        <path d="M645 1258 H735" stroke={verdiFarge(s.bi, ROLLE_FOR.kilde2)} strokeWidth={1.4} fill="none" />
        <Tx x={690} y={1278} anchor="middle" size={12}>{`b' = ${s.bi}`}</Tx>

        {/* Forgreining av a og b til AND, OR og adderen */}
        <circle cx={661} cy={1022} r={3.5} fill={INK} />
        <path d="M661 1022 V1225 H735" stroke={INK} strokeWidth={1.2} fill="none" />
        <path d="M661 1122 H703" stroke={INK} strokeWidth={1.2} fill="none" />
        <circle cx={677} cy={1258} r={3.5} fill={INK} />
        <path d="M677 1258 V1055 H720" stroke={INK} strokeWidth={1.2} fill="none" />
        <path d="M677 1158 H703" stroke={INK} strokeWidth={1.2} fill="none" />

        {/* AND, OR og adderen */}
        <path d="M720 1008 H760 A32 32 0 0 1 760 1072 H720 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
        <path d="M703 1108 Q742 1140 703 1172 Q765 1172 800 1140 Q765 1108 703 1108 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
        <rect x={735} y={1212} width={65} height={65} fill={PANEL} stroke={INK} strokeWidth={1.4} />
        <Tx x={767} y={1250} anchor="middle" size={20} bold>+</Tx>
        <path d="M767 976 V1186 H767 V1212" stroke={INK} strokeWidth={1.2} fill="none" />
        <Tx x={830} y={958} anchor="middle" size={13}>{`CarryIn = ${cin}`}</Tx>
        <path d="M767 1277 V1370" stroke={verdiFarge(s.cout, ROLLE_FOR.tilstand)} strokeWidth={1.4} fill="none" />
        <Tx x={767} y={1392} anchor="middle" size={13}>{`CarryOut = ${s.cout}`}</Tx>

        {/* Utgangene til Operation-multiplekseren */}
        <path d="M800 1040 H864" stroke={verdiFarge(s.and, ROLLE_FOR.mål)} strokeWidth={1.4} fill="none" />
        <path d="M800 1140 H864" stroke={verdiFarge(s.or, ROLLE_FOR.mål)} strokeWidth={1.4} fill="none" />
        <path d="M800 1245 H864" stroke={verdiFarge(s.sum, ROLLE_FOR.mål)} strokeWidth={1.4} fill="none" />
        <rect x={864} y={1010} width={54} height={262} rx={27} fill={PANEL} stroke={INK} strokeWidth={1.4} />
        <Tx x={891} y={1044} anchor="middle" size={13} bold>0</Tx>
        <Tx x={891} y={1140} anchor="middle" size={13} bold>1</Tx>
        <Tx x={891} y={1248} anchor="middle" size={13} bold>2</Tx>
        <path d="M918 1140 H975" stroke={verdiFarge(s.res, ROLLE_FOR.mål)} strokeWidth={1.8} fill="none" />
        <Tx x={980} y={1145} size={13} bold>{`Result = ${s.res}`}</Tx>
      </g>
    </Svg>
  );
}

// Halvadderen legger sammen to bit. Sum er XOR, og CarryOut er AND. Den kan ikke ta inn bærtall.
export function FigurHalvadder({ a, b }: { a: Bit; b: Bit }) {
  const s = (a ^ b) as Bit;
  const c = (a & b) as Bit;
  const v = (x: Bit) => (x === 1 ? INK : MUTED);
  return (
    <Svg w={560} h={170} label={`Halvadder med a = ${a} og b = ${b}. Sum ${s}, CarryOut ${c}.`}>
      <Tx x={6} y={56} bold>a</Tx>
      <Tx x={6} y={116} bold>b</Tx>
      <path d="M26 52 H190" stroke={v(a)} strokeWidth={1.4} fill="none" />
      <path d="M26 112 H190" stroke={v(b)} strokeWidth={1.4} fill="none" />
      <rect x={190} y={28} width={130} height={110} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={255} y={56} anchor="middle" size={12} bold>Halvadder</Tx>
      <Tx x={255} y={80} anchor="middle" size={11}>s = a XOR b</Tx>
      <Tx x={255} y={100} anchor="middle" size={11}>c = a AND b</Tx>
      <path d="M320 62 H380" stroke={v(s)} strokeWidth={1.6} fill="none" />
      <Tx x={388} y={66} size={12} bold>Sum = {s}</Tx>
      <path d="M320 112 H380" stroke={v(c)} strokeWidth={1.6} fill="none" />
      <Tx x={388} y={116} size={12} bold>CarryOut = {c}</Tx>
      <Tx x={6} y={158} size={12} fill={MUTED}>Halvadderen legger sammen to bit, men kan ikke ta inn bærtall.</Tx>
    </Svg>
  );
}

// Fulladder bygget av to halvaddere og en OR-port. Tallene viser verdiene for innsatsen.
export function FigurFulladder({ a, b, cin }: { a: Bit; b: Bit; cin: Bit }) {
  const s1 = (a ^ b) as Bit;
  const c1 = (a & b) as Bit;
  const sum = (s1 ^ cin) as Bit;
  const c2 = (s1 & cin) as Bit;
  const cout = (c1 | c2) as Bit;
  const v = (x: Bit) => (x === 1 ? INK : MUTED);
  return (
    <Svg w={560} h={200} label={`Fulladder med a = ${a}, b = ${b} og CarryIn = ${cin}. Sum ${sum}, CarryOut ${cout}.`}>
      <Tx x={6} y={52} bold>a</Tx>
      <Tx x={6} y={92} bold>b</Tx>
      <Tx x={6} y={160} bold>CarryIn</Tx>
      <path d="M26 46 H96" stroke={v(a)} strokeWidth={1.4} fill="none" />
      <path d="M26 88 H96" stroke={v(b)} strokeWidth={1.4} fill="none" />
      <path d="M70 156 H196 V92 H236" stroke={v(cin)} strokeWidth={1.4} fill="none" />

      {/* Halvadder 1 */}
      <rect x={96} y={36} width={80} height={60} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={136} y={62} anchor="middle" size={12} bold>Halvadder</Tx>
      <Tx x={136} y={80} anchor="middle" size={11}>a, b → s, c</Tx>
      <path d="M176 52 H236" stroke={v(s1)} strokeWidth={1.4} fill="none" />
      <Tx x={206} y={46} anchor="middle" size={11}>{s1}</Tx>
      <path d="M136 96 V130 H316" stroke={v(c1)} strokeWidth={1.4} fill="none" />
      <Tx x={150} y={124} size={11}>{c1}</Tx>

      {/* Halvadder 2 */}
      <rect x={236} y={36} width={80} height={60} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={276} y={62} anchor="middle" size={12} bold>Halvadder</Tx>
      <Tx x={276} y={78} anchor="middle" size={11}>s, CarryIn</Tx>
      <Tx x={276} y={91} anchor="middle" size={11}>→ s, c</Tx>
      <path d="M316 52 H400" stroke={v(sum)} strokeWidth={1.6} fill="none" />
      <Tx x={404} y={56} size={12} bold>Sum = {sum}</Tx>
      <path d="M276 96 V130 H300" stroke={v(c2)} strokeWidth={1.4} fill="none" />
      <Tx x={288} y={124} size={11}>{c2}</Tx>

      {/* OR-porten for bærtallene */}
      <path d="M300 110 Q316 128 300 146 Q328 146 342 128 Q328 110 300 110 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <path d="M342 128 H400" stroke={v(cout)} strokeWidth={1.6} fill="none" />
      <Tx x={404} y={132} size={12} bold>CarryOut = {cout}</Tx>
    </Svg>
  );
}

// Flerbitsadderen med bærtall (ripple carry). Hver blokk er en fulladder, og carry går fra LSB til MSB.
export function FigurRippel({ a, b, cin }: { a: number; b: number; cin: Bit }) {
  const n = 4;
  // carry[i] = bærtallet inn til bit i (bit 0 er LSB).
  const carry: Bit[] = [cin];
  const sumBit: Bit[] = [];
  for (let i = 0; i < n; i++) {
    const ai = ((a >> i) & 1) as Bit;
    const bi = ((b >> i) & 1) as Bit;
    const c = carry[i];
    sumBit[i] = (ai ^ bi ^ c) as Bit;
    carry.push(((ai & bi) | (c & (ai ^ bi))) as Bit);
  }
  const x = (i: number) => 130 + (n - 1 - i) * 120;
  return (
    <Svg w={680} h={240} label={`Fire fulladdere i rekke for ${a} + ${b} med CarryIn ${cin}. Sum ${sumBit.slice().reverse().join("")}, CarryOut ${carry[n]}.`}>
      {Array.from({ length: n }, (_, i) => {
        const ai = ((a >> i) & 1) as Bit;
        const bi = ((b >> i) & 1) as Bit;
        const bx = x(i);
        return (
          <g key={i}>
            <rect x={bx} y={90} width={80} height={60} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
            <Tx x={bx + 40} y={116} anchor="middle" bold>Bit {i}</Tx>
            <Tx x={bx + 40} y={136} anchor="middle" size={11}>fulladder</Tx>
            <path d={`M${bx + 18} 66 V90`} stroke={INK} strokeWidth={1.4} fill="none" />
            <path d={`M${bx + 62} 66 V90`} stroke={INK} strokeWidth={1.4} fill="none" />
            <Tx x={bx + 18} y={60} anchor="middle" size={11} fill={ai ? INK : MUTED} bold>a{i} = {ai}</Tx>
            <Tx x={bx + 62} y={60} anchor="middle" size={11} fill={bi ? INK : MUTED} bold>b{i} = {bi}</Tx>
            <path d={`M${bx + 40} 150 V182`} stroke={INK} strokeWidth={1.4} fill="none" />
            <Tx x={bx + 40} y={200} anchor="middle" size={12} bold>s{i} = {sumBit[i]}</Tx>
          </g>
        );
      })}
      {/* CarryIn inn i LSB, og bærtallene mellom blokkene */}
      <Tx x={x(0) + 88} y={106} size={12} bold>CarryIn = {cin}</Tx>
      <path d={`M${x(0) + 80} 118 H${x(0) + 118}`} stroke={carry[0] ? INK : MUTED} strokeWidth={1.6} fill="none" />
      {Array.from({ length: n - 1 }, (_, k) => {
        const i = k; // bærtallet fra bit i ut, inn til bit i+1
        const fra = x(i);
        const til = x(i + 1) + 80;
        const v = carry[i + 1];
        return (
          <g key={`c${i}`}>
            <path d={`M${fra} 118 H${til}`} stroke={v ? INK : MUTED} strokeWidth={1.6} fill="none" />
            <Tx x={(fra + til) / 2} y={110} anchor="middle" size={12} bold fill={v ? INK : MUTED}>c{i + 1} = {v}</Tx>
          </g>
        );
      })}
      <path d={`M${x(n - 1)} 118 H${x(n - 1) - 30}`} stroke={carry[n] ? INK : MUTED} strokeWidth={1.6} fill="none" />
      <Tx x={x(n - 1) - 36} y={110} anchor="end" size={12} bold fill={carry[n] ? INK : MUTED}>CarryOut = {carry[n]}</Tx>
    </Svg>
  );
}

// Subtraksjon som addisjon: B inverteres, og CarryIn settes til 1 (a − b = a + ¬b + 1).
export function FigurBnegate({ a, b }: { a: number; b: number }) {
  const n = 4;
  const mask = (1 << n) - 1;
  const nb = ~b & mask;
  const tot = a + nb + 1;
  const res = tot & mask;
  const cout = tot >> n;
  const rader: Array<{ tekst: string; bits: Bit[]; rolle: string; desimal: string }> = [
    { tekst: "a", bits: tilBitsMsf(a, n), rolle: RA, desimal: String(a) },
    { tekst: "b", bits: tilBitsMsf(b, n), rolle: RB, desimal: String(b) },
    { tekst: "¬b (inverter hver bit)", bits: tilBitsMsf(nb, n), rolle: RB, desimal: String(nb) },
    { tekst: "a + ¬b + 1 (CarryIn = 1)", bits: tilBitsMsf(res, n), rolle: RR, desimal: String(res) },
  ];
  return (
    <Svg w={560} h={230} label={`Subtraksjon ${a} − ${b}: B inverteres til ${nb.toString(2).padStart(n, "0")}, CarryIn settes til 1, og resultatet er ${res.toString(2).padStart(n, "0")}. CarryOut ${cout} er ikke en feil her.`}>
      {rader.map((r, k) => {
        const y = 40 + k * 46;
        return (
          <g key={k}>
            <Tx x={10} y={y + 18} size={12} bold={k === 3}>{r.tekst}</Tx>
            <BitRad x={300} y={y} bits={r.bits} rolle={r.rolle} />
            <Tx x={470} y={y + 18} size={12}>= {r.desimal}</Tx>
          </g>
        );
      })}
      <Tx x={10} y={222} size={12} fill={MUTED}>Riktig svar 7 − 2 = 5 gir 0101. Den siste carry-biten er bærtallet ut av MSB.</Tx>
    </Svg>
  );
}

export function FigurOverflyt() {
  const eksempler: Array<{ a: number; b: number; forklaring: string }> = [
    { a: 7, b: 1, forklaring: "+7 + 1 = +8. Ikke plass i 4 bit med fortegn." },
    { a: 8, b: 15, forklaring: "−8 + (−1) = −9. Resultatet blir positivt, så fortegnet er feil." },
    { a: 15, b: 1, forklaring: "−1 + 1 = 0. Bærtallet er 1, men fortegnet er riktig." },
    { a: 7, b: 8, forklaring: "+7 + (−8) = −1. Ingen overflyt, selv om bitene kan se ut som en feil." },
  ];
  return (
    <Svg w={560} h={270} label="Fire 4-bit eksempler. To like fortegn som gir motsatt fortegn er overflyt. Bærtall ut er ikke det samme som overflyt.">
      {eksempler.map((e, k) => {
        const r = overflytSjekk(e.a, e.b);
        const y = 22 + k * 62;
        return (
          <g key={k}>
            <BitRad x={10} y={y} bits={tilBitsMsf(e.a, 4)} rolle={RA} />
            <Tx x={124} y={y + 18} size={14} bold>+</Tx>
            <BitRad x={140} y={y} bits={tilBitsMsf(e.b, 4)} rolle={RB} />
            <Tx x={254} y={y + 18} size={14} bold>=</Tx>
            <BitRad x={268} y={y} bits={tilBitsMsf(r.sum, 4)} rolle={RR} />
            <Tx x={400} y={y + 12} size={12} bold fill={r.cout ? INK : MUTED}>Bærtall ut: {r.cout}</Tx>
            <Tx x={400} y={y + 30} size={12} bold fill={r.overflyt ? INK : MUTED}>Overflyt: {r.overflyt ? "ja" : "nei"}</Tx>
            <Tx x={10} y={y + 50} size={11} fill={MUTED}>{e.forklaring}</Tx>
          </g>
        );
      })}
    </Svg>
  );
}

// Nulldeteksjon: OR av alle resultatbitene, så en inverter. Zero er 1 bare når alle bitene er 0.
export function FigurNullDeteksjon({ resultat }: { resultat: number }) {
  const bits = tilBitsMsf(resultat, 4);
  const orUt = bits.some(b => b === 1) ? 1 : 0;
  const zero = orUt === 0 ? 1 : 0;
  return (
    <Svg w={560} h={170} label={`Nulldeteksjon av resultatet ${resultat.toString(2).padStart(4, "0")}. Zero = ${zero}.`}>
      <BitRad x={10} y={30} bits={bits} rolle={RR} />
      <Tx x={10} y={80} size={12} fill={MUTED}>Resultat</Tx>
      <path d="M160 43 H220" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M220 24 Q236 43 220 62 Q252 62 268 43 Q252 24 220 24 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <path d="M268 43 H292" stroke={orUt ? INK : MUTED} strokeWidth={1.6} fill="none" />
      <circle cx={296} cy={43} r={4} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <path d="M300 43 H326" stroke={zero ? INK : MUTED} strokeWidth={1.6} fill="none" />
      <Tx x={330} y={47} size={13} bold>Zero = {zero}</Tx>
      <Tx x={10} y={120} size={12} fill={MUTED}>Bare ett 1-bit i resultatet gir Zero = 0. Dette brukes av beq, som tester A − B = 0.</Tx>
    </Svg>
  );
}

// Kontrollsignalene for ALU-en: Ainvert, Bnegate og de to bitene i Operation. Hver rad er én operasjon.
const ALU_OPER: Array<{ navn: string; ainvert: Bit; bnegate: Bit; op: [Bit, Bit] }> = [
  { navn: "AND", ainvert: 0, bnegate: 0, op: [0, 0] },
  { navn: "OR", ainvert: 0, bnegate: 0, op: [0, 1] },
  { navn: "add", ainvert: 0, bnegate: 0, op: [1, 0] },
  { navn: "subtract", ainvert: 0, bnegate: 1, op: [1, 0] },
  { navn: "slt", ainvert: 0, bnegate: 1, op: [1, 1] },
];

export function FigurAluKontroll({ valgt }: { valgt: number }) {
  return (
    <Svg w={560} h={270} label="ALU-kontrollen: rader for AND, OR, add, subtract og slt med bitene Ainvert, Bnegate og Operation. Subtract er 0110, og slt er 0111.">
      <Tx x={210} y={20} size={11} fill={MUTED}>Ainvert</Tx>
      <Tx x={256} y={20} size={11} fill={MUTED}>Bnegate</Tx>
      <Tx x={310} y={20} size={11} fill={MUTED}>Operation</Tx>
      {ALU_OPER.map((o, k) => {
        const y = 36 + k * 46;
        const aktiv = k === valgt;
        return (
          <g key={o.navn}>
            <rect x={6} y={y - 4} width={544} height={38} rx={8} fill={aktiv ? PANEL : "none"} stroke={aktiv ? INK : "none"} strokeWidth={1.2} />
            <Tx x={18} y={y + 20} size={14} bold={aktiv}>{o.navn}</Tx>
            <Celle x={210} y={y + 2} v={o.ainvert} rolle={RA} w={34} />
            <Celle x={256} y={y + 2} v={o.bnegate} rolle={RB} w={34} />
            <Celle x={302} y={y + 2} v={o.op[0]} rolle={RK} w={26} />
            <Celle x={332} y={y + 2} v={o.op[1]} rolle={RK} w={26} />
            <Tx x={380} y={y + 20} size={13} bold={aktiv}>{`${o.ainvert}${o.bnegate}${o.op[0]}${o.op[1]}`}</Tx>
          </g>
        );
      })}
    </Svg>
  );
}

// Den 32-bit ALU-en som 32 kopier av 1-bit ALU-en. Bærtallet ripler fra LSB til MSB, og kontrollen går til alle.
export function FigurAlu32() {
  const blokker = [0, 1, 2, "...", 31];
  return (
    <Svg w={600} h={250} label="32-bit ALU bygget av 32 kopier av 1-bit ALU-en. Bærtallet går fra bit 0 til bit 31. Kontrollsignalene Ainvert, Bnegate og Operation går til alle blokkene. Utgangene er Result, Zero og Overflow.">
      <path d="M80 26 H560" stroke={INK} strokeWidth={1.2} fill="none" />
      <Tx x={80} y={18} size={11}>Ainvert, Bnegate, Operation</Tx>
      {blokker.map((b, k) => {
        const x = 70 + k * 100;
        const erDots = b === "...";
        return (
          <g key={k}>
            {erDots ? (
              <Tx x={x + 30} y={120} anchor="middle" size={20} bold>…</Tx>
            ) : (
              <>
                <rect x={x} y={70} width={68} height={60} rx={7} fill={PANEL} stroke={INK} strokeWidth={1.4} />
                <Tx x={x + 34} y={96} anchor="middle" size={12} bold>1-bit</Tx>
                <Tx x={x + 34} y={114} anchor="middle" size={12}>ALU {b}</Tx>
                <path d={`M${x + 34} 36 V70`} stroke={INK} strokeWidth={1.2} fill="none" />
                <path d={`M${x + 34} 130 V168`} stroke={INK} strokeWidth={1.2} fill="none" />
                <Tx x={x + 34} y={186} anchor="middle" size={12} bold>Result{b}</Tx>
              </>
            )}
          </g>
        );
      })}
      {/* Bærtallet mellom blokkene */}
      <Tx x={20} y={104} size={12} bold>CarryIn</Tx>
      <Tx x={20} y={224} size={12} fill={MUTED}>Bit 31 gir Overflow og Set</Tx>
    </Svg>
  );
}

// SIMD: en 32-bit ALU som fungerer som fire 8-bit ALU-er. Bærtallet er avskåret mellom feltene.
// Multiplikasjon i maskinvare: multiplicand skifter venstre, multiplier skifter høyre, og produktet får addert multiplicand når LSB er 1.
export function FigurMultiplikasjonsmaskin() {
  return (
    <Svg w={600} h={260} label="Maskinvare for multiplikasjon. Multiplicand skiftes venstre, multiplier skiftes høyre, og produktregisteret får addert multiplicand når den minste bit i multiplier er 1.">
      <rect x={20} y={40} width={150} height={50} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={95} y={62} anchor="middle" bold>Multiplicand</Tx>
      <Tx x={95} y={80} anchor="middle" size={11}>skift venstre</Tx>
      <rect x={220} y={40} width={150} height={50} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={295} y={62} anchor="middle" size={13} bold>8-bit ALU</Tx>
      <Tx x={295} y={80} anchor="middle" size={11}>Add</Tx>
      <rect x={420} y={40} width={150} height={50} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={495} y={62} anchor="middle" bold>Produkt</Tx>
      <Tx x={495} y={80} anchor="middle" size={11}>skriv</Tx>
      <path d="M170 65 H220" stroke={INK} strokeWidth={1.6} fill="none" />
      <path d="M370 65 H420" stroke={INK} strokeWidth={1.6} fill="none" />
      <path d="M495 90 V150 H320 V90" stroke={INK} strokeWidth={1.4} fill="none" />
      <rect x={20} y={170} width={150} height={50} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={95} y={192} anchor="middle" bold>Multiplier</Tx>
      <Tx x={95} y={210} anchor="middle" size={11}>skift høyre</Tx>
      <rect x={220} y={175} width={150} height={40} rx={20} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={295} y={200} anchor="middle" size={12} bold>Test: LSB = 1?</Tx>
      <path d="M170 195 H220" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M270 175 V90" stroke={INK} strokeWidth={1.4} fill="none" />
      <Tx x={276} y={150} size={11}>Add</Tx>
      <Tx x={20} y={250} size={12} fill={MUTED}>Enkel versjon: ett steg per klokkesyklus.</Tx>
    </Svg>
  );
}

// Fixed point: bitposisjonene har faste vekter. Her er to heltallsbit og to brøkbit, med oppløsning 0,25 og største verdi 3,75.
export function FigurFixedPoint() {
  const vekt = ["2¹", "2⁰", "2⁻¹", "2⁻²"];
  const eksempler: Array<{ bits: Bit[]; verdi: string }> = [
    { bits: [0, 1, 1, 0], verdi: "1,5" },
    { bits: [1, 0, 0, 1], verdi: "2,25" },
    { bits: [1, 1, 1, 1], verdi: "3,75" },
  ];
  const x = (i: number) => 40 + i * 70 + (i >= 2 ? 26 : 0);
  return (
    <Svg w={560} h={270} label="Fixed point med to heltallsbit og to brøkbit. 01.10 er 1,5, 10.01 er 2,25 og 11.11 er 3,75. Oppløsningen er 0,25.">
      {vekt.map((v, i) => (
        <Tx key={i} x={x(i) + 20} y={26} anchor="middle" size={12} fill={MUTED}>{v}</Tx>
      ))}
      {eksempler.map((e, k) => {
        const y = 40 + k * 66;
        return (
          <g key={k}>
            {e.bits.map((b, i) => <Celle key={i} x={x(i)} y={y} v={b} rolle={i < 2 ? RA : RB} w={40} />)}
            <Tx x={178} y={y + 19} anchor="middle" size={16} bold>.</Tx>
            <Tx x={380} y={y + 19} size={14} bold>= {e.verdi}</Tx>
          </g>
        );
      })}
      <Tx x={40} y={236} size={12} fill={MUTED}>Grønn er heltallsdelen, rosa er brøkdelen. Hvert steg til høyre halverer verdien.</Tx>
    </Svg>
  );
}

// slt: Set er MSB i a − b, xor overflyt. Set går til Less-inngangen i bit 0, og resultatet er 1 når a < b med fortegn.
export function FigurSlt() {
  const bokser: Array<{ x: number; tekst: string; under: string; rolle: string }> = [
    { x: 10, tekst: "a − b", under: "subtract", rolle: ROLLE_FOR.valg },
    { x: 150, tekst: "Sum-MSB", under: "fortegn i differansen", rolle: ROLLE_FOR.mål },
    { x: 290, tekst: "xor Overflow", under: "korrigerer fortegnet", rolle: RC },
    { x: 430, tekst: "Set", under: "går til Less i bit 0", rolle: RC },
  ];
  return (
    <Svg w={560} h={220} label="slt: a − b gir Sum-MSB, som xor Overflow blir Set. Set går til Less-inngangen i bit 0. Eksempel: 3 < 5 gir 1, og 127 < −1 gir 0.">
      {bokser.map((b, k) => {
        const s = rolleStil(b.rolle);
        return (
          <g key={k}>
            <rect x={b.x} y={24} width={110} height={44} rx={8} fill={s.bg} stroke={s.c} strokeWidth={1.4} />
            <Tx x={b.x + 55} y={51} anchor="middle" size={13} bold fill={s.tekst}>{b.tekst}</Tx>
            <Tx x={b.x + 55} y={84} anchor="middle" size={11} fill={MUTED}>{b.under}</Tx>
            {k < bokser.length - 1 ? (
              <g>
                <path d={`M${b.x + 110} 46 H${bokser[k + 1].x - 4}`} stroke={INK} strokeWidth={1.4} fill="none" />
                <path d={`M${bokser[k + 1].x - 4} 42 L${bokser[k + 1].x} 46 L${bokser[k + 1].x - 4} 50 Z`} fill={INK} />
              </g>
            ) : null}
          </g>
        );
      })}
      <Tx x={10} y={130} size={12} bold>3 &lt; 5 (8 bit): 3 − 5 = −2, Sum-MSB = 1, Overflow = 0, Set = 1</Tx>
      <Tx x={10} y={152} size={12} bold>127 &lt; −1 (8 bit): 127 − (−1) = 128, Sum-MSB = 1, Overflow = 1, Set = 0</Tx>
      <Tx x={10} y={180} size={12} fill={MUTED}>Uten xor med Overflow ville det andre eksempelet gitt feil svar.</Tx>
    </Svg>
  );
}
