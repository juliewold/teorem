// Quicksort og Randomized-Quicksort (forelesning 3).
// Pseudokoden er den offisielle fra lysarkene (forelesn03_kort.pdf, s. 164–170 og 196–197) og CLRS 4. utg.
// (QUICKSORT og PARTITION s. 183–184, RANDOMIZED-PARTITION og RANDOMIZED-QUICKSORT s. 192).
// Treet: inputrad øverst (det opprinnelige arrayet), partisjonsrad under, og hver delarray-partisjon
// under sin forelder. Delarrayene vises som egne partisjonsrader, slik at det ikke finnes duplikate rader.
// Resultatraden står nederst. Tidligere rader dempes når de ikke er aktive.
// Fargeregel: én rolle, én farge. i blå, j oransje, x rosa (pivot), > x fiolett, ferdig grønn,
// ikke undersøkt grå stiplet. Samme farge brukes i tallboksene, buepilene, variabelpanelet og forklaringen.
import { Fragment, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PART_CODE, QS_CODE, RQ_CODE } from "../shared/felles-simuleringer-clrs";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

const A0 = [5, 2, 4, 3];
const W = 440;
// ROWH må være minst 140: foreldrens båndramme går ca. 94 px ned, og markørene på neste nivå starter 42 px over raden.
const ROWH = 140;
const TOP = 40;
const CELL = 56;
const CSP = 76;
// Tilfeldige indekser for Randomized-Quicksort, i den rekkefølgen RANDOM kalles.
// 3: pivot 4 byttes med A[r] og deler [2, 3 | 4 | 5]. 1: pivot 2 byttes med A[r] i [2, 3].
const RANDOM_PICKS = [3, 1];

// Én farge per rolle. Samme verdi i figur, forklaring og variabelpanel.
type Role = "i" | "j" | "x" | "big" | "done" | "n";
type Band = "small" | "big" | "unex";
type Bands = Partial<Record<Band, [from: number, to: number] | null>>;
/** One row in the tree: the input, a subarray that is partitioned, or the result. */
type TreeNode = { id: string; kind: "in" | "part" | "res"; parent: string | null; row: number; cx: number; start: number; len: number; cells: { v: number; role: Role | null }[]; bands: Bands };
type Mark = { node: string; idx: number; key: string };
type Arc = { node: string; a: number; b: number; label: string; key: string; lvl: number };
type Variable = [name: string, value: number | string, colour: string, tag?: string];
type Step = {
  nodes: Record<string, TreeNode>; focus: string | null; active: string[]; kids: string[]; marks: Mark[]; vars: Variable[]; arcs: Arc[];
  lines: string[]; eq: string; txt: string; counters: [string, number][];
};

const ROLE: Record<string, string> = {
  i: "var(--v-i)",
  j: "var(--v-j)",
  x: "var(--v-n)",
  p: "var(--v-p)",
  q: "var(--v-q)",
  r: "var(--v-r)",
  big: "var(--v-key)",
  done: "var(--green)",
  n: "var(--muted)"
};
const SOFT: Record<string, string> = {
  i: "rgba(37,99,235,0.16)",
  j: "rgba(234,88,12,0.18)",
  x: "rgba(219,39,119,0.16)",
  big: "rgba(124,58,237,0.13)",
  done: "rgba(22,163,74,0.20)",
  n: "transparent"
};
const BAND: Record<Band, { bg: string; border: string; label: string; dash: boolean }> = {
  small: { bg: "rgba(37,99,235,0.07)", border: ROLE.i, label: "≤ x", dash: false },
  big: { bg: "rgba(124,58,237,0.07)", border: ROLE.big, label: "> x", dash: false },
  unex: { bg: "transparent", border: ROLE.n, label: "ikke sett", dash: true }
};

