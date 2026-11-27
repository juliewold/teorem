// Migrert fra TDT4120-artifacten (41-lec11-sim.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";

// ---------- Korteste vei mellom alle par (forelesning 11): Floyd-Warshall, utskrift og transitiv lukning ----------
// Fargene følger variablene i hele artifacten: i blå, j oransje, k fuchsia, d gulbrun.
// Grønn tekst og grønn sti viser ny, kortere verdi eller veien som er brukt.

export const FW_INF = Infinity;
// Eksempelgraf med 4 noder. Plassene er faste, så grafen og matrisene kan sammenlignes steg for steg.
export const FW_POS4 = { 1: [60, 50], 2: [240, 50], 3: [240, 170], 4: [60, 170] };
export const FW_EDGES4 = [[1, 2, 3], [1, 4, 7], [2, 1, 8], [2, 3, 2], [3, 1, 5], [3, 4, 1], [4, 1, 2]];
// Graf med negativ sykel: 2 → 1 → 2 har vekt −3 + 1 = −2.
export const FW_POS3 = { 1: [60, 50], 2: [240, 50], 3: [150, 170] };
export const FW_EDGES3 = [[1, 2, 1], [2, 1, -3], [2, 3, 2], [3, 1, 4]];

export const mq = s => "$" + s + "$";
export const fmtN = x => (x === FW_INF ? "\\infty" : String(x));
export const fmtT = x => (x === FW_INF ? "∞" : String(x));

export function fwInitM(n, edges) {
  const W = [];
  for (let i = 0; i <= n; i++) { W[i] = []; for (let j = 0; j <= n; j++) W[i][j] = i === j ? 0 : FW_INF; }
  edges.forEach(([a, b, w]) => { W[a][b] = w; });
  return W;
}
export function piInitM(n, W) {
  const P = [];
  for (let i = 0; i <= n; i++) { P[i] = []; for (let j = 0; j <= n; j++) P[i][j] = (i !== j && W[i][j] !== FW_INF) ? i : null; }
  return P;
}
export const cpM = M => M.map(r => r.slice());

