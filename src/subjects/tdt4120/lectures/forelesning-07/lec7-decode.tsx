// Decode-PFC (lysark 149–158, pseudokoden er lysarkets). Samme tre som bygges i Huffman-simuleringen, slik at det bare
// finnes ett tre i temaet. Bitstrengen er koden for DACB: D = 1, A = 010, C = 00, B = 011.
// Figuren viser bitstrengen som en rad med brikker, treet med kanten som følges, noden vi kommer til, og meldingen
// som bygges opp. Fargene er rollene i lec7-farger.tsx: biten er himmelblå (C), noden vi står på er rosa (x), og tegn er indigo.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim7, type Step7 } from "./lec7-felles";
import { HT, HUFF_ROOT, huffPath } from "./lec7-slide-sim";
import { chip7, txt7 } from "./lec7-farger";

export const DECODE_CODE: CodeLine[] = [
  { hdr: true, t: "Decode-PFC(T, C, n)" },
  { n: "1", ln: 1, t: "x = T.root" },
  { n: "2", ln: 2, t: "for i = 1 to n" },
  { n: "3", ln: 3, t: "  if C[i] == 0" },
  { n: "4", ln: 4, t: "    x = x.left" },
  { n: "5", ln: 5, t: "  else x = x.right" },
  { n: "6", ln: 6, t: "  if x is a leaf" },
  { n: "7", ln: 7, t: "    print x.key" },
  { n: "8", ln: 8, t: "    x = T.root" }
];

const DECODE_BITS = "101000011"; // DACB

// Nøytrale brikker (ikke aktive) bruker de nøytrale tokenene i lec7.css, slik at de er mørke i mørk modus, som i Huffman-figuren.
const NOYTRAL7 = { background: "var(--n7-bg)", border: "var(--n7-border)", color: "var(--n7-text)" };

const lbl = (id: string) => (HT[id].kids ? "sum " + HT[id].f : id + " (" + HT[id].f + ")");

// Geometri for treet i denne figuren. Samme tre som i Huffman, men litt tettere, med plass til bitrad og meldingsrad over.
const R = 21, TOPP = 96;
const colX = (s: number) => 70 + s * 105;
const rowY = (r: number) => 150 - r * 48 + TOPP;
const BIT_X0 = 20, BIT_W = 36, BIT_Y = 8;
const MEL_Y = 50;

/** i er biten som leses, node er noden vi står på, hot er kanten som følges, og skrevet er meldingen så langt. */
type DecodeSteg = Step7 & { i: number; node: string | null; hot: readonly [fra: string, til: string] | null; skrevet: string[] };

// Bitraden: lest, nåværende og ulest bit. Den nåværende biten har en pil og er fylt.
function BitRad({ i }: { i: number }) {
  return (
    <g>
      {DECODE_BITS.split("").map((b, k) => {
        const n = k + 1;
        const x = BIT_X0 + k * BIT_W;
        const c = chip7("C");
        const nu = n === i;
        const lest = n < i;
        const t = NOYTRAL7;
        return (
          <g key={k} opacity={lest ? 0.5 : 1}>
            <rect x={x + 2} y={BIT_Y} width={BIT_W - 4} height="28" rx="6" style={{ fill: nu || lest ? c.background : t.background, stroke: nu || lest ? c.border : t.border, strokeWidth: nu ? 3.5 : 2 }} />
            <text x={x + BIT_W / 2} y={BIT_Y + 20} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: nu || lest ? c.color : t.color }}>{b}</text>
            <text x={x + BIT_W / 2} y={BIT_Y + 46} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: "var(--muted)" }}>{n}</text>
            {nu && <path d={`M ${x + BIT_W / 2 - 5} ${BIT_Y - 2} L ${x + BIT_W / 2 + 5} ${BIT_Y - 2} L ${x + BIT_W / 2} ${BIT_Y + 4} Z`} style={{ fill: c.border }} />}
          </g>
        );
      })}
    </g>
  );
}

