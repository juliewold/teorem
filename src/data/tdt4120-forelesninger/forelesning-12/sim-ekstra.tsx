// Migrert fra TDT4120-artifacten (44-sim-ekstra.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { rt } from "../shared/felles-komponenter";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { SimPlayer } from "../forelesning-05/lec5-simuleringer";
import { GraphBoard } from "../forelesning-08/lec8-tegning";

// ---------- Simuleringer for algoritmer som manglet simulering (andre runde) ----------
// Hver simulering bruker AlgoPlayer, med steg, kodelinjer og en egen visning (tabell eller graf).
// Eksemplene er små og regnet ut for hånd. Tallene i hver simulering stemmer med teksten.

export function N2Table({ head, rows }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: 14 }}>
        <thead><tr>{head.map((h, k) => <th key={k} style={{ textAlign: "center" }}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={r.hl ? { background: "var(--amber-soft, #fef3c7)" } : undefined}>
              {r.c.map((c, k) => <td key={k} style={{ textAlign: "center" }}>{rt(String(c))}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Tabell og matrise: adressering ----------
export const N2_ADDR_VALS = [7, 2, 9, 4, 8, 1];
export const N2_ADDR_START = 1000, N2_ADDR_SIZE = 4;
export const N2_ADDR_CODE = [
  { n: 1, t: "ADDRESS(A, i)", m: "Adressen til A[i] i minnet." },
  { n: 2, t: "adr = start + (i − 1) · størrelse", m: "Hvert tall tar 4 byte. Hopp over de i − 1 første tallene." },
  { n: 3, t: "return adr", m: "Adressen regnes ut direkte, så oppslag er O(1)." }
];
export const N2_ADDR_STEPS = [
  { line: 1, banner: "A = ⟨7, 2, 9, 4, 8, 1⟩ ligger etter hverandre i minnet. A[1] ligger på adresse 1000.", view: -1 },
  ...N2_ADDR_VALS.map((v, k) => ({ line: 2, banner: "A[" + (k + 1) + "]: adresse = 1000 + (" + (k + 1) + " − 1) · 4 = " + (1000 + k * 4) + ".", view: k })),
  { line: 3, banner: "Adressen regnes ut med samme formel for alle i, så oppslag tar O(1), uansett hvor i tabellen vi er.", view: -1 }
];
export function SimAddr() {
  return (
    <AlgoPlayer fit title="Tabell og matrise: adressering" steps={N2_ADDR_STEPS} codeLines={N2_ADDR_CODE}
      intro="Elementene i en tabell ligger etter hverandre i minnet. Derfor kan vi finne adressen til A[i] med en formel, uten å lete."
      start={<div className="small">A har 6 tall, startadressen er 1000, og hvert tall tar 4 byte.</div>}
      varNotes={[["i", "plassen vi ser på"], ["adr", "adressen til A[i]"]]}
      render={st => <N2Table head={["i", "A[i]", "adresse"]} rows={N2_ADDR_VALS.map((v, k) => ({ hl: st.view === k, c: [k + 1, v, N2_ADDR_START + k * N2_ADDR_SIZE] }))} />} />
  );
}

// ---------- Tree-Minimum og Tree-Successor ----------
export const N2_TM_NODES = { "15": [180, 28], "6": [95, 92], "18": [265, 92], "3": [50, 156], "7": [140, 156], "17": [225, 156], "20": [305, 156], "2": [20, 222], "4": [80, 222] };
export const N2_TM_EDGES = [["15", "6"], ["15", "18"], ["6", "3"], ["6", "7"], ["18", "17"], ["18", "20"], ["3", "2"], ["3", "4"]];
export const N2_TM_CODE = [
  { n: 1, t: "TREE-MINIMUM(x)", m: "Finn noden med minst nøkkel i deltreet til x." },
  { n: 2, t: "while x.left ≠ NIL", m: "Så lenge det finnes et venstre barn, er det mindre." },
  { n: 3, t: "  x = x.left", m: "Gå til venstre." },
  { n: 4, t: "return x", m: "Noden uten venstre barn har minst nøkkel." },
  { n: 5, t: "TREE-SUCCESSOR(x): if x.right ≠ NIL", m: "Har x et høyre deltre? Da er neste nøkkel den minste der." },
  { n: 6, t: "  return TREE-MINIMUM(x.right)", m: "" },
  { n: 7, t: "y = x.p; while y ≠ NIL and x == y.right", m: "Gå oppover så lenge vi kommer fra høyre." },
  { n: 8, t: "  x = y; y = y.p", m: "" },
  { n: 9, t: "return y", m: "Forelderen vi kom fra venstre til." }
];
export function n2tmState(cur, path, fwd) {
  const s = {};
  (path || []).forEach(p => { s[p] = "b"; });
  if (fwd) s[fwd] = "y";
  if (cur) s[cur] = "x";
  return s;
}
// x og y vises i variabeloversikten med samme farge som i figuren.
export const N2_TM_STEPS = [
  { line: 1, banner: "TREE-MINIMUM(15). Vi starter i roten, x = 15.", st: n2tmState("15", []), vars: [["x", 15]] },
  { line: 2, banner: "x.left = 6 er ikke NIL, så det finnes en mindre nøkkel til venstre.", st: n2tmState("15", ["15"]), vars: [["x", 15]] },
  { line: 3, banner: "x = 6.", st: n2tmState("6", ["15", "6"]), vars: [["x", 6]] },
  { line: 2, banner: "x.left = 3 er ikke NIL.", st: n2tmState("6", ["15", "6"]), vars: [["x", 6]] },
  { line: 3, banner: "x = 3.", st: n2tmState("3", ["15", "6", "3"]), vars: [["x", 3]] },
  { line: 2, banner: "x.left = 2 er ikke NIL.", st: n2tmState("3", ["15", "6", "3"]), vars: [["x", 3]] },
  { line: 3, banner: "x = 2.", st: n2tmState("2", ["15", "6", "3", "2"]), vars: [["x", 2]] },
  { line: 2, banner: "x.left = NIL: 2 har ikke noe venstre barn.", st: n2tmState("2", ["15", "6", "3", "2"]), vars: [["x", 2]] },
  { line: 4, banner: "return 2. Den minste nøkkelen i treet er 2.", st: n2tmState("2", ["15", "6", "3", "2"]), vars: [["x", 2]] },
  { line: 5, banner: "TREE-SUCCESSOR(4). Har 4 et høyre barn? Nei, x.right = NIL.", st: n2tmState("4", []), vars: [["x", 4]] },
  { line: 7, banner: "y = x.p = 3. 4 er høyre barn av 3, så vi går ett nivå opp.", st: n2tmState("4", [], "3"), vars: [["x", 4], ["y", 3]] },
  { line: 7, banner: "Nå er x = 3 og y = 6. x = 3 er venstre barn av 6, så løkken stopper.", st: n2tmState("3", [], "6"), vars: [["x", 3], ["y", 6]] },
  
  { line: 9, banner: "return 6. Neste nøkkel etter 4 er 6.", st: n2tmState("6", ["4"]), vars: [["x", 3], ["y", 6]] }
];
export function SimTreeMin() {
  return (
    <SimPlayer title="Tree-Minimum og Tree-Successor" steps={N2_TM_STEPS} codeLines={N2_TM_CODE}
      intro="I et binært søketre er den minste nøkkelen helt til venstre. Neste nøkkel etter x finner vi enten i det høyre deltreet, eller ved å gå oppover til vi kommer fra venstre."
      start={<div className="small">Treet har rot 15. Vi finner minimum fra roten, og så neste nøkkel etter 4.</div>}
      varNotes={[["[[vkey:x]]", "noden vi står på (lilla)"], ["[[vy:y]]", "forelderen vi går til (lime)"]]}
      render={st => <div><GraphBoard nodes={N2_TM_NODES} edges={N2_TM_EDGES} state={st.st} h={240} /></div>} />
  );
}

// ---------- Disjunkte mengder: MAKE-SET, UNION og FIND-SET ----------
export const N2_DJ_CODE = [
  { n: 1, t: "MAKE-SET(x)", m: "Hver ny node er en egen mengde: x.p = x og x.rank = 0." },
  { n: 2, t: "FIND-SET(x): if x ≠ x.p", m: "Gå oppover til roten." },
  { n: 3, t: "  x.p = FIND-SET(x.p); return x.p", m: "Path compression: pek direkte på roten." },
  { n: 4, t: "UNION(x, y): LINK(FIND-SET(x), FIND-SET(y))", m: "Slå sammen mengdene til x og y." },
  { n: 5, t: "LINK(x, y): if x.rank > y.rank: y.p = x", m: "Den lave roten peker på den høye. Ved lik rang øker vi rangen." }
];
export function n2dj(p, rk) { return { p: Object.assign({ a: "a", b: "b", c: "c", d: "d" }, p), rk: Object.assign({ a: 0, b: 0, c: 0, d: 0 }, rk) }; }
export const N2_DJ_STEPS = [
  { line: 1, banner: "MAKE-SET(a), MAKE-SET(b), MAKE-SET(c), MAKE-SET(d): hver node er sin egen mengde.", s: n2dj({}, {}), chg: [] },
  { line: [4, 5], banner: "UNION(a, b): begge rangene er 0, så b peker på a, og rangen til a blir 1.", s: n2dj({ b: "a" }, { a: 1 }), chg: ["b"] },
  { line: [4, 5], banner: "UNION(c, d): d peker på c, og rangen til c blir 1.", s: n2dj({ b: "a", d: "c" }, { a: 1, c: 1 }), chg: ["d"] },
  { line: [4, 5], banner: "UNION(a, c): begge rangene er 1. c peker på a, og rangen til a blir 2. Nå ligger d to nivåer under a.", s: n2dj({ b: "a", d: "c", c: "a" }, { a: 2, c: 1 }), chg: ["c"] },
  { line: [2, 3], banner: "FIND-SET(d): vi går d → c → a. Path compression: d peker direkte på a.", s: n2dj({ b: "a", d: "a", c: "a" }, { a: 2, c: 1 }), chg: ["d"] }
];
export function SimDisjoint() {
  return (
    <AlgoPlayer fit title="Disjunkte mengder: MAKE-SET, FIND-SET og UNION" steps={N2_DJ_STEPS} codeLines={N2_DJ_CODE}
      intro="Vi holder styr på hvilke noder som er i samme mengde. Hver mengde er et tre, og roten er representanten. Rang er en øvre grense for høyden, og path compression gjør søk raskere."
      start={<div className="small">Vi starter med fire mengder {"{a}, {b}, {c}, {d}"}, der hver node peker på seg selv.</div>}
      varNotes={[["p", "forelderen (roten peker på seg selv)"], ["rank", "en øvre grense for høyden i treet"]]}
      render={st => <N2Table head={["x", "x.p (forelder)", "rang"]} rows={["a", "b", "c", "d"].map(x => ({ hl: st.chg.indexOf(x) >= 0, c: [x, st.s.p[x], st.s.rk[x]] }))} />} />
  );
}

// ---------- Sterkt sammenhengende komponenter (forelesning 8, H6) ----------
// Figur: grafen med d/f under hver node. Når vi går over til G^T, snur vi pilene i figuren.
// Farge viser komponenten: blå {1, 2, 3} og oransje {4, 5}.
export const N2_SCC_CODE = [
  { n: 1, t: "STRONGLY-CONNECTED-COMPONENTS(G)", m: "Finn grupper av noder der alle kan nå hverandre." },
  { n: 2, t: "kjør DFS(G), og beregn f[u] for alle u", m: "Sluttidene f brukes i steg 4." },
  { n: 3, t: "beregn G^T: snu alle kantene", m: "Samme noder, men alle kanter peker motsatt vei." },
  { n: 4, t: "kjør DFS(G^T), i synkende rekkefølge av f", m: "Start alltid fra noden med størst f som ikke er besøkt." },
  { n: 5, t: "hvert DFS-tre er én sterk komponent", m: "" }
];
export const N2_SCC_NODES = { "1": [60, 60], "2": [200, 60], "3": [130, 190], "5": [300, 60], "4": [300, 190] };
export const N2_SCC_EDGES = [["1", "2"], ["2", "3"], ["3", "1"], ["3", "4"], ["4", "5"], ["5", "4"]];
export const N2_SCC_EDGES_T = [["2", "1"], ["3", "2"], ["1", "3"], ["4", "3"], ["5", "4"], ["4", "5"]];
export const N2_SCC_CMP = { "1": "A", "2": "A", "3": "A", "4": "B", "5": "B" };
export const N2_SCC_BG = { A: "#bfdbfe", B: "#fed7aa" };
// d/f etter DFS(G): 1[1/10], 2[2/9], 3[3/8], 4[4/7], 5[5/6]
export const N2_SCC_DF = { "1": [1, 10], "2": [2, 9], "3": [3, 8], "4": [4, 7], "5": [5, 6] };
export const N2_SCC_ORDER = ["1", "2", "3", "4", "5"];
export const N2_SCC_STEPS = [
  { line: 2, banner: "DFS(G) starter i node 1: d[1] = 1.", tr: false, d: ["1"], f: [], cmp: [] },
  { line: 2, banner: "1 → 2: d[2] = 2. Så 2 → 3: d[3] = 3.", tr: false, d: ["1", "2", "3"], f: [], cmp: [] },
  { line: 2, banner: "3 → 1: 1 er ikke ferdig, så vi går ikke dit igjen. 3 → 4: d[4] = 4, og 4 → 5: d[5] = 5.", tr: false, d: ["1", "2", "3", "4", "5"], f: [], cmp: [] },
  { line: 2, banner: "5 er ferdig: f[5] = 6. Så er 4, 3, 2 og 1 ferdige: f[4] = 7, f[3] = 8, f[2] = 9, f[1] = 10.", tr: false, d: ["1", "2", "3", "4", "5"], f: ["1", "2", "3", "4", "5"], cmp: [] },
  { line: 3, banner: "Snu alle kantene: G^T har 2→1, 3→2, 1→3, 4→3, 5→4 og 4→5.", tr: true, d: [], f: ["1", "2", "3", "4", "5"], cmp: [] },
  { line: 4, banner: "Start i noden med størst f: node 1 (f = 10). I G^T: 1 → 3 → 2, og 2 → 1 er allerede besøkt.", tr: true, d: [], f: ["1", "2", "3", "4", "5"], cmp: ["1", "2", "3"], cur: "1" },
  { line: 4, banner: "Neste ubesøkte med størst f: node 4 (f = 7). I G^T: 4 → 5. 4 → 3 er allerede besøkt.", tr: true, d: [], f: ["1", "2", "3", "4", "5"], cmp: ["1", "2", "3", "4", "5"], cur: "4" },
  { line: 5, banner: "Resultat: to sterkt sammenhengende komponenter, {1, 2, 3} og {4, 5}.", tr: true, d: [], f: ["1", "2", "3", "4", "5"], cmp: ["1", "2", "3", "4", "5"], cur: null }
];
export function SimSCC() {
  return (
    <AlgoPlayer fit title="Sterkt sammenhengende komponenter" steps={N2_SCC_STEPS} codeLines={N2_SCC_CODE}
      intro="En sterkt sammenhengende komponent (SCC) er en gruppe noder der alle kan nå alle andre via rettede kanter. Algoritmen bruker f-verdiene fra en DFS til å finne dem."
      start={<div className="small">Grafen har 5 noder og 6 kanter. Det er to sykler: 1 → 2 → 3 → 1 og 4 ↔ 5. Kanten 3 → 4 går bare én vei.</div>}
      varNotes={[["d", "tidspunktet vi går inn i noden"], ["f", "tidspunktet vi går ut av noden"], ["komponent", "farge: blå = {1, 2, 3}, oransje = {4, 5}"]]}
      render={st => {
        const edges = st.tr ? N2_SCC_EDGES_T : N2_SCC_EDGES;
        const tags = {}, fills = {};
        N2_SCC_ORDER.forEach(v => {
          const dd = st.d.indexOf(v) >= 0 ? N2_SCC_DF[v][0] : null;
          const ff = st.f.indexOf(v) >= 0 ? N2_SCC_DF[v][1] : null;
          tags[v] = dd === null && ff === null ? "" : (dd === null ? "" : "d=" + dd) + (ff === null ? "" : " f=" + ff);
          if (st.cmp.indexOf(v) >= 0) fills[v] = { bg: N2_SCC_BG[N2_SCC_CMP[v]] };
        });
        return (
          <div>
            <GraphBoard nodes={N2_SCC_NODES} edges={edges} directed tags={tags} fills={fills} cur={st.cur} h={250} />
            <div className="small muted">{st.tr ? "Figuren viser G^T: alle pilene er snudd." : "Figuren viser G."}</div>
          </div>
        );
      }} />
  );
}

// ---------- Generic-MST ----------
export const N2_GM_NODES = { a: [40, 40], b: [280, 40], c: [280, 200], d: [40, 200] };
export const N2_GM_EDGES = [["a", "b", 1], ["b", "c", 2], ["c", "d", 3], ["a", "d", 4], ["a", "c", 5]];
export const N2_GM_CODE = [
  { n: 1, t: "GENERIC-MST(G, w)", m: "Den generelle metoden som Kruskal og Prim bygger på." },
  { n: 2, t: "A = ∅", m: "Start med ingen kanter." },
  { n: 3, t: "while A er ikke et spenntre", m: "Så lenge vi ikke har alle nodene med i et tre." },
  { n: 4, t: "  finn en trygg kant (u, v) for A", m: "En lett kant over et snitt som respekterer A." },
  { n: 5, t: "  A = A ∪ {(u, v)}", m: "Legg den til." },
  { n: 6, t: "return A", m: "A er et minimalt spenntre." }
];
export const N2_GM_STEPS = [
  { line: 2, banner: "A = ∅. Ingen kanter er valgt ennå.", tree: [], cut: [], cur: null },
  { line: 4, banner: "Snitt: S = {a}, V − S = {b, c, d}. Kantene over er ab (1), ad (4) og ac (5). Den letteste er ab (1). Den er trygg.", tree: ["a-b"], cut: ["a"], cur: "a-b" },
  { line: 4, banner: "A = {ab}. Snitt: S = {a, b}, V − S = {c, d}. Kantene over er bc (2), ad (4) og ac (5). Den letteste er bc (2).", tree: ["a-b", "b-c"], cut: ["a", "b"], cur: "b-c" },
  { line: 4, banner: "A = {ab, bc}. Snitt: S = {a, b, c}, V − S = {d}. Kantene over er cd (3) og ad (4). Den letteste er cd (3).", tree: ["a-b", "b-c", "c-d"], cut: ["a", "b", "c"], cur: "c-d" },
  { line: 3, banner: "A har 3 = |V| − 1 kanter, så A er et spenntre. Vekten er 1 + 2 + 3 = 6, og det er minimalt.", tree: ["a-b", "b-c", "c-d"], cut: [], cur: null }
];
export function SimGenericMST() {
  return (
    <AlgoPlayer fit title="Generic-MST" steps={N2_GM_STEPS} codeLines={N2_GM_CODE}
      intro="Generic-MST sier bare hva som må skje: så lenge A ikke er et spenntre, finn en trygg kant og legg den til. En trygg kant er den letteste kanten over et snitt som ikke krysser A."
      start={<div className="small">Fire noder og fem kanter, med vektene 1, 2, 3, 4 og 5.</div>}
      varNotes={[["A", "kantene vi har valgt så langt (grønn)"], ["snitt", "de blå nodene er S"]]}
      render={st => <GraphBoard nodes={N2_GM_NODES} edges={N2_GM_EDGES} tree={st.tree} state={Object.fromEntries(st.cut.map(n => [n, "b"]))} curEdge={st.cur} h={240} />} />
  );
}

// ---------- Slow-APSP ----------
export const N2_SA_W = [[0, 3, 8], [null, 0, 2], [4, null, 0]];
export const N2_SA_L2 = [[0, 3, 5], [6, 0, 2], [4, 7, 0]];
export const N2_SA_CODE = [
  { n: 1, t: "SLOW-APSP(W)", m: "Korteste veier mellom alle par, ved å utvide stiene én kant om gangen." },
  { n: 2, t: "L(1) = W", m: "Stier med høyst én kant." },
  { n: 3, t: "for m = 2 to n − 1", m: "Hver runde legger til én kant." },
  { n: 4, t: "  L(m) = EXTEND-SHORTEST-PATHS(L(m − 1), W)", m: "For hvert par: prøv alle mellomnoder k." },
  { n: 5, t: "return L(n − 1)", m: "Med n = 3 er dette L(2)." }
];
export const N2_SA_CELLS = [
  [0, 0, "min(0+0, 3+∞, 8+4) = 0"], [0, 1, "min(0+3, 3+0, 8+∞) = 3"], [0, 2, "min(0+8, 3+2, 8+0) = 5"],
  [1, 0, "min(∞+0, 0+∞, 2+4) = 6"], [1, 1, "min(∞+3, 0+0, 2+∞) = 0"], [1, 2, "min(∞+8, 0+2, 2+0) = 2"],
  [2, 0, "min(4+0, ∞+∞, 0+4) = 4"], [2, 1, "min(4+3, ∞+0, 0+∞) = 7"], [2, 2, "min(4+8, ∞+2, 0+0) = 0"]
];
export const N2_SA_STEPS = [
  { line: 2, banner: "L(1) = W: stier med høyst én kant. Vi regner ut L(2) for hvert par.", done: 0, cell: null },
  { line: 3, banner: "m = 2. Vi bruker L(2)[i][j] = min over k av (L(1)[i][k] + W[k][j]).", done: 0, cell: null },
  ...N2_SA_CELLS.map((c, k) => ({ line: 4, banner: "L(2)[" + (c[0] + 1) + "][" + (c[1] + 1) + "] = " + c[2] + ".", done: k + 1, cell: [c[0], c[1]] })),
  { line: 5, banner: "Ferdig. L(2) gir den korteste avstanden mellom alle par med høyst 2 kanter. Siden n − 1 = 2, er dette svaret.", done: 9, cell: null }
];
export function SimSlowAPSP() {
  return (
    <AlgoPlayer fit title="Slow-APSP: korteste vei mellom alle par" steps={N2_SA_STEPS} codeLines={N2_SA_CODE}
      intro="Slow-APSP bygger opp L(m), lengdene av de korteste stiene med høyst m kanter. Hver runde legger til én kant, og etter n − 1 runder har vi alle korteste veier."
      start={<div className="small">Tre noder med vektene 1→2 = 3, 1→3 = 8, 2→3 = 2 og 3→1 = 4. ∞ betyr ingen kant.</div>}
      varNotes={[["L(m)", "korteste avstander med høyst m kanter"], ["W", "kantvektene"]]}
      render={st => {
        const fmt = v => (v === null || v === undefined ? "∞" : String(v));
        const rows = [0, 1, 2].map(i => ({
          c: [
            "rad " + (i + 1),
            ...[0, 1, 2].map(j => {
              const isCur = st.cell && st.cell[0] === i && st.cell[1] === j;
              const done = (i * 3 + j) < st.done;
              if (isCur) return "[" + fmt(N2_SA_L2[i][j]) + "]";
              return done ? fmt(N2_SA_L2[i][j]) : "·";
            })
          ]
        }));
        return (
          <div>
            <N2Table head={["", "kolonne 1", "kolonne 2", "kolonne 3"]} rows={rows} />
            <div className="small muted">Viser L(2). Cellen vi regner ut nå står i hakeparenteser [ ]. · betyr at den ikke er regnet ut ennå.</div>
          </div>
        );
      }} />
  );
}

// ---------- Transitive-Closure ----------
export const N2_TC_T = [
  [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 0, 1], [0, 0, 0, 0]],
  [[0, 1, 0, 0], [0, 0, 1, 0], [1, 1, 0, 1], [0, 0, 0, 0]],
  [[0, 1, 1, 0], [0, 0, 1, 0], [1, 1, 1, 1], [0, 0, 0, 0]],
  [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [0, 0, 0, 0]],
  [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [0, 0, 0, 0]]
];
export const N2_TC_CODE = [
  { n: 1, t: "TRANSITIVE-CLOSURE(G)", m: "Finn om det finnes en vei mellom hvert par." },
  { n: 2, t: "T(0) = A", m: "1 der det finnes en kant, 0 ellers." },
  { n: 3, t: "for k = 1 to n", m: "k er den tillatte mellomnoden." },
  { n: 4, t: "  for i = 1 to n, for j = 1 to n", m: "" },
  { n: 5, t: "    t[i][j] = t[i][j] ∨ (t[i][k] ∧ t[k][j])", m: "Det finnes vei fra i til j, enten via k eller ikke." },
  { n: 6, t: "return T(n)", m: "" }
];
export const N2_TC_STEPS = [
  { line: 2, banner: "T(0) = A: 1 der det finnes en kant. Kantene er 1→2, 2→3, 3→1 og 3→4.", k: -1 },
  { line: 3, banner: "k = 1: rad 3 har 1 i kolonne 1, og rad 1 har 1 i kolonne 2. Derfor blir t[3][2] = 1.", k: 0 },
  { line: 3, banner: "k = 2: rad 1 og rad 3 har 1 i kolonne 2. Rad 2 har 1 i kolonne 3, så t[1][3] = 1 og t[3][3] = 1, og t[3][1] er 1 fra før.", k: 1 },
  { line: 3, banner: "k = 3: rad 1, 2 og 3 har 1 i kolonne 3. Rad 3 er full, så rad 1 og 2 blir også fulle.", k: 2 },
  { line: 3, banner: "k = 4: node 4 har ingen utgående kanter, så ingen endring. Resultat: alle noder 1, 2 og 3 kan nå alle noder, og 4 kan ikke nå noen.", k: 3 }
];
export function SimTC() {
  return (
    <AlgoPlayer fit title="Transitive-Closure" steps={N2_TC_STEPS} codeLines={N2_TC_CODE}
      intro="Transitiv lukking er Floyd-Warshall der vi bare bryr oss om det finnes en vei, og ikke hvor lang den er. Vi bytter min med ∨ (eller), og + med ∧ (og)."
      start={<div className="small">Fire noder. Matrisen A har 1 der det finnes en direkte kant.</div>}
      varNotes={[["t[i][j]", "1 hvis det finnes en vei fra i til j"], ["k", "den tillatte mellomnoden"]]}
      render={st => {
        const M = N2_TC_T[st.k + 1];
        const prev = st.k >= 0 ? N2_TC_T[st.k] : null;
        return <N2Table head={["i \\ j", "1", "2", "3", "4"]} rows={M.map((r, i) => ({ c: [i + 1].concat(r.map((v, j) => (prev && prev[i][j] !== v ? "[" + v + "]" : v))) }))} />;
      }} />
  );
}

// ---------- Perfekt hashing ----------
export const N2_PH_KEYS = [10, 22, 37, 40, 52, 60, 70, 72, 75];
export const N2_PH_BUCKETS = [
  { b: 0, keys: [72], h2: null },
  { b: 1, keys: [10, 37], h2: [[10, 2], [37, 1]] },
  { b: 3, keys: [75], h2: null },
  { b: 4, keys: [22, 40], h2: [[22, 2], [40, 0]] },
  { b: 6, keys: [60], h2: null },
  { b: 7, keys: [52, 70], h2: [[52, 0], [70, 2]] }
];
export const N2_PH_CODE = [
  { n: 1, t: "PERFECT-HASH(K)", m: "K er et fast sett med nøkler." },
  { n: 2, t: "hash alle nøklene inn i n bøtter", m: "Første nivå. Bøtte i har nᵢ nøkler." },
  { n: 3, t: "for hver bøtte i:", m: "Andre nivå." },
  { n: 4, t: "  lag en tabell med nᵢ² plasser", m: "Med nᵢ² plasser er kollisjon sjelden." },
  { n: 5, t: "  velg hᵢ til ingen nøkler kolliderer", m: "Prøv på nytt med ny hashfunksjon hvis det kolliderer." }
];
export const N2_PH_STEPS = [
  { line: 2, banner: "Første nivå: h(k) = k mod 9 fordeler de 9 nøklene i bøtter. Bøttene 0, 1, 3, 4, 6 og 7 har nøkler.", hl: -1 },
  { line: 3, banner: "Bøtte 0: én nøkkel (72). Tabellen har 1² = 1 plass, og det er ingen kollisjon.", hl: 0 },
  { line: 4, banner: "Bøtte 1: to nøkler (10 og 37). Tabellen har 2² = 4 plasser. Med h₂(k) = k mod 4 blir 10 → 2 og 37 → 1. Ingen kollisjon.", hl: 1 },
  { line: 4, banner: "Bøtte 4: 22 → 2 og 40 → 0. Ingen kollisjon.", hl: 3 },
  { line: 4, banner: "Bøtte 7: 52 → 0 og 70 → 2. Ingen kollisjon.", hl: 5 },
  { line: 5, banner: "Bøtte 3 og 6 har én nøkkel hver, så de får en tabell med én plass.", hl: 2 },
  { line: 5, banner: "Søk: vi gjør to oppslag, først h(k) og så h₂(k) i bøttens tabell. Begge er O(1), og søk er O(1) i verste tilfelle.", hl: -1 }
];
export function SimPerfect() {
  return (
    <AlgoPlayer fit title="Perfekt hashing" steps={N2_PH_STEPS} codeLines={N2_PH_CODE}
      intro="For et fast sett nøkler kan vi bygge en hashtabell med ingen kollisjoner. Første nivå deler nøklene i bøtter. Hver bøtte får så sin egen tabell, med nᵢ² plasser, slik at kollisjoner blir sjeldne."
      start={<div className="small">Nøklene er 10, 22, 37, 40, 52, 60, 70, 72 og 75. Første nivå er h(k) = k mod 9.</div>}
      varNotes={[["h", "første hashfunksjon"], ["h₂", "hashfunksjonen i bøtta"]]}
      render={st => <N2Table head={["bøtte", "nøkler", "nᵢ", "tabell (nᵢ²)", "h₂(k)"]} rows={N2_PH_BUCKETS.map((r, k) => ({ hl: st.hl === k, c: [r.b, r.keys.join(", "), r.keys.length, r.keys.length * r.keys.length, r.h2 ? r.h2.map(p => p[0] + " → " + p[1]).join(", ") : "–"] }))} />} />
  );
}

// ---------- CIRCUIT-SAT (prøv alle tilordninger) ----------
export const N2_CI_CODE = [
  { n: 1, t: "CIRCUIT-SAT(C)", m: "Prøv alle inngangsverdier. Ingen kjent rask metode." },
  { n: 2, t: "for hver mulig tilordning x til inngangene", m: "2ⁿ tilordninger for n innganger." },
  { n: 3, t: "  if C(x) = 1", m: "Gir kretsen 1 ut?" },
  { n: 4, t: "    return JA", m: "" },
  { n: 5, t: "return NEI", m: "Ingen tilordning ga 1 ut." }
];
export const N2_CI_STEPS = [
  { line: 2, banner: "Kretsen er C(x1, x2, x3) = (x1 ∧ ¬x2) ∨ x3. Vi prøver alle 2³ = 8 tilordninger, og starter med 000.", rows: 0, found: false },
  { line: 3, banner: "000: (0 ∧ ¬0) ∨ 0 = (0 ∧ 1) ∨ 0 = 0. Ikke 1, så vi går videre.", rows: 1, found: false },
  { line: 3, banner: "001: (0 ∧ ¬0) ∨ 1 = (0 ∧ 1) ∨ 1 = 1. Kretsen gir 1 ut.", rows: 2, found: true },
  { line: 4, banner: "Svaret er JA. Tilordningen 001 er et vitne. Vi trenger ikke prøve flere.", rows: 2, found: true }
];
export function SimCircuit() {
  const all = [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1]];
  const out = x => ((x[0] && !x[1]) || x[2]) ? 1 : 0;
  return (
    <AlgoPlayer fit title="CIRCUIT-SAT: prøv alle inngangsverdier" steps={N2_CI_STEPS} codeLines={N2_CI_CODE}
      intro="CIRCUIT-SAT spør om det finnes en inngang som gjør at utgangen blir 1. Den enkle metoden er å prøve alle inngangene. Det tar 2ⁿ forsøk, og ingen kjent metode er vesentlig raskere."
      start={<div className="small">Kretsen har tre innganger x1, x2 og x3.</div>}
      varNotes={[["x", "tilordningen vi prøver"], ["C(x)", "utgangen for denne tilordningen"]]}
      render={st => <N2Table head={["x1", "x2", "x3", "C(x)"]} rows={all.slice(0, st.rows).map((x, k) => ({ hl: k === st.rows - 1, c: [x[0], x[1], x[2], out(x)] }))} />} />
  );
}

// ---------- SUBSET-SUM (prøv alle delmengder) ----------
export const N2_SS_SET = [3, 5, 7, 11];
export const N2_SS_T = 12;
export const N2_SS_CODE = [
  { n: 1, t: "SUBSET-SUM(S, t)", m: "Finnes det en delmengde med sum t?" },
  { n: 2, t: "for hver delmengde T av S", m: "2ⁿ delmengder for n tall." },
  { n: 3, t: "  if sum(T) = t", m: "Er summen lik målsummen?" },
  { n: 4, t: "    return JA", m: "" },
  { n: 5, t: "return NEI", m: "" }
];
export const N2_SS_LIST = [[], [3], [5], [3, 5], [7], [3, 7], [5, 7], [11]];
export const N2_SS_STEPS = N2_SS_LIST.slice(0, 7).map((T, k) => ({
  line: k === 6 ? 3 : 2,
  banner: (T.length ? "{" + T.join(", ") + "}" : "∅") + ": sum = " + T.reduce((a, b) => a + b, 0) + (T.reduce((a, b) => a + b, 0) === N2_SS_T ? ". Lik 12. Svaret er JA." : ". Ikke 12, så vi går videre."),
  k
}));
export function SimSubsetSum() {
  return (
    <AlgoPlayer fit title="SUBSET-SUM: prøv alle delmengder" steps={N2_SS_STEPS} codeLines={N2_SS_CODE}
      intro="SUBSET-SUM spør om noen av tallene har sum t. Den enkle metoden er å prøve alle delmengdene. Med n tall er det 2ⁿ delmengder."
      start={<div className="small">Tallene er 3, 5, 7 og 11, og målsummen er 12.</div>}
      varNotes={[["T", "delmengden vi ser på"], ["sum", "summen av T"]]}
      render={st => <N2Table head={["delmengde", "sum", "lik 12?"]} rows={N2_SS_LIST.slice(0, st.k + 1).map((T, k) => { const s = T.reduce((a, b) => a + b, 0); return { hl: k === st.k, c: [T.length ? "{" + T.join(", ") + "}" : "∅", s, s === N2_SS_T ? "ja" : "nei"] }; })} />} />
  );
}

// ---------- VERTEX-COVER (prøv alle mengder med k noder) ----------
export const N2_VC_NODES = { a: [60, 40], b: [300, 40], c: [300, 200], d: [60, 200] };
export const N2_VC_EDGES = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "a"]];
export const N2_VC_CODE = [
  { n: 1, t: "VERTEX-COVER(G, k)", m: "Finnes det k noder som dekker alle kantene?" },
  { n: 2, t: "for hver mengde C av k noder", m: "Vi prøver alle mengder med k noder." },
  { n: 3, t: "  if C dekker alle kantene", m: "Har hver kant minst én node i C?" },
  { n: 4, t: "    return JA", m: "" },
  { n: 5, t: "return NEI", m: "" }
];
export const N2_VC_STEPS = [
  { line: 2, banner: "k = 2. Første mengde er {a, b}.", cov: ["a", "b"], bad: null },
  { line: 3, banner: "Kanten cd har verken c eller d med i mengden. {a, b} er ikke en vertex cover.", cov: ["a", "b"], bad: "c-d" },
  { line: 2, banner: "Neste mengde er {a, c}.", cov: ["a", "c"], bad: null },
  { line: 3, banner: "Kantene: ab har a, bc har c, cd har c, og da har a. Alle kantene er dekket.", cov: ["a", "c"], bad: null },
  { line: 4, banner: "Svaret er JA: {a, c} er en vertex cover med 2 noder.", cov: ["a", "c"], bad: null }
];
export function SimVertexCover() {
  return (
    <AlgoPlayer fit title="VERTEX-COVER: prøv alle mengder med k noder" steps={N2_VC_STEPS} codeLines={N2_VC_CODE}
      intro="En vertex cover er et sett noder der hver kant har minst én node i settet. Vi prøver alle mengder med k noder. Med n noder er det mange mengder."
      start={<div className="small">Fire noder i en firkant, med kantene ab, bc, cd og da. Vi vil ha en vertex cover med k = 2 noder.</div>}
      varNotes={[["C", "mengden vi prøver (blå)"], ["k", "antall noder vi har lov til å bruke"]]}
      render={st => <GraphBoard nodes={N2_VC_NODES} edges={N2_VC_EDGES} state={Object.fromEntries(st.cov.map(n => [n, "b"]))} curEdge={st.bad} h={220} />} />
  );
}

