// ---------- Figurer og simuleringer for forelesning 14 ----------
// Figurene for 3-CNF-SAT → CLIQUE (lysark 70), SAT (lysark 30) og SUBSET-SUM-tabellen (lysark 137–148) er gjengitt etter lysarkene.
// HAM-CYCLE- og TSP-eksemplet er grafen fra lysark 89 og 127 (6 noder, 9 kanter). CLIQUE bruker lysark 83-grafen (10 kanter).
import { useMemo, type ReactNode } from "react";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ROLLE13, pageCol, type Rolle13 } from "../forelesning-13/lec13-farger";
import { Sim13, type Steg13 } from "../forelesning-13/lec13-sim";
import { VizLegend } from "../shared/felles-algoritmevisualisering";

type Point = [number, number];
type Edge = [string, string];
type Regel14 = [RegExp, Rolle13];
type Steg14 = Steg13 & { eq: string; txt: string; eqRules?: Regel14[] };
type StepProps = { step: number };

// Fargene i forelesningen. Ikke blå og turkis i samme figur.
// Rosa: NP-komplette problemer. Oransje: NP-harde problemer som ikke er vist NP-komplette.
// Grønn: valgt, gyldig eller sertifikat. Rød: ugyldig eller forkastet. Brun: reduksjonen (pilene).
const NODE = { ok: "#15803d", bad: "#b91c1c", npc: "#be185d", slate: "#475569", amber: "#b45309" };
const K = { npc: "#be185d", nph: "#c2410c", ok: "var(--green)", bad: "var(--red)", red: "var(--amber)" };

