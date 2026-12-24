// Forelesning 5: steg for binære søketrær. Rene funksjoner uten React.
// Pseudokoden er lysarkets: TREE-INSERT og ITERATIVE-TREE-SEARCH (CLRS 12.2–12.3, lysark s. 54–87).
// Figuren bruker samme plasser for alle noder: plassen en node har i det ferdige treet, endres ikke.
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { step5, type Step5, type StepInput, type Var5 } from "./lec5-steg";

export const TI_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-INSERT(T, z)" },
  { n: "1", ln: 1, t: "x = T.root", m: "x starter i roten og leter etter en ledig plass." },
  { n: "2", ln: 2, t: "y = NIL", m: "y skal bli forelderen til z. Starter uten forelder." },
  { n: "3", ln: 3, t: "while x ≠ NIL", m: "Så lenge vi ikke har funnet en ledig plass ..." },
  { n: "4", ln: 4, t: "  y = x", m: "Husk noden vi står på: den kan bli forelder." },
  { n: "5", ln: 5, t: "  if z.key < x.key", m: "Er z mindre enn x? Da ligger z i venstre deltre." },
  { n: "6", ln: 6, t: "    x = x.left", m: "Ja: gå til venstre." },
  { n: "7", ln: 7, t: "  else x = x.right", m: "Nei: gå til høyre." },
  { n: "8", ln: 8, t: "z.p = y", m: "x er nå NIL. Forelderen til z er y." },
  { n: "9", ln: 9, t: "if y == NIL", m: "Var treet tomt?" },
  { n: "10", ln: 10, t: "  T.root = z", m: "Ja: z blir roten." },
  { n: "11", ln: 11, t: "elseif z.key < y.key", m: "Ellers: er z venstre eller høyre barn av y?" },
  { n: "12", ln: 12, t: "  y.left = z", m: "Venstre barn." },
  { n: "13", ln: 13, t: "else y.right = z", m: "Høyre barn." }
];

export const TS_CODE: CodeLine[] = [
  { hdr: true, t: "ITERATIVE-TREE-SEARCH(x, k)" },
  { n: "1", ln: 1, t: "while x ≠ NIL and k ≠ x.key", m: "Så lenge vi ikke er ute av treet og ikke har funnet k." },
  { n: "2", ln: 2, t: "  if k < x.key", m: "Er k mindre enn noden vi står på?" },
  { n: "3", ln: 3, t: "    x = x.left", m: "Ja: alle mindre nøkler er i venstre deltre." },
  { n: "4", ln: 4, t: "  else x = x.right", m: "Nei: søk i høyre deltre." },
  { n: "5", ln: 5, t: "return x", m: "Returner noden med nøkkelen k, eller NIL hvis den ikke finnes." }
];

// Lager et tre fra nøklene i innsettingsrekkefølge. Gir plasser: x i [0, 1] (inorder) og dybde.
type Kid = { left: number | null; right: number | null };
/** pos er plassen i figuren: x fra 0 til 1, og d er dybden. h er høyden på treet. */
export type Shape = { t: Record<string, Kid>; root: number; order: number[]; pos: Record<number, { x: number; d: number }>; h: number; keys: readonly number[] };
export function shapeOf(keys: readonly number[]): Shape {
  const t: Record<string, Kid> = {}, root = keys[0];
  keys.forEach(z => {
    t["n" + z] = { left: null, right: null };
    if (z === root) return;
    let x = root;
    for (;;) {
      const side = z < x ? "left" : "right", next = t["n" + x][side];
      if (next === null) { t["n" + x][side] = z; break; }
      x = next;
    }
  });
  const order: number[] = [], depth: Record<number, number> = {};
  const walk = (k: number | null, d: number) => { if (k === null) return; walk(t["n" + k].left, d + 1); order.push(k); depth[k] = d; walk(t["n" + k].right, d + 1); };
  walk(root, 0);
  // Plassering: løvene står i inorder-rekkefølge med jevn avstand, og en node sentreres over barna sine.
  // Det gir et oversiktlig tre der hver forelder står midt over barna, og rekkefølgen fra venstre til høyre er sortert.
  const raw: Record<number, number> = {};
  let slot = 0;
  const place = (k: number | null): number | null => {
    if (k === null) return null;
    const n = t["n" + k];
    const l = place(n.left), r = place(n.right);
    if (l === null && r === null) { raw[k] = slot++; return raw[k]; }
    if (l !== null && r !== null) raw[k] = (l + r) / 2;
    else raw[k] = l ?? r ?? 0;
    return raw[k];
  };
  place(root);
  const xs = Object.values(raw);
  const lo = Math.min(...xs), hi = Math.max(...xs);
  const pos: Shape["pos"] = {};
  order.forEach(k => { pos[k] = { x: hi > lo ? 0.1 + 0.8 * (raw[k] - lo) / (hi - lo) : 0.5, d: depth[k] }; });
  const h = Math.max(...Object.values(depth));
  return { t, root, order, pos, h, keys };
}

