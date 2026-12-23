import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Figurer for forelesning 1.
// Samme rolle har samme farge som i resten av faget (shared/farger.ts). Figurene har fast viewBox og skaleres med bredden.
// Tekst får fill og fontSize som inline stil, slik at den vinner over den delte SVG-regelen i tdt4160.css.
// Piler tegnes med egen spiss, så figurene ikke trenger felles markører.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

type Stil = { bg: string; tekst: string; c: string; side: string };
const NOYTRAL: Stil = { bg: PANEL, tekst: INK, c: LINE, side: MUTED };

function stil(r: Rolle): Stil {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c, side: s.side };
}

// Ramme for alle figurene. Bredden følger skjermen, men ikke over figurens naturlige størrelse.
function Svg({ label, w, h, children }: { label: string; w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="t4160-f1-svg" style={{ display: "block", width: w, maxWidth: "100%", height: "auto" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

// Tekst i figurene.
function Tx({ x, y, size = 13, bold = false, fill = INK, anchor = "start", mono = false, children }: { x: number; y: number; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end"; mono?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={{ fill, fontSize: size, fontWeight: bold ? 600 : 400, fontFamily: mono ? "ui-monospace, monospace" : undefined }}>
      {children}
    </text>
  );
}

// Rundet boks med tittel og valgfri undertekst. Fargen er en rollefarge, eller nøytral.
function Boks({ x, y, w, h, tittel, sub, s = NOYTRAL }: { x: number; y: number; w: number; h: number; tittel: string; sub?: string; s?: Stil }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
      <Tx x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 5} anchor="middle" bold size={14} fill={s.tekst}>{tittel}</Tx>
      {sub && <Tx x={x + w / 2} y={y + h / 2 + 15} anchor="middle" size={12} fill={s.tekst}>{sub}</Tx>}
    </g>
  );
}

// Pil med egen spiss. Fargen er rollefargen for det som flyttes, eller nøytral grå.
function Pil({ x1, y1, x2, y2, farge = MUTED, tekst, tx, ty, anchor = "middle" }: { x1: number; y1: number; x2: number; y2: number; farge?: string; tekst?: string; tx?: number; ty?: number; anchor?: "start" | "middle" | "end" }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengde = Math.hypot(dx, dy) || 1;
  const ux = dx / lengde;
  const uy = dy / lengde;
  const bx = x2 - ux * 10;
  const by = y2 - uy * 10;
  const px = -uy * 5;
  const py = ux * 5;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: farge }} strokeWidth={2.2} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} style={{ fill: farge }} />
      {tekst && <Tx x={tx ?? (x1 + x2) / 2} y={ty ?? (y1 + y2) / 2 - 6} size={12} anchor={anchor} fill={farge === MUTED ? MUTED : farge} bold>{tekst}</Tx>}
    </g>
  );
}

// Én celle med ett bit. Et bit som er 1 får verdi-fargen. Et bit som er 0 er nedtonet.
function Celle({ x, y, v, w = 40, h = 40 }: { x: number; y: number; v: 0 | 1; w?: number; h?: number }) {
  const s = v === 1 ? stil(ROLLE_FOR.verdi) : { bg: PANEL, tekst: MUTED, c: LINE, side: MUTED };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
      <Tx x={x + w / 2} y={y + h / 2 + 5} anchor="middle" mono bold size={16} fill={s.tekst}>{v}</Tx>
    </g>
  );
}

