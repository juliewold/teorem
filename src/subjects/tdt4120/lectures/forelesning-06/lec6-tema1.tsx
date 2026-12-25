// Forelesning 6, tema 1: dekomponering med trappeeksempel, delinstansgraf (F1), optimal delstruktur (F6)
// og lengste enkel vei, der samme dekomponering ikke fungerer. Figurene er statiske og bruker lysarkets graf
// med noder 1 og 2 øverst, 3 og 4 nederst, og kantene 1–2, 1–3, 2–4 og 3–4.
import type { ReactNode } from "react";
import { rt } from "../shared/felles-komponenter";
import { SVG_STIL } from "../shared/felles-svg";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const BLA = "var(--v-i)";    // første del av en vei, og ett trinn
const ORANJE = "var(--v-j)"; // andre del av en vei, og to trinn
const RODT = "var(--theme-v-bad, #dc2626)";   // delt delinstans, gjentatt node og sykel
const GRA = "#94a3b8";    // grunnkanter og ubrukte piler

type Punkt = readonly [x: number, y: number];

const PIL_ID: Record<string, string> = { [BLA]: "t1-bla", [ORANJE]: "t1-oransje", [RODT]: "t1-rod", [GRA]: "t1-gra" };

// Pilspisser i fargene over. Hver figur har sine egne, men ID-ene peker til samme definisjon.
function Pilspisser() {
  const spiss = (id: string, col: string) => (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: col }} />
    </marker>
  );
  return <defs>{spiss("t1-bla", BLA)}{spiss("t1-oransje", ORANJE)}{spiss("t1-rod", RODT)}{spiss("t1-gra", GRA)}</defs>;
}

// Node med tekst i midten. r er radius, tekst er skriftstørrelse.
function Nod({ x, y, t, r = 18, col = FG, tekst = 16 }: { x: number; y: number; t: string; r?: number; col?: string; tekst?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} style={{ fill: SURF, stroke: col, strokeWidth: 2.4 }} />
      <text x={x} y={y + tekst / 2 - 1} textAnchor="middle" style={{ fontSize: tekst, fontWeight: 600, fill: col }}>{t}</text>
    </g>
  );
}

// Rettet pil fra a til b. Pilen starter og slutter utenfor radiusen r.
function Pil({ a, b, col, bred = 2.4, r }: { a: Punkt; b: Punkt; col: string; bred?: number; r: number }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L;
  return (
    <line
      x1={a[0] + ux * r} y1={a[1] + uy * r} x2={b[0] - ux * (r + 4)} y2={b[1] - uy * (r + 4)}
      style={{ stroke: col, strokeWidth: bred }} markerEnd={`url(#${PIL_ID[col]})`}
    />
  );
}

// Urettet kant, brukt for grafen i lysarkene.
function Linje({ a, b }: { a: Punkt; b: Punkt }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: GRA, strokeWidth: 2.4 }} />;
}

// Én figur med overskrift og kort forklaring i samme boks.
function Panel({ tittel, forklaring, bredde = 260, children }: { tittel: string; forklaring: string; bredde?: number; children: ReactNode }) {
  return (
    <figure style={{ margin: 0, width: bredde, maxWidth: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
      <figcaption style={{ fontSize: 17, fontWeight: 600, color: FG, lineHeight: 1.4 }}>{rt(tittel)}</figcaption>
      {children}
      <div style={{ fontSize: 17, lineHeight: 1.6, color: FG }}>{rt(forklaring)}</div>
    </figure>
  );
}

// Figurer som står ved siden av hverandre på bred skjerm, og under hverandre på smal skjerm.
function Rad({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start", justifyContent: "center", margin: "14px 0" }}>
      {children}
    </div>
  );
}

// Trappen med tre trinn. Trinnene er nummerert 0 til 3. Den siste bevegelsen til trinn 3 er ett trinn
// fra trinn 2 (blå pil) eller to trinn fra trinn 1 (oransje bue).
export function TrappDelFig() {
  const topp = [220, 165, 110, 55];
  const x0 = (k: number) => 30 + k * 100;
  const sentrum = (k: number): Punkt => [x0(k) + 50, topp[k] - 22];
  const p = [0, 1, 2, 3].map(sentrum);
  return (
    <Panel
      tittel="Trappen med tre trinn"
      bredde={440}
      forklaring="Tallene er trinnene, og $f(n)$ er antall måter å nå trinn $n$ på. Det siste steget til trinn 3 er ett trinn fra trinn 2, eller to trinn fra trinn 1. Derfor er $f(3) = f(2) + f(1) = 2 + 1 = 3$."
    >
      <svg viewBox="0 0 440 250" width={440} height={250} style={SVG_STIL} role="img" aria-label="Trapp med fire trinn, 0 til 3. Blå pil fra trinn 2 til trinn 3 er ett trinn. Oransje bue fra trinn 1 til trinn 3 er to trinn.">
        <Pilspisser />
        {[0, 1, 2, 3].map(k => (
          <rect key={k} x={x0(k)} y={topp[k]} width={100} height={244 - topp[k]} style={{ fill: SURF, stroke: GRA, strokeWidth: 2 }} />
        ))}
        <Pil a={p[2]} b={p[3]} col={BLA} r={22} />
        <path d={`M${p[1][0] + 16},${p[1][1] - 12} Q280,8 ${p[3][0] - 18},${p[3][1] - 6}`} style={{ fill: "none", stroke: ORANJE, strokeWidth: 2.4 }} markerEnd={`url(#${PIL_ID[ORANJE]})`} />
        <text x={250} y={22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: ORANJE }}>to trinn</text>
        <text x={372} y={116} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: BLA }}>ett trinn</text>
        {[0, 1, 2, 3].map(k => <Nod key={k} x={p[k][0]} y={p[k][1]} t={String(k)} r={22} tekst={16} />)}
      </svg>
    </Panel>
  );
}