// Generatoren. mode = "qs" eller "rq".
function qsSteps(mode: "qs" | "rq" | "partition" | "randomized-partition", input = A0, picks = RANDOM_PICKS): Step[] {
  const N = input.length;
  const rq = mode === "rq";
  const out: Step[] = [];
  const nodes: Record<string, TreeNode> = {};
  const arr = input.slice();
  let cmp = 0, swaps = 0, pickNo = 0;
  let focus: string | null = null, kids: string[] = [], marks: Mark[] = [], vars: Variable[] = [], arcs: Arc[] = [];

  const snap = (o: Partial<Step>) => {
    const active = focus ? [focus, nodes[focus]?.parent, ...kids].filter(id => id != null) : [];
    out.push({
      nodes: structuredClone(nodes), focus, active, kids: kids.slice(), marks: marks.slice(), vars: vars.slice(),
      arcs: structuredClone(arcs), lines: [], eq: "", txt: "",
      counters: [["Sammenligninger", cmp], ["Bytt", swaps]], ...o,
    });
  };

  // Inputraden for hele arrayet (kind "in") og partisjonsrader for delarrayene (kind "part").
  const addInput = (id: string, start: number, len: number) => {
    nodes[id] = { id, kind: "in", parent: null, row: 0, cx: W / 2, start, len,
      cells: arr.slice(start - 1, start - 1 + len).map(v => ({ v, role: null })), bands: {} };
  };
  const addPart = (id: string, parentId: string, start: number, len: number, side: "L" | "R" | null) => {
    const parent = nodes[parentId];
    const row = parent.row + 1;
    // Rotens partisjon ligger rett under inputen. Delarrayene ligger til venstre og høyre under forelderen.
    const cx = parent.kind === "in" ? parent.cx : parent.cx + (side === "L" ? -1 : 1) * (W / Math.pow(2, row));
    nodes[id] = { id, kind: "part", parent: parentId, row, cx, start, len,
      cells: arr.slice(start - 1, start - 1 + len).map(v => ({ v, role: null })), bands: {} };
  };

  const rel = (id: string, abs: number) => abs - nodes[id].start;
  // Roller settes per absolutt indeks. Verdiene hentes alltid fra det gjeldende arrayet.
  const paint = (id: string, roles: Record<number, Role>) => {
    const nd = nodes[id];
    nd.cells.forEach((c, t) => { c.v = arr[nd.start - 1 + t]; c.role = roles[nd.start + t] || null; });
  };
  const setMarks = (id: string, list: [key: string, abs: number][]) => { marks = list.map(([key, abs]) => ({ node: id, idx: rel(id, abs), key })); };
  // En bytte-pil: verdien fra a går til b. lvl er høyden under cellene.
  const mkArc = (node: string, a: number, b: number, label: number, key: string): Arc => ({ node, a, b, label: String(label), key, lvl: a < b ? 8 : 25 });

  function partition(pid: string, p: number, r: number, firstLines: string[]) {
    const nd = nodes[pid];
    const x = arr[r - 1];
    let i = p - 1;
    focus = pid; kids = []; arcs = [];
    paint(pid, { [r]: "x" });
    nd.bands = { unex: [p, r - 1] };
    setMarks(pid, [["x", r], ["i", i]]);
    vars = [["p", p, ROLE.p], ["r", r, ROLE.r], ["x", x, ROLE.x], ["i", i, ROLE.i]];
    snap({
      lines: firstLines,
      eq: `[[x:x]] = A[[[r:r]]] = [[bx:${x}]]`,
      txt: `Pivot er siste element. [[i:i]] = [[p:p]] − 1 = [[ii:${i}]], så ingen elementer er ≤ [[x:x]] ennå.`
    });

    for (let j = p; j <= r - 1; j++) {
      const aj = arr[j - 1];
      const le = aj <= x;
      cmp++;
      paint(pid, i >= p ? { [r]: "x", [i]: "i", [j]: "j" } : { [r]: "x", [j]: "j" });
      nd.bands = {
        small: i >= p ? [p, i] : null,
        big: i + 1 <= j - 1 ? [i + 1, j - 1] : null,
        unex: [j, r - 1]
      };
      setMarks(pid, [["x", r], ["i", i], ["j", j]]);
      vars = [["p", p, ROLE.p], ["r", r, ROLE.r], ["x", x, ROLE.x], ["i", i, ROLE.i], ["j", j, ROLE.j]];
      snap({
        lines: ["P3", "P4"],
        eq: `A[[[j:j]]] = [[bj:${aj}]] ≤ [[bx:${x}]]?   ${le ? "Ja" : "Nei"}`,
        txt: le
          ? `[[bj:${aj}]] er ≤ [[x:x]], og hører til den lille delen.`
          : `[[bj:${aj}]] er større enn [[x:x]], og blir i den store delen.`
      });
      if (!le) continue;

      i++;
      if (i === j) {
        paint(pid, { [r]: "x", [i]: "i" });
        nd.bands = { small: [p, i], big: null, unex: j + 1 <= r - 1 ? [j + 1, r - 1] : null };
        setMarks(pid, [["x", r], ["i", i], ["j", j]]);
        vars = [["p", p, ROLE.p], ["r", r, ROLE.r], ["x", x, ROLE.x], ["i", i, ROLE.i], ["j", j, ROLE.j]];
        snap({
          lines: ["P5"],
          eq: `[[i:i]] = [[i:i]] + 1 = [[ii:${i}]] = [[j:j]]`,
          txt: `[[i:i]] og [[j:j]] er på samme plass. Ingen bytt.`
        });
        continue;
      }

      // Bytt: elementet på i er > x, og elementet på j er ≤ x. Pilene har fargen til rollen cellen har før bytten.
      const vi = arr[i - 1], vj = aj;
      paint(pid, { [r]: "x", [i]: "i", [j]: "j" });
      nd.bands = {
        small: i - 1 >= p ? [p, i - 1] : null,
        big: [i, j - 1],
        unex: [j, r - 1]
      };
      arcs = [mkArc(pid, i, j, vi, "i"), mkArc(pid, j, i, vj, "j")];
      setMarks(pid, [["x", r], ["i", i], ["j", j]]);
      vars = [["p", p, ROLE.p], ["r", r, ROLE.r], ["x", x, ROLE.x], ["i", i, ROLE.i], ["j", j, ROLE.j]];
      snap({
        lines: ["P5", "P6"],
        eq: `Før bytt: A[[[ii:${i}]]] og A[[[ij:${j}]]]`,
        txt: `[[bi:${vi}]] er > [[x:x]], og flyttes til plass [[ij:${j}]]. [[bj:${vj}]] er ≤ [[x:x]], og flyttes til plass [[ii:${i}]].`
      });
      arr[i - 1] = vj; arr[j - 1] = vi; swaps++;
      arcs = [];
      paint(pid, { [r]: "x", [i]: "i" });
      nd.bands = {
        small: [p, i],
        big: [i + 1, j],
        unex: j + 1 <= r - 1 ? [j + 1, r - 1] : null
      };
      setMarks(pid, [["x", r], ["i", i], ["j", j]]);
      snap({
        lines: ["P6"],
        eq: `Etter bytt: A[[[ii:${i}]]] og A[[[ij:${j}]]]`,
        txt: `[[bi:${vj}]] står nå i den lille delen. [[bb:${vi}]] står på plass [[ij:${j}]], i den store delen.`
      });
    }

    // Pivot skal stå mellom de små og de store.
    const q = i + 1;
    paint(pid, { [r]: "x" });
    nd.bands = {
      small: i >= p ? [p, i] : null,
      big: q <= r - 1 ? [q, r - 1] : null,
      unex: null
    };
    setMarks(pid, [["x", r]]);
    vars = [["p", p, ROLE.p], ["q", q, ROLE.q], ["r", r, ROLE.r], ["x", x, ROLE.x]];
    if (q !== r) {
      const vq = arr[q - 1];
      arcs = [mkArc(pid, q, r, vq, "big"), mkArc(pid, r, q, x, "x")];
      snap({
        lines: ["P7"],
        eq: `Før bytt: A[[[iq:${q}]]] og A[[[r:r]]]`,
        txt: `Pivot [[bx:${x}]] flyttes til plass [[iq:${q}]]. [[bb:${vq}]] flyttes bakerst.`
      });
      arr[q - 1] = x; arr[r - 1] = vq; swaps++;
      arcs = [];
    }
    paint(pid, { [q]: "done" });
    nd.bands = {
      small: q - 1 >= p ? [p, q - 1] : null,
      big: q + 1 <= r ? [q + 1, r] : null,
      unex: null
    };
    setMarks(pid, [["q", q]]);
    vars = [["p", p, ROLE.p], ["q", q, ROLE.q], ["r", r, ROLE.r]];
    snap({
      lines: ["P8"],
      eq: `Pivot [[bg:${x}]] står på plass [[iq:${q}]]`,
      txt: q !== r
        ? `Alt til venstre er ≤ x, og alt til høyre er > x.`
        : `Pivot står allerede på sin plass. Ingen bytt.`
    });
    return q;
  }

  // Randomized: en tilfeldig indeks velges, og elementet byttes med A[r] før PARTITION.
  function randomPivot(pid: string, p: number, r: number) {
    const pick = picks[pickNo++];
    const nd = nodes[pid];
    focus = pid; kids = []; arcs = [];
    paint(pid, { [pick]: "i" });
    nd.bands = {};
    setMarks(pid, [["i", pick]]);
    vars = [["p", p, ROLE.p], ["r", r, ROLE.r], ["i", pick, ROLE.i]];
    snap({
      lines: ["R2", "RP1"],
      eq: `[[i:i]] = Random([[p:p]], [[r:r]]) = [[ii:${pick}]]`,
      txt: `Tilfeldig indeks mellom [[ip:${p}]] og [[ir:${r}]]. Elementet der blir pivot.`
    });
    if (pick !== r) {
      const vp = arr[pick - 1], vr = arr[r - 1];
      arcs = [mkArc(pid, pick, r, vp, "x"), mkArc(pid, r, pick, vr, "n")];
      snap({
        lines: ["RP2"],
        eq: `Før bytt: exchange A[[[r:r]]] and A[[[i:i]]]`,
        txt: `[[bx:${vp}]] flyttes bakerst og blir pivot. [[bn:${vr}]] flyttes til plass [[ii:${pick}]].`
      });
      arr[pick - 1] = vr; arr[r - 1] = vp; swaps++;
      arcs = [];
      paint(pid, { [r]: "x" });
      snap({
        lines: ["RP3"],
        eq: `Etter bytt: pivot [[bx:${vp}]] er bakerst`,
        txt: `Nå partisjoneres delarrayet med pivot bakerst, som i Quicksort.`
      });
    } else {
      paint(pid, { [r]: "x" });
      snap({
        lines: ["RP2"],
        eq: `[[i:i]] = [[r:r]]`,
        txt: `Pivot [[bx:${arr[r - 1]}]] står allerede bakerst. Ingen bytt.`
      });
    }
  }

  // pid er partisjonsraden for delarrayet p..r. Den er allerede lagt til med uendrede verdier.
  function sortCall(pid: string, p: number, r: number) {
    const len = r - p + 1;
    if (len <= 1) return;
    focus = pid; kids = []; arcs = []; marks = [];
    vars = [["p", p, ROLE.p], ["r", r, ROLE.r]];
    snap({
      lines: [rq ? "R1" : "QS1"],
      eq: `[[p:p]] < [[r:r]]?   [[ip:${p}]] < [[ir:${r}]]  Ja`,
      txt: `Delarrayet har ${len} elementer. Vi partisjonerer det.`
    });
    let q;
    if (rq) {
      randomPivot(pid, p, r);
      q = partition(pid, p, r, ["RP3", "P1", "P2"]);
    } else {
      q = partition(pid, p, r, ["QS2", "P1", "P2"]);
    }
    const lenL = q - p, lenR = r - q;
    if (lenL >= 2) addPart(pid + "L", pid, p, lenL, "L");
    if (lenR >= 2) addPart(pid + "R", pid, q + 1, lenR, "R");
    focus = pid; marks = []; arcs = [];
    kids = [];
    if (lenL >= 2) kids.push(pid + "L");
    if (lenR >= 2) kids.push(pid + "R");
    vars = [["q", q, ROLE.q]];
    if (lenL >= 1) vars.push(["p", p, ROLE.p, "venstre"], ["r", q - 1, ROLE.r, "venstre"]);
    if (lenR >= 1) vars.push(["p", q + 1, ROLE.p, "høyre"], ["r", r, ROLE.r, "høyre"]);
    snap({
      lines: rq ? ["R3", "R4"] : ["QS3", "QS4"],
      eq: `[[q:q]] = [[iq:${q}]]`,
      txt: `${lenL >= 2 ? `Venstre del, plass ${p} til ${q - 1}, sorteres under.` : lenL === 1 ? `Venstre: [[bg:${arr[p - 1]}]] er ferdig.` : "Venstre del er tom."} ${lenR >= 2 ? `Høyre del, plass ${q + 1} til ${r}, sorteres under.` : lenR === 1 ? `Høyre: [[bg:${arr[r - 1]}]] er ferdig.` : "Høyre del er tom."}`
    });
    kids = [];
    if (lenL >= 2) sortCall(pid + "L", p, q - 1);
    if (lenR >= 2) sortCall(pid + "R", q + 1, r);
  }

  addInput("in0", 1, N);
  if (mode === "randomized-partition") {
    addPart("in0P", "in0", 1, N, null);
    randomPivot("in0P", 1, N);
    partition("in0P", 1, N, ["RP3", "P1", "P2"]);
    return out;
  }
  focus = null; kids = []; marks = []; vars = []; arcs = [];
  snap({
    lines: [],
    eq: `${rq ? "Randomized-Quicksort" : "Quicksort"} på [${input.join(", ")}]`,
    txt: rq
      ? "Pivot velges tilfeldig og flyttes bakerst. Partisjonen kjøres deretter som i Quicksort."
      : "Pivot er siste element. Vi deler i små og store, og sorterer hver del."
  });
  addPart("in0P", "in0", 1, N, null);
  if (mode === "partition") {
    partition("in0P", 1, N, ["P1", "P2"]);
    return out.slice(1);
  }
  sortCall("in0P", 1, N);
  const maxRow = Math.max(...Object.values(nodes).map(n => n.row));
  nodes.res = {
    id: "res", kind: "res", parent: null, row: maxRow + 1, cx: W / 2, start: 1, len: N,
    cells: arr.map(v => ({ v, role: "done" })), bands: {}
  };
  focus = null; kids = []; marks = []; vars = []; arcs = [];
  snap({ lines: [], eq: "Sortert resultat", txt: `A = [[bg:${arr.join("]] [[bg:")}]]` });
  return out;
}