// ---------- HAM-CYCLE (prøv alle rekkefølger) ----------
export const N2_HC_NODES = { "1": [60, 40], "2": [300, 40], "3": [60, 200], "4": [300, 200] };
export const N2_HC_EDGES = [["1", "2"], ["1", "3"], ["2", "3"], ["2", "4"], ["3", "4"]];
export const N2_HC_CODE = [
  { n: 1, t: "HAM-CYCLE(G)", m: "Finnes det en sykel som besøker hver node nøyaktig én gang?" },
  { n: 2, t: "for hver rekkefølge p av nodene", m: "n! rekkefølger for n noder." },
  { n: 3, t: "  if p er en sykel i G", m: "Hver node i rekkefølgen må være koblet til den neste, og den siste til den første." },
  { n: 4, t: "    return JA", m: "" },
  { n: 5, t: "return NEI", m: "" }
];
export const N2_HC_STEPS = [
  { line: 2, banner: "Vi prøver rekkefølger som starter i 1. Første er 1, 2, 3, 4.", tree: [], order: [1, 2, 3, 4] },
  { line: 3, banner: "1–2 finnes, 2–3 finnes, 3–4 finnes. Men 4–1 finnes ikke, så dette er ikke en sykel.", tree: ["1-2", "2-3", "3-4"], order: [1, 2, 3, 4] },
  { line: 2, banner: "Neste rekkefølge er 1, 2, 4, 3.", tree: [], order: [1, 2, 4, 3] },
  { line: 3, banner: "1–2 ✓, 2–4 ✓, 4–3 ✓, og 3–1 ✓. Hver node besøkes nøyaktig én gang, og vi kommer tilbake til 1.", tree: ["1-2", "2-4", "4-3", "3-1"], order: [1, 2, 4, 3] },
  { line: 4, banner: "Svaret er JA. Hamilton-sykelen er 1 → 2 → 4 → 3 → 1.", tree: ["1-2", "2-4", "4-3", "3-1"], order: [1, 2, 4, 3] }
];
export function SimHamCycle() {
  return (
    <AlgoPlayer fit title="HAM-CYCLE: prøv alle rekkefølger" steps={N2_HC_STEPS} codeLines={N2_HC_CODE}
      intro="En Hamilton-sykel besøker hver node nøyaktig én gang og kommer tilbake til startnoden. Den enkle metoden er å prøve alle rekkefølgene av nodene. Med n noder er det n! rekkefølger."
      start={<div className="small">Fire noder med kantene 1–2, 1–3, 2–3, 2–4 og 3–4. Vi starter i node 1.</div>}
      varNotes={[["p", "rekkefølgen vi prøver"]]}
      render={st => <div><GraphBoard nodes={N2_HC_NODES} edges={N2_HC_EDGES} tree={st.tree} h={220} /><div className="small muted">Rekkefølge: {st.order.join(" → ")}</div></div>} />
  );
}