// Kjører Floyd-Warshall steg for steg. Hvert steg har en kopi av matrisene, så alle steg kan vises samtidig.
export function fwSteps(n, edges) {
  const W = fwInitM(n, edges);
  let D = cpM(W);
  let P = cpM(piInitM(n, W));
  // PA[i][j] er veien (listen av noder) som D[i][j] representerer. Den brukes til å tegne veien i grafen.
  let PA = [];
  for (let i = 0; i <= n; i++) { PA[i] = []; for (let j = 0; j <= n; j++) PA[i][j] = i === j ? [i] : (W[i][j] !== FW_INF ? [i, j] : null); }
  const nodesTxt = p => (p ? p.join(" → ") : "ingen vei");
  const out = [];
  const push = o => out.push(Object.assign({ D: cpM(D), P: cpM(P), Dold: null, Pold: null, k: null, i: null, j: null, hi: null, uik: null, ukj: null, chg: null, pathColors: null, edges: edges }, o));
  push({ kind: "init", line: "2", banner: "Start: D(0) = W. Diagonalen er 0, og ∞ betyr at det ikke finnes kant.", what: "Hver kant (a, b) med vekt w gir cella (a, b) verdien w. Grafen og matrisen viser det samme.", why: "Dette er den enkleste avstanden: en kant, uten mellomnoder.", vars: [["n", n, "v-m"]] });
  for (let k = 1; k <= n; k++) {
    const Dold = cpM(D), Pold = cpM(P), PAold = PA.map(r => r.map(x => (x ? x.slice() : x)));
    push({ kind: "k", k, line: "3", Dold, Pold, banner: "$k = " + k + "$: nodene $1$ til $" + k + "$ får være mellomnoder", what: "Nå spør vi for hvert par om veien blir kortere når vi får gå via node " + k + ".", why: "Vi leser fra D(k−1) og skriver til en ny matrise D(k).", vars: [["k", k, "v-k"]] });
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const g = Dold[i][j], a = Dold[i][k], b = Dold[k][j], s = a + b, ch = s < g;
        // Veien i grafen for hver del av utregningen: i → k (blå), k → j (oransje), og den nye veien (grønn) hvis den blir kortere.
        const pIK = PAold[i][k], pKJ = PAold[k][j];
        const pNew = ch ? pIK.concat(pKJ.slice(1)) : null;
        const pc = {};
        const addEdges = (p, col) => { if (p) for (let t = 0; t + 1 < p.length; t++) pc[p[t] + "-" + p[t + 1]] = col; };
        addEdges(pIK, "var(--v-i)"); addEdges(pKJ, "var(--v-j)"); addEdges(pNew, "#16a34a");
        const pw = "Vei fra [[blue:$i$]] til [[fuchsia:$k$]] (blå i grafen): " + nodesTxt(pIK) + ". Vei fra [[fuchsia:$k$]] til [[orange:$j$]] (oransje i grafen): " + nodesTxt(pKJ) + ". ";
        if (ch) { D[i][j] = s; P[i][j] = Pold[k][j]; PA[i][j] = pNew; }
        const nv = Math.min(g, s);
        const hdr = "[[fuchsia:$k = " + k + "$]], [[blue:$i = " + i + "$]], [[orange:$j = " + j + "$]]";
        push({
          kind: "cell", k, i, j, line: "7", Dold, Pold, hi: [i, j], uik: [i, k], ukj: [k, j], chg: ch ? [i, j] : null, pathColors: pc,
          banner: hdr + ": " + mq("\\min(" + fmtN(g) + ",\\ " + fmtN(a) + " + " + fmtN(b) + ") = " + fmtN(nv)),
          what: pw + "[[amber:$d_{ij}$]] er " + mq(fmtN(g)) + " fra før. Vi bruker [[blue:$d_{ik}$]] = " + mq(fmtN(a)) + " og [[orange:$d_{kj}$]] = " + mq(fmtN(b)) + ". Summen er " + mq(fmtN(s)) + (ch ? ", og veien " + nodesTxt(pNew) + " (grønn) er kortere." : ", så veien via k er ikke kortere."),
          why: ch ? "Veien via " + mq(k) + " er kortere, så cella blir " + mq(fmtN(nv)) + ". Den grønne skriften viser endringen." : "Veien via " + mq(k) + " er ikke kortere, så vi beholder " + mq(fmtN(g)) + ".",
          vars: [["i", i, "v-i"], ["j", j, "v-j"], ["k", k, "v-k"], ["d", fmtT(nv), "v-d"]]
        });
      }
    }
  }
  const neg = [];
  for (let i = 1; i <= n; i++) if (D[i][i] < 0) neg.push(i);
  push({ kind: "end", line: "8", banner: neg.length ? "Ferdig. Diagonalen har negativt tall, så det finnes en negativ sykel." : "Ferdig: D(" + n + ") inneholder korteste avstand mellom alle par.", what: neg.length ? "Diagonalen viser en negativ sykel gjennom nodene " + neg.join(", ") + ". Da finnes det ingen korteste vei i de cellene." : "Tabellen viser avstanden fra raden til kolonnen. Diagonalen er 0, så det finnes ingen negativ sykel.", why: "Floyd-Warshall bruker Θ(n³) tid, uten å kjøre Dijkstra n ganger.", vars: [["n", n, "v-m"]] });
  return out;
}

export const FW_STEPS = fwSteps(4, FW_EDGES4);
export const FW_FIN = FW_STEPS[FW_STEPS.length - 1];
export const FW_NEG_STEPS = fwSteps(3, FW_EDGES3);

// Utskrift av stien fra π, som i PRINT-ALL-PAIRS-SHORTEST-PATH. Gir en liste med steg og utskrevne noder.
export function fwPrintTrace(P, i0, j0) {
  const out = [];
  const printed = [];
  const rec = (a, b, depth) => {
    out.push({ a, b, depth, state: "call", printed: printed.slice() });
    if (a === b) {
      printed.push(a);
      out.push({ a, b, depth, state: "self", printed: printed.slice() });
      return;
    }
    if (P[a][b] === null) {
      out.push({ a, b, depth, state: "nil", printed: printed.slice() });
      return;
    }
    rec(a, P[a][b], depth + 1);
    printed.push(b);
    out.push({ a, b, depth, state: "after", printed: printed.slice() });
  };
  rec(i0, j0, 0);
  return out;
}
export function fwPathNodes(P, i, j) {
  const tr = fwPrintTrace(P, i, j);
  const last = tr[tr.length - 1];
  return last.printed;
}

