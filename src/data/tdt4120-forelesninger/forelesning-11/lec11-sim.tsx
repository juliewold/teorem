// @ts-nocheck
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-algoritmefigurer";
import { GraphBoard } from "../forelesning-08/lec8-tegning";

// ---------- Forelesning 11: korteste vei fra alle til alle (lysark forelesn11_kort) ----------
// FLOYD-WARSHALL(W, n) og FLOYD-WARSHALL'(W, n): lysark 127–137 (PDF 73–87). Den reduserte versjonen med én matrise
// er FLOYD-WARSHALL' i lysarkene. PRINT-ALL-PAIRS-SHORTEST-PATH: PDF 97–99. TRANSITIVE-CLOSURE og TRANSITIVE-CLOSURE': PDF 26–66.
// Eksemplene er små og egne (4 noder og 3 noder), slik at alle steg kan vises. Store tabeller vises med verdiene fra lysarkene.

export const INF = Infinity;
export const fmtN = x => (x === INF ? "∞" : String(x));
export const FW_EDGES4 = [["1", "2", 3], ["1", "4", 7], ["2", "1", 8], ["2", "3", 2], ["3", "1", 5], ["3", "4", 1], ["4", "1", 2]];
export const FW_NODES4 = { "1": [60, 50], "2": [240, 50], "3": [240, 170], "4": [60, 170] };
export const FW_EDGES3 = [["1", "2", 1], ["2", "1", -3], ["2", "3", 2], ["3", "1", 4]];
export const FW_NODES3 = { "1": [60, 50], "2": [240, 50], "3": [150, 170] };
export const TC_EDGES = [["1", "2"], ["2", "3"], ["4", "2"]];
export const TC_NODES = { "1": [60, 50], "2": [240, 50], "3": [240, 170], "4": [60, 170] };

// Matrisen W: 0 på diagonalen, vekten på kanten, og ∞ der det ikke finnes kant. Indekser er 1-baserte.
export function wMatrix(n, edges) {
  const W = []; for (let i = 0; i <= n; i++) { W.push(Array(n + 1).fill(INF)); }
  for (let i = 1; i <= n; i++) W[i][i] = 0;
  edges.forEach(([u, v, w]) => { W[Number(u)][Number(v)] = w; });
  return W;
}
const copyM = M => M.map(r => r.slice());

