// Forelesning 5: simuleringer for gjennomgang av binære søketrær.
// INORDER-TREE-WALK følger lysark 46–52 (treet 4, 2, 1, 3, 6, 5, 7 og pseudokoden linje for linje).
// TREE-MINIMUM og TREE-SUCCESSOR (CLRS 12.2) bruker samme tre, så formen er den samme over alt.
// Samme ramme og markering som de øvrige simuleringene i forelesning 5 (Sim5).
import { useState, type ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim5 } from "./lec5-felles";
import { Circ, Mark } from "./lec5-figurer";
import { step5, type Step5, type StepInput } from "./lec5-steg";

// Treet fra lysark 46–52. Barn står i [venstre, høyre], og null er NIL.
const KIDS: Record<number, readonly [left: number | null, right: number | null]> = { 4: [2, 6], 2: [1, 3], 6: [5, 7], 1: [null, null], 3: [null, null], 5: [null, null], 7: [null, null] };
const ROOT = 4;
const PARENT: Record<number, number> = { 2: 4, 6: 4, 1: 2, 3: 2, 5: 6, 7: 6 };
const L = (x: number) => KIDS[x][0];
const R = (x: number) => KIDS[x][1];
// Plassering i et 700 × 280 koordinatsystem. Foreldre står midt over barna.
const POS: Record<number, readonly [x: number, y: number]> = { 4: [350, 48], 2: [180, 132], 6: [520, 132], 1: [96, 220], 3: [264, 220], 5: [436, 220], 7: [604, 220] };
const NODE = 46;

export const IW_CODE: CodeLine[] = [
  { hdr: true, t: "INORDER-TREE-WALK(x)" },
  { n: "1", ln: 1, t: "if x ≠ NIL", m: "Er det en node her? Hvis ikke, er det ingenting å skrive ut." },
  { n: "2", ln: 2, t: "  INORDER-TREE-WALK(x.left)", m: "Først alt i venstre deltre, rekursivt." },
  { n: "3", ln: 3, t: "  print x.key", m: "Så noden selv. Alle nøkler i venstre deltre er da skrevet ut." },
  { n: "4", ln: 4, t: "  INORDER-TREE-WALK(x.right)", m: "Til slutt alt i høyre deltre, rekursivt." }
];
export const TMIN_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-MINIMUM(x)" },
  { n: "1", ln: 1, t: "while x.left ≠ NIL", m: "Så lenge det finnes et venstre barn, er minste nøkkel lenger til venstre." },
  { n: "2", ln: 2, t: "  x = x.left", m: "Gå til venstre barn." },
  { n: "3", ln: 3, t: "return x", m: "Ingen venstre barn: x har minste nøkkel i deltreet." }
];
export const TSUC_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-SUCCESSOR(x)" },
  { n: "1", ln: 1, t: "if x.right ≠ NIL", m: "Har noden et høyre deltre?" },
  { n: "2", ln: 2, t: "  return TREE-MINIMUM(x.right)", m: "Da er etterfølgeren minste nøkkel i det deltreet." },
  { n: "3", ln: 3, t: "y = x.p", m: "Ellers: gå opp til forelderen." },
  { n: "4", ln: 4, t: "while y ≠ NIL and x == y.right", m: "Så lenge vi kommer fra et høyre barn, er forelderen ennå for liten." },
  { n: "5", ln: 5, t: "  x = y", m: "Gå ett steg opp." },
  { n: "6", ln: 6, t: "  y = y.p", m: "Forelderen til forelderen." },
  { n: "7", ln: 7, t: "return y", m: "Første forelder vi kommer fra et venstre barn til, eller NIL." }
];