const QS_STEPS = qsSteps("qs");
const RQ_STEPS = qsSteps("rq");

function cellStyle(role: Role | null): CSSProperties {
  const base: CSSProperties = {
    position: "absolute", width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 20,
    background: "var(--surface)", border: "2px solid var(--line)", color: "var(--fg)"
  };
  if (role === "i") return { ...base, border: `3px solid ${ROLE.i}`, background: SOFT.i, color: ROLE.i };
  if (role === "j") return { ...base, border: `3px solid ${ROLE.j}`, background: SOFT.j, color: ROLE.j };
  if (role === "x") return { ...base, border: `3px solid ${ROLE.x}`, background: SOFT.x, color: ROLE.x };
  if (role === "done") return { ...base, border: `3px solid ${ROLE.done}`, background: SOFT.done, color: ROLE.done };
  return base;
}

const BOXTOK: Record<string, string> = { bi: ROLE.i, bj: ROLE.j, bx: ROLE.x, bb: ROLE.big, bg: ROLE.done, bn: ROLE.n };
const BOXBG: Record<string, string> = { bi: SOFT.i, bj: SOFT.j, bx: SOFT.x, bb: SOFT.big, bg: SOFT.done, bn: "transparent" };
// Den gule boksen har lys bakgrunn i begge moduser. Variablene får mørke varianter her, slik at kontrasten er minst 4,5:1.
const QS_YELLOW = { "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e", "--v-i": "#1d4ed8", "--v-j": "#c2410c", "--v-n": "#be185d", "--v-p": "#92400e", "--v-q": "#0e7490", "--v-r": "#15803d", "--v-key": "#7c3aed", "--green": "#15803d", "--green-soft": "#dcfce7" } as CSSProperties;
// Variabelnavn i teksten får samme farge som rollen i figuren, for eksempel [[x:x]] eller [[j:j]].
const VAR_TXT: Record<string, string> = { p: ROLE.p, q: ROLE.q, r: ROLE.r, i: ROLE.i, j: ROLE.j, x: ROLE.x };