// 1. Inn, behandling og ut. Varme er oransje, fordi den er noe du må ta hensyn til i designet.
export function FigurInnUt() {
  const inn = stil(ROLLE_FOR.kilde);
  const ut = stil(ROLLE_FOR.mål);
  return (
    <Svg label="Inndata går inn i datamaskinen, som utfører programmet og gir utdata. Datamaskinen avgir varme." w={640} h={196}>
      <Boks x={10} y={58} w={150} h={76} tittel="Inndata" sub="tastatur, mus, nettverk" s={inn} />
      <Pil x1={164} y1={96} x2={236} y2={96} farge={inn.side} tekst="data inn" ty={86} />
      <rect x={240} y={20} width={160} height={144} rx={18} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={320} y={46} anchor="middle" bold size={14}>Datamaskin</Tx>
      <Boks x={258} y={58} w={124} h={44} tittel="Program" s={stil(ROLLE_FOR.instruksjon)} />
      <Tx x={320} y={124} anchor="middle" size={12} fill={MUTED}>utfører steg for steg</Tx>
      <Pil x1={404} y1={96} x2={470} y2={96} farge={ut.side} tekst="data ut" ty={86} />
      <Boks x={480} y={58} w={150} h={76} tittel="Utdata" sub="skjerm, lyd, fil" s={ut} />
      <Pil x1={320} y1={166} x2={320} y2={186} farge={stil(ROLLE_FOR.valg).side} tekst="varme" tx={336} ty={182} anchor="start" />
    </Svg>
  );
}

// 2. Bit, byte og ord. Verdien 1011 0010 skrives med åtte bit, og fire byte gir et 32-bit ord.
export function FigurBitByteOrd() {
  const byte: Array<0 | 1> = [1, 0, 1, 1, 0, 0, 1, 0];
  const minne = stil(ROLLE_FOR.minne);
  return (
    <Svg label="Ett bit er ett siffer. En byte er åtte bit. Et ord er fire byte, altså 32 bit." w={640} h={176}>
      <Celle x={20} y={34} v={1} />
      <Tx x={20} y={96} bold size={14}>1 bit</Tx>
      <Tx x={20} y={114} size={12} fill={MUTED}>ett siffer: 0 eller 1</Tx>

      <Tx x={190} y={26} bold size={14}>1 byte = 8 bit</Tx>
      {byte.map((v, i) => <Celle key={i} x={190 + i * 54} y={34} v={v} w={46} h={40} />)}
      <Tx x={190} y={96} size={12} fill={MUTED}>verdien 1011 0010</Tx>

      <Tx x={20} y={150} bold size={14}>1 ord = 32 bit</Tx>
      {[0, 1, 2, 3].map(i => (
        <Boks key={i} x={190 + i * 110} y={124} w={100} h={40} tittel={`byte ${i}`} s={minne} />
      ))}
    </Svg>
  );
}

// 3. Prefiks: to stolper med riktig skala. 1 GiB er større enn 1 GB, og forskjellen er stiplet.
export function FigurPrefiks() {
  const skala = 440 / 2 ** 30;
  const gbBredde = 1e9 * skala;
  const gibBredde = 2 ** 30 * skala;
  const verdi = stil(ROLLE_FOR.verdi);
  const valg = stil(ROLLE_FOR.valg);
  return (
    <Svg label="1 GB er 10⁹ byte, og 1 GiB er 2³⁰ byte. Forskjellen er ca. 7,4 prosent." w={640} h={164}>
      <Tx x={20} y={44} bold size={15}>1 GB</Tx>
      <Tx x={20} y={62} size={12} fill={MUTED}>10⁹ byte</Tx>
      <rect x={130} y={24} width={gbBredde} height={46} rx={8} style={{ fill: verdi.bg, stroke: verdi.c }} strokeWidth={2} />
      <Tx x={130 + gbBredde / 2} y={52} anchor="middle" bold size={13} fill={verdi.tekst}>1 000 000 000</Tx>

      <Tx x={20} y={124} bold size={15}>1 GiB</Tx>
      <Tx x={20} y={142} size={12} fill={MUTED}>2³⁰ byte</Tx>
      <rect x={130} y={104} width={gibBredde} height={46} rx={8} style={{ fill: verdi.bg, stroke: verdi.c }} strokeWidth={2} />
      <Tx x={130 + gbBredde / 2} y={132} anchor="middle" bold size={13} fill={verdi.tekst}>1 073 741 824</Tx>
      <rect x={130 + gbBredde} y={104} width={gibBredde - gbBredde} height={46} rx={8} style={{ fill: "none", stroke: valg.side }} strokeWidth={2} strokeDasharray="5 4" />
      <Tx x={130 + gibBredde + 12} y={132} bold size={14} fill={valg.side}>+7,4 %</Tx>
    </Svg>
  );
}