// ---- Figur: treet, markørene x og y, og utskriften nederst ----
/** printed er nøklene som er skrevet ut, path er veien i treet, og result er noden som er svaret. */
type WalkView = { x: number | null; y?: number | null; printed?: readonly number[]; path: readonly number[]; result?: number | null; label?: string };
function TreeFig({ f }: { f: WalkView }) {
  const printed = f.printed ?? [];
  const nodes: ReactNode[] = [], edges: ReactNode[] = [], marks: ReactNode[] = [];
  const keys = Object.keys(POS).map(Number);
  keys.forEach(k => {
    const [px, py] = POS[k];
    [L(k), R(k)].forEach(c => {
      if (c === null) return;
      const [cx, cy] = POS[c];
      const on = f.path.includes(k) && f.path.includes(c);
      edges.push(<line key={"e" + k + "-" + c} x1={px} y1={py + NODE / 2} x2={cx} y2={cy - NODE / 2} stroke={on ? "var(--v-ptr)" : "#94a3b8"} strokeWidth={on ? 3.5 : 1.6} />);
    });
  });
  keys.forEach(k => {
    const [px, py] = POS[k];
    nodes.push(<Circ key={"n" + k} cx={px} cy={py} d={NODE} role={printed.includes(k) || f.result === k ? "ok" : "t"} text={String(k)} fs={19} />);
  });
  if (f.x !== null) {
    const [px, py] = POS[f.x];
    marks.push(<Mark key="mx" x={px - 34} y={py - NODE / 2 - 22} name="x" />);
  }
  if (f.y != null) {
    const [px, py] = POS[f.y];
    marks.push(<Mark key="my" x={px + 6} y={py - NODE / 2 - 22} name="y" />);
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 280 }}>
      <svg width={700} height={280} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{edges}</svg>
      {nodes}
      {marks}
      <div style={{ position: "absolute", left: 0, top: 254, width: 700, fontSize: 16, fontWeight: 600, color: "var(--fg)" }}>
        {f.label}
      </div>
    </div>
  );
}

// ---- INORDER-TREE-WALK: rekursjonen gjennom treet, steg for steg ----
function inorderSteps() {
  const out: Step5<WalkView>[] = [];
  const printed: number[] = [];
  const push = (o: StepInput<WalkView>) => out.push(step5(o));
  const figOf = (x: number | null, path: readonly number[] = []): WalkView => ({ x, printed: printed.slice(), path, label: "Utskrift: " + (printed.length ? printed.join(", ") : "ingenting ennå") });

  const walk = (x: number | null, stack: readonly number[]) => {
    if (x === null) {
      push({ line: "1", nxt: [], eq: `x ≠ NIL?   Nei, x er NIL`, txt: "Ingen node her. Vi går tilbake til forelderen uten å skrive ut noe.", cond: "Nei", vars: [["x", "NIL", "x"]], counters: [["Skrevet ut", printed.length]], fig: figOf(null, stack) });
      return;
    }
    push({ line: "1", nxt: [{ n: "2", c: "ja", tag: "sant → venstre" }], eq: `x ≠ NIL?   ${x} ≠ NIL`, txt: `Noden ${x} finnes, så vi behandler den.`, cond: "Ja", vars: [["x", x, "x"]], counters: [["Skrevet ut", printed.length]], fig: figOf(x, stack.concat([x])) });
    const l = L(x);
    push({ line: "2", eq: `INORDER-TREE-WALK(x.left)   x.left = ${l === null ? "NIL" : l}`, txt: l === null ? "Venstre barn er NIL, så det er ingenting å skrive ut til venstre." : `Først alt i venstre deltre under ${x}, og det starter i ${l}.`, vars: [["x", x, "x"]], counters: [["Skrevet ut", printed.length]], fig: figOf(x, stack.concat([x])) });
    walk(l, stack.concat([x]));
    printed.push(x);
    push({ line: "3", eq: `print x.key = ${x}`, txt: `Venstre side er ferdig, så nøkkelen ${x} skrives ut nå.`, vars: [["x", x, "x"]], counters: [["Skrevet ut", printed.length]], fig: figOf(x, stack.concat([x])) });
    const r = R(x);
    push({ line: "4", eq: `INORDER-TREE-WALK(x.right)   x.right = ${r === null ? "NIL" : r}`, txt: r === null ? `Høyre barn er NIL. Da er alt under ${x} skrevet ut.` : `Til slutt alt i høyre deltre under ${x}, og det starter i ${r}.`, vars: [["x", x, "x"]], counters: [["Skrevet ut", printed.length]], fig: figOf(x, stack.concat([x])) });
    walk(r, stack.concat([x]));
  };

  push({ line: null, eq: `INORDER-TREE-WALK(${ROOT})`, txt: "Vi starter i roten. Rekkefølgen er venstre deltre, noden, og så høyre deltre.", vars: [["x", ROOT, "x"]], counters: [["Skrevet ut", 0]], fig: figOf(ROOT) });
  walk(ROOT, []);
  push({ line: null, final: true, eq: `Utskrift: ⟨${printed.map(v => `{{ok:${v}}}`).join(", ")}⟩`, txt: "Nøklene kommer ut i sortert rekkefølge. Det kommer av at venstre barn alltid er mindre og høyre barn alltid er større.", vars: [], counters: [["Skrevet ut", printed.length]], fig: figOf(null) });
  return out;
}
const IW_STEPS = inorderSteps();