// Rik tekst for den gule boksen. Samme tallboks og samme farge som i figuren.
function qsRich(s: string): ReactNode {
  return s.split(/(\[\[[a-zA-Z]+:[^\]]*\]\])/g).map((t, k) => {
    const m = t.match(/^\[\[([a-zA-Z]+):([^\]]*)\]\]$/);
    if (!m) return <Fragment key={k}>{t}</Fragment>;
    const kind = m[1], val = m[2];
    if (/^i[a-z]$/.test(kind)) {
      const L = kind[1];
      const c = ROLE[L] || ROLE.n;
      return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 26, height: 22, padding: "0 8px", margin: "0 2px", borderRadius: 999, border: `2px solid ${c}`, background: SOFT[L] || "transparent", color: c, fontWeight: 600, fontSize: 14, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
    }
    if (BOXTOK[kind]) {
      const c = BOXTOK[kind];
      return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 28, height: 28, padding: "0 6px", margin: "0 2px", borderRadius: 6, border: `2px solid ${c}`, background: BOXBG[kind], color: c, fontWeight: 600, fontSize: 15, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
    }
    if (VAR_TXT[kind]) return <span key={k} style={{ color: VAR_TXT[kind], fontWeight: 600 }}>{val}</span>;
    return <span key={k}>{val}</span>;
  });
}

