import type { ReactNode } from "react";
import { ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Visuelle figurer for forelesning 1: datamaskintypene, de sju store ideene og adressefeltet i eksamenskortene.
// Farger er Algdat-rollene. Tekst på pastellbakgrunn bruker tekstfargen for rollen, så figurene er lesbare i mørk modus.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

type Stil = { bg: string; tekst: string; c: string };
const NORMAL: Stil = { bg: PANEL, tekst: INK, c: LINE };

function stil(r: Rolle): Stil {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c };
}

// Bredere figurer får den delte figurklassen, slik at de scroller i sin egen boks på smale skjermer og teksten forblir lesbar.
function Svg({ id, label, w, h, bred = false, children }: { id: string; label: string; w: number; h: number; bred?: boolean; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className={bred ? "t4160-figur" : undefined} style={{ width: "100%", height: "auto", display: "block", maxWidth: w }}>
      <title>{label}</title>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={MUTED} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

// Tekst i SVG. Fargen settes som inline stil, slik at den vinner over den delte regelen for SVG-tekst.
function Tx({ x, y, children, fill = INK, size = 13, bold = false, anchor = "start", mono = false }: {
  x: number; y: number; children: ReactNode; fill?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; mono?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 650 : 400} fontFamily={mono ? "ui-monospace, monospace" : undefined} style={{ fill }}>
      {children}
    </text>
  );
}

function Rekt({ x, y, w, h, f, r = 10, dash = false }: { x: number; y: number; w: number; h: number; f: Stil; r?: number; dash?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={f.bg} stroke={f.c} strokeWidth={1.5} strokeDasharray={dash ? "5 4" : undefined} />;
}

function Pil({ id, x1, y1, x2, y2, dash = false, farge }: { id: string; x1: number; y1: number; x2: number; y2: number; dash?: boolean; farge?: string }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={farge ?? MUTED} strokeWidth={1.8} strokeDasharray={dash ? "5 4" : undefined} markerEnd={`url(#${id})`} />;
}

// ---------- De sju datamaskintypene ----------

// Enkle ikoner i rekkefølgen etter effektforbruk. Hver ikon tegnes i en 120 × 100-boks og skaleres i figuren.
function Maskin({ type }: { type: number }) {
  const ramme = { fill: PANEL, stroke: MUTED, strokeWidth: 2.2 } as const;
  const skjerm = { fill: "none", stroke: MUTED, strokeWidth: 1.6 } as const;
  const led = { fill: stil(ROLLE_FOR.tilstand).c };
  switch (type) {
    case 0: // Ultralav effekt: liten brikke med batteri
      return (
        <g>
          <rect x="38" y="20" width="44" height="40" rx="4" {...ramme} />
          <rect x="48" y="30" width="24" height="20" rx="2" {...skjerm} />
          {[46, 56, 66, 76].map(x => <line key={`t${x}`} x1={x} y1="20" x2={x} y2="12" stroke={MUTED} strokeWidth="2" />)}
          {[46, 56, 66, 76].map(x => <line key={`b${x}`} x1={x} y1="60" x2={x} y2="68" stroke={MUTED} strokeWidth="2" />)}
          <rect x="32" y="78" width="56" height="14" rx="3" {...ramme} />
          <rect x="35" y="81" width="18" height="8" rx="1" {...led} />
        </g>
      );
    case 1: // Innvevd: vaskemaskin
      return (
        <g>
          <rect x="26" y="8" width="68" height="84" rx="12" {...ramme} />
          <circle cx="60" cy="56" r="20" {...skjerm} />
          <circle cx="60" cy="56" r="8" fill={MUTED} />
          <rect x="72" y="18" width="14" height="10" rx="2" {...led} />
        </g>
      );
    case 2: // Mobil: telefon
      return (
        <g>
          <rect x="40" y="6" width="40" height="88" rx="8" {...ramme} />
          <rect x="45" y="16" width="30" height="62" rx="2" {...skjerm} />
          <circle cx="60" cy="86" r="3" fill={MUTED} />
        </g>
      );
    case 3: // Bærbar: laptop
      return (
        <g>
          <rect x="24" y="12" width="72" height="50" rx="5" {...ramme} />
          <rect x="30" y="18" width="60" height="38" rx="2" {...skjerm} />
          <path d="M14 66 L106 66 L112 80 L8 80 Z" {...ramme} />
        </g>
      );
    case 4: // Stasjonær: skjerm og tårn
      return (
        <g>
          <rect x="10" y="10" width="66" height="48" rx="4" {...ramme} />
          <rect x="34" y="58" width="18" height="10" fill={MUTED} />
          <rect x="24" y="68" width="38" height="5" rx="2" fill={MUTED} />
          <rect x="84" y="20" width="26" height="62" rx="3" {...ramme} />
          <circle cx="97" cy="32" r="2.6" {...led} />
        </g>
      );
    case 5: // Server: ett rackskap
      return (
        <g>
          <rect x="34" y="6" width="52" height="88" rx="4" {...ramme} />
          {[30, 52, 74].map(y => <line key={y} x1="34" y1={y} x2="86" y2={y} stroke={MUTED} strokeWidth="1.4" />)}
          {[16, 38, 60, 82].map(y => <circle key={y} cx="78" cy={y} r="2.8" {...led} />)}
        </g>
      );
    default: // Datasenter: flere rackskap
      return (
        <g>
          {[10, 46, 82].map(x => (
            <g key={x}>
              <rect x={x} y="8" width="28" height="84" rx="3" {...ramme} />
              {[28, 50, 72].map(y => <line key={y} x1={x} y1={y} x2={x + 28} y2={y} stroke={MUTED} strokeWidth="1.2" />)}
              {[18, 40, 62, 84].map(y => <circle key={y} cx={x + 20} cy={y - 2} r="2" {...led} />)}
            </g>
          ))}
        </g>
      );
  }
}

// Navn og viktigste egenskap for hver type. Egenskapen er kort, slik at den får plass under ikonet.
const MASKINER: Array<{ navn: string; egenskap: string }> = [
  { navn: "Ultralav", egenskap: "lite energi" },
  { navn: "Innvevd", egenskap: "lav pris" },
  { navn: "Mobil", egenskap: "batteritid" },
  { navn: "Bærbar", egenskap: "batteri" },
  { navn: "Stasjonær", egenskap: "ytelse" },
  { navn: "Server", egenskap: "pålitelighet" },
  { navn: "Datasenter", egenskap: "høy ytelse" },
];

export function FigurMaskintyper() {
  const effekt = stil(ROLLE_FOR.valg);
  return (
    <Svg id="l1-maskin" label="Sju datamaskintyper fra ultralav effekt til datasenter. Effektforbruket øker fra venstre mot høyre." w={640} h={150} bred>
      {MASKINER.map((m, i) => {
        const x = 30 + i * 86;
        return (
          <g key={m.navn}>
            <g transform={`translate(${x + 6} 4) scale(0.6)`}>
              <Maskin type={i} />
            </g>
            <Tx x={x + 42} y={92} anchor="middle" bold size={12}>{m.navn}</Tx>
            <Tx x={x + 42} y={108} anchor="middle" size={11} fill={MUTED}>{m.egenskap}</Tx>
          </g>
        );
      })}
      <Pil id="l1-maskin" x1={30} y1={130} x2={612} y2={130} farge={effekt.c} />
      <Tx x={30} y={148} size={12} fill={MUTED}>lite effekt</Tx>
      <Tx x={612} y={148} size={12} fill={MUTED} anchor="end">mye effekt</Tx>
    </Svg>
  );
}

// ---------- De sju store ideene: én liten illustrasjon per idé ----------

export function IdeAbstraksjon() {
  const øverst = stil(ROLLE_FOR.instruksjon);
  const midt = stil(ROLLE_FOR.kilde);
  const nederst = stil(ROLLE_FOR.minne);
  return (
    <Svg id="l1-idea-abs" label="Tre lag: Python øverst, assembly i midten og bitmønstre nederst. Hvert lag bruker bare grensesnittet under." w={240} h={130}>
      <Rekt x={16} y={8} w={208} h={32} f={øverst} r={8} />
      <Tx x={28} y={29} mono size={12} fill={øverst.tekst}>c = a + b</Tx>
      <Pil id="l1-idea-abs" x1={120} y1={42} x2={120} y2={52} />
      <Rekt x={16} y={52} w={208} h={32} f={midt} r={8} />
      <Tx x={28} y={73} mono size={12} fill={midt.tekst}>add x5, x6, x7</Tx>
      <Pil id="l1-idea-abs" x1={120} y1={86} x2={120} y2={96} />
      <Rekt x={16} y={96} w={208} h={28} f={nederst} r={8} />
      <Tx x={28} y={115} mono size={12} fill={nederst.tekst}>0110 0011 1010 …</Tx>
    </Svg>
  );
}

export function IdeVanligTilfelle() {
  const ofte = stil(ROLLE_FOR.verdi);
  return (
    <Svg id="l1-idea-ofte" label="Det vanlige tilfellet er en høy søyle, og det sjeldne er en lav søyle." w={240} h={130}>
      <Rekt x={44} y={32} w={70} h={80} f={ofte} r={6} />
      <Tx x={79} y={24} anchor="middle" bold size={13}>ofte</Tx>
      <Tx x={79} y={126} anchor="middle" size={12} fill={MUTED}>vanlig</Tx>
      <Rekt x={136} y={104} w={70} h={8} f={NORMAL} r={3} />
      <Tx x={171} y={96} anchor="middle" bold size={13}>sjelden</Tx>
      <Tx x={171} y={126} anchor="middle" size={12} fill={MUTED}>tregere</Tx>
    </Svg>
  );
}

export function IdeParallell() {
  const oppgaver = ["A", "B", "C", "D"];
  const en = stil(ROLLE_FOR.kilde);
  const flere = stil(ROLLE_FOR.mål);
  return (
    <Svg id="l1-idea-par" label="Fire oppgaver etter hverandre på én kjerne, og de samme fire oppgavene samtidig på fire kjerner." w={240} h={130}>
      <Tx x={16} y={20} bold size={12}>1 kjerne: én etter én</Tx>
      {oppgaver.map((o, i) => (
        <g key={o}>
          <Rekt x={16 + i * 52} y={28} w={44} h={24} f={en} r={5} />
          <Tx x={38 + i * 52} y={44} anchor="middle" bold size={12} fill={en.tekst}>{o}</Tx>
        </g>
      ))}
      <Tx x={16} y={82} bold size={12}>4 kjerner: samtidig</Tx>
      {oppgaver.map((o, i) => (
        <g key={o}>
          <Rekt x={16 + i * 52} y={90} w={44} h={24} f={flere} r={5} />
          <Tx x={38 + i * 52} y={106} anchor="middle" bold size={12} fill={flere.tekst}>{o}</Tx>
        </g>
      ))}
    </Svg>
  );
}

export function IdeSamleband() {
  const rader: Array<{ navn: string; start: number; farge: Stil }> = [
    { navn: "I1", start: 0, farge: stil(ROLLE_FOR.verdi) },
    { navn: "I2", start: 1, farge: stil(ROLLE_FOR.instruksjon) },
    { navn: "I3", start: 2, farge: stil(ROLLE_FOR.kilde) },
  ];
  const steg = ["1", "2", "3", "4"];
  return (
    <Svg id="l1-idea-lope" label="Tre instruksjoner gjennom fire steg. Hver instruksjon starter ett steg etter den forrige, så flere er i gang samtidig." w={240} h={130}>
      {[1, 2, 3, 4, 5, 6].map(t => <Tx key={t} x={58 + (t - 1) * 30 + 13} y={14} anchor="middle" size={11} fill={MUTED}>{t}</Tx>)}
      {rader.map((r, ri) => {
        const y = 22 + ri * 26;
        return (
          <g key={r.navn}>
            <Tx x={16} y={y + 15} bold size={12}>{r.navn}</Tx>
            {steg.map((s, k) => {
              const t = r.start + k;
              return (
                <g key={s}>
                  <Rekt x={58 + t * 30} y={y} w={26} h={20} f={r.farge} r={5} />
                  <Tx x={58 + t * 30 + 13} y={y + 14} anchor="middle" bold size={11} fill={r.farge.tekst}>{s}</Tx>
                </g>
              );
            })}
          </g>
        );
      })}
      <Tx x={16} y={116} size={12} fill={MUTED}>steg 1 til 4 for hver instruksjon</Tx>
    </Svg>
  );
}

export function IdePrediksjon() {
  const riktig = stil(ROLLE_FOR.kilde);
  const feil = stil(ROLLE_FOR.valg);
  return (
    <Svg id="l1-idea-pred" label="Prosessoren gjetter om et hopp skjer. Hvis gjettet er riktig, fortsetter den. Hvis det er feil, må den rette opp." w={240} h={130}>
      <Rekt x={14} y={50} w={68} h={30} f={stil(ROLLE_FOR.tilstand)} r={8} />
      <Tx x={48} y={69} anchor="middle" bold size={12} fill={stil(ROLLE_FOR.tilstand).tekst}>gjett</Tx>
      <Rekt x={130} y={12} w={98} h={30} f={riktig} r={8} />
      <Tx x={179} y={31} anchor="middle" size={11} fill={riktig.tekst}>riktig: fortsett</Tx>
      <Rekt x={130} y={88} w={98} h={30} f={feil} r={8} dash />
      <Tx x={179} y={107} anchor="middle" size={11} fill={feil.tekst}>feil: rett opp</Tx>
      <Pil id="l1-idea-pred" x1={82} y1={60} x2={128} y2={34} />
      <Pil id="l1-idea-pred" x1={82} y1={72} x2={128} y2={100} dash farge={feil.c} />
    </Svg>
  );
}

export function IdeHierarki() {
  const nivaa = [
    { navn: "Registre", bredde: 70, farge: stil(ROLLE_FOR.mål) },
    { navn: "Hurtigbuffer", bredde: 120, farge: stil(ROLLE_FOR.kilde) },
    { navn: "Hovedminne", bredde: 170, farge: stil(ROLLE_FOR.minne) },
    { navn: "Disk", bredde: 220, farge: NORMAL },
  ];
  return (
    <Svg id="l1-idea-hier" label="Minnehierarkiet som en pyramide. Registre er raskest og minst, og disk er størst og tregest." w={240} h={130}>
      {nivaa.map((n, i) => {
        const y = 10 + i * 31;
        return (
          <g key={n.navn}>
            <Rekt x={120 - n.bredde / 2} y={y} w={n.bredde} h={26} f={n.farge} r={6} />
            <Tx x={120} y={y + 17} anchor="middle" bold size={12} fill={n.farge.tekst}>{n.navn}</Tx>
          </g>
        );
      })}
    </Svg>
  );
}

export function IdeRedundans() {
  const ok = stil(ROLLE_FOR.kilde);
  return (
    <Svg id="l1-idea-red" label="To disker med samme data. Når den ene feiler, finnes dataene fortsatt på den andre." w={240} h={130}>
      <Rekt x={18} y={28} w={84} h={56} f={ok} r={10} />
      <Tx x={60} y={56} anchor="middle" bold size={12} fill={ok.tekst}>disk 1</Tx>
      <Tx x={60} y={72} anchor="middle" size={11} fill={ok.tekst}>fungerer</Tx>
      <Rekt x={138} y={28} w={84} h={56} f={NORMAL} r={10} dash />
      <Tx x={180} y={56} anchor="middle" bold size={12}>disk 2</Tx>
      <Tx x={180} y={72} anchor="middle" size={11} fill={MUTED}>feil</Tx>
      <Tx x={120} y={112} anchor="middle" size={12} fill={MUTED}>data finnes fortsatt</Tx>
    </Svg>
  );
}

// ---------- Adressefelt for eksamenskortene ----------

// Et adressefelt delt i felt. Bredden følger antall bit, og det mest signifikante bitet er til venstre.
export function FigurAdressefelt({ felt }: { felt: Array<{ navn: string; bits: number; rolle: Rolle; område: string }> }) {
  const total = felt.reduce((sum, f) => sum + f.bits, 0);
  const bredde = 600;
  const start = felt.reduce<number[]>((acc, _felt, i) => [...acc, i === 0 ? 20 : acc[i - 1] + (felt[i - 1].bits / total) * bredde], []);
  const beskrivelse = felt.map(f => `${f.navn}, ${f.bits} bit (${f.område})`).join("; ");
  return (
    <Svg id="l1-adresse" label={`Adressefeltet fra venstre: ${beskrivelse}.`} w={640} h={108} bred>
      {felt.map((f, i) => {
        const x = start[i];
        const w = (f.bits / total) * bredde;
        const s = stil(f.rolle);
        return (
          <g key={f.navn}>
            <rect x={x} y={8} width={w} height={44} rx={6} fill={s.bg} stroke={s.c} strokeWidth={1.5} />
            <Tx x={x + w / 2} y={35} anchor="middle" bold size={13} fill={s.tekst}>{f.bits} bit</Tx>
            <Tx x={x + w / 2} y={73} anchor="middle" bold size={12}>{f.navn}</Tx>
            <Tx x={x + w / 2} y={90} anchor="middle" size={11} fill={MUTED}>{f.område}</Tx>
          </g>
        );
      })}
    </Svg>
  );
}