// 4. De fem hovedkomponentene. Kontrollenheten har instruksjonsfargen, datastien har resultatfargen, og minnet har minnefargen.
export function FigurFemKomponenter() {
  const kontroll = stil(ROLLE_FOR.instruksjon);
  const sti = stil(ROLLE_FOR.mål);
  const minne = stil(ROLLE_FOR.minne);
  const io = stil(ROLLE_FOR.kilde2);
  return (
    <Svg label="De fem hovedkomponentene nummerert 1 til 5: inndata, utdata, minne, kontrollenhet og datasti. Kontrollenhet og datasti står inne i prosessoren." w={640} h={300}>
      <rect x={160} y={18} width={310} height={176} rx={18} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={315} y={42} anchor="middle" bold size={14}>Prosessor (CPU)</Tx>
      <Boks x={184} y={56} w={262} h={56} tittel="Kontrollenhet" sub="velger hvilke signaler som er aktive" s={kontroll} />
      <Tx x={192} y={72} bold size={12} fill={kontroll.tekst}>4</Tx>
      <Pil x1={315} y1={112} x2={315} y2={128} farge={stil(ROLLE_FOR.valg).side} tekst="signaler" tx={330} ty={124} anchor="start" />
      <Boks x={184} y={130} w={262} h={46} tittel="Datasti" sub="utfører beregningene" s={sti} />
      <Tx x={192} y={146} bold size={12} fill={sti.tekst}>5</Tx>

      <Boks x={510} y={56} w={120} h={120} tittel="Minne" sub="program og data" s={minne} />
      <Tx x={518} y={72} bold size={12} fill={minne.tekst}>3</Tx>
      <Pil x1={508} y1={92} x2={472} y2={92} farge={minne.side} tekst="les" ty={84} />
      <Pil x1={472} y1={150} x2={508} y2={150} farge={sti.side} tekst="skriv" ty={142} />

      <Pil x1={234} y1={252} x2={234} y2={198} farge={io.side} />
      <Boks x={160} y={252} w={148} h={40} tittel="Inndata" s={io} />
      <Tx x={170} y={278} bold size={12} fill={io.tekst}>1</Tx>
      <Pil x1={396} y1={196} x2={396} y2={250} farge={io.side} />
      <Boks x={322} y={252} w={148} h={40} tittel="Utdata" s={io} />
      <Tx x={332} y={278} bold size={12} fill={io.tekst}>2</Tx>
    </Svg>
  );
}