// Tre med kanter og noder. Kanten som følges, og noden vi er kommet til, er fremhevet. Resten av treet er dempet.
function Tre({ hot, node }: Pick<DecodeSteg, "hot" | "node">) {
  const edges: ReactNode[] = [];
  // Uten en node vi står på vises hele treet.
  const pathSet = new Set(node ? huffPath(node).path : Object.keys(HT));
  const bit = chip7("C");
  Object.keys(HT).forEach(id => {
    const k = HT[id].kids;
    if (!k) return;
    k.forEach((kid, j) => {
      const x1 = colX(HT[id].slot), y1 = rowY(HT[id].row), x2 = colX(HT[kid].slot), y2 = rowY(HT[kid].row);
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len;
      // Kanten går fra kant til kant av sirklene, så den aldri går gjennom en node.
      const sx = x1 + ux * R, sy = y1 + uy * R, ex = x2 - ux * R, ey = y2 - uy * R;
      const lit = hot !== null && hot[0] === id && hot[1] === kid;
      const onPath = pathSet.has(id) && pathSet.has(kid);
      edges.push(
        <g key={id + "-" + kid} opacity={onPath || lit ? 1 : 0.5}>
          <line x1={sx} y1={sy} x2={ex} y2={ey} style={{ stroke: lit ? bit.border : "var(--fg)" }} strokeWidth={lit ? 4 : 2} />
          <text x={(x1 + x2) / 2 + (j === 0 ? -9 : 9)} y={(y1 + y2) / 2 + 5} textAnchor={j === 0 ? "end" : "start"} style={{ fontSize: 15, fontWeight: 600, fill: lit ? bit.color : "var(--fg)" }}>{j}</text>
        </g>
      );
    });
  });
  return (
    <g>
      {edges}
      {Object.keys(HT).map(id => {
        const d = HT[id];
        const cx = colX(d.slot), cy = rowY(d.row);
        const onPath = pathSet.has(id);
        const isNode = node === id;
        const c = isNode ? chip7("x") : NOYTRAL7;
        return (
          <g key={id} opacity={onPath || isNode ? 1 : 0.5}>
            <circle data-chip={isNode ? "x" : "t"} cx={cx} cy={cy} r={R} style={{ fill: c.background, stroke: c.border }} strokeWidth={isNode ? 4 : 2} />
            <text x={cx} y={cy + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: c.color }}>{d.f}</text>
            {d.kids === null && <text x={cx} y={cy + R + 20} textAnchor="middle" style={{ fontSize: 17, fontWeight: 600, fill: txt7("tegn") }}>{id}</text>}
          </g>
        );
      })}
    </g>
  );
}

// Meldingsraden: tegnene som er skrevet ut så langt, som brikker i tegnets farge.
function Melding({ skrevet, ferdig }: { skrevet: readonly string[]; ferdig?: boolean }) {
  return (
    <g>
      <text x={BIT_X0} y={MEL_Y + 22} style={{ fontSize: 14, fontWeight: 600, fill: "var(--fg)" }}>Melding:</text>
      {skrevet.length === 0 && <text x={112} y={MEL_Y + 22} style={{ fontSize: 14, fill: "var(--muted)" }}>ingenting ennå</text>}
      {skrevet.map((ch, k) => {
        const c = chip7(ferdig ? "ok" : "tegn");
        return (
          <g key={k}>
            <rect x={112 + k * 32} y={MEL_Y} width="28" height="28" rx="6" style={{ fill: c.background, stroke: c.border, strokeWidth: 2 }} />
            <text x={112 + k * 32 + 14} y={MEL_Y + 20} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: c.color }}>{ch}</text>
          </g>
        );
      })}
    </g>
  );
}