// ---- Innsetting av ⟨5, 3, 8, 1, 4⟩ ----
export const BST_KEYS = [5, 3, 8, 1, 4];
export const BST_SHAPE = shapeOf(BST_KEYS);

/** present er nodene som er satt inn, input er nøklene øverst, og path er søkeveien. */
export type BstView = {
  present: ReadonlySet<number>; input: readonly number[]; inputIdx: number; path: readonly number[];
  x: number | null; y: number | null; z: number | null; found: number | null; k: number | null; done?: boolean;
};
export function bstInsertSteps(keys: readonly number[]) {
  const out: Step5<BstView>[] = [], present = new Set<number>();
  // P er treet slik det er akkurat nå (bare noder som er satt inn). Søkeveien følger P, ikke det ferdige treet.
  const P: Record<string, Kid> = {};
  const N = (v: number | null) => (v === null ? "NIL" : String(v));
  let root: number | null = null, cur = -1;
  const add = (o: Omit<StepInput<BstView>, "fig">, f: Partial<BstView> = {}) => {
    out.push(step5({ ...o, fig: { present: new Set(present), inputIdx: cur, input: keys, path: [], x: null, y: null, z: null, found: null, k: null, ...f } }));
  };
  add({ eq: `T.root = ${N(root)}`, txt: `Vi setter inn ⟨${keys.join(", ")}⟩ én etter én. Hver nøkkel går nedover fra roten, og blir et nytt blad da den settes inn.`, vars: [] });
  keys.forEach((z, idx) => {
    cur = idx;
    let x = root, y: number | null = null;
    const path: number[] = [];
    const vars = (): Var5[] => [["z", z], ["x", x === null ? "NIL" : x], ["y", y === null ? "NIL" : y]];
    const f = () => ({ z, x, y, path: [...path] });
    // Linje 1–2: x starter i roten, y har ingen forelder ennå.
    add({ line: ["1", "2"], eq: `[[x:x]] = T.root = ${N(root)},   [[y:y]] = NIL`,
      txt: root === null ? `Treet er tomt, så [[x:x]] er NIL, og løkken hopper vi over.` : `Vi starter i roten, {{x:${root}}}. Den har ingen forelder ennå.`, vars: vars() }, f());
    while (x !== null) {
      path.push(x);
      // Linje 3–4: så lenge x ≠ NIL husker vi x i y.
      y = x;
      add({ line: ["3", "4"], eq: `[[x:x]] ≠ NIL?   Ja.   [[y:y]] = [[x:x]] = ${y}`, cond: "Ja",
        txt: `{{y:${y}}} er noden vi står på nå, og den kan bli forelder til {{z:${z}}}.`, vars: vars() }, f());
      // Linje 5–7: z mindre enn x går til venstre, ellers til høyre.
      const goLeft: boolean = z < x;
      const old: number = x;
      x = goLeft ? P["n" + x].left : P["n" + x].right;
      add({ line: goLeft ? ["5", "6"] : ["5", "7"], eq: `{{z:${z}}} = ${z} < [[x:x]] = ${old}?   ${goLeft ? "Ja" : "Nei"}`, cond: goLeft ? "Ja" : "Nei",
        txt: (goLeft ? `Vi går til venstre: [[x:x]] = ` : `Vi går til høyre: [[x:x]] = `) + (x === null ? `NIL. Det finnes ingen node der, så vi slutter å lete.` : `{{x:${x}}}.`), vars: vars() }, { z, x: old, y, path: [...path] });
    }
    // Linje 3 (x = NIL), 8–9: forelderen til z er y, og vi sjekker om treet var tomt.
    add({ line: ["3", "8", "9"], eq: `[[x:x]] ≠ NIL?   Nei.   {{z:${z}}}.p = [[y:y]] = ${N(y)}`, cond: "Nei",
      txt: y === null ? `Treet er tomt, så {{z:${z}}} får ingen forelder.` : `{{z:${z}}} får forelder {{y:${y}}}.`, vars: vars() }, { z, x: null, y, path: [...path] });
    P["n" + z] = { left: null, right: null };
    if (y === null) {
      root = z;
      present.add(z);
      // Linje 10: z blir roten.
      add({ line: ["10"], eq: `T.root = {{z:${z}}}`, txt: `{{z:${z}}} blir roten, fordi treet var tomt.`, vars: vars() }, { z, x: null, y: null, path: [] });
    } else {
      // Linje 11–13: venstre eller høyre barn av y.
      const left = z < y;
      if (left) P["n" + y].left = z; else P["n" + y].right = z;
      present.add(z);
      add({ line: left ? ["11", "12"] : ["11", "13"], eq: `{{z:${z}}} = ${z} < [[y:y]] = ${y}?   ${left ? "Ja" : "Nei"}`, cond: left ? "Ja" : "Nei",
        txt: left ? `{{z:${z}}} blir venstre barn av {{y:${y}}}: ${y}.left = ${z}.` : `{{z:${z}}} blir høyre barn av {{y:${y}}}: ${y}.right = ${z}.`, vars: vars() }, { z: null, x: null, y, path: [] });
    }
  });
  cur = keys.length;
  // Sluttsteget: hele treet er grønt, og nøklene leses i sortert rekkefølge.
  add({ line: null, final: true, eq: "Innsettingen er ferdig", txt: `Alle ${keys.length} nøkler er satt inn i et binært søketre. Hver nøkkel var et blad da den kom inn, men senere nøkler kan gjøre den til en indre node. Hele treet er grønt.`, vars: [] }, { done: true });
  return out;
}
export const BSTI_STEPS = bstInsertSteps(BST_KEYS);

