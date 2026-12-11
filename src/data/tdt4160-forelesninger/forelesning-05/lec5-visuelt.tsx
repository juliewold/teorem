import { rolleStil } from "../forelesning-03/lec3-farger";
import { ROLLE_FOR } from "../shared/farger";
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

// 1-bit ALU med AND, OR, addisjon og valgfri invertering av B (figur A.5.6 og A.5.8).
export function FigurEnBitAlu({ a, b, cin, binvert, op }: { a: Bit; b: Bit; cin: Bit; binvert: Bit; op: 0 | 1 | 2 }) {
  const s = enBitAlu(a, b, cin, binvert, op);
  const verdiFarge = (v: Bit) => (v === 1 ? INK : MUTED);
  return (
    <Svg w={560} h={250} label={`1-bit ALU med a = ${a}, b = ${b}, CarryIn = ${cin}, Binvert = ${binvert} og Operation = ${op}. Resultat ${s.res}, CarryOut ${s.cout}.`}>
      {/* Inngangene a og b, og valget av B eller ¬B */}
      <Tx x={6} y={58} bold>a</Tx>
      <Celle x={20} y={38} v={a} rolle={RA} w={22} />
      <Tx x={6} y={140} bold>b</Tx>
      <rect x={60} y={116} width={50} height={36} rx={6} fill={PANEL} stroke={LINE} strokeWidth={1.2} />
      <Tx x={85} y={139} anchor="middle" size={12}>{binvert ? "¬b" : "b"}</Tx>
      <Celle x={20} y={122} v={b} rolle={RB} w={22} />
      <path d="M42 135 H60" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M110 134 H128" stroke={INK} strokeWidth={1.4} fill="none" />
      <Tx x={85} y={106} anchor="middle" size={11}>Binvert</Tx>
      <path d={`M85 108 V116`} stroke={INK} strokeWidth={1.2} fill="none" />

      {/* Bussene for a og B */}
      <path d="M128 44 H146 V196" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M128 134 H152 V200" stroke={INK} strokeWidth={1.4} fill="none" />
      <Tx x={150} y={20} size={11} fill={MUTED}>a og B</Tx>

      {/* AND-port */}
      <path d="M170 36 H190 A18 18 0 0 1 190 72 H170 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <path d="M146 46 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M146 62 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M208 54 H236" stroke={verdiFarge(s.and)} strokeWidth={1.6} fill="none" />
      <Tx x={222} y={48} anchor="middle" size={11}>{s.and}</Tx>

      {/* OR-port */}
      <path d="M170 92 Q186 110 170 128 Q198 128 212 110 Q198 92 170 92 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <path d="M146 100 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M146 118 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M212 110 H236" stroke={verdiFarge(s.or)} strokeWidth={1.6} fill="none" />
      <Tx x={224} y={104} anchor="middle" size={11}>{s.or}</Tx>

      {/* Adderer med CarryIn fra nedenfor */}
      <rect x={170} y={150} width={56} height={44} rx={6} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={198} y={176} anchor="middle" bold>+</Tx>
      <path d="M146 162 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M146 182 H170" stroke={INK} strokeWidth={1.2} fill="none" />
      <path d="M226 166 H236" stroke={verdiFarge(s.sum)} strokeWidth={1.6} fill="none" />
      <Tx x={240} y={170} size={11}>{s.sum}</Tx>
      <path d="M200 194 V214" stroke={verdiFarge(s.cout)} strokeWidth={1.6} fill="none" />
      <Tx x={200} y={230} anchor="middle" size={12}>CarryOut = {s.cout}</Tx>
      <path d="M186 214 V194" stroke={INK} strokeWidth={1.2} fill="none" />
      <Tx x={6} y={222} size={12}>CarryIn = {cin}</Tx>
      <path d="M100 218 H186 V214" stroke={INK} strokeWidth={1.2} fill="none" />

      {/* Operation-multiplekseren med de tre inngangene 0, 1 og 2 */}
      <path d="M262 30 L302 48 V176 L262 194 Z" fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={282} y={84} anchor="middle" size={11} bold>MUX</Tx>
      <Tx x={268} y={56} size={11}>0</Tx>
      <Tx x={268} y={114} size={11}>1</Tx>
      <Tx x={268} y={176} size={11}>2</Tx>
      <path d="M236 54 H262" stroke={verdiFarge(s.and)} strokeWidth={1.4} fill="none" />
      <path d="M236 110 H262" stroke={verdiFarge(s.or)} strokeWidth={1.4} fill="none" />
      <path d="M236 170 H262" stroke={verdiFarge(s.sum)} strokeWidth={1.4} fill="none" />
      <path d="M302 112 H340" stroke={verdiFarge(s.res)} strokeWidth={1.8} fill="none" />
      <Tx x={348} y={116} size={12} bold>Result = {s.res}</Tx>
      <path d="M282 30 V20" stroke={INK} strokeWidth={1.2} fill="none" />
      <Tx x={282} y={14} anchor="middle" size={11}>Operation</Tx>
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
      <path d="M495 90 V150 H295 V90" stroke={INK} strokeWidth={1.4} fill="none" />
      <rect x={20} y={170} width={150} height={50} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={95} y={192} anchor="middle" bold>Multiplier</Tx>
      <Tx x={95} y={210} anchor="middle" size={11}>skift høyre</Tx>
      <path d="M95 170 V90" stroke={INK} strokeWidth={1.2} fill="none" />
      <rect x={220} y={175} width={150} height={40} rx={20} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Tx x={295} y={200} anchor="middle" size={12} bold>Test: LSB = 1?</Tx>
      <path d="M170 195 H220" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M295 175 V115" stroke={INK} strokeWidth={1.4} fill="none" />
      <Tx x={302} y={150} size={11}>Add</Tx>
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