export function SimInorder() {
  return (
    <Sim5 key="iw" steps={IW_STEPS} code={IW_CODE} title="Inorder-Tree-Walk: skriv ut i sortert rekkefølge" codeTitle="INORDER-TREE-WALK(x)" figH={290}
      desc={{ x: "noden vi står på nå" }}
      renderFigure={fig => <TreeFig f={fig} />} />
  );
}

// ---- TREE-MINIMUM og TREE-SUCCESSOR ----
function minSteps() {
  const out: Step5<WalkView>[] = [];
  const push = (o: StepInput<WalkView>) => out.push(step5(o));
  let x = ROOT;
  const path = [ROOT];
  push({ line: null, eq: `TREE-MINIMUM(${ROOT})`, txt: "Vi starter i roten og går til venstre så lenge det finnes et venstre barn.", vars: [["x", x, "x"]], fig: { x, path: path.slice() } });
  for (;;) {
    const l = L(x);
    if (l === null) {
      push({ line: "1", nxt: [{ n: "3", c: "nei", tag: "nei → return" }], eq: `x.left ≠ NIL?   x.left = NIL`, txt: `${x} har ingen venstre barn. Den er minst i deltreet.`, cond: "Nei", vars: [["x", x, "x"]], fig: { x, path: path.slice(), result: x } });
      push({ line: "3", final: true, eq: `return {{ok:${x}}}`, txt: `Minste nøkkel er {{ok:${x}}}.`, vars: [["x", x, "x"], ["resultat", x, "ok"]], fig: { x, path: path.slice(), result: x, label: `Minste nøkkel: ${x}` } });
      break;
    }
    push({ line: "1", nxt: [{ n: "2", c: "ja", tag: "sant → gå til venstre" }], eq: `x.left ≠ NIL?   x.left = ${l}`, txt: `${x} har et venstre barn, ${l}. Det er mindre, så vi går dit.`, cond: "Ja", vars: [["x", x, "x"]], fig: { x, path: path.slice() } });
    x = l; path.push(x);
    push({ line: "2", eq: `x = x.left = ${x}`, txt: `Nå står vi på ${x}.`, vars: [["x", x, "x"]], fig: { x, path: path.slice() } });
  }
  return out;
}
function succSteps() {
  const out: Step5<WalkView>[] = [];
  const push = (o: StepInput<WalkView>) => out.push(step5(o));
  const x0 = 3;
  push({ line: null, eq: `TREE-SUCCESSOR(${x0})`, txt: `Vi vil finne nøkkelen som kommer rett etter ${x0} i sortert rekkefølge.`, vars: [["x", x0, "x"]], fig: { x: x0, path: [x0] } });
  push({ line: "1", nxt: [{ n: "3", c: "nei", tag: "nei → gå opp" }], eq: `x.right ≠ NIL?   x.right = NIL`, txt: `${x0} har ikke noe høyre deltre, så etterfølgeren er høyere oppe.`, cond: "Nei", vars: [["x", x0, "x"]], fig: { x: x0, path: [x0] } });
  let x = x0, y: number | null = PARENT[x];
  const path = [x0];
  push({ line: "3", eq: `y = x.p = ${y}`, txt: `Forelderen til ${x} er ${y}.`, vars: [["x", x, "x"], ["y", y, "y"]], fig: { x, y, path: [x0, PARENT[x0]] } });
  for (;;) {
    const right: number | null = y === null ? null : R(y), cont = y !== null && right === x;
    push({ line: "4", nxt: cont ? [{ n: "5", c: "ja", tag: "sant → gå opp" }] : [{ n: "7", c: "nei", tag: "nei → return" }], eq: `y ≠ NIL og x == y.right?   ${y} ≠ NIL og ${x} == ${right ?? "NIL"}`, txt: cont ? `${x} er høyre barn av ${y}, så ${y} er mindre enn ${x0}. Vi går ett steg opp.` : `${x} er venstre barn av ${y}, eller ${y} finnes ikke. ${y} er større enn ${x0}.`, cond: cont ? "Ja" : "Nei", vars: [["x", x, "x"], ["y", y, "y"]], fig: { x, y, path: path.slice() } });
    if (!cont || y === null) break;
    x = y; path.push(x);
    push({ line: "5", eq: `x = y = ${x}`, txt: `Nå står vi på ${x}.`, vars: [["x", x, "x"], ["y", y, "y"]], fig: { x, y, path: path.slice() } });
    y = PARENT[y] ?? null;
    push({ line: "6", eq: `y = y.p = ${y === null ? "NIL" : y}`, txt: y === null ? "Vi er i roten, og det finnes ingen forelder." : `Forelderen til ${x} er ${y}.`, vars: [["x", x, "x"], ["y", y, "y"]], fig: { x, y, path: path.slice() } });
  }
  push({ line: "7", final: true, eq: `return ${y === null ? "NIL" : `{{ok:${y}}}`}`, txt: y === null ? `{{x:${x0}}} er den største nøkkelen, så det finnes ingen etterfølger.` : `Etterfølgeren til {{x:${x0}}} er {{ok:${y}}}. Ingen nøkkel ligger mellom dem.`, vars: [["x", x0, "x"], ...(y === null ? [] : [["resultat", y, "ok"] as const])], fig: { x: null, y, path: path.slice(), result: y, label: y === null ? "Ingen etterfølger" : `Etterfølger av ${x0}: ${y}` } });
  return out;
}