// Delinstansgrafen for trappen (gyldig, en DAG) og en graf med sykel ved siden av hverandre.
export function DagFig() {
  const n3: Punkt = [130, 36], n2: Punkt = [60, 118], n1: Punkt = [200, 118], n0: Punkt = [60, 200];
  const m3: Punkt = [130, 36], m2: Punkt = [60, 190], m1: Punkt = [200, 190];
  return (
    <Rad>
      <Panel
        tittel="Gyldig: en DAG"
        forklaring="En pil fra A til B betyr at A trenger svaret til B. Blå pil: ett trinn. Oransje pil: to trinn. Grunntilfellene $f(0)$ og $f(1)$ har ingen piler ut, så de kan regnes ut først."
      >
        <svg viewBox="0 0 260 240" width={260} height={240} style={SVG_STIL} role="img" aria-label="Delinstansgraf for trappen med tre trinn. Grafen har ingen sykler.">
          <Pilspisser />
          <Pil a={n3} b={n2} col={BLA} r={22} />
          <Pil a={n3} b={n1} col={ORANJE} r={22} />
          <Pil a={n2} b={n1} col={BLA} r={22} />
          <Pil a={n2} b={n0} col={ORANJE} r={22} />
          <Nod x={n3[0]} y={n3[1]} t="f(3)" r={22} tekst={15} />
          <Nod x={n2[0]} y={n2[1]} t="f(2)" r={22} tekst={15} />
          <Nod x={n1[0]} y={n1[1]} t="f(1)" r={22} tekst={15} />
          <Nod x={n0[0]} y={n0[1]} t="f(0)" r={22} tekst={15} />
          <text x={200} y={156} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>grunntilfelle</text>
          <text x={92} y={206} style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>grunntilfelle</text>
        </svg>
      </Panel>
      <Panel
        tittel="Ikke gyldig: en sykel"
        forklaring="Tenk deg at $f(1)$ også trengte $f(3)$. Da ringer avhengighetene seg, og ingen av dem kan regnes ut først. Vanlig rekursiv DP krever avhengigheter som ender i grunntilfeller. Det betyr ikke at problemet er uløselig, bare at denne rekkefølgen ikke fungerer."
      >
        <svg viewBox="0 0 260 240" width={260} height={240} style={SVG_STIL} role="img" aria-label="Graf med sykel: f(3) trenger f(2), f(2) trenger f(1), og f(1) trenger f(3). Alle tre piler er røde.">
          <Pilspisser />
          <Pil a={m3} b={m2} col={RODT} r={22} />
          <Pil a={m2} b={m1} col={RODT} r={22} />
          <Pil a={m1} b={m3} col={RODT} r={22} />
          <Nod x={m3[0]} y={m3[1]} t="f(3)" r={22} tekst={15} col={RODT} />
          <Nod x={m2[0]} y={m2[1]} t="f(2)" r={22} tekst={15} col={RODT} />
          <Nod x={m1[0]} y={m1[1]} t="f(1)" r={22} tekst={15} col={RODT} />
        </svg>
      </Panel>
    </Rad>
  );
}