// Transitiv lukning: T(0) har 1 på diagonalen og der det finnes kant. Vi bruker én tabell, som i forelesningen.
export function tcSteps(n, edges) {
  const T = [];
  for (let i = 0; i <= n; i++) { T[i] = []; for (let j = 0; j <= n; j++) T[i][j] = i === j ? 1 : 0; }
  edges.forEach(([a, b]) => { T[a][b] = 1; });
  const out = [];
  const push = o => out.push(Object.assign({ T: cpM(T), k: null, i: null, j: null, hi: null, uik: null, ukj: null, chg: null, edges: edges }, o));
  push({ kind: "init", line: "1", banner: "Start: T(0). Vi setter 1 på diagonalen og der det finnes en kant.", what: "1 betyr at det finnes en vei, og 0 betyr at det ikke finnes noen vei.", why: "Her er det ingen vekter. Bare om veien finnes teller.", vars: [["n", n, "v-m"]] });
  for (let k = 1; k <= n; k++) {
    push({ kind: "k", k, line: "2", banner: "$k = " + k + "$: vi får nå lov til å gå via node " + k, what: "Nå sjekker vi for hvert par om det finnes en vei via " + k + ".", why: "Én tabell er nok, siden en vei som bruker flere noder kan bygges av veier vi allerede har funnet.", vars: [["k", k, "v-k"]] });
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const tij = T[i][j], tik = T[i][k], tkj = T[k][j];
        const nv = tij | (tik & tkj);
        const ch = nv !== tij;
        T[i][j] = nv;
        const hdr = "[[fuchsia:$k = " + k + "$]], [[blue:$i = " + i + "$]], [[orange:$j = " + j + "$]]";
        push({
          kind: "cell", k, i, j, line: "5", hi: [i, j], uik: [i, k], ukj: [k, j], chg: ch ? [i, j] : null,
          banner: hdr + ": " + mq("t_{ij} = " + tij + " \\lor (" + tik + " \\land " + tkj + ") = " + nv),
          what: "Det finnes en vei fra [[blue:$i$]] til [[orange:$j$]] via [[fuchsia:$k$]] hvis det finnes en vei fra [[blue:$i$]] til [[fuchsia:$k$]] og en fra [[fuchsia:$k$]] til [[orange:$j$]].",
          why: ch ? "Ny vei via " + mq(k) + ", så cella blir 1." : "Ingen ny vei via " + mq(k) + ", så cella står som før.",
          vars: [["i", i, "v-i"], ["j", j, "v-j"], ["k", k, "v-k"]]
        });
      }
    }
  }
  push({ kind: "end", line: "6", banner: "Ferdig: T(n) viser om det finnes en vei mellom hvert par.", what: "1 i en celle betyr at veien finnes. 0 betyr at det ikke finnes noen vei.", why: "Her forsvinner lengden på veien. Vi vet bare om den finnes.", vars: [] });
  return out;
}
export const TC11_STEPS = tcSteps(4, FW_EDGES4);

export const FW_CODE = [
  { hdr: true, t: "FLOYD-WARSHALL(W)" },
  { n: "1", t: "n = W.rows", m: "n er antall noder." },
  { n: "2", t: "D(0) = W", m: "Start med vektmatrisen: 0 på diagonalen, og ∞ der det ikke finnes kant." },
  { n: "3", t: "for k = 1 to n", m: "k er den nye mellomnoden vi tillater." },
  { n: "4", t: "  let D(k) be a new n × n matrix", m: "En ny matrise. Vi leser fra D(k−1) og skriver til D(k)." },
  { n: "5", t: "  for i = 1 to n", m: "Alle radene (start)." },
  { n: "6", t: "    for j = 1 to n", m: "Alle kolonnene (mål)." },
  { n: "7", t: "      d(k)ij = min(d(k−1)ij, d(k−1)ik + d(k−1)kj)", m: "Enten bruker vi ikke k, eller vi går i → k → j. Velg den korteste." },
  { n: "8", t: "return D(n)", m: "Når alle k er brukt, er D(n) avstandene mellom alle par." }
];