// 5a. Prinsippet om lagrede program, slik det står i forelesningen: prosessoren og minnet, med instruksjoner og data mellom dem.
export function FigurCpuMinne() {
  const cpu = stil(ROLLE_FOR.instruksjon);
  const minne = stil(ROLLE_FOR.minne);
  const data = stil(ROLLE_FOR.verdi);
  const io = stil(ROLLE_FOR.kilde2);
  return (
    <Svg label="Prosessoren og minnet. Instruksjoner går fra minnet til prosessoren. Data går begge veier. Inndata og utdata står under." w={640} h={232}>
      <rect x={20} y={20} width={250} height={130} rx={12} style={{ fill: cpu.bg, stroke: cpu.c }} strokeWidth={2} />
      <Tx x={145} y={50} anchor="middle" bold size={14} fill={cpu.tekst}>Prosessor (CPU)</Tx>
      <Tx x={145} y={80} anchor="middle" size={12} fill={cpu.tekst}>gjør beregninger på data</Tx>
      <Tx x={145} y={98} anchor="middle" size={12} fill={cpu.tekst}>gitt instruksjonene den mottar</Tx>

      <rect x={370} y={20} width={250} height={130} rx={12} style={{ fill: minne.bg, stroke: minne.c }} strokeWidth={2} />
      <Tx x={495} y={50} anchor="middle" bold size={14} fill={minne.tekst}>Minne</Tx>
      <Tx x={495} y={80} anchor="middle" size={12} fill={minne.tekst}>inneholder instruksjoner og data</Tx>

      <Pil x1={368} y1={46} x2={272} y2={46} farge={cpu.side} tekst="instruksjoner" tx={320} ty={40} />
      <Pil x1={368} y1={86} x2={272} y2={86} farge={data.side} tekst="les data" tx={320} ty={80} />
      <Pil x1={272} y1={122} x2={368} y2={122} farge={data.side} tekst="skriv data" tx={320} ty={116} />

      <rect x={20} y={172} width={600} height={44} rx={12} style={{ fill: io.bg, stroke: io.c }} strokeWidth={2} />
      <Tx x={320} y={191} anchor="middle" bold size={13} fill={io.tekst}>Inndata/Utdata (I/O)</Tx>
      <Tx x={320} y={208} anchor="middle" size={12} fill={io.tekst}>kommuniserer med omverdenen: skjerm, tastatur, nettverk</Tx>
    </Svg>
  );
}

// 5. Lagrede program med minneceller: samme bit kan være instruksjon eller data, avhengig av bruken. PC peker på neste instruksjon.
export function FigurLagretProgram() {
  const celler = [
    { adresse: "0", instruksjon: true },
    { adresse: "4", instruksjon: true },
    { adresse: "8", instruksjon: false },
    { adresse: "12", instruksjon: false },
  ];
  const instr = stil(ROLLE_FOR.instruksjon);
  const data = stil(ROLLE_FOR.verdi);
  const tilstand = stil(ROLLE_FOR.tilstand);
  return (
    <Svg label="Fire minneceller. Adresse 0 og 4 inneholder instruksjoner, og adresse 8 og 12 inneholder data. PC peker på adresse 0." w={640} h={196}>
      <Tx x={20} y={48} size={12} fill={MUTED}>adresse</Tx>
      {celler.map((c, i) => {
        const x = 170 + i * 110;
        const s = c.instruksjon ? instr : data;
        return (
          <g key={c.adresse}>
            <Tx x={x + 45} y={48} anchor="middle" mono size={12} fill={MUTED}>{c.adresse}</Tx>
            <rect x={x} y={58} width={90} height={56} rx={10} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
            <Tx x={x + 45} y={91} anchor="middle" bold size={13} fill={s.tekst}>{c.instruksjon ? "instruksjon" : "data"}</Tx>
          </g>
        );
      })}
      <Boks x={36} y={72} w={96} h={36} tittel="PC" s={tilstand} />
      <Pil x1={132} y1={90} x2={166} y2={86} farge={tilstand.side} />
      <Tx x={20} y={164} size={12} fill={MUTED}>Prosessoren ser bare tall. Bruken avgjør om tallet er en instruksjon eller data.</Tx>
    </Svg>
  );
}