// ---- Søk i treet ⟨5, 3, 8, 1, 4⟩: én treff (4) og én bom (6) ----
export function bstSearchSteps(k: number) {
  const SH = BST_SHAPE, out: Step5<BstView>[] = [];
  let x: number | null = SH.root;
  const path: number[] = [];
  const vars = (): Var5[] => [["k", k], ["x", x === null ? "NIL" : x]];
  const add = (o: Omit<StepInput<BstView>, "fig">, found: number | null = null) => out.push(step5({
    ...o, fig: { present: new Set(SH.keys), inputIdx: -1, input: [], path: [...path], x, y: null, z: null, found, k }
  }));
  add({ line: ["1"], eq: `[[x:x]] = T.root = ${x}`, txt: `Vi leter etter [[k:k]] = ${k}. Vi starter i roten, {{x:${x}}}.`, vars: vars() });
  while (x !== null && k !== x) {
    path.push(x);
    add({ line: "1", eq: `[[x:x]] ≠ NIL og [[k:k]] ≠ [[x:x]].key?   Ja`, cond: "Ja", txt: `{{x:${x}}} er ikke {{k:${k}}}, så vi må velge en retning.`, vars: vars() });
    const goLeft: boolean = k < x;
    add({ line: "2", eq: `[[k:k]] = ${k} < [[x:x]] = ${x}?   ${goLeft ? "Ja" : "Nei"}`, cond: goLeft ? "Ja" : "Nei",
      txt: goLeft ? `{{k:${k}}} er mindre enn {{x:${x}}}, så et eventuelt treff ligger til venstre.` : `{{k:${k}}} er større enn {{x:${x}}}, så et eventuelt treff ligger til høyre.`, vars: vars() });
    x = goLeft ? SH.t["n" + x].left : SH.t["n" + x].right;
    add({ line: goLeft ? "3" : "4", eq: `[[x:x]] = ${x === null ? "NIL" : x}`, txt: x === null ? `Vi er ute av treet, så [[k:k]] finnes ikke.` : `Vi går til {{x:${x}}}.`, vars: vars() });
  }
  if (x !== null) path.push(x);
  // Sluttsteget skiller søkenøkkelen k (fuchsia), pekeren x og resultatet (grønt).
  const res = x === null ? "NIL" : x;
  add({ line: "5", final: true, eq: x === null ? "return NIL" : `return {{ok:${x}}}`, cond: x === null ? "" : "Funnet",
    txt: x === null ? `{{k:${k}}} finnes ikke i treet. Søket endte i NIL.` : `Søkenøkkelen {{k:${k}}} finnes i noden {{ok:${x}}}. Søket returnerer den.`,
    vars: [["k", k], ["x", res], ...(x === null ? [] : [["resultat", x, "ok"] as const])] }, x);
  return out;
}
export const BSTS_HIT_STEPS = bstSearchSteps(4);
export const BSTS_MISS_STEPS = bstSearchSteps(6);

// Høydesammenligning: samme 5 nøkler, to innsettingsrekkefølger.
export const HT_SORTED = shapeOf([1, 2, 3, 4, 5]);
export const HT_BALANCED = shapeOf([3, 1, 4, 2, 5]);