// Splitt og hersk gir et tre uten delte delinstanser. Dynamisk programmering gir en DAG der én delinstans er delt.
export function TreDagFig() {
  const erBlad = (k: string) => ["a", "b", "c", "d"].includes(k);
  const trePos: Record<string, Punkt> = { rot: [150, 30], v: [75, 110], h: [225, 110], a: [45, 185], b: [105, 185], c: [195, 185], d: [255, 185] };
  const dag: Record<number, Punkt> = { 3: [150, 30], 2: [80, 120], 1: [220, 120], 0: [80, 195] };
  return (
    <Rad>
      <Panel
        tittel="Splitt og hersk: et tre"
        forklaring="Hver delinstans løses én gang, og ingen deles med en annen. Derfor er grafen et tre, og det er ingenting å spare ved å lagre svarene."
      >
        <svg viewBox="0 0 300 220" width={300} height={220} style={SVG_STIL} role="img" aria-label="Tre for splitt og hersk. Sorter fire tall deles i to par, som deles i enkeltverdier. Ingen delinstans er delt.">
          <Linje a={trePos.rot} b={trePos.v} />
          <Linje a={trePos.rot} b={trePos.h} />
          <Linje a={trePos.v} b={trePos.a} />
          <Linje a={trePos.v} b={trePos.b} />
          <Linje a={trePos.h} b={trePos.c} />
          <Linje a={trePos.h} b={trePos.d} />
          {[
            ["rot", "4 tall"], ["v", "2 tall"], ["h", "2 tall"], ["a", "1 tall"], ["b", "1 tall"], ["c", "1 tall"], ["d", "1 tall"]
          ].map(([k, t]) => (
            <g key={k}>
              <rect x={trePos[k][0] - (erBlad(k) ? 28 : 36)} y={trePos[k][1] - 15} width={erBlad(k) ? 56 : 72} height={30} rx={6} style={{ fill: SURF, stroke: FG, strokeWidth: 2 }} />
              <text x={trePos[k][0]} y={trePos[k][1] + 5} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{t}</text>
            </g>
          ))}
        </svg>
      </Panel>
      <Panel
        tittel="Dynamisk programmering: en DAG"
        forklaring="$f(1)$ er delt: både $f(3)$ og $f(2)$ trenger den (rødt). Vi regner den ut én gang og lagrer svaret. Overlapp utdypes i tema 3."
      >
        <svg viewBox="0 0 300 220" width={300} height={220} style={SVG_STIL} role="img" aria-label="DAG for trappen. Delinstansen f(1) har to innpiler, fra f(3) og fra f(2), og er markert i rødt.">
          <Pilspisser />
          <Pil a={dag[3]} b={dag[2]} col={BLA} r={22} />
          <Pil a={dag[3]} b={dag[1]} col={ORANJE} r={22} />
          <Pil a={dag[2]} b={dag[1]} col={RODT} r={22} />
          <Pil a={dag[2]} b={dag[0]} col={ORANJE} r={22} />
          <Nod x={dag[3][0]} y={dag[3][1]} t="f(3)" r={22} tekst={15} />
          <Nod x={dag[2][0]} y={dag[2][1]} t="f(2)" r={22} tekst={15} />
          <Nod x={dag[1][0]} y={dag[1][1]} t="f(1)" r={22} tekst={15} col={RODT} />
          <Nod x={dag[0][0]} y={dag[0][1]} t="f(0)" r={22} tekst={15} />
        </svg>
      </Panel>
    </Rad>
  );
}

// Grafen fra lysarkene: noder 1 og 2 øverst, 3 og 4 nederst, kantene 1–2, 1–3, 2–4 og 3–4. Alle kanter har lengde 1.
const MINI: Record<number, Punkt> = { 1: [40, 40], 2: [200, 40], 3: [40, 150], 4: [200, 150] };

function MiniGraf({ overlegg, tekst }: { overlegg?: ReactNode; tekst: string }) {
  return (
    <svg viewBox="0 0 240 190" width={240} height={190} style={SVG_STIL} role="img" aria-label={tekst}>
      <Pilspisser />
      <Linje a={MINI[1]} b={MINI[2]} />
      <Linje a={MINI[1]} b={MINI[3]} />
      <Linje a={MINI[2]} b={MINI[4]} />
      <Linje a={MINI[3]} b={MINI[4]} />
      {overlegg}
      {[1, 2, 3, 4].map(k => <Nod key={k} x={MINI[k][0]} y={MINI[k][1]} t={String(k)} r={18} tekst={16} />)}
    </svg>
  );
}