// 6. Instruksjonssyklusen. Den buede pilen viser at PC øker, og at neste instruksjon hentes.
export function FigurInstruksjonssyklus() {
  const steg = [
    { navn: "PC", sub: "adressen", s: stil(ROLLE_FOR.tilstand) },
    { navn: "Minne", sub: "hent instruksjon", s: stil(ROLLE_FOR.minne) },
    { navn: "Kontroll", sub: "velg signaler", s: stil(ROLLE_FOR.instruksjon) },
    { navn: "Datasti", sub: "regn ut", s: stil(ROLLE_FOR.valg) },
    { navn: "Skriv", sub: "lagre resultatet", s: stil(ROLLE_FOR.mål) },
  ];
  const bredde = 108;
  const y = 74;
  const h = 66;
  const midt = y + h / 2;
  const startX = 14 + 4 * 127 + bredde / 2;
  const sluttX = 14 + bredde / 2;
  const tilstandFarge = stil(ROLLE_FOR.tilstand).side;
  return (
    <Svg label="En instruksjon går gjennom PC, minne, kontroll, datasti og skriving. Så øker PC, og neste instruksjon hentes." w={640} h={236}>
      <Tx x={14} y={30} bold size={15}>Ett steg i prosessoren</Tx>
      {steg.map((s, i) => {
        const x = 14 + i * 127;
        return (
          <g key={s.navn}>
            <Boks x={x} y={y} w={bredde} h={h} tittel={s.navn} sub={s.sub} s={s.s} />
            {i < steg.length - 1 && <Pil x1={x + bredde + 2} y1={midt} x2={x + 127 - 2} y2={midt} />}
          </g>
        );
      })}
      <path d={`M ${startX} ${y + h} C ${startX} ${y + h + 70}, ${sluttX} ${y + h + 70}, ${sluttX} ${y + h + 2}`} fill="none" style={{ stroke: tilstandFarge }} strokeWidth={2.2} strokeDasharray="6 4" />
      <Pil x1={sluttX} y1={y + h + 16} x2={sluttX} y2={y + h + 2} farge={tilstandFarge} />
      <Tx x={320} y={230} anchor="middle" bold size={13} fill={tilstandFarge}>PC øker, og neste instruksjon hentes</Tx>
    </Svg>
  );
}

// 7. Transistor som bryter. Med høyt signal på porten er bryteren på, og strømmen går.
function Bryter({ x0, pa }: { x0: number; pa: boolean }) {
  const verdi = stil(ROLLE_FOR.verdi);
  return (
    <g>
      <circle cx={x0 + 50} cy={110} r={6} style={{ fill: INK }} />
      <circle cx={x0 + 230} cy={110} r={6} style={{ fill: INK }} />
      <line x1={x0 + 50} y1={110} x2={x0 + 180} y2={pa ? 110 : 74} style={{ stroke: INK }} strokeWidth={4} strokeLinecap="round" />
      <line x1={x0 + 50} y1={110} x2={x0 + 230} y2={110} style={{ stroke: pa ? ledningFarge(true, ROLLE_FOR.verdi) : ledningFarge(false) }} strokeWidth={pa ? 6 : 2} strokeLinecap="round" />
      <Tx x={x0 + 140} y={158} anchor="middle" bold size={14} fill={pa ? verdi.side : MUTED}>{pa ? "Strøm går" : "Ingen strøm"}</Tx>
    </g>
  );
}

export function FigurTransistor() {
  return (
    <Svg label="Transistor som bryter. Med lavt signal på porten er bryteren av, og det går ingen strøm. Med høyt signal er bryteren på, og strømmen går." w={640} h={184}>
      <Tx x={20} y={24} bold size={14}>Lavt signal: av</Tx>
      <Bryter x0={0} pa={false} />
      <Tx x={340} y={24} bold size={14}>Høyt signal: på</Tx>
      <Bryter x0={320} pa={true} />
    </Svg>
  );
}