export const PRINT_CODE = [
  { hdr: true, t: "PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)" },
  { n: "1", t: "if i == j", m: "Stien fra i til seg selv er bare i." },
  { n: "2", t: "  print i", m: "Vi er framme ved startnoden, så vi skriver den." },
  { n: "3", t: "else if π_ij == NIL", m: "Ingen vei fra i til j." },
  { n: "4", t: "  print „ingen sti“", m: "Det finnes ingen vei å skrive ut." },
  { n: "5", t: "else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_ij)", m: "Først skriver vi stien fra i til forgjengeren til j." },
  { n: "6", t: "  print j", m: "Så skriver vi j til slutt." }
];

export const TC11_CODE = [
  { hdr: true, t: "TRANSITIVE-CLOSURE(G)" },
  { n: "1", t: "T(0) = A, med 1 på diagonalen", m: "1 der det finnes kant, eller i = j. 0 ellers." },
  { n: "2", t: "for k = 1 to n", m: "k er den nye mellomnoden vi tillater." },
  { n: "3", t: "  for i = 1 to n", m: "" },
  { n: "4", t: "    for j = 1 to n", m: "" },
  { n: "5", t: "      t_ij = t_ij ∨ (t_ik ∧ t_kj)", m: "Det finnes en vei fra i til j, enten før eller via k." },
  { n: "6", t: "return T", m: "" }
];
// Linjenummeret vises under pseudokoden, så hver linje trenger ln.
[FW_CODE, PRINT_CODE, TC11_CODE].forEach(code => code.forEach(l => { if (!l.hdr) l.ln = Number(l.n); }));