/** How wide the tree is in its widest step, with frames and markers. A row can be wider than W, and the scale must be the same in every step. */
function treeWidth(steps: Step[]): number {
  const half = steps.flatMap(({ nodes, marks }) => Object.values(nodes).map(({ id, cx, len }) => {
    const row = ((len - 1) * CSP + CELL) / 2 + 8;
    const leftMarker = marks.some(({ node, idx }) => node === id && idx < 0) ? 28 : 0;
    return Math.abs(cx - W / 2) + row + leftMarker;
  }));
  return Math.max(W, 2 * Math.max(...half));
}

// Tegningen. data-chk merker elementer som testes for overlapp og kutting.
function QsTree({ st, width }: { st: Step; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setS(Math.min(1, Math.max(0.4, el.clientWidth / width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  const nodes = st.nodes;
  const list = Object.values(nodes);
  const maxRow = list.length ? Math.max(...list.map(n => n.row)) : 0;
  const H = TOP + maxRow * ROWH + CELL + 84;
  const cellX = (node: TreeNode, idx: number) => node.cx + (idx - (node.len - 1) / 2) * CSP;
  const cellY = (node: TreeNode) => TOP + node.row * ROWH;
  // Aktive rader er sterke. Tidligere rader dempes. Når ingen rad er aktiv, står resultatet sterkt og resten dempet.
  const opOf = (node: TreeNode) => {
    if (st.active.length === 0) return node.kind === "res" || list.length === 1 ? 1 : 0.55;
    return st.active.indexOf(node.id) >= 0 ? 1 : 0.42;
  };

  const arcEls = st.arcs.map((a, k) => {
    const node = nodes[a.node];
    if (!node) return null;
    const cb = cellY(node) + CELL + 40;
    const sg = a.a < a.b ? -1 : 1;
    const sx = cellX(node, a.a - node.start) + sg * 6;
    const ex = cellX(node, a.b - node.start) + sg * 6;
    const ly = cb + a.lvl;
    // Labelen står på sin egen side av midtpunktet, slik at to bytte-labels mellom naboceller ikke overlapper.
    const mx = (sx + ex) / 2 + (sg < 0 ? -15 : 15);
    const col = ROLE[a.key];
    return (
      <g key={"arc" + k}>
        <path data-chk="arcpath" d={`M ${sx} ${cb} V ${ly} H ${ex} V ${cb + 4}`} fill="none" style={{ stroke: col }} strokeWidth="2.5" markerEnd={`url(#qs-m-${a.key})`} />
        <rect data-chk="arclabel" x={mx - 11} y={ly - 8} width="22" height="16" rx="3" style={{ fill: "var(--surface)", stroke: col }} strokeWidth="2" />
        <text x={mx} y={ly + 4} textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: col }}>{a.label}</text>
      </g>
    );
  });

  return (
    <div ref={ref} data-chk="figure" aria-label="Quicksort: kalltre med inputrader, partisjonsrader og resultat" style={{ width: "100%", height: H * S, overflow: "hidden", display: "flex", justifyContent: "center" }}>
      <div style={{ position: "relative", flex: "0 0 auto", width: W, height: H, transform: `scale(${S})`, transformOrigin: "top center" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            {["i", "j", "x", "big", "n"].map(k => (
              <marker key={k} id={"qs-m-" + k} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" style={{ fill: ROLE[k] }} />
              </marker>
            ))}
          </defs>
          {arcEls}
        </svg>
        {list.map(node => {
          const op = opOf(node);
          const top = cellY(node);
          const frames = (["small", "big", "unex"] as const).map(k => {
            const band = node.bands[k];
            if (!band) return null;
            const [a, b] = band;
            const L = cellX(node, a - node.start) - CELL / 2 - 6;
            const R = cellX(node, b - node.start) + CELL / 2 + 6;
            const meta = BAND[k];
            return (
              <Fragment key={node.id + k}>
                <div data-chk="frame" style={{ position: "absolute", left: L, top: top - 14, width: R - L, height: CELL + 52, boxSizing: "border-box", borderRadius: 12, background: meta.bg, border: `2px ${meta.dash ? "dashed" : "solid"} ${meta.border}` }} />
                <div data-chk="tag" style={{ position: "absolute", top: top + CELL + 18, lineHeight: "16px", ...(k === "unex" ? { left: R - 66, width: 58, textAlign: "right" } : { left: L + 8 }), fontSize: 10.5, fontWeight: 600, color: meta.border, whiteSpace: "nowrap" }}>{meta.label}</div>
              </Fragment>
            );
          });
          const badges = node.cells.map((_, t) => (
            <div data-chk="badge" key={"b" + t} style={{ position: "absolute", left: cellX(node, t) - 14, top: top + CELL + 2, width: 28, height: 15, boxSizing: "border-box", borderRadius: 999, border: "1px solid var(--muted)", background: "var(--surface)", color: "var(--muted)", fontSize: 11, fontWeight: 600, lineHeight: "13px", textAlign: "center" }}>{node.start + t}</div>
          ));
          const cells = node.cells.map((c, t) => (
            <div data-chk="cell" key={"c" + t} style={{ ...cellStyle(c.role), left: cellX(node, t) - CELL / 2, top }}>{c.v}</div>
          ));
          const mk = st.marks.filter(m => m.node === node.id);
          const groups: Record<string, Mark[]> = {};
          mk.forEach(m => { (groups[m.idx] = groups[m.idx] || []).push(m); });
          const markerEls = Object.keys(groups).flatMap(idxKey => {
            const group = groups[idxKey];
            const idx = Number(idxKey);
            // i = p − 1 ligger til venstre for raden, midt på cellene.
            const margin = idx < 0;
            const x0 = margin ? cellX(node, 0) - CELL / 2 - 22 : cellX(node, idx);
            const yTop = margin ? top + CELL / 2 - 10 : top - 42;
            return group.map((m, n) => {
              const dx = margin ? 0 : (n - (group.length - 1) / 2) * 28;
              const col = ROLE[m.key] || ROLE.n;
              return (
                <div data-chk="marker" key={node.id + "p" + idxKey + n} style={{ position: "absolute", left: x0 + dx - 13, top: yTop, width: 26, height: 20, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${col}`, background: SOFT[m.key] || "var(--surface)", color: col, fontWeight: 600, fontSize: 13, lineHeight: "16px", textAlign: "center" }}>{m.key}</div>
              );
            }).concat(margin ? [] : group.map((m, n) => {
              const dx = (n - (group.length - 1) / 2) * 28;
              const col = ROLE[m.key] || ROLE.n;
              return <div data-chk="stem" key={node.id + "s" + idxKey + n} style={{ position: "absolute", left: x0 + dx - 1, top: top - 22, width: 2, height: 20, background: col }} />;
            }));
          });
          return (
            <div key={node.id} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, opacity: op, pointerEvents: "none" }}>
              {frames}
              {badges}
              {cells}
              {markerEls}
              {node.kind === "res" && <div data-chk="label" style={{ position: "absolute", left: 0, ...(cellX(node, 0) - CELL / 2 >= 52 ? { top: top + CELL / 2 - 8 } : { top: top + CELL + 22, width: W, textAlign: "center" }), fontSize: 12, fontWeight: 600, color: "var(--green)" }}>resultat</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QsVars({ vars }: { vars: Variable[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 40 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 12px", alignItems: "center" }}>
      {vars.map(([name, val, col, tag], k) => {
        const isIdx = name === "p" || name === "q" || name === "r" || name === "i" || name === "j";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontWeight: 600, fontSize: 16, color: col }}>{name}{tag ? <span style={{ fontSize: 10, fontWeight: 600, marginLeft: 2 }}>({tag})</span> : null}</span>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: isIdx ? 30 : 40, height: isIdx ? 28 : 36, padding: "0 8px", borderRadius: isIdx ? 999 : 8, border: `2px solid ${col}`, color: col, background: SOFT[name] || "transparent", fontWeight: 600, fontSize: 15 }}>{val === null || val === undefined ? "–" : String(val)}</span>
          </span>
        );
      })}
    </div>
  );
}

const QS_MAC_COL = { p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", x: "var(--v-n)", A: "var(--v-A)" };
const QS_WIN = { "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-i": "#7fb0ff", "--v-j": "#ffb07a", "--v-n": "#f9a8d4", "--v-A": "#5ee0d2" } as CSSProperties;

function QuickCode({ code, title, active }: { code: CodeLine[]; title: string; active: string[] }) {
  return <PseudocodeWindow lines={code} active={active} title={title} maxHeight={440} colors={QS_MAC_COL} colorVars={QS_WIN} fontSize="clamp(11px, 2.4vw, 13px)" lineHeight={1.4} />;
}

export function PartitionCode({ active = [] }: { active?: string[] }) {
  return <QuickCode code={PART_CODE} title="PARTITION" active={active} />;
}

const PARTITION_STEPS = qsSteps("partition");

export function SimPartition({ showCode = true, showExplanation = true }: {
  showCode?: boolean;
  showExplanation?: boolean;
} = {}) {
  return <QsSim steps={PARTITION_STEPS} code={PART_CODE} title="PARTITION" showCode={showCode} showExplanation={showExplanation} />;
}

function QsSim({ steps, code, title, showCode = true, showExplanation = true }: { steps: Step[]; code: CodeLine[]; title: string; showCode?: boolean; showExplanation?: boolean }) {
  const S = useSteps(steps.length);
  const width = useMemo(() => treeWidth(steps), [steps]);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <ReservertHoyde steg={steps} st={st} vis={s => <QsTree st={s} width={width} />} />
        </div>
        <div style={{ flex: "0 1 400px", minWidth: "min(100%, 300px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn} title="Start på nytt">⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, fontSize: 13, marginTop: 4 }}>
            <span>{st.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 10 }}>{name} <b>{val}</b></span>)}</span>
            <span className="counter">Steg {cur + 1}/{steps.length}</span>
          </div>
          {showCode && (
            <div style={{ marginTop: 6 }}>
              <QuickCode code={code} active={st.lines} title={title} />
            </div>
          )}
          <ReservertHoyde steg={steps} st={st} vis={s => <QsVars vars={s.vars} />} />
          {showExplanation && (
            <ReservertHoyde steg={steps} st={st} vis={s => (
              <div data-chk="note" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, minHeight: 84, boxSizing: "border-box", ...GUL_BOKS, color: "#1c1917", ...QS_YELLOW }} aria-live="polite">
                {s.eq && <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45 }}>{qsRich(s.eq)}</div>}
                {s.txt && <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.5 }}>{qsRich(s.txt)}</div>}
              </div>
            )} />
          )}
        </div>
      </div>
    </section>
  );
}

export function SimQuick() {
  return <QsSim steps={QS_STEPS} code={QS_CODE} title="QUICKSORT og PARTITION" />;
}
export function SimRandQuick() {
  return <QsSim steps={RQ_STEPS} code={RQ_CODE} title="RANDOMIZED-QUICKSORT" />;
}

const QUICK_BEST_STEPS = qsSteps("qs", [1, 3, 2, 6, 5, 7, 4]);
const QUICK_WORST_STEPS = qsSteps("qs", [1, 2, 3, 4, 5]);
const RANDOM_WORST_STEPS = qsSteps("rq", [1, 2, 3, 4, 5], [5, 4, 3, 2]);
export const RANDOM_PART_CODE = RQ_CODE.slice(RQ_CODE.findIndex(line => line.t.startsWith("RANDOMIZED-PARTITION(")));
const RANDOM_PART_STEPS = qsSteps("randomized-partition");

export function SimQuickExample({ example, showCode, showExplanation }: {
  example: "best" | "worst" | "average" | "random-worst" | "random-expected" | "random-partition";
  showCode: boolean;
  showExplanation: boolean;
}) {
  const steps = {
    best: QUICK_BEST_STEPS,
    worst: QUICK_WORST_STEPS,
    average: QS_STEPS,
    "random-worst": RANDOM_WORST_STEPS,
    "random-expected": RQ_STEPS,
    "random-partition": RANDOM_PART_STEPS,
  }[example];
  const random = example.startsWith("random-");
  const partitionOnly = example === "random-partition";
  const code = partitionOnly ? RANDOM_PART_CODE : random ? RQ_CODE : QS_CODE;
  const title = partitionOnly ? "RANDOMIZED-PARTITION" : random ? "RANDOMIZED-QUICKSORT" : "QUICKSORT og PARTITION";
  return <QsSim steps={steps} code={code} title={title} showCode={showCode} showExplanation={showExplanation} />;
}