// 8. Produksjon av integrerte kretser i åtte steg, slik forelesningen viser dem. Første rad går mot høyre, og andre rad går mot venstre.
// Materiale er grønt, prosess er fiolett, test er oransje og ferdig produkt er blågrønt.
export function FigurProduksjon() {
  const steg = [
    { navn: "Silisiumstav", sub: "råmateriale", s: stil(ROLLE_FOR.kilde) },
    { navn: "Skiver", sub: "kuttet fra staven", s: stil(ROLLE_FOR.kilde) },
    { navn: "Prosessering", sub: "20–40 prosesstrinn", s: stil(ROLLE_FOR.instruksjon) },
    { navn: "Skivetest", sub: "defekte merkes", s: stil(ROLLE_FOR.valg) },
    { navn: "Kutting", sub: "skiver blir brikker", s: stil(ROLLE_FOR.instruksjon) },
    { navn: "Pakking", sub: "brikke i kapsling", s: stil(ROLLE_FOR.instruksjon) },
    { navn: "Brikketest", sub: "defekte merkes", s: stil(ROLLE_FOR.valg) },
    { navn: "Til kunde", sub: "sendes ut", s: stil(ROLLE_FOR.mål) },
  ];
  const bredde = 140;
  const hoyde = 64;
  const rader = [30, 150];
  // Plassering: steg 0–3 går mot høyre på øverste rad. Steg 4–7 går mot venstre på nederste rad, rett under.
  const pos = (i: number) => (i < 4 ? { x: 10 + i * 160, y: rader[0] } : { x: 10 + (7 - i) * 160, y: rader[1] });
  return (
    <Svg label="Produksjon av integrerte kretser i åtte steg: silisiumstav, skiver, 20 til 40 prosesstrinn, skivetest, kutting, pakking, brikketest og levering til kunde." w={640} h={250}>
      {steg.map((s, i) => {
        const { x, y } = pos(i);
        const neste = i < steg.length - 1 ? pos(i + 1) : null;
        return (
          <g key={s.navn}>
            <Boks x={x} y={y} w={bredde} h={hoyde} tittel={s.navn} sub={s.sub} s={s.s} />
            {neste && i === 3 && <Pil x1={x + bredde / 2} y1={y + hoyde + 2} x2={neste.x + bredde / 2} y2={neste.y - 2} />}
            {neste && i < 3 && <Pil x1={x + bredde + 2} y1={y + hoyde / 2} x2={neste.x - 2} y2={neste.y + hoyde / 2} />}
            {neste && i > 3 && <Pil x1={x - 2} y1={y + hoyde / 2} x2={neste.x + bredde + 2} y2={neste.y + hoyde / 2} />}
          </g>
        );
      })}
      <Tx x={10} y={244} size={12} fill={MUTED}>Test skjer to ganger: på skivene og på de ferdige brikkene. Defekte brikker sendes ikke videre.</Tx>
    </Svg>
  );
}

// 9. Abstraksjonsnivåene: høynivåspråk og assembly er programvare, maskinkode er bitmønstrene, og maskinvaren er nederst.
// Hvert nivå bruker nivået under gjennom et grensesnitt.
export function FigurAbstraksjon() {
  const nivaa = [
    { navn: "Høynivåspråk", eks: "c = a + b;", s: stil(ROLLE_FOR.instruksjon), grense: "kompilatoren oversetter" },
    { navn: "Assembly", eks: "add x11, x13, x14", s: stil(ROLLE_FOR.kilde), grense: "assembleren oversetter" },
    { navn: "Maskinkode", eks: "0000000 01110 01101 000 01011 0110011", s: stil(ROLLE_FOR.verdi), grense: "instruksjonssettet (ISA) er grensesnittet" },
    { navn: "Maskinvare", eks: "registre, ALU og logiske porter", s: stil(ROLLE_FOR.mål), grense: "" },
  ];
  return (
    <Svg label="Fire nivåer: høynivåspråk, assembly, maskinkode og maskinvare. Hvert nivå bruker nivået under gjennom et grensesnitt." w={640} h={330}>
      {nivaa.map((n, i) => {
        const y = 14 + i * 80;
        return (
          <g key={n.navn}>
            <Boks x={12} y={y} w={160} h={56} tittel={n.navn} s={n.s} />
            <rect x={196} y={y} width={432} height={56} rx={12} style={{ fill: PANEL, stroke: n.s.c }} strokeWidth={2} />
            <Tx x={212} y={y + 33} mono size={14}>{n.eks}</Tx>
            {n.grense && (
              <g>
                <Pil x1={92} y1={y + 58} x2={92} y2={y + 78} />
                <Tx x={106} y={y + 73} size={12} fill={MUTED}>{n.grense}</Tx>
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}