// Graf med faste posisjoner. hi: node → farge. he: kant "a|b" → farge. stiplet: kantene som tegnes stiplet.
const kantNavn = (a: string, b: string) => (a < b ? a + "|" + b : b + "|" + a);
function N14Graph({ nodes, edges, hi, he, w, h, stiplet = [] }: {
  nodes: Record<string, Point>; edges: readonly Edge[]; hi: Partial<Record<string, string>>; he: Partial<Record<string, string>>; w: number; h: number; stiplet?: readonly string[];
}) {
  return (
    <svg viewBox={"0 0 " + w + " " + h} width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Graf">
      {edges.map((e, i) => {
        const p = nodes[e[0]], q = nodes[e[1]];
        const navn = kantNavn(e[0], e[1]);
        const c = he[navn];
        return <line key={"e" + i} {...N14Kant(p, q, 17)} stroke={c || "var(--line)"} strokeWidth={c ? 4 : 2} strokeDasharray={stiplet.includes(navn) ? "5 4" : undefined} />;
      })}
      {Object.keys(nodes).map(id => {
        const p = nodes[id];
        const c = hi[id];
        return (
          <g key={"n" + id}>
            <circle cx={p[0]} cy={p[1]} r="17" style={{ fill: c || "var(--surface)", stroke: c || "var(--fg)", strokeWidth: 2 }} />
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" style={{ fill: c ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 600 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Roller og fargene i forelesning 14 ----------
// Samme palett som forelesning 13 (ROLLE13, lec13-farger.tsx), og samme betydning overalt:
//   A: kjent NP-komplett problem, startinstansen vi reduserer fra (rosa).
//   B: nytt problem, målinstansen vi bygger (gul-brun).
//   i: variabler og literaler (blå). m3: hjelpevariabler og syntaksnoder (fiolett). p: slakk og hjelpetall (oransje).
//   k: ledd (fuchsia). ok: valgt, sann, gyldig, ja og ferdig (grønn). bad: falsk, nei og ugyldig (rød). dim: ikke med (grå).
// SOLID er de faste fargene for fylte figurer med hvit tekst. De er like i lys og mørk modus.
const SOLID = { ok: ROLLE13.ok.c, A: ROLLE13.A.c, B: ROLLE13.B.c };
const GRA = "#64748b";

// Variabler i formler får rollefarge fra samme regler som figuren. Hver regel er [regulært uttrykk, rolle].
// Fargen i den gule boksen er den lyse varianten (c), som i forelesning 13. Figuren bruker den mørke i mørk modus.
function paint14(str: string, rules: Regel14[]) {
  const re = new RegExp(rules.map(([r]) => "(" + r.source + ")").join("|"), "g");
  return str.replace(/\$([^$]+)\$/g, (_, math: string) => "$" + math.replace(re, (tok, ...g) => {
    const k = g.slice(0, rules.length).findIndex(x => x !== undefined);
    return "\\textcolor{" + ROLLE13[rules[k][1]].c + "}{" + tok + "}";
  }) + "$");
}

// Simuleringsoppsettet fra forelesning 13 (Sim13): figur til venstre, og knapper, ja/nei og gul boks til høyre.
// rules er fargeregler for variablene i figuren, og de samme reglene gjelder for formler og tekst i den gule boksen.
function N14Sim({ title, steps, fig, rules }: { title: string; steps: Steg14[]; fig: (step: number) => ReactNode; rules: Regel14[] }) {
  const painted = useMemo(() => steps.map((x, n) => ({ ...x, n, eq: paint14(x.eq, x.eqRules || rules), txt: paint14(x.txt, rules) })), [steps, rules]);
  return <Sim13 title={title} steps={painted} render={step => fig(step.n)} />;
}

// Fargeregler per simulering. Samme rolle som i figuren (se kommentarene ved figurene).
const R14_CIRC: Regel14[] = [[/x_\{?10\}?/, "B"], [/x_\{?[1-3]\}?/, "i"], [/x_\{?\d+\}?/, "m3"]];
const R14_SAT: Regel14[] = [[/y_\{?\d\}?/, "m3"], [/x_\{?\d\}?/, "i"], [/(?<![A-Za-z\\])p(?![A-Za-z])/, "p"]];
const R14_CLIQUE: Regel14[] = [[/x_\{?\d\}?/, "i"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
// Valgte literaler i den siste formelen er grønne i figuren (tilstand), så de er grønne i formelen også.
const R14_LIT_OK: Regel14[] = [[/\\neg x_\{?\d\}?|x_\{?\d\}?/, "ok"]];
const R14_VCHAM_OK: Regel14[] = [[/(?<![A-Za-z\\])x(?![A-Za-z])/, "ok"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_VC: Regel14[] = [[/\\bar\{G\}/, "B"], [/\\\{3, 6\\\}/, "B"], [/\\\{1, 2, 4, 5\\\}/, "ok"], [/(?<![A-Za-z\\])G(?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k'/, "n"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"], [/(?<![A-Za-z\\])V(?![A-Za-z])/, "n"]];
const R14_VCHAM: Regel14[] = [[/(?<![A-Za-z\\])(?:uv|xu|xv|xw)(?![A-Za-z])/, "B"], [/(?<![A-Za-z\\])[uvwx](?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_TSP: Regel14[] = [[/(?<![A-Za-z\\])G(?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_SUBSET: Regel14[] = [[/x_\{?(?:\d|i)\}?/, "i"], [/(?<![A-Za-z\\])t(?![A-Za-z])/, "n"]];
const R14_METODE: Regel14[] = [[/L'/, "A"], [/(?<![A-Za-z\\])L(?![A-Za-z])/, "B"], [/(?<![A-Za-z\\])f(?![A-Za-z])/, "f"], [/(?<![A-Za-z\\])x(?![A-Za-z])/, "A"]];

// ---------- CIRCUIT-SAT og SAT ----------
// Kretsen fra lysark 33–40: innverdiene x1, x2, x3, portene x4 … x10, og utgangen x10.
// Hver port har lysarkets navn på signalet den lager. Figuren viser verdiene port for port.
export const N14_CIRC_STEPS: Steg14[] = [
  { eq: "Kretsen: innverdier $x_1, x_2, x_3$ og utgang $x_{10}$", txt: "Hver port er en gate, og den har et navn: signalet den lager. Spørsmålet er om utgangen kan bli $1$." },
  { eq: "Innverdiene: $x_1 = 1$, $x_2 = 1$, $x_3 = 0$", txt: "Dette er sertifikatet vi prøver. Nå regner vi port for port, fra innverdiene mot utgangen." },
  { eq: "$x_4 = \\neg x_3 = \\neg 0 = 1$", txt: "NOT-porten snur verdien til $x_3$." },
  { eq: "$x_5 = x_1 \\vee x_2 = 1 \\vee 1 = 1$", txt: "OR-porten gir $1$ når minst én innverdi er $1$." },
  { eq: "$x_6 = \\neg x_4 = \\neg 1 = 0$", txt: "NOT-porten snur verdien til $x_4$." },
  { eq: "$x_7 = x_1 \\wedge x_2 \\wedge x_4 = 1 \\wedge 1 \\wedge 1 = 1$", txt: "AND-porten gir $1$ bare når alle innsignalene er $1$." },
  { eq: "$x_8 = x_5 \\vee x_6 = 1 \\vee 0 = 1$", txt: "Porten bruker to signaler som allerede er regnet ut." },
  { eq: "$x_9 = x_6 \\vee x_7 = 0 \\vee 1 = 1$", txt: "Samme signal, $x_6$, brukes igjen her, og det er helt i orden: vi bruker navnet, ikke en kopi av uttrykket." },
  { eq: "$x_{10} = x_7 \\wedge x_8 \\wedge x_9 = 1 \\wedge 1 \\wedge 1 = 1$", txt: "Utgangen er $1$. Innverdiene $x_1 = 1$, $x_2 = 1$, $x_3 = 0$ er derfor et sertifikat, og kretsen kan bli $1$.", final: true, q: "Kan utgangen [[B:$x_{10}$]] bli $1$?", cond: "Ja" }
];

// Verdiene i figuren. Innverdiene vises fra steg 1, og hver port vises når den er regnet ut.
const CIRC_VERDI: Record<string, number> = { x1: 1, x2: 1, x3: 0, x4: 1, x5: 1, x6: 0, x7: 1, x8: 1, x9: 1, x10: 1 };
const CIRC_STEG_PORT: Record<string, number> = { x4: 2, x5: 3, x6: 4, x7: 5, x8: 6, x9: 7, x10: 8 };
const CIRC_POS: Record<string, Point> = { x1: [30, 50], x2: [30, 110], x3: [30, 170], x4: [120, 170], x5: [120, 40], x6: [210, 170], x7: [210, 110], x8: [300, 40], x9: [300, 150], x10: [390, 110] };
const CIRC_PORT: Record<string, [type: string, inn: string[]]> = { x4: ["NOT", ["x3"]], x5: ["OR", ["x1", "x2"]], x6: ["NOT", ["x4"]], x7: ["AND", ["x1", "x2", "x4"]], x8: ["OR", ["x5", "x6"]], x9: ["OR", ["x6", "x7"]], x10: ["AND", ["x7", "x8", "x9"]] };

export function N14CircuitFig({ step }: StepProps) {
  const inn = ["x1", "x2", "x3"];
  const synlig = (n: string) => (inn.includes(n) ? step >= 1 : step >= CIRC_STEG_PORT[n]);
  const verdiFarge = (v: number) => pageCol(v === 1 ? "ok" : "bad");
  const kanter: { id: string; fra: Point; til: Point; aktiv: boolean }[] = [];
  Object.keys(CIRC_PORT).forEach((navn) => {
    const [, kilder] = CIRC_PORT[navn];
    const [cx, cy] = CIRC_POS[navn];
    kilder.forEach((k, j) => {
      const [sx, sy] = CIRC_POS[k];
      const fra: Point = inn.includes(k) ? [sx + 16, sy] : [sx + 31, sy];
      const dy = (j - (kilder.length - 1) / 2) * 9;
      const til: Point = [cx - 31, cy + dy];
      kanter.push({ id: k + ">" + navn, fra, til, aktiv: synlig(navn) && synlig(k) });
    });
  });
  const utKant = { fra: [CIRC_POS.x10[0] + 31, CIRC_POS.x10[1]], til: [CIRC_POS.x10[0] + 70, CIRC_POS.x10[1]] };
  return (
    <svg viewBox="0 0 480 220" width="100%" style={{ display: "block", maxWidth: 420, margin: "0 auto" }} role="img" aria-label="Krets med innverdiene x1, x2, x3 og portene x4 til x10. Utgangen er x10.">
      {kanter.map(e => (
        <line key={e.id} x1={e.fra[0]} y1={e.fra[1]} x2={e.til[0]} y2={e.til[1]} data-role="line" style={{ stroke: e.aktiv ? SOLID.ok : GRA, strokeWidth: e.aktiv ? 3 : 2 }} />
      ))}
      <line x1={utKant.fra[0]} y1={utKant.fra[1]} x2={utKant.til[0]} y2={utKant.til[1]} data-role="line" style={{ stroke: step >= 8 ? SOLID.ok : GRA, strokeWidth: step >= 8 ? 4 : 2 }} />
      <text data-role="label" x={utKant.til[0] + 4} y={utKant.til[1] + 5} style={{ fill: pageCol("B"), fontSize: 13, fontWeight: 600 }}>y</text>
      {inn.map(n => {
        const [x, y] = CIRC_POS[n];
        const vis = step >= 1;
        return (
          <g key={n}>
            <circle cx={x} cy={y} r="16" style={{ fill: "var(--surface)", stroke: pageCol("i"), strokeWidth: 2.5 }} />
            <text data-role="label" x={x} y={y + 5} textAnchor="middle" style={{ fill: pageCol("i"), fontSize: 13, fontWeight: 600 }}>{n}</text>
            {vis && <text data-role="label" x={x} y={y - 22} textAnchor="middle" style={{ fill: verdiFarge(CIRC_VERDI[n]), fontSize: 13, fontWeight: 600 }}>{CIRC_VERDI[n]}</text>}
          </g>
        );
      })}
      {Object.keys(CIRC_PORT).map(n => {
        const [type] = CIRC_PORT[n];
        const [cx, cy] = CIRC_POS[n];
        const aktiv = step === CIRC_STEG_PORT[n];
        const vis = synlig(n);
        return (
          <g key={n}>
            <rect x={cx - 31} y={cy - 22} width="62" height="44" rx="8" style={{ fill: "var(--surface)", stroke: aktiv ? pageCol("B") : "var(--fg)", strokeWidth: aktiv ? 4 : 2 }} />
            <text data-role="label" x={cx} y={cy - 3} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>{type} {n}</text>
            {vis && <text data-role="label" x={cx} y={cy + 14} textAnchor="middle" style={{ fill: verdiFarge(CIRC_VERDI[n]), fontSize: 13, fontWeight: 600 }}>= {CIRC_VERDI[n]}</text>}
          </g>
        );
      })}
      {step === 8 && <text data-role="label" x="240" y="212" textAnchor="middle" style={{ fill: pageCol("ok"), fontSize: 14, fontWeight: 600 }}>x10 = 1: utgangen er 1</text>}
    </svg>
  );
}

export function N14CircuitStepper() {
  return <N14Sim title="CIRCUIT-SAT: kretsen fra lysark 33–40" rules={R14_CIRC} steps={N14_CIRC_STEPS} fig={i => <N14CircuitFig step={i} />} />;
}

// ---------- SAT og 3-CNF-SAT ----------
export function N14LogicFig() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", margin: "6px 0" }}>
      <LessonTable label="Verdiene til AND og OR" columns={["$a$", "$b$", "$a \\wedge b$", "$a \\vee b$"]}
        rows={[[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, a & b, a | b])} />
      <div className="small" style={{ alignSelf: "center" }}>{rt("NOT snur verdien: $\\neg 0 = 1$ og $\\neg 1 = 0$.")}</div>
    </div>
  );
}

// Syntakstreet for φ = ((x1 → x2) ∨ ¬((¬x1 ↔ x3) ∨ x4)) ∧ ¬x2 (lysark 30 og 47–60).
// Hver indre node får en variabel y1 … y6. Likhetene står i den gule boksen, én gruppe per steg.
const SAT_NODER: Record<string, { x: number; y: number; op: string }> = {
  y1: { x: 150, y: 28, op: "∧" }, y2: { x: 90, y: 88, op: "∨" }, y3: { x: 40, y: 148, op: "→" },
  y4: { x: 160, y: 148, op: "¬" }, y5: { x: 160, y: 208, op: "∨" }, y6: { x: 110, y: 268, op: "↔" }
};
const SAT_BLAD: Record<string, { x: number; y: number }> = {
  "¬x2": { x: 215, y: 88 }, x1: { x: 20, y: 208 }, x2: { x: 60, y: 208 }, x4: { x: 210, y: 268 },
  "¬x1": { x: 80, y: 320 }, x3: { x: 140, y: 320 }
};
const SAT_KANTER = [["y1", "y2"], ["y1", "¬x2"], ["y2", "y3"], ["y2", "y4"], ["y3", "x1"], ["y3", "x2"], ["y4", "y5"], ["y5", "y6"], ["y5", "x4"], ["y6", "¬x1"], ["y6", "x3"]];
const SAT_GRUPPE: Record<string, number> = { y1: 2, y2: 2, y3: 3, y4: 3, y5: 4, y6: 4 };

export function N14SatTreeFig({ step }: StepProps) {
  const pos = (id: string) => SAT_NODER[id] || SAT_BLAD[id];
  const ferdig = (id: string) => SAT_GRUPPE[id] !== undefined && SAT_GRUPPE[id] <= step;
  return (
    <svg viewBox="0 0 360 340" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Syntakstreet for formelen, med en variabel per indre node">
      {SAT_KANTER.map(([a, b], i) => {
        const e = N14Kant([pos(a).x, pos(a).y], [pos(b).x, pos(b).y], 16);
        return <line key={"k" + i} data-role="line" x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} style={{ stroke: GRA, strokeWidth: 2 }} />;
      })}
      {Object.keys(SAT_NODER).map(id => {
        const n = SAT_NODER[id];
        const on = ferdig(id);
        return (
          <g key={id}>
            <circle cx={n.x} cy={n.y} r="15" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("m3"), strokeWidth: on ? 3 : 2.5 }} />
            <text data-role="label" x={n.x} y={n.y + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : "var(--fg)", fontSize: 14, fontWeight: 600 }}>{n.op}</text>
            {step >= 1 && <text data-role="label" x={n.x + 20} y={n.y + 4} style={{ fill: pageCol("m3"), fontSize: 13, fontWeight: 600 }}>{id}</text>}
          </g>
        );
      })}
      {Object.keys(SAT_BLAD).map(id => {
        const b = SAT_BLAD[id];
        return (
          <g key={id}>
            <circle cx={b.x} cy={b.y} r="16" style={{ fill: "var(--surface)", stroke: pageCol("i"), strokeWidth: 2 }} />
            <text data-role="label" x={b.x} y={b.y + 4} textAnchor="middle" style={{ fill: pageCol("i"), fontSize: 11, fontWeight: 600 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_SAT_STEPS: Steg14[] = [
  { eq: "$\\varphi = ((x_1 \\to x_2) \\vee \\neg((\\neg x_1 \\leftrightarrow x_3) \\vee x_4)) \\wedge \\neg x_2$", txt: "Formelen er ikke i CNF, fordi $\\vee$ og $\\neg$ ligger innpakket rundt andre ledd. Figuren viser syntakstreet: én node per delformel." },
  { eq: "Hver indre node får en variabel: $y_1 \\ldots y_6$", txt: "Nå kan $\\varphi$ skrives som en konjunksjon av likheter, én per node. Hver likhet gjøres om til CNF etterpå." },
  { eq: "$y_1 \\leftrightarrow (y_2 \\wedge \\neg x_2)$ og $y_2 \\leftrightarrow (y_3 \\vee y_4)$", txt: "Roten og ∨-noden. De grønne nodene er ferdige." },
  { eq: "$y_3 \\leftrightarrow (x_1 \\to x_2)$ og $y_4 \\leftrightarrow \\neg y_5$", txt: "Implikasjonen og negasjonen. Nå har vi fire av de seks likhetene." },
  { eq: "$y_5 \\leftrightarrow (y_6 \\vee x_4)$ og $y_6 \\leftrightarrow (\\neg x_1 \\leftrightarrow x_3)$", txt: "De siste to likhetene. Hver har høyst tre variabler." },
  { eq: "Hver likhet blir CNF med en sannhetstabell, og korte ledd fylles ut med hjelpevariabler", txt: "Vi lager ett ledd per falsk rad i tabellen. Ledd med for få literaler fylles ut med hjelpevariabler, og $y_1 = 1$ kreves. Da er alle leddene i 3-CNF, og $\\varphi'$ er sann ⇔ $\\varphi$ er sann.", final: true }
];

export function N14SatStepper() {
  return <N14Sim title="SAT → 3-CNF-SAT" rules={R14_SAT} steps={N14_SAT_STEPS} fig={i => <N14SatTreeFig step={i} />} />;
}

export function N14ThreeCnfFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "transparent", padding: 6, fontSize: 16, textAlign: "center" }}>
        {rt("$(x \\vee y \\vee \\neg z) \\wedge (\\neg y \\vee w \\vee u) \\wedge (\\neg v \\vee \\neg x \\vee \\neg z)$")}
      </div>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Tre ledd, og hvert ledd har nøyaktig $3$ literaler. Det er 3-CNF-form. Ledd 1 er $x \\vee y \\vee \\neg z$.")}</figcaption>
    </figure>
  );
}

// ---------- 3-CNF-SAT → CLIQUE ----------
// Eksempelet fra lysark 70: φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3).
// Plasseringen er valgt slik at ingen kant går over en annen node.
const N14_LIT: { id: string; t: string; c: number; p: Point }[] = [
  { id: "A1", t: "x1", c: 0, p: [60, 40] }, { id: "A2", t: "¬x2", c: 0, p: [60, 80] }, { id: "A3", t: "¬x3", c: 0, p: [60, 120] },
  { id: "B1", t: "¬x1", c: 1, p: [180, 40] }, { id: "B2", t: "x2", c: 1, p: [180, 160] }, { id: "B3", t: "x3", c: 1, p: [180, 200] },
  { id: "C1", t: "x1", c: 2, p: [300, 80] }, { id: "C2", t: "x2", c: 2, p: [300, 120] }, { id: "C3", t: "x3", c: 2, p: [300, 160] }
];
// Kant mellom literaler i ulike ledd, unntatt motsatte literaler (x og ¬x).
const N14_LIT_EDGES = (() => {
  const out: Edge[] = [];
  for (let i = 0; i < N14_LIT.length; i++) for (let j = i + 1; j < N14_LIT.length; j++) {
    const a = N14_LIT[i], b = N14_LIT[j];
    if (a.c === b.c) continue;
    const neg = (s: string) => s[0] === "¬";
    const base = (s: string) => (neg(s) ? s.slice(1) : s);
    if (base(a.t) === base(b.t) && neg(a.t) !== neg(b.t)) continue;
    out.push([a.id, b.id]);
  }
  return out;
})();
// Klikken med k = 3 noder: ¬x2 (ledd 1), x3 (ledd 2) og x3 (ledd 3). Den gir x2 = 0 og x3 = 1, og x1 er fri.
const N14_LIT_CLIQUE = ["A2", "B3", "C3"];

export function N14CliqueFig({ step }: StepProps) {
  const P = Object.fromEntries(N14_LIT.map(v => [v.id, v.p]));
  const ledd = (id: string) => N14_LIT.find(v => v.id === id)?.c ?? 0;
  const gruppe = (e: Edge) => ledd(e[0]) + ledd(e[1]);
  // Kanter vises ledd for ledd: 1–2 (sum 1), 1–3 (sum 2), 2–3 (sum 3).
  const synlige = N14_LIT_EDGES.filter(e => step >= 2 + (gruppe(e) === 1 ? 0 : gruppe(e) === 2 ? 1 : 2));
  const klikkKant = (e: Edge) => N14_LIT_CLIQUE.includes(e[0]) && N14_LIT_CLIQUE.includes(e[1]);
  return (
    <svg viewBox="0 0 360 255" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Graf med én node per literal i formelen, og kanter mellom literaler i ulike ledd">
      {step >= 1 && [{ t: "ledd 1", x: 60 }, { t: "ledd 2", x: 180 }, { t: "ledd 3", x: 300 }].map(({ t, x }) => (
        <text key={t} data-role="label" x={x} y="245" textAnchor="middle" style={{ fill: pageCol("k"), fontSize: 12, fontWeight: 600 }}>{t}</text>
      ))}
      {synlige.map((e, i) => {
        const k = N14Kant(P[e[0]], P[e[1]], 17);
        const on = step >= 5 && klikkKant(e);
        return <line key={"e" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: on ? SOLID.ok : GRA, strokeWidth: on ? 4 : 1.6 }} />;
      })}
      {step >= 1 && N14_LIT.map(v => {
        const on = step >= 5 && N14_LIT_CLIQUE.includes(v.id);
        return (
          <g key={v.id}>
            <circle cx={v.p[0]} cy={v.p[1]} r="17" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("i"), strokeWidth: 2 }} />
            <text data-role="label" x={v.p[0]} y={v.p[1] + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : pageCol("i"), fontSize: 12, fontWeight: 600 }}>{v.t}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_CLIQUE_STEPS: Steg14[] = [
  { eq: "$\\varphi = (x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$", txt: "Formelen har $k = 3$ [[k:ledd]]. Vi leter etter en klikk med $k = 3$ noder i grafen vi bygger." },
  { eq: "Én node per literal: 9 noder", txt: "Nodene er gruppert etter [[k:ledd]]. Ingen kanter ennå." },
  { eq: "Kanter mellom [[k:ledd 1]] og [[k:ledd 2]]", txt: "Unntatt motsatte literaler: $x_1$ og $\\neg x_1$ får ingen kant, fordi en klikk ikke kan velge begge." },
  { eq: "Kanter mellom [[k:ledd 1]] og [[k:ledd 3]]", txt: "Samme regel. To literaler i samme [[k:ledd]] får aldri kant mellom seg." },
  { eq: "Kanter mellom [[k:ledd 2]] og [[k:ledd 3]]", txt: "Motsatte literaler, som $x_2$ og $\\neg x_2$, får ingen kant mellom seg." },
  { eq: "3-klikken: $\\neg x_2$, $x_3$ og $x_3$", txt: "Én literal fra hvert [[k:ledd]]. Den gir $x_2 = 0$ og $x_3 = 1$, og $x_1$ er fri. Da er alle tre leddene sanne.", final: true, eqRules: R14_LIT_OK, q: "Finnes en 3-klikk?", cond: "Ja" }
];

export function N14CliqueStepper() {
  return <N14Sim title="3-CNF-SAT → CLIQUE" rules={R14_CLIQUE} steps={N14_CLIQUE_STEPS} fig={i => <N14CliqueFig step={i} />} />;
}

// ---------- CLIQUE → VERTEX-COVER ----------
// Grafen G fra lysark 83–87. Klikken {1, 2, 4, 5} blir uavhengig i komplementet Ḡ, og {3, 6} blir nodedekket der.
export function N14VcFig({ step }: StepProps) {
  const P = N14_P;
  const klikk = (e: Edge) => N14_CLIQUE_G.includes(e[0]) && N14_CLIQUE_G.includes(e[1]);
  const kant = (p: string, q: string, col: string, w: number, op: number) => {
    const k = N14Kant(P[p], P[q], 17);
    return <line data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: col, strokeWidth: w, opacity: op }} />;
  };
  return (
    <svg viewBox="0 0 175 175" width="100%" style={{ display: "block", maxWidth: 260, margin: "0 auto" }} role="img" aria-label="Graf G med klikken 1, 2, 4 og 5, og komplementet Ḡ der nodene 3 og 6 dekker alle kantene">
      {step <= 1 && N14_G.map((e, i) => <g key={"g" + i}>{kant(e[0], e[1], step === 1 && klikk(e) ? SOLID.ok : "#94a3b8", step === 1 && klikk(e) ? 4 : 1.6, 1)}</g>)}
      {step === 2 || step === 3 ? N14_G.map((e, i) => <g key={"gf" + i}>{kant(e[0], e[1], "var(--line)", 1.2, 0.5)}</g>) : null}
      {step >= 2 && N14_GBAR.map((e, i) => <g key={"b" + i}>{kant(e[0], e[1], SOLID.B, 2.5, 1)}</g>)}
      {Object.keys(P).map(id => {
        const green = step >= 1 && N14_CLIQUE_G.includes(id);
        const gul = step >= 3 && N14_COVER.includes(id);
        const fill = gul ? SOLID.B : green ? SOLID.ok : "var(--surface)";
        const txt = fill === "var(--surface)" ? "var(--fg)" : "#ffffff";
        return (
          <g key={id}>
            <circle cx={P[id][0]} cy={P[id][1]} r="17" style={{ fill, stroke: "var(--fg)", strokeWidth: 2 }} />
            <text data-role="label" x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: txt, fontSize: 13, fontWeight: 600 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_VC_STEPS: Steg14[] = [
  { eq: "$G$: 6 noder og 10 kanter, og $k = 4$", txt: "Spørsmålet er om $G$ har en klikk med $k = 4$ noder. Vi bygger en graf der et nodedekke svarer til klikken." },
  { eq: "Klikken er $\\{1, 2, 4, 5\\}$", txt: "Alle de 6 parene i klikken er kanter i $G$. Klikken er markert i grønt." },
  { eq: "Komplementet $\\bar{G}$ har kanter der $G$ mangler kanter", txt: "$\\bar{G}$ tegnes i gul-brun, og $G$ dempes. $\\bar{G}$ er den nye instansen." },
  { eq: "Klikken er uavhengig i $\\bar{G}$, og $\\{3, 6\\}$ dekker alle kantene", txt: "Ingen kanter i $\\bar{G}$ går mellom 1, 2, 4 og 5. Nodene 3 og 6 dekker alle kantene i $\\bar{G}$, så de er et nodedekke. Nodedekket er markert i gul-brun." },
  { eq: "Bare $\\bar{G}$: nodedekke med $k' = |V| - k = 6 - 4 = 2$ noder", txt: "$G$ har en 4-klikk akkurat når $\\bar{G}$ har et nodedekke med 2 noder.", final: true, q: "Har [[B:$\\bar{G}$]] et nodedekke med 2 noder?", cond: "Ja" }
];

export function N14VcStepper() {
  return <N14Sim title="CLIQUE → VERTEX-COVER" rules={R14_VC} steps={N14_VC_STEPS} fig={i => <N14VcFig step={i} />} />;
}

// ---------- VERTEX-COVER → HAM-CYCLE: widgeter, nabolister og selektorer (lysark 94–115) ----------
// Widgeten: lysark 96–98 (tre måter å gå gjennom den). Eksempelet: lysark 112–119. CLRS 34.5.3 har den fulle konstruksjonen.
export const N14_VCHAM_STEPS: Steg14[] = [
  { eq: "En widget for kanten $uv$", txt: "Hamiltonsykelen må gå gjennom widgeten. Den har en side mot $u$ og en side mot $v$." },
  { eq: "Sykelen går via $u$-siden: velg $u$", txt: "Da dekkes kanten $uv$ av $u$." },
  { eq: "Sykelen går via $v$-siden: velg $v$", txt: "Da dekkes kanten $uv$ av $v$." },
  { eq: "Sykelen går via begge sidene: velg $u$ og $v$", txt: "Da dekkes kanten av både $u$ og $v$. Det er den tredje måten sykelen kan gå gjennom widgeten." },
  { eq: "Eksempel: $G$ har kantene $wx$, $wz$, $wy$ og $xy$, og $k = 2$", txt: "Hver kant får en widget. Hver node får en liste over widgetene til kantene ut av noden. Nodelisten for $w$ er $wx$, $wz$ og $wy$." },
  { eq: "Nabolisten for $w$: $wx$, $wz$, $wy$", txt: "Sykelen kan bare gå gjennom listen for $w$ hvis $w$ er valgt til dekket. Da må den besøke alle widgetene i listen." },
  { eq: "Velg $w$: sykelen går gjennom hele listen for $w$", txt: "Da dekkes $wx$, $wz$ og $wy$ av $w$. Kanten $xy$ er ikke dekket ennå." },
  { eq: "Velg $y$: sykelen går gjennom listen for $y$, som er $wy$ og $xy$", txt: "Nå er $xy$ dekket av $y$. Alle kantene er dekket av $\\{w, y\\}$, som er to noder." },
  { eq: "Selektorene $1$ og $2$ gir nøyaktig $k$ valgte noder", txt: "Sykelen går fra selektor $1$ gjennom listen for $w$ til selektor $2$, og så gjennom listen for $y$ tilbake til selektor $1$. Hver selektor besøkes én gang, så sykelen velger akkurat $k$ nodelister." },
  { eq: "Ja ⇔ ja: $\\{w, y\\}$ er et nodedekke med $k = 2$ noder", txt: "Ja ⇒: et nodedekke med $k$ noder gir en hamiltonsykel. Ja ⇐: en hamiltonsykel velger $k$ nodelister, og de valgte nodene er et nodedekke.", final: true, eqRules: R14_VCHAM_OK, q: "Har [[A:$G$]] et nodedekke med [[n:$k = 2$]] noder?", cond: "Ja" }
];

// Widgeten for kanten uv: steg 0 viser bare widgeten. Steg 1–3 viser én av de tre måtene å gå gjennom den.
// tall: samme høyde som eksempelgrafen, så ingenting hopper når simuleringen bytter tegning.
export function N14WidgetFig({ step, tall = false }: StepProps & { tall?: boolean }) {
  const viaU = step === 1 || step === 3;
  const viaV = step === 2 || step === 3;
  const linje = (on: boolean) => ({ stroke: on ? SOLID.ok : GRA, strokeWidth: on ? 5 : 2, fill: "none" });
  const tekst = step === 0 ? "widgeten uv" : step === 1 ? "velger u" : step === 2 ? "velger v" : "velger u og v";
  return (
    <svg viewBox={tall ? "0 -30 360 230" : "0 0 360 170"} width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Widgeten for kanten uv, gjennomgått via u, via v eller via begge sider">
      <rect x="115" y="45" width="130" height="50" rx="10" style={{ fill: "var(--surface)", stroke: pageCol("B"), strokeWidth: 2 }} />
      <text data-role="label" x="180" y="75" textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 16, fontWeight: 600 }}>uv</text>
      <line data-role="line" x1="135" y1="27" x2="135" y2="45" style={linje(viaU)} />
      <line data-role="line" x1="135" y1="95" x2="135" y2="120" style={linje(viaU)} />
      <line data-role="line" x1="225" y1="27" x2="225" y2="45" style={linje(viaV)} />
      <line data-role="line" x1="225" y1="95" x2="225" y2="120" style={linje(viaV)} />
      <text data-role="label" x="135" y="17" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 13, fontWeight: 600 }}>u</text>
      <text data-role="label" x="225" y="17" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 13, fontWeight: 600 }}>v</text>
      <text data-role="label" x="180" y="152" textAnchor="middle" style={{ fill: step === 0 ? "var(--muted)" : pageCol("ok"), fontSize: 13, fontWeight: 600 }}>{tekst}</text>
    </svg>
  );
}

// Eksempelet fra lysark 112–119: G har noder w, x, y, z og kanter wx, wz, wy, xy. Med k = 2 er {w, y} et nodedekke.
// Figuren er et forenklet bilde av lysark 115–119: widgetene står i én kolonne. Sykelen går 1, listen for w, 2, listen for y, og tilbake til 1. Widgeten wy besøkes fra begge sidene.
function N14VcHamFig({ step }: StepProps) {
  const P: Record<string, Point> = { w: [30, 40], x: [130, 40], z: [30, 180], y: [130, 180] };
  const KANTER = [["w", "x"], ["w", "z"], ["w", "y"], ["x", "y"]];
  const W: Record<string, Point> = { wx: [200, 20], wz: [200, 75], wy: [200, 130], xy: [200, 185] };
  const valgtW = step >= 6, valgtY = step >= 7, sel = step >= 8, ferdig = step >= 9;
  const grønn = { stroke: SOLID.ok, strokeWidth: 5, fill: "none" };
  const grå = { stroke: GRA, strokeWidth: 2, fill: "none" };
  const dekket = (a: string, b: string) => ferdig || (valgtW && (a === "w" || b === "w")) || (valgtY && (a === "y" || b === "y"));
  const liste = (på: boolean) => (på ? grønn : grå);
  const vis = step >= 4;
  return (
    <svg viewBox="0 0 360 230" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Eksempelgrafen G med noder w, x, y og z, og widgetene wx, wz, wy og xy med selektorene 1 og 2">
      {vis && KANTER.map(([a, b], i) => {
        const k = N14Kant(P[a], P[b], 16);
        return <line key={"k" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={dekket(a, b) ? grønn : grå} />;
      })}
      {Object.keys(P).map(id => {
        const on = (id === "w" && valgtW) || (id === "y" && valgtY);
        return (
          <g key={"p" + id}>
            <circle cx={P[id][0]} cy={P[id][1]} r="15" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("A"), strokeWidth: 2 }} />
            <text data-role="label" x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : pageCol("A"), fontSize: 14, fontWeight: 600 }}>{id}</text>
          </g>
        );
      })}
      {vis && <text data-role="label" x="80" y="222" textAnchor="middle" style={{ fill: pageCol("n"), fontSize: 14, fontWeight: 600 }}>k = 2</text>}
      {vis && <line data-role="line" x1="200" y1="54" x2="200" y2="75" style={liste(valgtW)} />}
      {vis && <line data-role="line" x1="200" y1="109" x2="200" y2="130" style={liste(valgtW)} />}
      {vis && <line data-role="line" x1="200" y1="164" x2="200" y2="185" style={liste(valgtY)} />}
      {vis && Object.keys(W).map(t => (
        <g key={"w" + t}>
          <rect x={W[t][0] - 40} y={W[t][1]} width="80" height="34" rx="6" style={{ fill: "var(--surface)", stroke: ferdig ? SOLID.ok : pageCol("B"), strokeWidth: 2 }} />
          <text data-role="label" x={W[t][0]} y={W[t][1] + 22} textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 14, fontWeight: 600 }}>{t}</text>
        </g>
      ))}
      {sel && <line data-role="line" x1="286" y1="37" x2="240" y2="37" style={ferdig ? grønn : grå} />}
      {sel && <line data-role="line" x1="240" y1="140" x2="287" y2="140" style={ferdig ? grønn : grå} />}
      {sel && <line data-role="line" x1="287" y1="154" x2="240" y2="154" style={ferdig ? grønn : grå} />}
      {sel && <path data-role="line" d="M240,202 H342 V37 H314" style={ferdig ? grønn : grå} />}
      {sel && [{ t: "1", y: 37 }, { t: "2", y: 147 }].map(({ t, y }) => (
        <g key={"s" + t}>
          <circle cx="300" cy={y} r="14" style={{ fill: "var(--surface)", stroke: pageCol("m3"), strokeWidth: 2.5 }} />
          <text data-role="label" x="300" y={y + 5} textAnchor="middle" style={{ fill: pageCol("m3"), fontSize: 14, fontWeight: 600 }}>{t}</text>
        </g>
      ))}
    </svg>
  );
}

export function N14VcHamStepper() {
  return (
    <N14Sim title="VERTEX-COVER → HAM-CYCLE" rules={R14_VCHAM} steps={N14_VCHAM_STEPS} fig={i => (i <= 3 ? <N14WidgetFig step={i} tall /> : <N14VcHamFig step={i} />)} />
  );
}

// ---------- HAM-CYCLE: sykel, sti og Hamilton-sykel ----------
// Grafen fra lysark 89 og 127: noder 1–6 og 9 kanter. Hamiltonsykelen 3–4–6–2–5–1–3 besøker alle nodene.
const N14_HAM_G: Edge[] = [["4", "5"], ["4", "3"], ["4", "1"], ["4", "6"], ["5", "2"], ["5", "1"], ["3", "1"], ["6", "2"], ["6", "1"]];
const HAM_CYCLE = ["3|4", "4|6", "2|6", "2|5", "1|5", "1|3"];
export function N14CycleCompareFig() {
  const panels = [
    { t: "Hamiltonsykel", note: "alle 6 noder, og tilbake til start", edges: HAM_CYCLE, col: NODE.ok, tekst: pageCol("ok"), dash: false },
    { t: "Sykel, ikke Hamilton", note: "bare 1, 4 og 5. Nodene 2, 3 og 6 mangler", edges: ["1|4", "4|5", "1|5"], col: NODE.bad, tekst: pageCol("bad"), dash: false },
    { t: "Hamiltonsti", note: "alle noder, men ingen kant tilbake til start", edges: ["3|4", "4|6", "2|6", "2|5", "1|5"], col: NODE.slate, tekst: pageCol("n"), dash: true }
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
      {panels.map((p, i) => {
        const he: Record<string, string> = {};
        p.edges.forEach(k => { he[k] = p.col; });
        const hi: Record<string, string> = {};
        p.edges.forEach(k => { const [a, b] = k.split("|"); hi[a] = p.col; hi[b] = p.col; });
        return (
          <div key={i} style={{ width: 200, textAlign: "center" }}>
            <div className="small" style={{ fontWeight: 600, color: p.tekst }}>{p.t}</div>
            <N14Graph nodes={N14_P} edges={N14_HAM_G} hi={hi} he={he} stiplet={p.dash ? p.edges : []} w={300} h={250} />
            <div className="small muted">{p.note}</div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- HAM-CYCLE → TSP ----------
export const N14_TSP_STEPS: Steg14[] = [
  { eq: "$G$ fra lysark 127 har hamiltonsykelen $3 - 4 - 6 - 2 - 5 - 1 - 3$", txt: "Spørsmålet er om HAM-CYCLE gir ja, altså om denne sykelen finnes i $G$." },
  { eq: "Kantene i $G$ får kostnad $0$", txt: "De grønne kantene er kantene i $G$. Alle får kostnad 0." },
  { eq: "Alle andre par av noder får kostnad $1$", txt: "De stiplede buene er parene som ikke er kanter i $G$. De får kostnad 1 og legges til i den komplette grafen." },
  { eq: "Hamiltonsykelen i $G$ har kostnad $0$", txt: "Rundturen $3 - 4 - 6 - 2 - 5 - 1 - 3$ bruker bare kanter i $G$, så den har kostnad 0. Den er markert i tykt grønt." },
  { eq: "Rundtur med kostnad $\\leq k = 0$ ⇔ hamiltonsykel i $G$", txt: "Ja ⇐: en rundtur med kostnad 0 bruker bare kanter i $G$, og besøker hver node én gang. Da er det en hamiltonsykel i $G$.", final: true, q: "Finnes en rundtur med kostnad [[n:$\\leq k = 0$]]?", cond: "Ja" }
];

// Buen for en kant med kostnad 1: av de to sidene og tre bøyene velges den som holder seg lengst fra andre noder.
function N14TspBue(N: Record<string, Point>, a: string, b: string) {
  const k = N14Kant(N[a], N[b], 17);
  const dx = k.x2 - k.x1, dy = k.y2 - k.y1, len = Math.hypot(dx, dy);
  const mx = (k.x1 + k.x2) / 2, my = (k.y1 + k.y2) / 2;
  let best = { klarest: -Infinity, cx: 0, cy: 0 };
  for (const s of [1, -1]) for (const f of [0.12, 0.2, 0.28]) {
    const cx = mx + (-dy / len) * f * len * s * 2, cy = my + (dx / len) * f * len * s * 2;
    let klarest = Infinity;
    for (let t = 0.05; t <= 0.951; t += 0.05) {
      const x = (1 - t) * (1 - t) * k.x1 + 2 * (1 - t) * t * cx + t * t * k.x2;
      const y = (1 - t) * (1 - t) * k.y1 + 2 * (1 - t) * t * cy + t * t * k.y2;
      for (const id of Object.keys(N)) { if (id === a || id === b) continue; klarest = Math.min(klarest, Math.hypot(N[id][0] - x, N[id][1] - y)); }
    }
    if (klarest > best.klarest) best = { klarest, cx, cy };
  }
  return { k, cx: best.cx, cy: best.cy };
}

export function N14TspFig({ step }: StepProps) {
  const N = N14_P;
  const Gset = new Set(N14_HAM_G.map(([a, b]) => kantNavn(a, b)));
  const Sykel = new Set(HAM_CYCLE);
  const alle: Edge[] = [];
  for (const a of Object.keys(N)) for (const b of Object.keys(N)) if (a < b && !Gset.has(kantNavn(a, b))) alle.push([a, b]);
  return (
    <svg viewBox="0 0 330 260" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Komplett graf med kostnad 0 for kantene i G og kostnad 1 for de andre parene">
      {step === 2 && alle.map(([a, b], i) => {
        const bue = N14TspBue(N, a, b);
        return <path key={"c" + i} data-role="line" d={"M" + bue.k.x1 + "," + bue.k.y1 + " Q" + bue.cx + "," + bue.cy + " " + bue.k.x2 + "," + bue.k.y2} style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "5 4", fill: "none" }} />;
      })}
      {N14_HAM_G.map(([a, b], i) => {
        const k = N14Kant(N[a], N[b], 17);
        const sykel = step >= 3 && Sykel.has(kantNavn(a, b));
        if (step === 4 && !sykel) return null;
        const col = step >= 1 ? SOLID.ok : "#94a3b8";
        return <line key={"g" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: sykel ? SOLID.ok : col, strokeWidth: sykel ? 5 : step >= 1 ? 3 : 1.6, opacity: step >= 3 && !sykel ? 0.35 : 1 }} />;
      })}
      {Object.keys(N).map(id => (
        <g key={id}>
          <circle cx={N[id][0]} cy={N[id][1]} r="17" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text data-role="label" x={N[id][0]} y={N[id][1] + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{id}</text>
        </g>
      ))}
      {step === 4 && <text data-role="label" x="165" y="18" textAnchor="middle" style={{ fontSize: 13, fontWeight: 600 }}><tspan style={{ fill: pageCol("ok") }}>total kostnad 0 ≤ </tspan><tspan style={{ fill: pageCol("n") }}>k = 0</tspan></text>}
    </svg>
  );
}

export function N14TspStepper() {
  return <N14Sim title="HAM-CYCLE → TSP" rules={R14_TSP} steps={N14_TSP_STEPS} fig={i => <N14TspFig step={i} />} />;
}

// ---------- 3-CNF-SAT → SUBSET-SUM ----------
// Tabellen fra lysark 136–148: formelen (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3).
// Kolonnene x1, x2, x3 er variabeldelen. (4)–(7) er leddene C1–C4.
const SS_ROWS: { n: string; v: number[]; sel?: boolean }[] = [
  { n: "x1", v: [1, 0, 0, 1, 0, 0, 1], sel: true },
  { n: "¬x1", v: [1, 0, 0, 0, 1, 1, 0] },
  { n: "x2", v: [0, 1, 0, 0, 0, 0, 1] },
  { n: "¬x2", v: [0, 1, 0, 1, 1, 1, 0], sel: true },
  { n: "x3", v: [0, 0, 1, 0, 0, 1, 1], sel: true },
  { n: "¬x3", v: [0, 0, 1, 1, 1, 0, 0] },
  { n: "slakk (4): 1", v: [0, 0, 0, 1, 0, 0, 0] },
  { n: "slakk (4): 2", v: [0, 0, 0, 2, 0, 0, 0], sel: true },
  { n: "slakk (5): 1", v: [0, 0, 0, 0, 1, 0, 0], sel: true },
  { n: "slakk (5): 2", v: [0, 0, 0, 0, 2, 0, 0], sel: true },
  { n: "slakk (6): 1", v: [0, 0, 0, 0, 0, 1, 0] },
  { n: "slakk (6): 2", v: [0, 0, 0, 0, 0, 2, 0], sel: true },
  { n: "slakk (7): 1", v: [0, 0, 0, 0, 0, 0, 1] },
  { n: "slakk (7): 2", v: [0, 0, 0, 0, 0, 0, 2], sel: true }
];
const SS_T = [1, 1, 1, 4, 4, 4, 4];

export function N14SubsetTable() {
  const sum = SS_T.map((_, j) => SS_ROWS.filter(r => r.sel).reduce((a, r) => a + r.v[j], 0));
  const ok = sum.every((s, j) => s === SS_T[j]);
  return (
    <div style={{ overflowX: "auto", margin: "8px 0" }}>
      <table className="tab" style={{ width: "auto", margin: "0 auto" }}>
        <thead><tr><th>Tall</th>{["x1", "x2", "x3", "(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center" }}>{h}</th>)}<th>valgt</th></tr></thead>
        <tbody>
          {SS_ROWS.map((r, i) => (
            <tr key={i} style={{ background: r.sel ? "var(--green-soft)" : "transparent" }}>
              <td style={{ whiteSpace: "nowrap", fontSize: 12, color: r.n.startsWith("slakk") ? pageCol("p") : undefined, fontWeight: r.n.startsWith("slakk") ? 600 : undefined }}>{r.n}</td>
              {r.v.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: v ? 600 : 400, color: v ? "inherit" : "var(--muted)", minWidth: 22 }}>{v}</td>)}
              <td style={{ textAlign: "center", color: K.ok, fontWeight: 600 }}>{r.sel ? "✓" : ""}</td>
            </tr>
          ))}
          <tr>
            <td style={{ fontWeight: 600 }}>t</td>
            {SS_T.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 600 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", color: v === SS_T[j] ? K.ok : K.bad, fontWeight: 600 }}>{v}</td>)}
            <td style={{ fontSize: 12 }}>{ok ? "stemmer med t" : "stemmer ikke"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// ---------- 3-CNF-SAT → SUBSET-SUM: tabellen bygges steg for steg (lysark 137–148) ----------
export const SS_STEG: Steg14[] = [
  { eq: "$\\varphi$ har fire [[k:ledd]] over $x_1$, $x_2$ og $x_3$", txt: "Spørsmålet er om $\\varphi$ kan være sann. Vi bygger en tabell med tall, der en delmengde med sum $t$ svarer til en tilordning." },
  { eq: "En rad per literal: $x_i$ og $\\neg x_i$", txt: "Raden har $1$ i variabelens kolonne. Velger vi den ene raden, har vi valgt en sannhetsverdi for variabelen." },
  { eq: "En kolonne per [[k:ledd]]: [[k:(4)]], [[k:(5)]], [[k:(6)]] og [[k:(7)]]", txt: "En literal har $1$ i kolonnen for hvert [[k:ledd]] den står i. For eksempel står $x_1$ i [[k:(4)]] og [[k:(7)]]." },
  { eq: "[[p:Slakk]]: to tall per [[k:ledd]], $1$ og $2$", txt: "Slakket skal fylle opp leddsifferet til $4$. Er én literal sann, trengs slakk $3$. Er to sanne, trengs $2$, og er tre sanne, trengs $1$. Det kan vi få fra $1$ og $2$." },
  { eq: "Målet: $t = 1114444$", txt: "$1$ på variabelsifrene: velg nøyaktig én av $x_i$ og $\\neg x_i$. $4$ på [[k:leddsifrene]]." },
  { eq: "Velg én literal per variabel: $x_1 = 1$, $x_2 = 0$, $x_3 = 1$", txt: "De valgte radene er $x_1$, $\\neg x_2$, $x_3$ og fem [[p:slakktall]]. De er markert i grønt." },
  { eq: "Summen av de valgte radene er $t$ i hver kolonne", txt: "Da finnes en delmengde med sum $t$, og tilordningen fra steg 6 gjør $\\varphi$ sann.", final: true, q: "Finnes en delmengde med sum [[n:$t$]]?", cond: "Ja" }
];

function N14SubsetBuild({ step }: StepProps) {
  // Tallene vises etter hvert som de kommer til. Cellene finnes fra steg 0, så tabellen ikke hopper.
  const vis = (r: number, j: number) => (r < 6 ? (j < 3 ? step >= 1 : step >= 2) : step >= 3);
  const valgt = SS_ROWS.filter(r => r.sel);
  const sum = SS_T.map((_, j) => valgt.reduce((a, r) => a + r.v[j], 0));
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ width: "auto", margin: "0 auto", fontSize: 13 }}>
        <thead>
          <tr>
            <th></th>
            {["x1", "x2", "x3"].map(h => <th key={h} style={{ textAlign: "center", color: pageCol("i") }}>{h}</th>)}
            {["(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center", color: pageCol("k") }}>{h}</th>)}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {SS_ROWS.map((row, r) => {
            const on = row.sel && step >= 5;
            return (
              <tr key={r} style={{ background: on ? "var(--green-soft)" : "transparent" }}>
                <td style={{ whiteSpace: "nowrap", fontSize: 12, color: pageCol(row.n.startsWith("slakk") ? "p" : "i"), fontWeight: row.n.startsWith("slakk") ? 600 : undefined }}>{row.n}</td>
                {row.v.map((v, j) => (
                  <td key={j} style={{ textAlign: "center", fontWeight: 600, minWidth: 22, opacity: vis(r, j) ? 1 : 0, color: v ? (j < 3 ? pageCol("i") : pageCol("k")) : "var(--muted)" }}>{v}</td>
                ))}
                <td style={{ textAlign: "center", color: K.ok, fontWeight: 600, minWidth: 18 }}>{on ? "✓" : ""}</td>
              </tr>
            );
          })}
          <tr>
            <td style={{ fontWeight: 600, color: pageCol("n") }}>t</td>
            {SS_T.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 600, color: pageCol("n"), opacity: step >= 4 ? 1 : 0 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 600, opacity: step >= 6 ? 1 : 0, color: v === SS_T[j] ? K.ok : K.bad }}>{v}</td>)}
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function N14SubsetStepper() {
  return (
    <N14Sim title="3-CNF-SAT → SUBSET-SUM" rules={R14_SUBSET} steps={SS_STEG} fig={i => (
      <div>
        <N14SubsetBuild step={i} />
        <div className="small muted" style={{ textAlign: "center", marginTop: 6 }}>{rt("$\\varphi = (x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$")}</div>
      </div>
    )} />
  );
}

// ---------- Metoden for NP-kompletthet (lysark 8–13) ----------
export const METODE_STEG: Steg14[] = [
  { eq: "Vi vil vise at et problem $L$ er NP-komplett", txt: "Vi starter med et problem $L$ som vi vil klassifisere." },
  { eq: "Steg 1: vis at $L \\in NP$", txt: "Et sertifikat for ja-svar skal kunne sjekkes i polynomisk tid." },
  { eq: "Steg 2: velg et kjent NP-komplett språk $L'$", txt: "Det er det vi reduserer fra. Pilen går fra det kjente $L'$ til det nye $L$." },
  { eq: "Steg 3: algoritmen $f$ oversetter hver instans $x$ av $L'$ til $f(x)$", txt: "$f(x)$ er en instans av $L$." },
  { eq: "Steg 4: $x \\in L'$ ⇔ $f(x) \\in L$, for alle $x$", txt: "Svaret bevares begge veier. Da er $L' \\leq_P L$." },
  { eq: "Steg 5: $f$ kjører i polynomisk tid", txt: "Da er $L$ NP-hard, og med steg 1 er $L$ NP-komplett.", final: true }
];

export function N14MetodeFig({ step }: StepProps) {
  const ny = step >= 1, kjent = step >= 2, f = step >= 3, ekv = step >= 4, poly = step >= 5;
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Reduksjon fra det kjente NP-komplette språket L' til det nye språket L">
      <defs>
        <marker id="n14mf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: K.red }} /></marker>
      </defs>
      {kjent && <rect x="16" y="50" width="120" height="50" rx="10" style={{ fill: "var(--pink-soft)", stroke: SOLID.A, strokeWidth: 2.5 }} />}
      {kjent && <text data-role="label" x="76" y="81" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 18, fontWeight: 600 }}>{"L′"}</text>}
      {kjent && <text data-role="label" x="76" y="122" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>NP-komplett</text>}
      <rect x="224" y="50" width="120" height="50" rx="10" style={{ fill: "var(--surface)", stroke: ny ? pageCol("B") : GRA, strokeWidth: 2.5, strokeDasharray: ny ? "none" : "5 4" }} />
      <text data-role="label" x="284" y="81" textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 18, fontWeight: 600 }}>{"L"}</text>
      {ny && <text data-role="label" x="284" y="122" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>{"i NP ✓"}</text>}
      {f && <line data-role="arrow" x1="140" y1="75" x2="220" y2="75" style={{ stroke: K.red, strokeWidth: 3 }} markerEnd="url(#n14mf)" />}
      {f && <text data-role="label" x="180" y="66" textAnchor="middle" style={{ fill: K.red, fontSize: 14, fontWeight: 600 }}>{"f"}</text>}
      {ekv && <text data-role="label" x="180" y="146" textAnchor="middle" style={{ fontSize: 12 }}><tspan style={{ fill: pageCol("A") }}>x ∈ L′</tspan><tspan style={{ fill: "var(--fg)" }}> ⇔ </tspan><tspan style={{ fill: K.red }}>f</tspan><tspan style={{ fill: "var(--fg)" }}>(</tspan><tspan style={{ fill: pageCol("A") }}>x</tspan><tspan style={{ fill: "var(--fg)" }}>) ∈ </tspan><tspan style={{ fill: pageCol("B") }}>L</tspan></text>}
      {poly && <text data-role="label" x="180" y="166" textAnchor="middle" style={{ fontSize: 12 }}><tspan style={{ fill: K.red }}>f</tspan><tspan style={{ fill: "var(--fg)" }}> kjører i polynomisk tid · </tspan><tspan style={{ fill: pageCol("B") }}>L</tspan><tspan style={{ fill: "var(--fg)" }}> er NP-komplett</tspan></text>}
    </svg>
  );
}

export function N14MethodStepper() {
  return <N14Sim title="Bevisoppskriften" rules={R14_METODE} steps={METODE_STEG} fig={i => <N14MetodeFig step={i} />} />;
}


// ---------- Eksempelgrafen fra lysark 83–87 (CLIQUE og VERTEX-COVER) ----------
// G har 6 noder og 10 kanter. En klikk med 4 noder er {1, 2, 4, 5}. Komplementet Ḡ har 5 kanter.
// Et nodedekke med 2 noder i Ḡ er {3, 6}. Komplementet av klikken er den uavhengige mengden i Ḡ.
const N14_P: Record<string, Point> = { "4": [40, 25], "5": [125, 25], "3": [20, 95], "6": [146, 85], "2": [40, 145], "1": [125, 145] };
const N14_G: Edge[] = [["4", "5"], ["4", "3"], ["4", "2"], ["4", "1"], ["5", "1"], ["5", "2"], ["3", "6"], ["3", "1"], ["6", "2"], ["2", "1"]];
const N14_GBAR: Edge[] = [["1", "6"], ["2", "3"], ["3", "5"], ["4", "6"], ["5", "6"]];
const N14_CLIQUE_G = ["1", "2", "4", "5"];
const N14_COVER = ["3", "6"];

export function N14CliqueVcFig({ mode }: { mode: "G" | "komplement" }) {
  // G: klikken {1, 2, 4, 5} er grønn, og kantene mellom dem er grønne.
  // Ḡ: nodedekket {3, 6} er rosa, og kantene de dekker er rosa.
  const H = mode === "G"
    ? Object.fromEntries(N14_CLIQUE_G.map(v => [v, NODE.ok]))
    : Object.fromEntries(N14_COVER.map(v => [v, NODE.npc]));
  const E: Record<string, string> = {};
  if (mode === "G") {
    for (let i = 0; i < N14_CLIQUE_G.length; i++) for (let j = i + 1; j < N14_CLIQUE_G.length; j++) {
      const a = N14_CLIQUE_G[i], b = N14_CLIQUE_G[j];
      E[kantNavn(a, b)] = K.ok;
    }
  } else {
    N14_GBAR.forEach(([a, b]) => { if (N14_COVER.includes(a) || N14_COVER.includes(b)) E[kantNavn(a, b)] = K.npc; });
  }
  return <N14Graph nodes={N14_P} edges={mode === "G" ? N14_G : N14_GBAR} hi={H} he={E} w={170} h={170} />;
}

// Figur 6 fra øving/eksamen 2016: w er bare naboer med u og v, og u og v er naboer.
export function N14DomFig() {
  const P: Record<string, Point> = { u: [60, 40], v: [180, 40], w: [120, 130] };
  const E = [["u", "v"], ["u", "w"], ["v", "w"]];
  return (
    <svg viewBox="0 0 240 170" width="100%" style={{ display: "block", maxWidth: 260, margin: "0 auto" }} role="img" aria-label="Trekant med u, v og w">
      {E.map(([a, b], i) => <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke="var(--line)" strokeWidth="2.5" />)}
      {Object.keys(P).map(id => (
        <g key={id}>
          <circle cx={P[id][0]} cy={P[id][1]} r="17" style={{ fill: id === "w" ? NODE.amber : "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: id === "w" ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 600 }}>{id}</text>
        </g>
      ))}
      <text x="120" y="165" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>Figur 6: w har bare naboene u og v.</text>
    </svg>
  );
}

// Reduksjonskartet. Pilene går fra det kjente problemet til det nye. Tallene er lysarkene.
export function N14ChainFig() {
  const box = (x: number, y: number, t: string, { soft, col }: { soft: string; col: string }) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width="96" height="36" rx="10" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text x={x + 48} y={y + 23} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 10.5, fontWeight: 600 }}>{t}</text>
    </g>
  );
  const npc = { col: K.npc, soft: "var(--pink-soft)" };
  const nph = { col: K.nph, soft: "var(--orange-soft)" };
  const arrow = (x1: number, y1: number, x2: number, y2: number, label: string, lx: number, ly: number) => (
    <g key={x1 + "," + y1 + "," + x2 + "," + y2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: K.red }} strokeWidth="2.5" markerEnd="url(#n14ch)" />
      <text x={lx} y={ly} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>{label}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 344" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Reduksjonskart for NP-komplette problemer i forelesning 14">
        <defs>
          <marker id="n14ch" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: K.red }} /></marker>
        </defs>
        {box(6, 20, "CIRCUIT-SAT", npc)}
        {box(132, 20, "SAT", npc)}
        {box(258, 20, "3-CNF-SAT", npc)}
        {box(132, 96, "SUBSET-SUM", npc)}
        {box(6, 96, "RYGGSEKK", nph)}
        {box(258, 96, "CLIQUE", npc)}
        {box(258, 172, "VERTEX-COVER", npc)}
        {box(258, 248, "HAM-CYCLE", npc)}
        {box(132, 248, "TSP", npc)}
        {box(258, 304, "LONG-PATH", nph)}
        {arrow(103, 38, 131, 38, "lys. 32–40", 117, 14)}
        {arrow(229, 38, 257, 38, "lys. 42–60", 243, 14)}
        {arrow(262, 57, 200, 95, "lys. 133–148", 176, 84)}
        {arrow(131, 114, 103, 114, "lys. 150", 117, 90)}
        {arrow(306, 57, 306, 95, "lys. 64–72", 332, 80)}
        {arrow(306, 133, 306, 171, "lys. 74–87", 332, 156)}
        {arrow(306, 209, 306, 247, "lys. 94–119", 332, 232)}
        {arrow(257, 266, 229, 266, "lys. 124–128", 243, 240)}
        {arrow(306, 285, 306, 303, "F13", 332, 298)}
      </svg>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Pilene går fra det kjente problemet til det nye. F13 er forelesning 13. Ryggsekk og LONG-PATH er også NP-komplette når de stilles som ja/nei-spørsmål.")}</figcaption>
      <VizLegend items={[[K.npc, "NP-komplett"], [K.nph, "pensum krever bare NP-hard (N4, N5)"]]} />
    </figure>
  );
}

// ---------- Hjelp: linjer som starter og slutter ved kanten av nodene ----------
// Linjer går ikke over bokstavene i nodene. Radien er den samme som nodene i figuren (r).
function N14Kant(p: Point, q: Point, r: number) {
  const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
  return { x1: p[0] + dx / d * r, y1: p[1] + dy / d * r, x2: q[0] - dx / d * r, y2: q[1] - dy / d * r };
}