// Matrise med fargede indekser. Cellen som regnes ut er gul, cella for i,k er blå og cella for k,j er oransje.
export function FwMat({ M, n, hi, uik, ukj, k, chg, fmt, emphasize }) {
  const idx = []; for (let v = 1; v <= n; v++) idx.push(v);
  const eq = (p, q) => !!p && !!q && p[0] === q[0] && p[1] === q[1];
  const tint = (i, j) => (eq([i, j], hi) ? "var(--amber-soft)" : eq([i, j], uik) ? "var(--blue-soft)" : eq([i, j], ukj) ? "var(--orange-soft)" : undefined);
  const show = fmt || (x => fmtT(x));
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%" }}>
      <table className="tab" style={{ fontSize: 15, margin: 0 }}>
        <thead><tr><th>i \ j</th>{idx.map(j => <th key={j} style={{ textAlign: "center", color: k === j ? "var(--v-k)" : "var(--v-j)" }}>{j}</th>)}</tr></thead>
        <tbody>
          {idx.map(i => (
            <tr key={i}>
              <th style={{ textAlign: "center", color: k === i ? "var(--v-k)" : "var(--v-i)" }}>{i}</th>
              {idx.map(j => {
                const val = M[i][j];
                const isChg = eq([i, j], chg);
                const neg = typeof val === "number" && val < 0;
                return <td key={j} style={{ background: tint(i, j), color: neg ? "var(--red)" : isChg ? "var(--green)" : undefined, fontWeight: eq([i, j], hi) || isChg || neg ? 800 : 500, textAlign: "center", minWidth: 40 }}>{show(val)}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Grafen med faste plasser. i, j og k får samme farge som i matrisene. Grønne kanter er veien vi har brukt.
export function FwGraph({ pos, edges, i, j, k, path, hiEdge, showW, pathColors }) {
  const ids = Object.keys(pos).map(Number);
  const pathSet = path || [];
  const hasRev = (a, b) => edges.some(e => e[0] === b && e[1] === a);
  const fill = v => (v === i ? "var(--v-i)" : v === j ? "var(--v-j)" : v === k ? "var(--v-k)" : "var(--surface)");
  const txt = v => (v === i || v === j || v === k ? "#fff" : "var(--fg)");
  return (
    <svg viewBox="0 0 300 220" width="260" role="img" aria-label="Graf" style={{ maxWidth: "100%", height: "auto" }}>
      <defs><marker id="fwarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker></defs>
      {edges.map(([a, b, w]) => {
        const p = pos[a], q = pos[b];
        const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
        const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
        const off = hasRev(a, b) ? (a < b ? 7 : -7) : 0;
        const x1 = p[0] + ux * 18 + nx * off, y1 = p[1] + uy * 18 + ny * off;
        const x2 = q[0] - ux * 18 + nx * off, y2 = q[1] - uy * 18 + ny * off;
        const isHi = !!hiEdge && hiEdge[0] === a && hiEdge[1] === b;
        const onPath = pathSet.indexOf(a + "-" + b) >= 0;
        const pcol = pathColors ? pathColors[a + "-" + b] : undefined;
        const col = isHi ? "var(--v-i)" : pcol ? pcol : onPath ? "#16a34a" : "var(--muted)";
        return (
          <g key={a + "-" + b}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={isHi || onPath || pcol ? 4 : 2} markerEnd="url(#fwarrow)" />
            {showW !== false && <text x={(x1 + x2) / 2 + nx * (off + 10)} y={(y1 + y2) / 2 + ny * (off + 10)} textAnchor="middle" fontSize="13" fontWeight="800" fill={col}>{w}</text>}
          </g>
        );
      })}
      {ids.map(v => (
        <g key={v}>
          <circle cx={pos[v][0]} cy={pos[v][1]} r="17" fill={fill(v)} stroke="var(--fg)" strokeWidth="1.5" />
          <text x={pos[v][0]} y={pos[v][1] + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={txt(v)}>{v}</text>
        </g>
      ))}
    </svg>
  );
}

export function FwView({ st, n, pos, edges, showW }) {
  const isCell = st.kind === "cell";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
      <FwGraph pos={pos} edges={edges} i={st.i} j={st.j} k={st.k} showW={showW} pathColors={st.pathColors} />
      {st.Dold && <div><div className="small muted">D(k−1), før</div><FwMat M={st.Dold} n={n} hi={isCell ? st.hi : null} uik={isCell ? st.uik : null} ukj={isCell ? st.ukj : null} k={st.k} /></div>}
      <div><div className="small muted">{st.kind === "init" ? "D(0) = W" : "D(k), så langt"}</div><FwMat M={st.D} n={n} hi={isCell ? st.hi : null} uik={isCell ? st.uik : null} ukj={isCell ? st.ukj : null} k={st.k} chg={st.chg} /></div>
    </div>
  );
}

export function SimFloyd() {
  return (
    <AlgoPlayer fit title="Floyd-Warshall: korteste vei mellom alle par" steps={FW_STEPS} codeLines={FW_CODE}
      legend={[["var(--v-i)", "i: rad, og veien i → k (blå kant)"], ["var(--v-j)", "j: kolonne, og veien k → j (oransje kant)"], ["var(--v-k)", "k: tillatt mellomnode"], ["var(--amber-soft)", "cella vi regner ut"], ["#16a34a", "ny, kortere vei (grønn kant)"]]}
      intro="Floyd-Warshall finner avstanden mellom alle par. For hvert k sjekker vi om veien fra i til j blir kortere når vi får gå via k."
      start={<div className="small">Fire noder og sju kanter. Matrisen starter med kantvektene, 0 på diagonalen og ∞ der det ikke finnes kant.</div>}
      varNotes={[["i og j", "rad og kolonne i matrisen (blå og oransje)"], ["k", "mellomnoden vi nå tillater (fuchsia)"], ["d", "avstanden vi har funnet så langt (gulbrun)"]]}
      render={st => <FwView st={st} n={4} pos={FW_POS4} edges={FW_EDGES4} showW={true} />} />
  );
}

export function SimFwNeg() {
  return (
    <AlgoPlayer fit title="Floyd-Warshall med negativ sykel" steps={FW_NEG_STEPS} codeLines={FW_CODE}
      legend={[["var(--v-i)", "i"], ["var(--v-j)", "j"], ["var(--v-k)", "k"], ["var(--red)", "negativt tall på diagonalen"]]}
      intro="Vi bruker samme regel som før. Men når grafen har en negativ sykel, blir noen avstander stadig mindre, og tallene mister mening."
      start={<div className="small">Tre noder. Sykelen 1 → 2 → 1 har vekt 1 + (−3) = −2.</div>}
      varNotes={[["diagonalen", "d_ii skal være 0. Et negativt tall betyr en negativ sykel gjennom i"]]}
      render={st => <FwView st={st} n={3} pos={FW_POS3} edges={FW_EDGES3} showW={true} />} />
  );
}

// Steg 1: grafen. Steg 2–8: hver kant settes inn i W. Steg 9–11: korteste vei i D, med veien tegnet i grafen.
export function fwLinkSteps() {
  const steps = [];
  const W0 = fwInitM(4, []);
  steps.push({ kind: "graph", W: cpM(W0), hi: null, path: [], hiEdge: null, banner: "Grafen, vektmatrisen W og avstandsmatrisen D hører sammen.", what: "Hver kant (a, b) med vekt w gir cella W[a][b] = w. Ellers er cella ∞, og diagonalen er 0.", why: "Pil fra a til b betyr at kanten går fra a til b. Matrisen leser vi rad for rad: rad = start, kolonne = mål." });
  let W = cpM(W0);
  FW_EDGES4.forEach(([a, b, w]) => {
    W[a][b] = w;
    steps.push({ kind: "edge", W: cpM(W), hi: [a, b], path: [], hiEdge: [a, b], banner: "Kanten " + a + " → " + b + " med vekt " + w + " gir W[" + a + "][" + b + "] = " + w + ".", what: "Den blå kanten i grafen er den samme som den blå cella i W.", why: "Kanter som ikke finnes, står som ∞ i W." });
  });
  const Dfin = FW_FIN.D, Pfin = FW_FIN.P;
  const pairs = [[1, 3], [4, 2], [3, 3]];
  pairs.forEach(([i, j]) => {
    const nodes = fwPathNodes(Pfin, i, j);
    const pathEdges = [];
    let sum = [];
    for (let t = 0; t + 1 < nodes.length; t++) {
      pathEdges.push(nodes[t] + "-" + nodes[t + 1]);
      const e = FW_EDGES4.find(x => x[0] === nodes[t] && x[1] === nodes[t + 1]);
      sum.push(e ? e[2] : 0);
    }
    const dist = Dfin[i][j];
    const sumTxt = sum.length ? sum.join(" + ") + " = " + dist : "0 (vi er allerede i " + i + ")";
    steps.push({ kind: "pair", W: null, D: cpM(Dfin), hi: [i, j], path: pathEdges, hiEdge: null, pairNodes: nodes,
      banner: "$d_{" + i + j + "} = " + fmtN(dist) + "$: korteste vei er " + nodes.join(" → "),
      what: "Veien er " + nodes.join(" → ") + ". Vi legger sammen kantvektene: " + sumTxt + ".",
      why: "Cella (" + i + ", " + j + ") i D ligger på samme sted som par " + i + " → " + j + " i grafen." });
  });
  return steps;
}
export const FW_LINK_STEPS = fwLinkSteps();

export function SimFwLink() {
  return (
    <AlgoPlayer fit title="Graf, vektmatrise W og avstandsmatrise D" steps={FW_LINK_STEPS}
      legend={[["var(--v-i)", "i og kanten vi ser på"], ["#16a34a", "vei i grafen"], ["var(--amber-soft)", "cella vi ser på"]]}
      intro="Grafen, vektmatrisen W og avstandsmatrisen D sier det samme på tre måter. Vi går gjennom kantene og ser hvor de havner i matrisene."
      render={st => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
          <FwGraph pos={FW_POS4} edges={FW_EDGES4} i={null} j={null} k={null} path={st.path} hiEdge={st.hiEdge} showW={true} />
          <div>
            <div className="small muted">{st.kind === "pair" ? "D (avstander)" : "W (kantvekter)"}</div>
            <FwMat M={st.kind === "pair" ? st.D : st.W} n={4} hi={st.hi} uik={null} ukj={null} k={null} />
          </div>
        </div>
      )} />
  );
}

// Utskrift av stien fra π for paret (1, 3), steg for steg.
export function fwPrintSteps() {
  const tr = fwPrintTrace(FW_FIN.P, 1, 3);
  const steps = [];
  let path = [];
  tr.forEach(t => {
    if (t.state === "call") {
      steps.push({ line: t.a === t.b ? "1" : "5", a: t.a, b: t.b, printed: t.printed, path: path.slice(), banner: "PRINT(π, " + t.a + ", " + t.b + ")" + (t.a === t.b ? ": i = j, så vi skriver " + t.a + "." : ": først stien fram til " + FW_FIN.P[t.a][t.b] + ", så skriver vi " + t.b + "."), what: t.a === t.b ? "Stien fra " + t.a + " til seg selv er bare " + t.a + "." : "Vi slår opp π(" + t.a + ", " + t.b + ") = " + FW_FIN.P[t.a][t.b] + ". Det er forgjengeren til " + t.b + " på veien fra " + t.a + ".", why: "Rekursjonen gjør at vi skriver stien i riktig rekkefølge." });
    } else if (t.state === "self") {
      steps.push({ line: "2", a: t.a, b: t.b, printed: t.printed, path: path.slice(), banner: "Skriv ut " + t.a + ".", what: "Vi har kommet til startnoden. Utskriften er nå " + t.printed.join(" → ") + ".", why: "Nå tilbake fra rekursjonen: vi skriver resten av stien." });
    } else if (t.state === "after") {
      path = []; for (let q = 0; q + 1 < t.printed.length; q++) path.push(t.printed[q] + "-" + t.printed[q + 1]);
      steps.push({ line: "6", a: t.a, b: t.b, printed: t.printed, path: path.slice(), banner: "Skriv ut " + t.b + ".", what: "Utskriften er nå " + t.printed.join(" → ") + ".", why: "Vi snur ikke rekkefølgen, siden rekursjonen skriver fra start til mål." });
    }
  });
  return steps;
}
export const FW_PRINT_STEPS = fwPrintSteps();

export function SimFwPath() {
  return (
    <AlgoPlayer fit title="Utskrift av korteste vei fra forgjengermatrisen π" steps={FW_PRINT_STEPS} codeLines={PRINT_CODE}
      legend={[["var(--v-i)", "i: startnode"], ["var(--v-j)", "j: sluttnode"], ["#16a34a", "vei som er skrevet ut"]]}
      intro="Vi har π for alle par. For å skrive ut stien fra 1 til 3 går vi bakover fra 3 og bruker forgjengeren til hver node."
      start={<div className="small">Matrisen π er den ferdige forgjengermatrisen. Stien fra 1 til 3 er 1 → 2 → 3, med lengde 3 + 2 = 5.</div>}
      varNotes={[["π_ij", "forgjengeren til j på korteste vei fra i. NIL betyr at det ikke finnes vei eller at i = j."]]}
      render={st => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
          <FwGraph pos={FW_POS4} edges={FW_EDGES4} i={1} j={3} k={null} path={st.path} showW={false} />
          <div>
            <div className="small muted">Utskrift så langt</div>
            <div style={{ fontSize: 20, fontWeight: 800, minHeight: 28 }}>{st.printed.length ? st.printed.join(" → ") : "–"}</div>
          </div>
        </div>
      )} />
  );
}

export function SimTransClosure() {
  return (
    <AlgoPlayer fit title="Transitiv lukning: finnes det en vei?" steps={TC11_STEPS} codeLines={TC11_CODE}
      legend={[["var(--v-i)", "i"], ["var(--v-j)", "j"], ["var(--v-k)", "k"], ["var(--amber-soft)", "cella vi regner ut"], ["var(--blue-soft)", "t_ik brukt"], ["var(--orange-soft)", "t_kj brukt"]]}
      intro="Transitiv lukning er Floyd-Warshall der vi bare bryr oss om det finnes en vei. Vi bytter min med ∨ (eller), og + med ∧ (og)."
      start={<div className="small">Samme fire noder som i Floyd-Warshall. Der det finnes en kant, står 1 i matrisen.</div>}
      varNotes={[["t_ij", "1 hvis det finnes en vei fra i til j, 0 hvis ikke"], ["k", "den tillatte mellomnoden (fuchsia)"]]}
      render={st => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
          <FwGraph pos={FW_POS4} edges={FW_EDGES4} i={st.i} j={st.j} k={st.k} showW={false} />
          <div>
            <div className="small muted">T(k), så langt</div>
            <FwMat M={st.T} n={4} hi={st.hi} uik={st.uik} ukj={st.ukj} k={st.k} chg={st.chg} fmt={x => String(x)} />
          </div>
        </div>
      )} />
  );
}