// Matrise med fargede celler: gul = (i,j), blå = (i,k), oransje = (k,j), grønn = endret i dette steget.
export function MatView({ M, n, title, hi, changed, fmt }) {
  const f = fmt || fmtN;
  const cellBg = (i, j) => {
    if (changed && changed[0] === i && changed[1] === j) return CL.ok + "55";
    if (hi && hi.i === i && hi.j === j) return CL.cur + "66";
    if (hi && hi.i === i && hi.k === j) return CL.blu + "33";
    if (hi && hi.k === i && hi.j === j) return CL.piv + "44";
    return "transparent";
  };
  return (
    <div style={{ display: "inline-block", margin: "4px 8px 4px 0", verticalAlign: "top" }}>
      <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 2 }}>{title}</div>
      <table className="tab" style={{ fontSize: 14, borderCollapse: "collapse" }}>
        <thead><tr><th></th>{Array.from({ length: n }, (_, j) => <th key={j} style={{ color: hi && hi.j === j + 1 ? CL.cur : undefined }}>{j + 1}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: n }, (_, i) => (
            <tr key={i}>
              <th style={{ color: hi && hi.i === i + 1 ? CL.cur : undefined }}>{i + 1}</th>
              {Array.from({ length: n }, (_, j) => (
                <td key={j} style={{ textAlign: "center", minWidth: 36, background: cellBg(i + 1, j + 1), fontWeight: 700 }}>{f(M[i + 1][j + 1])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---- FLOYD-WARSHALL(W, n): D(k) er en ny matrise for hver k. Vi leser fra D(k−1) og skriver til D(k). ----
export const FW_CODE = [
  { hdr: true, t: "FLOYD-WARSHALL(W, n)" },
  { n: "1", ln: 1, t: "D(0) = W", m: "Start med vektmatrisen." },
  { n: "2", ln: 2, t: "for k = 1 to n", m: "k er den nye mellomnoden vi tillater." },
  { n: "3", ln: 3, t: "  let D(k) = (d_ij(k)) be a new n × n matrix", m: "En ny matrise. Vi leser fra D(k−1) og skriver til D(k)." },
  { n: "4", ln: 4, t: "  for i = 1 to n", m: "Alle radene (startnodene)." },
  { n: "5", ln: 5, t: "    for j = 1 to n", m: "Alle kolonnene (målnodene)." },
  { n: "6", ln: 6, t: "      d_ij(k) = min(d_ij(k−1), d_ik(k−1) + d_kj(k−1))", m: "Enten bruker vi ikke k, eller vi går i → k → j. Velg den korteste." },
  { n: "7", ln: 7, t: "return D(n)", m: "Når alle k er brukt, er D(n) avstandene mellom alle par." }
];

export function fwSteps(n, edges) {
  const out = [];
  let Dprev = wMatrix(n, edges);
  const snapM = (o, D) => out.push(Object.assign({ state: {}, D: copyM(D), hi: null, changed: null, cond: "", tags: {}, tree: [], k: null }, o));
  snapM({ line: "1", banner: "D(0) = W: avstander som bare bruker direkte kanter", what: "Diagonalen er 0. Der det ikke finnes kant, er verdien ∞.", why: "Med ingen mellomnoder er den korteste veien en direkte kant." }, Dprev);
  for (let k = 1; k <= n; k++) {
    const Dk = copyM(Dprev);
    snapM({ line: ["2", "3"], banner: `k = ${k}: ny matrise D(${k}), med ${k} som lovlig mellomnode`, what: `Nå får veien gå via node ${k}. Vi leser fra D(${k - 1}) og skriver til D(${k}).`, k: k }, Dk);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
      const a = Dprev[i][j], b = Dprev[i][k] + Dprev[k][j];
      const nytt = Math.min(a, b);
      const endret = nytt < a;
      Dk[i][j] = nytt;
      out.push({ line: ["4", "5", "6"], banner: `d_${i}${j}(${k}) = min(${fmtN(a)}, ${fmtN(Dprev[i][k])} + ${fmtN(Dprev[k][j])}) = ${fmtN(nytt)}`, what: endret ? `Veien ${i} → ${k} → ${j} er kortere enn veien uten ${k}, så vi tar den.` : `Veien uten ${k} er like god eller bedre, så vi beholder ${fmtN(a)}.`, why: `Hvis vi går via ${k}: ${fmtN(Dprev[i][k])} + ${fmtN(Dprev[k][j])}.`, cond: `d_${i}${j}(${k - 1}) > d_${i}${k} + d_${k}${j}? ${endret ? "Ja" : "Nei"}`, hi: { i, j, k }, changed: endret ? [i, j] : null, D: copyM(Dk), k: k, tags: {}, tree: [] });
    }
    Dprev = Dk;
  }
  out.push({ line: "7", banner: "return D(n): avstanden mellom alle par", what: "D(n) inneholder den korteste avstanden for hvert par (i, j).", why: "Alle mellomnoder er med når k = n.", D: copyM(Dprev), hi: null, changed: null, k: null, state: {}, tags: {}, tree: [] });
  return out;
}
export const FW_STEPS = fwSteps(4, FW_EDGES4);

export function SimFloyd() {
  return (
    <AlgoPlayer fit title="Floyd-Warshall: én ny matrise per mellomnode k (4 noder)" steps={FW_STEPS} codeLines={FW_CODE}
      legend={[[CL.cur, "(i, j): cella vi regner ut"], [CL.blu, "(i, k): veien inn til k"], [CL.piv, "(k, j): veien ut fra k"], [CL.ok, "endret i dette steget"]]}
      intro={"Vi bygger avstandsmatrisen k for k. For hvert par (i, j) sjekker vi om det er kortere å gå via node k. Vi leser alltid fra forrige matrise, og skriver til den nye."}
      varNotes={[["k", "den nye mellomnoden som er lov"], ["d_ij(k)", "korteste avstand fra i til j ved bare å bruke noder fra {1, …, k}"]]}
      render={st => (
        <div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            <MatView M={st.D} n={4} title={st.k ? `D(${st.k})` : "D"} hi={st.hi} changed={st.changed} />
          </div>
          <GraphBoard nodes={FW_NODES4} edges={FW_EDGES4} directed cur={st.hi ? String(st.hi.k) : null} h={200} />
        </div>
      )} />
  );
}

// ---- FLOYD-WARSHALL'(W, n): én matrise, og Π for å kunne skrive ut stien ----
export const FWP_CODE = [
  { hdr: true, t: "FLOYD-WARSHALL'(W, n)" },
  { n: "1", ln: 1, t: "initialize D and Π", m: "D = W, og Π settes til forgjengere etter startverdiene." },
  { n: "2", ln: 2, t: "for k = 1 to n", m: "k er den nye mellomnoden." },
  { n: "3", ln: 3, t: "  for i = 1 to n", m: "Radene." },
  { n: "4", ln: 4, t: "    for j = 1 to n", m: "Kolonnene." },
  { n: "5", ln: 5, t: "      if d_ij > d_ik + d_kj", m: "Er veien via k kortere enn den vi har?" },
  { n: "6", ln: 6, t: "        d_ij = d_ik + d_kj", m: "Ja: oppdater avstanden." },
  { n: "7", ln: 7, t: "        π_ij = π_kj", m: "Ja: forgjengeren til j blir forgjengeren til j på veien fra k." },
  { n: "8", ln: 8, t: "return D, Π", m: "D inneholder avstandene, og Π inneholder forgjengerne." }
];

export function fwPrimeSteps(n, edges) {
  const out = [];
  const D = wMatrix(n, edges);
  const P = []; for (let i = 0; i <= n; i++) P.push(Array(n + 1).fill(null));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) P[i][j] = (i !== j && D[i][j] < INF) ? i : null;
  const snap = o => out.push(Object.assign({ state: {}, D: copyM(D), Pi: copyM(P), hi: null, changed: null, cond: "", tags: {}, tree: [], k: null }, o));
  snap({ line: "1", banner: "Init: D = W, og π_ij = i der det finnes en kant fra i til j", what: "π_ij er forgjengeren til j på den korteste veien fra i. NIL betyr at det ikke finnes noen vei.", why: "Startverdiene er bare kanter, så forgjengeren er startnoden i." });
  for (let k = 1; k <= n; k++) {
    snap({ line: "2", banner: `k = ${k}: lovlig mellomnode`, what: `Nå kan veier gå via node ${k}.`, k: k });
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
      const a = D[i][j], b = D[i][k] + D[k][j];
      const bedre = a > b;
      if (bedre) { D[i][j] = b; P[i][j] = P[k][j]; }
      out.push({ line: bedre ? ["5", "6", "7"] : "5", banner: `d_${i}${j} = ${fmtN(a)}, og d_${i}${k} + d_${k}${j} = ${fmtN(b)}`, cond: `d_${i}${j} > d_${i}${k} + d_${k}${j}? ${bedre ? "Ja" : "Nei"}`, what: bedre ? `Via ${k} får vi ${fmtN(b)}, og det er mindre enn ${fmtN(a)}. Vi oppdaterer d og π.` : `Det vi har, ${fmtN(a)}, er ikke dårligere enn veien via ${k}.`, why: bedre ? `π_${i}${j} blir π_${k}${j} = ${P[k][j] === null ? "NIL" : P[k][j]}, så vi har forgjengeren på veien fra ${k}.` : "", hi: { i, j, k }, changed: bedre ? [i, j] : null, D: copyM(D), Pi: copyM(P), k: k, state: {}, tags: {}, tree: [] });
    }
  }
  out.push({ line: "8", banner: "return D, Π", what: "Nå har vi avstandene i D og forgjengerne i Π.", why: "Π brukes til å skrive ut stien (neste tema).", D: copyM(D), Pi: copyM(P), hi: null, changed: null, k: null, state: {}, tags: {}, tree: [] });
  return out;
}
export const FWP_STEPS = fwPrimeSteps(4, FW_EDGES4);
export const FWP_FIN = FWP_STEPS[FWP_STEPS.length - 1];

export function SimFwPi() {
  return (
    <AlgoPlayer fit title="Floyd-Warshall': én matrise, og Π oppdateres sammen med D" steps={FWP_STEPS} codeLines={FWP_CODE}
      legend={[[CL.cur, "(i, j): cella vi sjekker"], [CL.blu, "(i, k)"], [CL.piv, "(k, j)"], [CL.ok, "endret i dette steget"]]}
      intro={"Vi trenger bare én matrise for D, fordi tallene vi leser i denne runden ikke endrer seg i runden. Π oppdateres på samme måte som D."}
      varNotes={[["D", "avstandsmatrisen"], ["Π", "forgjengermatrisen"]]}
      render={st => (
        <div>
          <MatView M={st.D} n={4} title="D" hi={st.hi} changed={st.changed} />
          <MatView M={st.Pi} n={4} title="Π" hi={st.hi} changed={st.changed} fmt={x => (x === null ? "NIL" : String(x))} />
          <GraphBoard nodes={FW_NODES4} edges={FW_EDGES4} directed cur={st.hi ? String(st.hi.k) : null} h={200} />
        </div>
      )} />
  );
}

// ---- Utskrift av stien: PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j) ----
export const PRINT_CODE = [
  { hdr: true, t: "PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)" },
  { n: "1", ln: 1, t: "if i == j", m: "Stien fra i til seg selv er bare i." },
  { n: "2", ln: 2, t: "  print i", m: "Vi er framme ved startnoden, så vi skriver den." },
  { n: "3", ln: 3, t: "elseif π_ij == NIL", m: "Ingen vei fra i til j." },
  { n: "4", ln: 4, t: "  print “no path from” i “to” j “exists”", m: "Det finnes ingen vei å skrive ut." },
  { n: "5", ln: 5, t: "else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_ij)", m: "Først skriver vi stien fra i til forgjengeren til j." },
  { n: "6", ln: 6, t: "  print j", m: "Så skriver vi j til slutt." }
];

export function printSteps(P, D, i0, j0) {
  const out = [];
  const printed = [];
  const tree = [];
  const snap = o => out.push(Object.assign({ state: {}, tags: {}, tree: tree.slice(), printed: printed.slice(), cur: null, curEdge: null, cond: "", hi: null, changed: null, D: null, Pi: null }, o));
  const chain = [];
  let cur = j0;
  snap({ line: "1", banner: `PRINT(Π, ${i0}, ${j0}): er ${i0} lik ${j0}?`, what: `Vi følger forgjengerne bakover fra ${j0} til ${i0}.`, why: "Stien skrives ut forfra, men vi finner den bakfra." });
  let guard = 0;
  while (cur !== i0 && guard++ < 20) {
    const p = P[i0][cur];
    if (p === null) { snap({ line: ["3", "4"], banner: `π_${i0}${cur} = NIL: ingen sti fra ${i0} til ${j0}`, what: "Det finnes ingen vei som kan skrives ut.", why: "" }); return out; }
    chain.push(cur);
    tree.push(p + "-" + cur);
    snap({ line: "5", cur: cur, curEdge: p + "-" + cur, banner: `π_${i0}${cur} = ${p}, så vi kaller PRINT(Π, ${i0}, ${p})`, what: `Forgjengeren til ${cur} er ${p}. Vi skriver først stien fra ${i0} til ${p}.`, why: "Rekursjon: vi går tilbake til startnoden først." });
    cur = p;
  }
  snap({ line: ["1", "2"], banner: `${i0} = ${i0}: print ${i0}`, what: `Vi er framme ved startnoden ${i0}.`, why: "Nå skriver vi stien framover." });
  printed.push(String(i0));
  for (let k = chain.length - 1; k >= 0; k--) {
    printed.push(String(chain[k]));
    snap({ line: "6", cur: chain[k], curEdge: null, banner: `print ${chain[k]}`, what: `Stien er nå ${printed.join(" → ")}.`, why: "Hver node skrives ut etter forgjengeren sin." });
  }
  return out;
}

// Stien fra 1 til 3 i FW-eksemplet (4 noder), fra Π etter alle k.
export const PATH_STEPS = printSteps(FWP_FIN.Pi, FWP_FIN.D, 1, 3);
export function SimFwPath() {
  return (
    <AlgoPlayer fit title="Skriv ut stien fra 1 til 3 med Π: følg forgjengerne bakover, og skriv ut forfra" steps={PATH_STEPS} codeLines={PRINT_CODE}
      legend={[[CL.cur, "Noden vi ser på"], [CL.ok, "Stien vi har skrevet ut"]]}
      intro={"Π gir forgjengeren til hver node på veien fra en startnode. Vi følger Π bakover til startnoden, og skriver ut stien forfra."}
      varNotes={[["i, j", "start- og målnode"], ["π_ij", "forgjengeren til j på veien fra i"]]}
      render={st => (
        <div>
          <GraphBoard nodes={FW_NODES4} edges={FW_EDGES4} directed tree={st.tree} cur={st.cur ? String(st.cur) : null} h={200} />
          <div className="small" style={{ fontWeight: 700 }}>Utskrift: {st.printed && st.printed.length ? st.printed.join(" → ") : "–"}</div>
        </div>
      )} />
  );
}

// ---- Negative sykler: 1 → 2 → 1 har vekt 1 + (−3) = −2 ----
export const FWN_STEPS = (() => {
  const steps = fwPrimeSteps(3, FW_EDGES3);
  const last = steps[steps.length - 1];
  const out = steps.slice();
  const neg = last.D[1][1] < 0;
  out.push({ line: null, banner: neg ? `d_11 = ${last.D[1][1]} < 0: negativ sykel` : "Ingen negativ sykel", what: neg ? "Veien 1 → 2 → 1 har vekt 1 + (−3) = −2. Den er negativ, og avstandene i matrisen er ikke meningsfulle lenger." : "", why: "Pensum forutsetter at det ikke finnes negative sykler. Sjekken d_ii < 0 er en utvidelse utenfor pensumteksten.", D: last.D, Pi: last.Pi, hi: null, changed: null, k: null, state: {}, tags: {}, tree: [] });
  return out;
})();
export function SimFwNeg() {
  return (
    <AlgoPlayer fit title="Negativ sykel: d_11 blir negativ" steps={FWN_STEPS} codeLines={FWP_CODE}
      legend={[[CL.cur, "(i, j)"], [CL.blu, "(i, k)"], [CL.piv, "(k, j)"], [CL.ok, "endret"]]}
      intro={"Kantene 1 → 2 har vekt 1, og kanten 2 → 1 har vekt −3. Sykelen 1 → 2 → 1 har negativ vekt, så korteste vei er ikke veldefinert."}
      varNotes={[["d_11", "avstanden fra 1 til 1 skal være 0, men blir negativ"]]}
      render={st => (
        <div>
          <MatView M={st.D} n={3} title="D" hi={st.hi} changed={st.changed} />
          <GraphBoard nodes={FW_NODES3} edges={FW_EDGES3} directed h={200} />
        </div>
      )} />
  );
}

// ---- TRANSITIVE-CLOSURE(G, n) og den reduserte TRANSITIVE-CLOSURE' ----
export const TC_CODE = [
  { hdr: true, t: "TRANSITIVE-CLOSURE(G, n)" },
  { n: "1", ln: 1, t: "let T(0) = (t_ij(0)) be a new n × n matrix", m: "Den første matrisen." },
  { n: "2", ln: 2, t: "for i = 1 to n", m: "Radene." },
  { n: "3", ln: 3, t: "  for j = 1 to n", m: "Kolonnene." },
  { n: "4", ln: 4, t: "    if i == j or (i, j) ∈ G.E", m: "Samme node, eller en kant fra i til j?" },
  { n: "5", ln: 5, t: "      t_ij(0) = 1", m: "Ja: det finnes en vei." },
  { n: "6", ln: 6, t: "    else t_ij(0) = 0", m: "Nei: ingen vei ennå." },
  { n: "7", ln: 7, t: "for k = 1 to n", m: "Legg til mellomnode k." },
  { n: "8", ln: 8, t: "  let T(k) = (t_ij(k)) be a new n × n matrix", m: "En ny matrise for denne k-en." },
  { n: "9", ln: 9, t: "  for i = 1 to n", m: "Radene." },
  { n: "10", ln: 10, t: "    for j = 1 to n", m: "Kolonnene." },
  { n: "11", ln: 11, t: "      t_ij(k) = t_ij(k−1) ∨ (t_ik(k−1) ∧ t_kj(k−1))", m: "Det finnes en vei fra i til j, enten før eller via k." },
  { n: "12", ln: 12, t: "return T(n)", m: "Når alle k er brukt, er T(n) den transitive lukningen." }
];
export const TCP_CODE = [
  { hdr: true, t: "TRANSITIVE-CLOSURE'(G, n)" },
  { n: "1", ln: 1, t: "initialize T", m: "T som i TRANSITIVE-CLOSURE(G, n), med én matrise." },
  { n: "2", ln: 2, t: "for k = 1 to n", m: "Mellomnoden k." },
  { n: "3", ln: 3, t: "  for i = 1 to n", m: "Radene." },
  { n: "4", ln: 4, t: "    for j = 1 to n", m: "Kolonnene." },
  { n: "5", ln: 5, t: "      t_ij = t_ij ∨ (t_ik ∧ t_kj)", m: "Det finnes en vei fra i til j via noder fra {1, …, k}?" },
  { n: "6", ln: 6, t: "return T", m: "T er den transitive lukningen." }
];

export function tcSteps(n, edges) {
  const out = [];
  const T = []; for (let i = 0; i <= n; i++) T.push(Array(n + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) T[i][j] = i === j ? 1 : 0;
  edges.forEach(([u, v]) => { T[Number(u)][Number(v)] = 1; });
  const snap = o => out.push(Object.assign({ state: {}, tags: {}, tree: [], hi: null, changed: null, cond: "", k: null, D: copyM(T) }, o));
  snap({ line: "1", banner: "T(0): 1 på diagonalen og der det finnes en kant, ellers 0", what: "Med ingen mellomnoder finnes det bare veier som er direkte kanter.", why: "Hver node er alltid nådd fra seg selv." });
  for (let k = 1; k <= n; k++) {
    snap({ line: "7", banner: `k = ${k}: lovlig mellomnode`, what: `Nå kan veier gå via node ${k}.`, k: k });
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
      const a = T[i][j], b = T[i][k] && T[k][j] ? 1 : 0;
      const nytt = a || b ? 1 : 0;
      const endret = nytt !== a;
      T[i][j] = nytt;
      out.push({ line: ["9", "10", "11"], banner: `t_${i}${j} = ${a} ∨ (${T[i][k]} ∧ ${T[k][j]}) = ${nytt}`, what: endret ? `Vi fant en ny vei ${i} ⇝ ${j} via ${k}.` : (a ? `Det var allerede en vei fra ${i} til ${j}.` : `Ingen vei fra ${i} til ${j} via ${k}.`), cond: `t_${i}${k} ∧ t_${k}${j} = 1? ${b ? "Ja" : "Nei"}`, hi: { i, j, k }, changed: endret ? [i, j] : null, D: copyM(T), k: k });
    }
  }
  out.push({ line: "12", banner: "return T: alle par der det finnes en vei", what: "Alle 1-ere er par (i, j) der det finnes en vei fra i til j.", why: "Dette er den transitive lukningen G* = (V, E*).", D: copyM(T), hi: null, changed: null, k: null, state: {}, tags: {}, tree: [] });
  return out;
}
export const TC_STEPS = tcSteps(4, TC_EDGES);

export function SimTransClosure() {
  return (
    <AlgoPlayer fit title="Transitiv lukning: 1 hvis det finnes en vei fra i til j" steps={TC_STEPS} codeLines={TCP_CODE}
      legend={[[CL.cur, "(i, j)"], [CL.blu, "(i, k)"], [CL.piv, "(k, j)"], [CL.ok, "ny vei i dette steget"]]}
      intro={"En transitiv lukning svarer på ja eller nei: finnes det en vei fra i til j? Vi bruker den samme idéen som Floyd-Warshall, men med 1 og 0 i stedet for avstander."}
      varNotes={[["t_ij", "1 hvis det finnes en vei fra i til j"], ["k", "lovlig mellomnode"]]}
      render={st => (
        <div>
          <MatView M={st.D} n={4} title={st.k ? `T(${st.k})` : "T"} hi={st.hi} changed={st.changed} fmt={x => String(x)} />
          <GraphBoard nodes={TC_NODES} edges={TC_EDGES} directed cur={st.hi ? String(st.hi.k) : null} h={200} />
        </div>
      )} />
  );
}