function DecodeFig({ st }: { st: DecodeSteg }) {
  return (
    <svg viewBox="0 0 455 306" width="455" height="306" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Bitstrengen, treet og meldingen i Decode-PFC">
      <BitRad i={st.i} />
      <Melding skrevet={st.skrevet} ferdig={st.final} />
      <Tre hot={st.hot} node={st.node} />
    </svg>
  );
}

// Stegene: ett steg per bit (kanten som følges, og noden vi kommer til), og ett ekstra steg når vi er ved et blad
// (tegnet skrives ut). Bitene og tegnene lagres i tilstanden, så figuren og meldingen alltid viser samme steg.
function decodeSteps() {
  const out: DecodeSteg[] = [];
  let x = HUFF_ROOT;
  let prev: string | null = null;
  const skrevet: string[] = [];
  let i = 0;
  const snap = (o: Partial<DecodeSteg> & Pick<Step7, "line" | "banner" | "what">) => out.push({
    i, node: x, hot: prev ? [prev, x] : null, skrevet: skrevet.slice(),
    vars: [["i", i], ["C[i]", i ? DECODE_BITS[i - 1] : "–", "C"], ["x", lbl(x), "x"], ["tegn", skrevet.length ? skrevet[skrevet.length - 1] : "–", "tegn"]],
    counters: [["Biter lest", i], ["Tegn skrevet", skrevet.length]],
    ...o
  });

  snap({
    line: "1", banner: "Start i roten: {{x:sum 61}}. Vi leser bitene fra venstre",
    what: "{{C:0}} går til venstre, {{C:1}} til høyre. Ved et blad har vi et tegn."
  });

  for (let k = 1; k <= DECODE_BITS.length; k++) {
    const b = DECODE_BITS[k - 1];
    const from = x;
    const kids = HT[from].kids;
    if (!kids) break; // et blad er alltid etterfulgt av roten
    const to = kids[b === "0" ? 0 : 1];
    i = k;
    prev = from;
    x = to;
    snap({
      line: b === "0" ? ["2", "3", "4"] : ["2", "3", "5"],
      banner: `Bit {{pi:${k}}} er {{C:${b}}}: følg kanten [[C:${b === "0" ? "venstre" : "høyre"}]]`,
      what: HT[to].kids ? `Fra {{x:${lbl(from)}}} til {{x:${lbl(to)}}}.` : `Fra {{x:${lbl(from)}}} til bladet [[tegn:${to}]].`
    });
    if (!HT[to].kids) {
      skrevet.push(to);
      snap({
        line: ["6", "7", "8"],
        banner: `Blad: skriv ut [[tegn:${to}]]`,
        what: "Neste bit starter fra roten igjen."
      });
      prev = null;
      x = HUFF_ROOT;
    }
  }
  // Sluttsteget: all bitstrengen er lest, og meldingen er ferdig. Siste aktive linje står fortsatt markert.
  snap({
    final: true, line: null, node: null, hot: null, i: DECODE_BITS.length,
    vars: [["i", DECODE_BITS.length], ["C[i]", "–", "C"], ["x", lbl(HUFF_ROOT), "x"], ["tegn", skrevet.join(" "), "ok"]],
    banner: `Meldingen er [[ok:${skrevet.join("")}]]`,
    what: "Ingen skilletegn trengs, fordi ingen kode er begynnelsen på en annen."
  });
  return out;
}
const DECODE_STEPS = decodeSteps();

const DECODE_DESC = { i: "bit nr.", "C[i]": "bit", x: "node", tegn: "skrevet ut" };

export function SimDecode() {
  return (
    <Sim7 title="Decode-PFC: les bitene fra roten, og skriv ut tegnet når du er ved et blad"
      steps={DECODE_STEPS} code={DECODE_CODE} codeTitle="Decode-PFC" figW={455} figH={306}
      intro={"Bitstrengen 101000011 er koden for DACB. Figuren viser koden og treet som hører sammen."}
      desc={DECODE_DESC}
      renderFigure={st => <DecodeFig st={st} />} />
  );
}