const MS_VARIANTS = [
  { id: "min", label: "Tree-Minimum fra roten", steps: minSteps(), code: TMIN_CODE, title: "TREE-MINIMUM(x)" },
  { id: "suc", label: "Tree-Successor av 3", steps: succSteps(), code: TSUC_CODE, title: "TREE-SUCCESSOR(x)" }
];
export function SimTreeSucc({ example }: { example?: "min" | "suc" } = {}) {
  const [selected, setV] = useState("min");
  const v = example ?? selected;
  const cur = MS_VARIANTS.find(x => x.id === v) || MS_VARIANTS[0];
  const btn = (on: boolean) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 600 : 400, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      {!example && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
          {MS_VARIANTS.map(x => <button key={x.id} aria-pressed={x.id === v} onClick={() => setV(x.id)} style={btn(x.id === v)}>{x.label}</button>)}
        </div>
      )}
      <Sim5 key={cur.id} steps={cur.steps} code={cur.code} title={cur.label} codeTitle={cur.title} figH={290}
        desc={{ x: "noden vi står på nå", y: "forelderen til x" }}
        renderFigure={fig => <TreeFig f={fig} />} />
      {!example && (
        <LectureFold title="Eksempel: maksimum og forgjenger i samme tre">
          <p>Tree-Maximum fra roten følger høyre barn: 4 → 6 → 7. Node 7 har ikke høyre barn, så svaret er 7.</p>
          <p>Tree-Predecessor fra 5: node 5 har ikke noe venstre deltre. Gå opp fra 5 til 6 (fra venstre), og videre til 4 (fra høyre). Svaret er 4.</p>
        </LectureFold>
      )}
    </div>
  );
}