// Optimal delstruktur: problemet, de to optimale delløsningene, og kombinasjonen 1→2→4.
export function OptDelFig() {
  const blaDel = <Pil a={MINI[1]} b={MINI[2]} col={BLA} bred={4.5} r={18} />;
  const oranjeDel = <Pil a={MINI[2]} b={MINI[4]} col={ORANJE} bred={4.5} r={18} />;
  // Symbolet står i samme gruppe som figuren etter seg, så det aldri blir alene ved linjeskift.
  const Med = ({ symbol, children }: { symbol: string; children: ReactNode }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 28, fontWeight: 600, color: FG }}>{symbol}</span>
      {children}
    </div>
  );
  return (
    <>
      <Rad>
        <Panel tittel="Problem: korteste vei fra 1 til 4" forklaring="Begge veiene 1–2–4 og 1–3–4 har lengde 2. Vi velger veien via 2.">
          <MiniGraf tekst="Grafen med noder 1 og 2 øverst, 3 og 4 nederst, og kantene 1–2, 1–3, 2–4 og 3–4." />
        </Panel>
      </Rad>
      <Rad>
        <Panel tittel="Delvei 1 → 2 (blå)" forklaring="Korteste vei fra 1 til 2 har lengde 1.">
          <MiniGraf overlegg={blaDel} tekst="Delveien 1 til 2 i blått." />
        </Panel>
        <Med symbol="+">
          <Panel tittel="Delvei 2 → 4 (oransje)" forklaring="Korteste vei fra 2 til 4 har lengde 1.">
            <MiniGraf overlegg={oranjeDel} tekst="Delveien 2 til 4 i oransje." />
          </Panel>
        </Med>
        <Med symbol="=">
          <Panel tittel="Sammen: 1 → 2 → 4" forklaring="Lengde 1 + 1 = 2. Veien besøker ingen node to ganger, så den er en gyldig vei fra 1 til 4.">
            <MiniGraf overlegg={<>{blaDel}{oranjeDel}</>} tekst="Veien 1 til 2 til 4, med begge delveiene." />
          </Panel>
        </Med>
      </Rad>
    </>
  );
}

// Lengste enkle vei: to delveier som hver er lengst, og den sammensatte sekvensen med gjentatte noder i rødt.
export function LengsteEnkelFig() {
  const folge = [1, 3, 4, 2, 1, 3, 4];
  const x = (i: number) => 30 + i * 52;
  const gjentatt = (k: number) => folge.filter(t => t === folge[k]).length > 1;
  return (
    <Rad>
      <Panel tittel="Lengste enkle vei 1 → 2" forklaring="1 → 3 → 4 → 2, lengde 3.">
        <MiniGraf
          overlegg={<>
            <Pil a={MINI[1]} b={MINI[3]} col={BLA} bred={4.5} r={18} />
            <Pil a={MINI[3]} b={MINI[4]} col={BLA} bred={4.5} r={18} />
            <Pil a={MINI[4]} b={MINI[2]} col={BLA} bred={4.5} r={18} />
          </>}
          tekst="Lengste enkle vei fra 1 til 2: 1, 3, 4, 2."
        />
      </Panel>
      <Panel tittel="Lengste enkle vei 2 → 4" forklaring="2 → 1 → 3 → 4, lengde 3.">
        <MiniGraf
          overlegg={<>
            <Pil a={MINI[2]} b={MINI[1]} col={ORANJE} bred={4.5} r={18} />
            <Pil a={MINI[1]} b={MINI[3]} col={ORANJE} bred={4.5} r={18} />
            <Pil a={MINI[3]} b={MINI[4]} col={ORANJE} bred={4.5} r={18} />
          </>}
          tekst="Lengste enkle vei fra 2 til 4: 2, 1, 3, 4."
        />
      </Panel>
      <Panel
        bredde={370}
        tittel="Satt sammen: 1 → 3 → 4 → 2 → 1 → 3 → 4"
        forklaring="Lengde 3 + 3 = 6. Men nodene 1, 3 og 4 kommer to ganger (rødt), så dette er ikke en enkel vei."
      >
        <svg viewBox="0 0 370 80" width={370} height={80} style={SVG_STIL} role="img" aria-label="Sekvensen 1, 3, 4, 2, 1, 3, 4. Nodene 1, 3 og 4 står to ganger og er røde.">
          <Pilspisser />
          {folge.slice(1).map((_, i) => (
            <line key={i} x1={x(i) + 16} y1={40} x2={x(i + 1) - 17} y2={40} style={{ stroke: GRA, strokeWidth: 2.2 }} markerEnd={`url(#${PIL_ID[GRA]})`} />
          ))}
          {folge.map((t, i) => (
            <Nod key={i} x={x(i)} y={40} t={String(t)} r={15} tekst={15} col={gjentatt(i) ? RODT : FG} />
          ))}
        </svg>
      </Panel>
    </Rad>
  );
}
