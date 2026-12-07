// @ts-nocheck
// Statiske forhåndsvisninger for kortene i Algoritmebanken. Ingen simulering kjører her.
// Hver algoritme har sin egen figur, med et representativt steg (for eksempel tilstanden etter en
// partisjon eller ett valg i en graf). Farger er CSS-variabler, så figurene følger lys og mørk modus.
import * as React from "react";

const W = 240, H = 112;
const C = { hl: "var(--purple)", a: "var(--blue)", b: "var(--orange)", ok: "var(--green)", bad: "var(--red)", am: "var(--amber)", mu: "var(--muted)" };

function Svg({ children, label }) {
  return (
    <svg viewBox={"0 0 " + W + " " + H} width="100%" height={H} role="img" aria-label={label} style={{ display: "block" }}>
      <defs>
        <marker id="alg-arr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" style={{ fill: "var(--muted)" }} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}
function Tx({ x, y, t, c, size = 10, w = 600, anchor = "start" }) {
  // Stilarket setter skriftstørrelsen til 13px og overstyrer fontSize. Tekster som da ikke får plass fra x til kanten,
  // krympes med inline stil. Er ikke det nok, presses de sammen. Korte tekster vises som før.
  const str = String(t);
  const plass = (anchor === "middle" ? 2 * Math.min(x, W - x) : anchor === "end" ? x : W - x) - 3;
  const em = Math.max(1, str.length) * (w >= 600 ? 0.57 : 0.52);
  const forLang = em * 13 > plass;
  const fs = Math.max(8.5, plass / em);
  return <text x={x} y={y} fontSize={size} fontWeight={w} textAnchor={anchor} textLength={forLang && em * fs > plass + 0.5 ? plass : undefined} lengthAdjust="spacingAndGlyphs" style={{ fill: c || "var(--fg)", fontSize: forLang ? Math.min(13, fs) : undefined }}>{t}</text>;
}
function Box({ x, y, s = 22, v, c, dim, cross, lab, labC, fs = 11 }) {
  return (
    <g opacity={dim ? 0.3 : 1}>
      <rect x={x} y={y} width={s} height={s} rx={4} style={{ fill: c || "var(--surface)", fillOpacity: c ? 0.22 : 1, stroke: c || "var(--line)" }} strokeWidth={c ? 2 : 1} />
      <text x={x + s / 2} y={y + s / 2 + fs / 3} textAnchor="middle" fontSize={fs} style={{ fill: "var(--fg)" }}>{v}</text>
      {lab && <text x={x + s / 2} y={y - 3} textAnchor="middle" fontSize={9} style={{ fill: labC || c || "var(--muted)" }}>{lab}</text>}
      {cross && <line x1={x} y1={y + s} x2={x + s} y2={y} strokeWidth={1.5} style={{ stroke: "var(--red)" }} />}
    </g>
  );
}
function Arr({ x, y, vals, s = 22, gap = 3, m = {}, lab = {}, dim = [], fs }) {
  return <g>{vals.map((v, i) => <Box key={i} x={x + i * (s + gap)} y={y} s={s} v={v} c={m[i]} lab={lab[i]} dim={dim.includes(i)} fs={fs} />)}</g>;
}
function Nd({ x, y, v, c, r = 11, lab, dim, fs = 10 }) {
  return (
    <g opacity={dim ? 0.3 : 1}>
      <circle cx={x} cy={y} r={r} strokeWidth={c ? 2 : 1.2} style={{ fill: c || "var(--surface)", fillOpacity: c ? 0.25 : 1, stroke: c || "var(--fg)" }} />
      <text x={x} y={y + fs / 3} textAnchor="middle" fontSize={fs} fontWeight={700} style={{ fill: "var(--fg)" }}>{v}</text>
      {lab && <text x={x} y={y - r - 3} textAnchor="middle" fontSize={9} style={{ fill: c || "var(--muted)" }}>{lab}</text>}
    </g>
  );
}
function Ln({ x1, y1, x2, y2, c, dash, w = 1.5, lab, arrow, dx = 0, dy = -3 }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={w} strokeDasharray={dash ? "4 3" : undefined} markerEnd={arrow ? "url(#alg-arr)" : undefined} style={{ stroke: c || "var(--muted)" }} />
      {lab !== undefined && <text x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 + dy} textAnchor="middle" fontSize={9} style={{ fill: c || "var(--muted)" }}>{lab}</text>}
    </g>
  );
}
// Nettverk: nodes = {id: [x, y, label, color, labelAbove]}, edges = [a, b, opts]
function Net({ nodes, edges, r = 11, fs = 10 }) {
  return (
    <g>
      {edges.map((e, i) => {
        const [a, b, o = {}] = e;
        const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
        const dx = (x2 - x1), dy = (y2 - y1), L = Math.hypot(dx, dy) || 1;
        const sx = x1 + (dx / L) * r, sy = y1 + (dy / L) * r, ex = x2 - (dx / L) * r, ey = y2 - (dy / L) * r;
        return <Ln key={i} x1={sx} y1={sy} x2={ex} y2={ey} c={o.c} dash={o.dash} w={o.w} arrow={o.arrow} lab={o.lab} dx={o.dx || 0} dy={o.dy ?? -3} />;
      })}
      {Object.entries(nodes).map(([id, n]) => <Nd key={id} x={n[0]} y={n[1]} v={n[2]} c={n[3]} lab={n[4]} r={r} fs={fs} />)}
    </g>
  );
}
function Grid({ x, y, cw = 30, ch = 20, rows, m = {}, fs = 10 }) {
  return (
    <g>
      {rows.map((row, i) => row.map((v, j) => {
        const c = m[i + "," + j];
        return (
          <g key={i + "," + j}>
            <rect x={x + j * cw} y={y + i * ch} width={cw - 2} height={ch - 2} rx={3} style={{ fill: c || "var(--surface)", fillOpacity: c ? 0.25 : 1, stroke: c || "var(--line)" }} />
            <text x={x + j * cw + (cw - 2) / 2} y={y + i * ch + (ch - 2) / 2 + fs / 3} textAnchor="middle" fontSize={fs} style={{ fill: "var(--fg)" }}>{v}</text>
          </g>
        );
      }))}
    </g>
  );
}

// ---------- Figurer per algoritme ----------
const P = {
  "Insertion-Sort": () => (
    <Svg label="Insertion-sort: sortert del og nøkkel">
      <Arr x={10} y={40} vals={[2, 4, 5, 6, 1, 3]} s={30} gap={4} m={{ 0: C.ok, 1: C.ok, 2: C.ok, 3: C.ok, 4: C.hl }} lab={{ 4: "nøkkel" }} />
      <Tx x={10} y={98} t="sortert del" c={C.ok} size={10} />
      <Tx x={150} y={98} t="flyttes inn" c={C.hl} size={10} />
    </Svg>
  ),
  "Merge-Sort": () => (
    <Svg label="Merge-sort: deling og fletting">
      <Arr x={50} y={8} vals={[38, 27, 43, 10]} s={22} gap={4} />
      <Arr x={50} y={46} vals={[27, 38]} s={22} gap={4} m={{ 0: C.a, 1: C.a }} />
      <Arr x={108} y={46} vals={[10, 43]} s={22} gap={4} m={{ 0: C.b, 1: C.b }} />
      <Arr x={50} y={84} vals={[10, 27, 38, 43]} s={22} gap={4} m={{ 0: C.ok, 1: C.ok, 2: C.ok, 3: C.ok }} />
      <Ln x1={80} y1={32} x2={70} y2={44} arrow c="var(--muted)" />
      <Ln x1={140} y1={32} x2={130} y2={44} arrow c="var(--muted)" />
      <Ln x1={80} y1={70} x2={90} y2={82} arrow c="var(--muted)" />
      <Ln x1={130} y1={70} x2={120} y2={82} arrow c="var(--muted)" />
      <Tx x={4} y={22} t="del" c={C.mu} size={9} />
      <Tx x={4} y={60} t="sorter" c={C.mu} size={9} />
      <Tx x={4} y={98} t="flett" c={C.mu} size={9} />
    </Svg>
  ),
  "Quicksort": () => (
    <Svg label="Quicksort: pivot og partisjon">
      <Arr x={12} y={30} vals={[2, 8, 7, 1, 3, 5, 6, 4]} s={22} gap={4} m={{ 0: C.a, 1: C.b, 2: C.b, 3: C.a, 4: C.a, 5: C.b, 6: C.b, 7: C.hl }} lab={{ 7: "pivot" }} />
      <Tx x={12} y={80} t="mindre enn pivot" c={C.a} size={10} />
      <Tx x={122} y={80} t="større enn pivot" c={C.b} size={10} />
      <Tx x={12} y={100} t="PARTITION: pivot på endelig plass" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Randomized-Quicksort": () => (
    <Svg label="Randomized-Quicksort: tilfeldig pivot">
      <Arr x={12} y={30} vals={[4, 1, 7, 3, 8, 5, 2, 6]} s={22} gap={4} m={{ 0: C.a, 1: C.a, 2: C.am, 3: C.a, 4: C.b, 5: C.a, 6: C.a, 7: C.a }} lab={{ 2: "tilfeldig" }} />
      <Tx x={12} y={80} t="pivot valgt tilfeldig" c={C.am} size={10} />
      <Tx x={12} y={100} t="blå: mindre, oransje: større" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Heapsort": () => (
    <Svg label="Heapsort: heap og sortert del">
      <Net nodes={{ a: [78, 18, 8, C.hl], b: [46, 56, 6], c: [110, 56, 7], d: [22, 94, 3], e: [62, 94, 5], f: [118, 94, 2] }} edges={[["a", "b"], ["a", "c"], ["b", "d"], ["b", "e"], ["c", "f"]]} r={10} fs={9} />
      <Tx x={168} y={20} t="sortert" c={C.ok} size={10} />
      <Box x={168} y={28} s={26} v={9} c={C.ok} />
      <Tx x={168} y={76} t="heap" c={C.mu} size={10} />
    </Svg>
  ),
  "Counting-Sort": () => (
    <Svg label="Counting-sort: tellinger">
      {[2, 0, 3, 1, 2].map((c, i) => (
        <g key={i}>
          <rect x={26 + i * 42} y={92 - c * 12} width={24} height={c * 12} rx={3} style={{ fill: C.a, fillOpacity: 0.35, stroke: C.a }} />
          <Tx x={38 + i * 42} y={92 - c * 12 - 4} t={c} c={C.a} size={11} w={700} anchor="middle" />
          <Tx x={38 + i * 42} y={106} t={i} c={C.mu} size={10} anchor="middle" />
        </g>
      ))}
      <Tx x={4} y={14} t="antall per verdi 0 … 4" c={C.mu} size={10} />
    </Svg>
  ),
  "Radix-Sort": () => (
    <Svg label="Radix-sort etter enerssifferet">
      <Arr x={6} y={44} vals={[720, 355, 436, 457, 657, 329, 839]} s={26} gap={4} fs={9} lab={{ 0: "0", 1: "5", 2: "6", 3: "7", 4: "7", 5: "9", 6: "9" }} />
      <Tx x={6} y={22} t="sortert etter enerssifferet (stabil)" c={C.mu} size={10} />
      <Tx x={6} y={100} t="neste runde sorterer etter tiersifferet" c={C.hl} size={10} />
    </Svg>
  ),
  "Bucket-Sort": () => (
    <Svg label="Bucket-sort: bøtter over [0, 1)">
      {[["0,0–0,2", ["0,17"]], ["0,2–0,4", ["0,39", "0,26", "0,21"]], ["0,4–0,6", []], ["0,6–0,8", ["0,78", "0,72"]], ["0,8–1,0", ["0,94"]]].map((b, i) => (
        <g key={i}>
          <rect x={8 + i * 46} y={18} width={40} height={74} rx={4} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
          {b[1].map((v, k) => <Tx key={k} x={28 + i * 46} y={36 + k * 18} t={v} c={C.a} size={9} anchor="middle" />)}
          <Tx x={28 + i * 46} y={106} t={["0", "1", "2", "3", "4"][i]} c={C.mu} size={10} anchor="middle" />
        </g>
      ))}
    </Svg>
  ),
  "Binærsøk (Bisect)": () => (
    <Svg label="Binærsøk: midtpunkt og halvering">
      <Arr x={6} y={44} vals={[2, 5, 8, 12, 16, 23, 38]} s={26} gap={4} m={{ 3: C.hl, 4: C.a, 5: C.a, 6: C.a }} lab={{ 3: "midt" }} dim={[0, 1, 2]} />
      <Tx x={6} y={92} t="23 > 12: søket fortsetter til høyre" c={C.mu} size={10} w={400} />
      <Tx x={6} y={106} t="det halve området er forkastet" c={C.mu} size={10} w={400} />
    </Svg>
  ),
  "Randomized-Select": () => (
    <Svg label="Randomized-Select: pivot og forkastet side">
      <Arr x={6} y={40} vals={[7, 2, 9, 4, 1, 6, 3]} s={26} gap={4} m={{ 1: C.a, 4: C.a, 6: C.a, 3: C.hl, 0: C.b, 2: C.b, 5: C.b }} lab={{ 3: "pivot" }} dim={[0, 2, 5]} />
      <Tx x={6} y={90} t="k = 2 er til venstre: høyre forkastes" c={C.mu} size={10} w={400} />
      <Tx x={6} y={106} t="fortsetter bare på venstre side" c={C.mu} size={10} w={400} />
    </Svg>
  ),
  "Select": () => (
    <Svg label="Select: grupper på fem og median av medianer">
      {[[1, 3, 4, 7, 9], [0, 2, 5, 6, 8], [10, 11, 12, 13, 14]].map((g, gi) => (
        <g key={gi}>
          {g.map((v, i) => <Box key={i} x={8 + gi * 62} y={6 + i * 18} s={18} v={v} c={v === 4 || v === 5 || v === 12 ? (v === 5 ? C.hl : C.a) : undefined} />)}
        </g>
      ))}
      <Tx x={160} y={40} t="gruppemedianer" c={C.a} size={9} />
      <Tx x={160} y={72} t="pivot = 5" c={C.hl} size={10} w={700} />
      <Tx x={160} y={92} t="kjøretid O(n)" c={C.mu} size={9} />
    </Svg>
  ),
  "Tree-Search (iterativ og rekursiv)": () => (
    <Svg label="Søk i binært søketre">
      <Net nodes={{ 8: [120, 16, 8, C.hl], 3: [64, 40, 3, C.hl], 10: [176, 40, 10], 1: [40, 64, 1], 6: [92, 64, 6, C.hl], 14: [200, 64, 14], 4: [76, 88, 4, C.ok], 7: [108, 88, 7], 13: [184, 88, 13] }}
        edges={[[8, 3, { c: C.hl, w: 2 }], [8, 10], [3, 1], [3, 6, { c: C.hl, w: 2 }], [6, 4, { c: C.ok, w: 2 }], [6, 7], [10, 14], [14, 13]]} r={10} fs={9} />
      <Tx x={4} y={108} t="søk etter 4: gå til venstre eller høyre" c={C.mu} size={9} />
    </Svg>
  ),
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": () => (
    <Svg label="Minimum og etterfølger i binært søketre">
      <Net nodes={{ 8: [120, 16, 8], 3: [64, 40, 3], 10: [176, 40, 10], 1: [40, 64, 1, C.a], 6: [92, 64, 6, C.hl], 14: [200, 64, 14], 4: [76, 88, 4], 7: [108, 88, 7, C.ok], 13: [184, 88, 13] }}
        edges={[[8, 3], [8, 10], [3, 1, { c: C.a, w: 2 }], [3, 6], [6, 4], [6, 7], [10, 14], [14, 13]]} r={10} fs={9} />
      <Tx x={4} y={108} t="blå: minste · grønn: etterfølgeren til 6" c={C.mu} size={9} />
    </Svg>
  ),
  "INORDER-TREE-WALK": () => (
    <Svg label="Inorder-tree-walk: sortert utskrift">
      <Net nodes={{ 8: [120, 16, 8, undefined, "6"], 3: [64, 40, 3, undefined, "2"], 10: [176, 40, 10, undefined, "7"], 1: [40, 64, 1, undefined, "1"], 6: [92, 64, 6, undefined, "4"], 14: [200, 64, 14, undefined, "9"], 4: [76, 88, 4, undefined, "3"], 7: [108, 88, 7, undefined, "5"], 13: [184, 88, 13, undefined, "8"] }}
        edges={[[8, 3], [8, 10], [3, 1], [3, 6], [6, 4], [6, 7], [10, 14], [14, 13]]} r={10} fs={9} />
      <Tx x={4} y={108} t="tallene i rekkefølge 1 … 9 er sortert" c={C.mu} size={9} />
    </Svg>
  ),
  "Tree-Insert": () => (
    <Svg label="Tree-Insert: ny løvnode">
      <Net nodes={{ 8: [120, 16, 8], 3: [64, 40, 3], 10: [176, 40, 10], 1: [40, 64, 1], 6: [92, 64, 6, C.hl], 14: [200, 64, 14], 7: [108, 88, 7], 13: [184, 88, 13], 5: [76, 88, 5, C.ok] }}
        edges={[[8, 3, { c: C.hl, w: 2 }], [8, 10], [3, 1], [3, 6, { c: C.hl, w: 2 }], [6, 7], [6, 5, { c: C.ok, w: 2 }], [10, 14], [14, 13]]} r={10} fs={9} />
      <Tx x={4} y={108} t="5 settes inn som venstre barn av 6" c={C.mu} size={9} />
    </Svg>
  ),
  "Tree-Delete og Transplant": () => (
    <Svg label="Tree-Delete: etterfølgeren tar plassen">
      <Net nodes={{ 8: [120, 16, 8], 3: [64, 40, 3, C.bad], 10: [176, 40, 10], 1: [40, 64, 1], 6: [92, 64, 6], 14: [200, 64, 14], 4: [76, 88, 4, C.ok], 7: [108, 88, 7] }}
        edges={[[8, 3, { c: C.bad, dash: true }], [8, 10], [3, 1, { dash: true }], [3, 6, { dash: true }], [6, 4, { dash: true }], [6, 7], [10, 14]]} r={10} fs={9} />
      <Tx x={4} y={108} t="3 har to barn: etterfølgeren 4 tar plassen" c={C.mu} size={9} />
    </Svg>
  ),
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": () => (
    <Svg label="Maks-haug: insert og extract-max">
      <Net nodes={{ 16: [120, 16, 16, C.am], 14: [64, 44, 14], 10: [176, 44, 10, C.am], 8: [40, 80, 8], 7: [88, 80, 7], 9: [152, 80, 9], 15: [200, 80, 15, C.hl] }}
        edges={[[16, 14], [16, 10], [14, 8], [14, 7], [10, 9], [10, 15, { c: C.hl, w: 2 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="15 stiger: byttes med 10, så med 16" c={C.mu} size={9} />
    </Svg>
  ),
  "MAX-HEAPIFY": () => (
    <Svg label="Max-heapify: nedsynk av et element">
      <Net nodes={{ 4: [120, 16, 4, C.hl], 14: [64, 44, 14, C.a], 10: [176, 44, 10], 8: [40, 80, 8], 7: [88, 80, 7], 9: [152, 80, 9], 3: [200, 80, 3] }}
        edges={[[4, 14, { c: C.hl, w: 2 }], [4, 10], [14, 8], [14, 7], [10, 9], [10, 3]]} r={10} fs={9} />
      <Tx x={4} y={108} t="4 er for lite: bytt med 14, synk ned" c={C.mu} size={9} />
    </Svg>
  ),
  "BUILD-MAX-HEAP": () => (
    <Svg label="Build-max-heap: fra midten og bakover">
      <Arr x={4} y={40} vals={[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]} s={20} gap={3} m={{ 2: C.hl, 5: C.ok, 6: C.ok, 7: C.ok, 8: C.ok, 9: C.ok }} lab={{ 2: "i" }} fs={10} />
      <Tx x={4} y={88} t="grønne er allerede maks-heaper" c={C.ok} size={10} />
      <Tx x={4} y={104} t="MAX-HEAPIFY på i, så i − 1 og så videre" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Disjunkte mengder: Make-Set, Find-Set og Union": () => (
    <Svg label="Disjunkte mengder som skoger">
      <Net nodes={{ a: [50, 22, "a", C.a], b: [28, 50, "b"], c: [72, 50, "c"], d: [160, 22, "d", C.b], e: [144, 50, "e"], f: [176, 50, "f"] }}
        edges={[["a", "b"], ["a", "c"], ["d", "e"], ["d", "f"], ["a", "d", { c: C.hl, dash: true, lab: "Union", dy: 14 }]]} r={10} fs={9} />
      <Tx x={4} y={104} t="Find-Set(b) = a. Union kobler to røtter." c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Connected-Components og Same-Component": () => (
    <Svg label="Sammenhengende komponenter">
      <Net nodes={{ 1: [30, 30, "1", C.a], 2: [62, 22, "2", C.a], 3: [54, 64, "3", C.a], 4: [120, 30, "4", C.b], 5: [152, 22, "5", C.b], 6: [158, 64, "6", C.b], 7: [200, 40, "7", C.ok], 8: [220, 84, "8", C.ok] }}
        edges={[[1, 2], [2, 3], [4, 5], [5, 6], [7, 8]]} r={9} fs={9} />
      <Tx x={4} y={108} t="tre komponenter: en mengde for hver" c={C.mu} size={9} />
    </Svg>
  ),
  "BFS (bredde-først-søk)": () => (
    <Svg label="BFS: lag for lag">
      <Net nodes={{ s: [30, 56, "s", C.hl, "d=0"], a: [84, 26, "a", C.a, "d=1"], b: [84, 88, "b", C.a, "d=1"], c: [150, 18, "c", C.b, "d=2"], d: [150, 56, "d", C.b, "d=2"], e: [150, 94, "e", C.b, "d=2"] }}
        edges={[["s", "a"], ["s", "b"], ["a", "c"], ["a", "d"], ["b", "d"], ["b", "e"]]} r={10} fs={9} />
    </Svg>
  ),
  "DFS og DFS-Visit (dybde-først-søk)": () => (
    <Svg label="DFS: tidsstempler og tilbakekant">
      <Net nodes={{ u: [60, 50, "u", C.a, "1/6"], v: [130, 22, "v", C.b, "2/5"], w: [130, 84, "w", C.ok, "3/4"] }}
        edges={[["u", "v", { arrow: true }], ["v", "w", { arrow: true }], ["w", "u", { c: C.bad, dash: true, arrow: true, lab: "tilbake", dx: -22, dy: 0 }]]} r={11} fs={10} />
      <Tx x={4} y={108} t="d/f: når noden blir oppdaget og ferdig" c={C.mu} size={9} />
    </Svg>
  ),
  "Generell graftraversering (prioritetskø)": () => (
    <Svg label="Traversering med prioritetskø">
      <Net nodes={{ A: [30, 56, "A", C.hl, "p=0"], B: [96, 22, "B", C.a, "p=3"], C: [96, 90, "C", C.a, "p=1"], D: [166, 22, "D", C.mu, "p=4"], E: [166, 90, "E", C.mu, "p=2"] }}
        edges={[["A", "B"], ["A", "C"], ["A", "E"], ["B", "C"], ["C", "D"]]} r={10} fs={9} />
      <Tx x={4} y={108} t="lavest prioritetstall tas ut først, ikke den eldste" c={C.mu} size={9} />
    </Svg>
  ),
  "Topological-Sort": () => (
    <Svg label="Topologisk sortering">
      <Net nodes={{ a: [40, 50, "1", C.hl], b: [100, 26, "2", C.a], c: [100, 80, "3", C.a], d: [170, 50, "4", C.ok] }}
        edges={[["a", "b", { arrow: true }], ["a", "c", { arrow: true }], ["b", "d", { arrow: true }], ["c", "d", { arrow: true }]]} r={11} fs={10} />
      <Tx x={4} y={108} t="alle kanter peker fremover (1 … 4)" c={C.mu} size={9} />
    </Svg>
  ),
  "Strongly-Connected-Components": () => (
    <Svg label="Sterkt sammenhengende komponenter">
      <Net nodes={{ a: [36, 30, "a", C.a], b: [70, 30, "b", C.a], c: [54, 72, "c", C.a], d: [150, 30, "d", C.b], e: [184, 30, "e", C.b], f: [170, 74, "f", C.b] }}
        edges={[["a", "b", { arrow: true }], ["b", "c", { arrow: true }], ["c", "a", { arrow: true }], ["d", "e", { arrow: true }], ["e", "f", { arrow: true }], ["f", "d", { arrow: true }], ["b", "d", { c: C.mu, dash: true, arrow: true }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="to sykler, én kant mellom dem" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Generic-MST": () => (
    <Svg label="Generisk MST: trygg kant over snittet">
      <Net nodes={{ p: [40, 30, "", C.mu], q: [62, 82, "", C.mu], r: [92, 50, "", C.mu], s: [158, 30, "", C.mu], t: [190, 80, "", C.mu], u: [200, 50, "", C.mu] }}
        edges={[["p", "q"], ["p", "r"], ["s", "u"], ["s", "t"], ["r", "s", { c: C.ok, w: 2.5 }], ["q", "t", { c: C.mu, dash: true }]]} r={7} fs={8} />
      <line x1={124} y1={12} x2={124} y2={100} strokeDasharray="3 3" style={{ stroke: C.am }} />
      <Tx x={128} y={20} t="snitt" c={C.am} size={9} />
      <Tx x={4} y={108} t="grønn: lett kant over snittet = trygg" c={C.mu} size={9} />
    </Svg>
  ),
  "MST-Kruskal": () => (
    <Svg label="Kruskal: letteste kant uten sykel">
      <Net nodes={{ A: [30, 24, "A", C.mu], B: [100, 24, "B", C.mu], C: [30, 88, "C", C.mu], D: [100, 88, "D", C.mu] }}
        edges={[["A", "B", { c: C.ok, w: 2.5, lab: "1" }], ["A", "C", { c: C.ok, w: 2.5, lab: "2", dx: -8 }], ["B", "D", { c: C.ok, w: 2.5, lab: "3", dx: 8 }], ["C", "D", { c: C.bad, dash: true, lab: "4", dy: 12 }]]} r={8} fs={8} />
      <Tx x={150} y={24} t="1  AB  ✓" c={C.ok} size={10} />
      <Tx x={150} y={44} t="2  AC  ✓" c={C.ok} size={10} />
      <Tx x={150} y={64} t="3  BD  ✓" c={C.ok} size={10} />
      <Tx x={150} y={84} t="4  CD  sykel" c={C.bad} size={10} />
    </Svg>
  ),
  "MST-Prim": () => (
    <Svg label="Prim: treet vokser fra r">
      <Net nodes={{ r: [36, 50, "r", C.hl], a: [96, 18, "a", C.ok], b: [96, 80, "b", C.ok], c: [170, 18, "c"], d: [170, 80, "d"] }}
        edges={[["r", "a", { c: C.ok, w: 2.5, lab: "4" }], ["r", "b", { c: C.ok, w: 2.5, lab: "2", dy: 12 }], ["a", "c", { c: C.am, dash: true, lab: "3" }], ["b", "d", { c: C.mu, lab: "6", dy: 12 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="grønn: i treet · stiplet: neste" c={C.mu} size={9} />
    </Svg>
  ),
  "Dijkstra": () => (
    <Svg label="Dijkstra: avstander og ferdige noder">
      <Net nodes={{ s: [30, 56, "s", C.hl, "0"], a: [104, 26, "a", C.ok, "3"], b: [104, 88, "b", C.ok, "5"], c: [190, 56, "c", C.a, "5"] }}
        edges={[["s", "a", { lab: "3", dy: -8, dx: -8 }], ["s", "b", { lab: "5", dy: 12 }], ["a", "c", { lab: "4", dy: -8 }], ["b", "c", { lab: "2", dy: 12 }]]} r={11} fs={10} />
      <Tx x={4} y={108} t="tall: estimat d. Grønn er ferdig." c={C.mu} size={9} />
    </Svg>
  ),
  "Bellman-Ford": () => (
    <Svg label="Bellman-Ford: negativ kant">
      <Net nodes={{ s: [30, 56, "s", C.hl], a: [104, 24, "a"], b: [104, 90, "b"], t: [190, 56, "t"] }}
        edges={[["s", "a", { arrow: true, lab: "6", dy: -6 }], ["s", "b", { arrow: true, lab: "7", dy: 12 }], ["a", "t", { arrow: true, lab: "5", dy: -6 }], ["b", "t", { arrow: true, c: C.bad, lab: "−3", dy: 12 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="negativ kant er lov, ikke negativ sykel" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "DAG-Shortest-Paths": () => (
    <Svg label="Korteste vei i DAG">
      <Net nodes={{ s: [22, 56, "s", C.hl], a: [84, 24, "a"], b: [84, 90, "b"], c: [146, 56, "c"], d: [212, 56, "d"] }}
        edges={[["s", "a", { arrow: true }], ["s", "b", { arrow: true }], ["a", "c", { arrow: true }], ["b", "c", { arrow: true }], ["c", "d", { arrow: true, c: C.ok, w: 2 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="nodene står i topologisk rekkefølge" c={C.mu} size={9} />
    </Svg>
  ),
  "RELAX": () => (
    <Svg label="Relaks av en kant">
      <Net nodes={{ u: [44, 50, "u", C.a, "d[u] = 3"], v: [196, 50, "v", C.b, "d[v] = 9"] }} edges={[["u", "v", { arrow: true, c: C.ok, w: 2.5, lab: "2" }]]} r={14} fs={11} />
      <Tx x={120} y={100} t="3 + 2 = 5 < 9, så d[v] = 5" c={C.ok} size={11} w={700} anchor="middle" />
    </Svg>
  ),
  "PRINT-PATH (sti fra π)": () => (
    <Svg label="Sti fra π-pekere">
      <Net nodes={{ s: [30, 50, "s", C.hl], a: [92, 50, "a", C.ok], b: [154, 50, "b", C.ok], v: [212, 50, "v", C.a] }}
        edges={[["v", "b", { arrow: true, c: C.a }], ["b", "a", { arrow: true, c: C.ok }], ["a", "s", { arrow: true, c: C.ok }]]} r={11} fs={10} />
      <Tx x={4} y={92} t="π[v] = b, π[b] = a, π[a] = s" c={C.mu} size={10} />
      <Tx x={4} y={106} t="skrives ut fra s til v, altså motsatt vei" c={C.mu} size={10} w={400} />
    </Svg>
  ),
  "Floyd-Warshall": () => (
    <Svg label="Floyd-Warshall: mellomnode k = 3">
      <Grid x={30} y={6} cw={38} ch={22} rows={[["0", "3", "∞", "7"], ["8", "0", "2", "∞"], ["5", "∞", "0", "1"], ["2", "∞", "∞", "0"]]} m={{ "2,0": C.am, "2,1": C.am, "2,2": C.am, "2,3": C.am, "0,2": C.am, "1,2": C.am, "3,2": C.am }} />
      <Tx x={4} y={108} t="gult: rad og kolonne for mellomnoden k" c={C.mu} size={9} />
    </Svg>
  ),
  "PRINT-ALL-PAIRS-SHORTEST-PATH": () => (
    <Svg label="Forgjengermatrise og sti">
      <Grid x={30} y={6} cw={38} ch={22} rows={[["–", "1", "1", "2"], ["–", "–", "3", "2"], ["4", "–", "–", "3"], ["4", "–", "–", "–"]]} m={{ "0,1": C.ok, "1,2": C.ok, "2,3": C.ok }} />
      <Tx x={4} y={108} t="fra j følger vi π bakover mot i" c={C.mu} size={9} />
    </Svg>
  ),
  "Transitive-Closure": () => (
    <Svg label="Transitiv lukning">
      <Grid x={30} y={6} cw={38} ch={22} rows={[["1", "1", "0", "0"], ["0", "1", "1", "0"], ["0", "0", "1", "1"], ["1", "0", "0", "1"]]} m={{ "0,2": C.ok, "0,3": C.ok, "1,3": C.ok }} />
      <Tx x={4} y={108} t="1 = det finnes en vei (ikke lengden)" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Ford-Fulkerson-Method og Ford-Fulkerson": () => (
    <Svg label="Forøkende sti i flytnett">
      <Net nodes={{ s: [24, 56, "s", C.hl], a: [104, 22, "a"], b: [104, 90, "b"], t: [216, 56, "t", C.hl] }}
        edges={[["s", "a", { c: C.hl, w: 2.5, arrow: true, lab: "2/3", dy: -6 }], ["a", "t", { c: C.hl, w: 2.5, arrow: true, lab: "2/4", dy: -6 }], ["s", "b", { arrow: true, lab: "0/2", dy: 12 }], ["b", "t", { arrow: true, lab: "1/3", dy: 12 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="flyt/kapasitet. Stien øker flyten." c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Edmonds-Karp": () => (
    <Svg label="Edmonds-Karp: korteste forøkende sti">
      <Net nodes={{ s: [24, 56, "s", C.a, "L0"], a: [104, 22, "a", C.hl, "L1"], b: [104, 90, "b", C.mu, "L1"], c: [164, 56, "c", C.mu, "L2"], t: [216, 56, "t", C.hl, "L3"] }}
        edges={[["s", "a", { c: C.hl, w: 2.5 }], ["a", "t", { c: C.hl, w: 2.5 }], ["s", "b", { dash: true, c: C.mu }], ["b", "c", { dash: true, c: C.mu }], ["c", "t", { dash: true, c: C.mu }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="BFS: færrest kanter, altså s, a, t" c={C.mu} size={9} />
    </Svg>
  ),
  "Restnett og forøkende sti": () => (
    <Svg label="Flytnett og restnett">
      <Tx x={6} y={12} t="flyt" c={C.mu} size={10} />
      <Net nodes={{ u: [40, 56, "u"], v: [96, 56, "v"] }} edges={[["u", "v", { arrow: true, lab: "2/4", dy: -8 }]]} r={10} fs={9} />
      <Tx x={142} y={12} t="restnett" c={C.mu} size={10} />
      <Net nodes={{ u2: [166, 56, "u"], v2: [222, 56, "v"] }} edges={[["u2", "v2", { arrow: true, c: C.ok, lab: "2", dy: -8 }], ["v2", "u2", { arrow: true, c: C.b, dash: true, lab: "2", dy: 12 }]]} r={10} fs={9} />
      <Tx x={6} y={104} t="bakoverkanten er den flyten som kan oppheves" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Minimalt snitt (maks-flyt/min-snitt)": () => (
    <Svg label="Minimalt snitt i flytnett">
      <Net nodes={{ s: [24, 56, "s", C.hl], a: [100, 24, "a"], b: [100, 90, "b"], t: [212, 56, "t", C.hl] }}
        edges={[["s", "a", { arrow: true }], ["s", "b", { arrow: true }], ["a", "t", { arrow: true, c: C.am, w: 2.5 }], ["b", "t", { arrow: true, c: C.am, w: 2.5 }]]} r={10} fs={9} />
      <line x1={152} y1={8} x2={152} y2={104} strokeDasharray="3 3" style={{ stroke: C.am }} />
      <Tx x={156} y={20} t="snitt" c={C.am} size={9} />
      <Tx x={4} y={108} t="S-siden: noder som nås fra s i restnettet" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Bipartitt matching med maks-flyt": () => (
    <Svg label="Bipartitt matching">
      <Net nodes={{ L1: [44, 24, "L1"], L2: [44, 56, "L2"], L3: [44, 90, "L3"], R1: [196, 24, "R1"], R2: [196, 56, "R2"], R3: [196, 90, "R3"] }}
        edges={[["L1", "R1", { c: C.hl, w: 2.5 }], ["L2", "R1"], ["L2", "R2", { c: C.hl, w: 2.5 }], ["L3", "R3", { c: C.hl, w: 2.5 }]]} r={9} fs={8} />
      <Tx x={4} y={108} t="purpur: maksimal matching, 3 par" c={C.mu} size={9} />
    </Svg>
  ),
  "Stavkapping, rekursiv (CUT-ROD)": () => (
    <Svg label="Rekursjonstre for stavkapping">
      <Net nodes={{ 4: [120, 14, "4"], 3: [60, 44, "3"], "2a": [180, 44, "2"], "2b": [36, 82, "2", C.am], "1a": [84, 82, "1", C.mu], "1b": [150, 82, "1", C.am], 0: [200, 82, "0", C.mu] }}
        edges={[["4", "3"], ["4", "2a"], ["3", "2b"], ["3", "1a"], ["2a", "1b"], ["2a", "0"]]} r={9} fs={9} />
      <Tx x={4} y={108} t="gult: delinstansen regnes flere ganger" c={C.am} size={9} />
    </Svg>
  ),
  "Stavkapping med memoisering (CUT-ROD′)": () => (
    <Svg label="Memoisering: cache for stavlengder">
      <Tx x={6} y={24} t="lengde j" c={C.mu} size={10} />
      <Arr x={6} y={30} vals={["0", "1", "5", "8", "10"]} s={34} gap={4} m={{ 2: C.am }} lab={{ 2: "slått opp" }} />
      <Tx x={6} y={80} t="hver lengde regnes ut én gang og lagres" c={C.mu} size={10} w={400} />
      <Tx x={6} y={96} t="neste kall leser bare tabellen" c={C.am} size={10} w={400} />
    </Svg>
  ),
  "Stavkapping (Rod-Cutting)": () => (
    <Svg label="Stavkapping bottom-up">
      <Tx x={6} y={24} t="r[j] fylles fra venstre mot høyre" c={C.mu} size={10} />
      <Arr x={6} y={32} vals={["0", "1", "5", "8", "10"]} s={34} gap={4} m={{ 0: C.ok, 1: C.ok, 2: C.ok, 3: C.ok, 4: C.hl }} lab={{ 4: "r[4]" }} />
      <Tx x={6} y={92} t="r[4] = maks(p₁ + r[3], p₂ + r[2], …)" c={C.hl} size={10} w={600} />
      <Tx x={6} y={106} t="to nøstede løkker: Θ(n²)" c={C.mu} size={9} />
    </Svg>
  ),
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": () => (
    <Svg label="Hent ut bitene">
      <Tx x={6} y={24} t="s[j]: første bit i optimal løsning for j" c={C.mu} size={10} />
      <Arr x={6} y={32} vals={["1", "2", "3", "2"]} s={34} gap={4} m={{ 1: C.hl, 3: C.hl }} lab={{ 1: "s[2]", 3: "s[4]" }} />
      <Tx x={6} y={92} t="n = 4 → 4 − s[4] = 2 → 2 − s[2] = 0" c={C.hl} size={10} />
      <Tx x={6} y={106} t="bitene er 2 og 2" c={C.mu} size={9} />
    </Svg>
  ),
  "LCS-Length (lengste felles delsekvens)": () => (
    <Svg label="LCS-tabell">
      <Grid x={58} y={4} cw={30} ch={22} rows={[["", "0", "0", "0"], ["0", "1", "1", "1"], ["0", "1", "1", "2"], ["0", "1", "2", "2"]]} m={{ "3,3": C.hl, "2,3": C.mu, "3,2": C.mu }} />
      <Tx x={4} y={30} t="X" c={C.mu} size={10} />
      <Tx x={4} y={52} t="" c={C.mu} size={10} />
      <Tx x={4} y={108} t="c[i,j] = c[i−1,j−1] + 1 når tegnene er like" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "PRINT-LCS": () => (
    <Svg label="Følg pilene tilbake">
      <Grid x={58} y={4} cw={30} ch={22} rows={[["", "0", "0", "0"], ["0", "1", "1", "1"], ["0", "1", "1", "2"], ["0", "1", "2", "2"]]} m={{ "3,3": C.hl, "2,2": C.hl, "1,1": C.hl, "0,0": C.mu }} />
      <Tx x={4} y={108} t="diagonal: tegnet er med · opp/venstre: dropp" c={C.mu} size={8} w={400} />
    </Svg>
  ),
  "0-1 ryggsekk (Knapsack′)": () => (
    <Svg label="Ryggsekktabell">
      <Grid x={34} y={6} cw={30} ch={20} rows={[["0", "0", "0", "0", "0", "0"], ["0", "1", "1", "1", "1", "1"], ["0", "1", "1", "4", "5", "5"], ["0", "1", "1", "4", "5", "6"]]} m={{ "3,5": C.hl }} />
      <Tx x={4} y={100} t="K[i, j]: beste verdi med i gjenstander" c={C.mu} size={8} w={400} />
    </Svg>
  ),
  "Aktivitetsutvelgelse": () => {
    const acts = [["a1", 0, 30, 1], ["a2", 20, 40, 0], ["a3", 35, 60, 1], ["a4", 50, 80, 0], ["a5", 65, 100, 1], ["a6", 90, 120, 0]];
    return (
      <Svg label="Aktivitetsutvelgelse: tidligst sluttid">
        {acts.map(([n, s, f, ch], i) => (
          <g key={n}>
            <rect x={10 + s * 1.4} y={8 + i * 16} width={(f - s) * 1.4} height={11} rx={3} style={{ fill: ch ? C.ok : "var(--line)", fillOpacity: ch ? 0.5 : 0.8 }} />
            <Tx x={10 + s * 1.4 + 3} y={17 + i * 16} t={n} c="var(--fg)" size={9} w={700} />
          </g>
        ))}
        <Tx x={4} y={108} t="grønn: valgt, tidligst sluttende" c={C.mu} size={9} w={400} />
      </Svg>
    );
  },
  "Fraksjonell ryggsekk (kontinuerlig)": () => (
    <Svg label="Fraksjonell ryggsekk">
      {[[6, 1, C.ok, 1], [5, 1, C.ok, 1], [4, 0.5, C.am, 0.5], [3, 0, "var(--line)", 0], [2, 0, "var(--line)", 0]].map(([v, frac, c, f], i) => (
        <g key={i}>
          <rect x={14 + i * 44} y={20} width={30} height={70} rx={3} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
          {f > 0 && <rect x={14 + i * 44} y={90 - 70 * frac} width={30} height={70 * frac} rx={3} style={{ fill: c, fillOpacity: 0.45 }} />}
          <Tx x={29 + i * 44} y={106} t={"$" + v} c={C.mu} size={9} anchor="middle" />
        </g>
      ))}
      <Tx x={4} y={14} t="kilopris: størst først, siste delvis" c={C.mu} size={9} />
    </Svg>
  ),
  "Huffman-koding": () => (
    <Svg label="Huffman: sammenslåing">
      <Net nodes={{ r: [120, 14, "14", C.hl], f: [92, 60, "f5", C.a], e: [146, 60, "e9", C.a], c: [48, 90, "c12"], b: [196, 90, "b13"] }}
        edges={[["r", "f"], ["r", "e"]]} r={12} fs={9} />
      <Tx x={4} y={110} t="de to minste slås sammen: 5 + 9 = 14" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Decode-PFC": () => (
    <Svg label="Decode-PFC: lese bit for bit">
      <Net nodes={{ root: [120, 14, "", C.mu], a: [60, 54, "a", undefined], r2: [180, 54, "", C.hl], b: [150, 88, "b", C.ok], c: [212, 88, "c"] }}
        edges={[["root", "a", { lab: "0", dx: -6 }], ["root", "r2", { c: C.hl, w: 2.5, lab: "1", dx: 8 }], ["r2", "b", { c: C.ok, w: 2.5, lab: "0", dx: -6 }], ["r2", "c", { lab: "1", dx: 8 }]]} r={9} fs={9} />
      <Tx x={4} y={108} t="bitene 1 og 0 leder til tegnet b" c={C.ok} size={9} />
    </Svg>
  ),
  "Reduksjoner (Karp, Cook og Levin)": () => (
    <Svg label="Reduksjon fra X til Y">
      <Box x={18} y={40} s={44} v="X" c={C.a} fs={14} />
      <Ln x1={70} y1={62} x2={168} y2={62} arrow c={C.mu} lab="f" dy={-6} />
      <Box x={176} y={40} s={44} v="Y" c={C.hl} fs={14} />
      <Tx x={120} y={104} t="x ∈ X hvis og bare hvis f(x) ∈ Y" c={C.mu} size={10} anchor="middle" />
    </Svg>
  ),
  "CIRCUIT-SAT": () => (
    <Svg label="Krets med porter">
      <Box x={8} y={26} s={24} v="x₁" c={C.a} />
      <Box x={8} y={66} s={24} v="x₂" c={C.a} />
      <Box x={70} y={38} s={44} v="AND" />
      <Box x={140} y={38} s={36} v="NOT" />
      <Box x={204} y={38} s={28} v="1?" c={C.hl} />
      <Ln x1={32} y1={38} x2={70} y2={46} arrow />
      <Ln x1={32} y1={78} x2={70} y2={66} arrow />
      <Ln x1={114} y1={50} x2={140} y2={50} arrow />
      <Ln x1={176} y1={50} x2={204} y2={50} arrow />
      <Tx x={6} y={108} t="finnes en inngang som gir 1 ut?" c={C.mu} size={9} />
    </Svg>
  ),
  "VERIFY-SHORT-PATH": () => (
    <Svg label="Verifisering av sti">
      <Net nodes={{ u: [28, 50, "u"], p: [92, 50, "p"], q: [156, 50, "q"], v: [216, 50, "v"] }}
        edges={[["u", "p", { c: C.ok, w: 2 }], ["p", "q", { c: C.ok, w: 2 }], ["q", "v", { c: C.ok, w: 2 }]]} r={11} fs={9} />
      <Tx x={60} y={34} t="✓" c={C.ok} size={13} w={700} anchor="middle" />
      <Tx x={124} y={34} t="✓" c={C.ok} size={13} w={700} anchor="middle" />
      <Tx x={188} y={34} t="✓" c={C.ok} size={13} w={700} anchor="middle" />
      <Tx x={4} y={100} t="start i u, slutt i v, høyst k kanter" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Søk vha. beslutning (FIND-PATH)": () => (
    <Svg label="Søk via beslutning">
      {["k=0", "k=1", "k=2", "k=3", "k=4"].map((k, i) => (
        <Box key={k} x={8 + i * 46} y={24} s={38} v={i < 2 ? "nei" : i === 2 ? "ja" : "ja"} c={i === 2 ? C.ok : i < 2 ? C.bad : undefined} lab={k} fs={10} />
      ))}
      <Tx x={4} y={92} t="test k = 0, 1, 2 … til første ja" c={C.mu} size={9} w={400} />
      <Tx x={4} y={106} t="første ja gir lengden på korteste sti" c={C.ok} size={9} w={400} />
    </Svg>
  ),
  "CLIQUE (klikk)": () => (
    <Svg label="Klikk i graf">
      <Net nodes={{ a: [60, 30, "", C.hl], b: [100, 30, "", C.hl], c: [60, 72, "", C.hl], d: [100, 72, "", C.hl], e: [30, 82, "", C.mu], f: [150, 14, "", C.mu], g: [190, 60, "", C.mu] }}
        edges={[["a", "b", { c: C.hl, w: 2.5 }], ["a", "c", { c: C.hl, w: 2.5 }], ["a", "d", { c: C.hl, w: 2.5 }], ["b", "c", { c: C.hl, w: 2.5 }], ["b", "d", { c: C.hl, w: 2.5 }], ["c", "d", { c: C.hl, w: 2.5 }], ["d", "g", { c: C.mu }], ["f", "b", { c: C.mu }], ["e", "c", { c: C.mu }], ["g", "f", { c: C.mu }]]} r={7} fs={8} />
      <Tx x={4} y={108} t="fire noder alle koblet (k = 4)" c={C.hl} size={9} w={400} />
    </Svg>
  ),
  "SUBSET-SUM": () => (
    <Svg label="Delmengde med gitt sum">
      {[3, 34, 4, 12, 5, 2].map((v, i) => (
        <Nd key={i} x={24 + i * 38} y={44} v={v} c={[0, 2, 5].includes(i) ? C.ok : undefined} dim={![0, 2, 5].includes(i)} r={13} fs={11} />
      ))}
      <Tx x={4} y={94} t="3 + 4 + 2 = 9 = t" c={C.ok} size={11} w={700} />
      <Tx x={4} y={108} t="ser etter en delmengde med gitt sum" c={C.mu} size={9} />
    </Svg>
  ),
  "VERTEX-COVER": () => (
    <Svg label="Nodedekke">
      <Net nodes={{ A: [28, 56, "A"], B: [84, 26, "B", C.hl], C: [140, 56, "C"], D: [196, 26, "D", C.hl], E: [196, 90, "E"] }}
        edges={[["A", "B", { c: C.hl, w: 2 }], ["B", "C", { c: C.hl, w: 2 }], ["C", "D", { c: C.hl, w: 2 }], ["D", "E", { c: C.hl, w: 2 }]]} r={10} fs={9} />
      <Tx x={4} y={108} t="B og D dekker alle kantene" c={C.mu} size={9} />
    </Svg>
  ),
  "HAM-CYCLE": () => {
    const pts = [[120, 12], [170, 28], [170, 76], [120, 92], [70, 76], [70, 28]];
    const nodes = {}; pts.forEach((p, i) => { nodes["n" + i] = [p[0], p[1], String(i + 1)]; });
    const cyc = [0, 1, 2, 3, 4, 5].map(i => ["n" + i, "n" + ((i + 1) % 6), { c: C.hl, w: 2.5 }]);
    return (
      <Svg label="Hamiltonsykel">
        <Net nodes={nodes} edges={[...cyc, ["n0", "n3", { c: C.mu, dash: true }], ["n1", "n4", { c: C.mu, dash: true }]]} r={9} fs={8} />
        <Tx x={4} y={108} t="en sykel som besøker alle nodene én gang" c={C.mu} size={9} />
      </Svg>
    );
  },
  "SAT": () => (
    <Svg label="Logisk formel">
      <Tx x={6} y={36} t="(x₁ ∨ ¬x₂) ∧ (¬x₁ ∨ x₃)" c="var(--fg)" size={13} w={600} />
      <Tx x={6} y={58} t="∧ (x₂ ∨ x₃)" c="var(--fg)" size={13} w={600} />
      <Tx x={6} y={84} t="x₁ = 1, x₂ = 0, x₃ = 1 gjør formelen sann" c={C.ok} size={10} w={600} />
      <Tx x={6} y={104} t="sertifikatet er tilordningen" c={C.mu} size={9} />
    </Svg>
  ),
  "3-CNF-SAT": () => (
    <Svg label="3-CNF-formel">
      {[["x₁", "¬x₂", "x₃"], ["¬x₁", "x₂", "x₄"], ["x₂", "¬x₃", "x₄"]].map((cl, r) => (
        <g key={r}>
          <Tx x={6} y={30 + r * 26} t={"C" + (r + 1)} c={C.mu} size={10} />
          {cl.map((l, i) => <Box key={i} x={30 + i * 40} y={18 + r * 26} s={32} v={l} c={i === 0 && r === 0 ? C.ok : undefined} fs={10} />)}
        </g>
      ))}
      <Tx x={6} y={104} t="hvert ledd har nøyaktig tre literaler" c={C.mu} size={9} />
    </Svg>
  ),
  "TSP": () => {
    const pts = [[120, 12], [168, 44], [150, 90], [90, 90], [72, 44]];
    const nodes = {}; pts.forEach((p, i) => { nodes["t" + i] = [p[0], p[1], String.fromCharCode(65 + i)]; });
    return (
      <Svg label="Reisende selger">
        <Net nodes={nodes} edges={[["t0", "t1", { c: C.hl, w: 2.5, lab: "3" }], ["t1", "t2", { c: C.hl, w: 2.5, lab: "4", dx: 8 }], ["t2", "t3", { c: C.hl, w: 2.5, lab: "2" }], ["t3", "t4", { c: C.hl, w: 2.5, lab: "5", dx: -8 }], ["t4", "t0", { c: C.hl, w: 2.5, lab: "1", dx: -6, dy: -8 }], ["t0", "t2", { c: C.mu, dash: true }]]} r={8} fs={8} />
        <Tx x={4} y={108} t="rundturen besøker alle, med total vekt" c={C.mu} size={9} />
      </Svg>
    );
  },
  "Binært ryggsekkproblem": () => (
    <Svg label="Ryggsekk: hele gjenstander">
      <Tx x={6} y={20} t="vare   verdi   vekt" c={C.mu} size={10} />
      {[["1", 60, 10, 1], ["2", 100, 20, 1], ["3", 120, 30, 1], ["4", 90, 25, 0]].map(([n, v, w, ch], i) => (
        <g key={n}>
          <Tx x={6} y={38 + i * 16} t={n} c={ch ? C.ok : C.mu} size={10} w={700} />
          <Tx x={58} y={38 + i * 16} t={v} c={ch ? C.ok : C.mu} size={10} />
          <Tx x={104} y={38 + i * 16} t={w} c={ch ? C.ok : C.mu} size={10} />
          <Tx x={150} y={38 + i * 16} t={ch ? "✓" : ""} c={C.ok} size={10} />
        </g>
      ))}
      <Tx x={6} y={106} t="W = 50: vare 2 og 3 gir verdi 220" c={C.mu} size={9} />
    </Svg>
  ),
  "Lengste enkle vei": () => {
    const top = [[24, 30], [74, 30], [124, 30], [174, 30]];
    const bot = [[24, 86], [74, 86], [124, 86], [174, 86]];
    const nodes = {};
    top.forEach((p, i) => { nodes["t" + i] = [p[0], p[1], ""]; });
    bot.forEach((p, i) => { nodes["b" + i] = [p[0], p[1], ""]; });
    const path = [["t0", "t1"], ["t1", "b1"], ["b1", "b0"], ["b0", "t0"], ["t1", "t2"], ["t2", "b2"], ["b2", "b3"], ["b3", "t3"]];
    return (
      <Svg label="Lengste enkel vei">
        <Net nodes={nodes} edges={[...path.map(([a, b]) => [a, b, { c: C.hl, w: 2.5 }]), ["t0", "b2", { c: C.mu, dash: true }], ["t2", "b0", { c: C.mu, dash: true }]]} r={7} fs={7} />
        <Tx x={4} y={108} t="enkel vei: ingen node besøkes to ganger" c={C.mu} size={9} />
      </Svg>
    );
  },
  // ---------- Støttestoff ----------
  "Tabell og matrise: adressering": () => (
    <Svg label="Tabell med adresse">
      <Arr x={10} y={36} vals={["", "", "", "", "", ""]} s={30} gap={4} />
      <Box x={10 + 3 * 34} y={36} s={30} v="x" c={C.hl} lab="A[3]" />
      <Tx x={6} y={92} t="adresse = a + b · (i − s)" c={C.hl} size={11} w={600} />
      <Tx x={6} y={106} t="adressen regnes ut, derfor O(1)" c={C.mu} size={9} />
    </Svg>
  ),
  "Direkte adressering": () => (
    <Svg label="Direkte adressering">
      <Arr x={10} y={40} vals={[0, 1, 2, 3, 4, 5, 6]} s={26} gap={4} m={{ 4: C.ok }} lab={{ 4: "k = 4" }} fs={10} />
      <Tx x={6} y={92} t="T[k] er elementet med nøkkel k" c={C.mu} size={10} />
      <Tx x={6} y={106} t="ingen kollisjoner, men stor tabell" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Stakk: PUSH og POP": () => (
    <Svg label="Stakk">
      {[30, 26, 39, 17].map((v, i) => <Box key={i} x={120} y={74 - i * 18} s={32} v={v} c={i === 0 ? C.hl : undefined} lab={i === 0 ? "topp" : undefined} />)}
      <Tx x={172} y={40} t="PUSH" c={C.ok} size={11} w={700} />
      <Tx x={172} y={62} t="POP" c={C.bad} size={11} w={700} />
      <Tx x={6} y={106} t="sist inn, først ut" c={C.mu} size={9} />
    </Svg>
  ),
  "Kø: ENQUEUE og DEQUEUE": () => {
    const sl = [0, 1, 2, 3, 4, 5].map(i => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [120 + 34 * Math.cos(a), 48 + 34 * Math.sin(a)]; });
    return (
      <Svg label="Kø i sirkulær tabell">
        {sl.map((p, i) => <Nd key={i} x={p[0]} y={p[1]} v={i < 4 ? i + 1 : ""} c={i === 0 ? C.hl : i === 3 ? C.a : undefined} r={10} fs={10} />)}
        <Tx x={120} y={56 + 4} t="" c={C.mu} size={9} />
        <Tx x={6} y={108} t="head: først ut · tail: der nye legges inn" c={C.mu} size={9} />
      </Svg>
    );
  },
  "Lenket liste: LIST-PREPEND og LIST-INSERT": () => (
    <Svg label="Lenket liste: innsetting">
      {[["3", 10], ["7", 100], ["9", 170]].map(([v, x], i) => <Box key={i} x={x} y={56} s={36} v={v} />)}
      <Box x={100} y={14} s={36} v="5" c={C.hl} lab="ny" />
      <Ln x1={46} y1={74} x2={100} y2={74} arrow c={C.mu} />
      <Ln x1={136} y1={74} x2={170} y2={74} arrow c={C.mu} />
      <Ln x1={118} y1={50} x2={118} y2={56} arrow c={C.hl} />
      <Tx x={6} y={106} t="pekerne endres i riktig rekkefølge" c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Lenket liste: LIST-SEARCH og LIST-DELETE": () => (
    <Svg label="Lenket liste: søk og sletting">
      {[["3", 10], ["7", 70], ["9", 130], ["4", 190]].map(([v, x], i) => <Box key={i} x={x} y={56} s={34} v={v} c={i === 1 ? C.hl : undefined} cross={i === 1} dim={i === 1} />)}
      <Tx x={70} y={44} t="søk" c={C.hl} size={10} w={700} />
      <Ln x1={44} y1={74} x2={70} y2={74} arrow c={C.mu} />
      <Ln x1={44} y1={76} x2={134} y2={76} c={C.ok} dash />
      <Tx x={6} y={106} t="søk node for node. Slett 7 hopper over." c={C.mu} size={9} w={400} />
    </Svg>
  ),
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": () => (
    <Svg label="Hashtabell med kjeder">
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <Box x={10} y={12 + i * 24} s={20} v={i} c={i === 2 ? C.hl : undefined} />
        </g>
      ))}
      <Box x={44} y={12 + 2 * 24} s={24} v="17" c={C.hl} />
      <Box x={76} y={12 + 2 * 24} s={24} v="25" />
      <Ln x1={68} y1={12 + 2 * 24 + 12} x2={76} y2={12 + 2 * 24 + 12} arrow c={C.mu} />
      <Box x={44} y={12 + 0 * 24} s={24} v="8" />
      <Box x={44} y={12 + 3 * 24} s={24} v="11" />
      <Tx x={112} y={44} t="h(k) velger bøtte" c={C.mu} size={10} />
      <Tx x={112} y={58} t="kollisjon: samme kjede" c={C.mu} size={10} />
    </Svg>
  ),
  "Perfekt hashing": () => (
    <Svg label="Perfekt hashing i to nivåer">
      {[0, 1, 2].map(i => <Box key={i} x={12 + i * 34} y={14} s={26} v={i} c={i === 1 ? C.hl : undefined} />)}
      <Ln x1={25} y1={40} x2={25} y2={58} arrow c={C.mu} />
      <Ln x1={80} y1={40} x2={80} y2={58} arrow c={C.hl} />
      {[0, 1, 2, 3].map(i => <Box key={i} x={12 + i * 30} y={60} s={24} v={i === 1 ? "7" : i === 2 ? "2" : ""} c={i === 2 ? C.ok : undefined} />)}
      <Tx x={132} y={40} t="ytre nivå" c={C.mu} size={9} />
      <Tx x={132} y={56} t="indre: ingen kollisjon" c={C.mu} size={9} />
      <Tx x={6} y={106} t="statisk sett: søk er alltid to oppslag" c={C.mu} size={9} />
    </Svg>
  ),
  "Tabelldobling: TABLE-INSERT": () => (
    <Svg label="Tabelldobling">
      <Arr x={8} y={20} vals={[1, 2, 3, 4]} s={26} gap={4} m={{ 0: C.a, 1: C.a, 2: C.a, 3: C.a }} />
      <Tx x={8} y={14} t="full" c={C.mu} size={9} />
      <Ln x1={122} y1={34} x2={144} y2={34} arrow c={C.hl} lab="dobler" dy={-6} />
      <Arr x={150} y={20} vals={[1, 2, 3, 4, 5, "", "", ""]} s={10} gap={2} m={{ 0: C.a, 1: C.a, 2: C.a, 3: C.a, 4: C.hl }} fs={7} />
      <Tx x={6} y={70} t="kopierer alle elementene, og dobler" c={C.mu} size={9} w={400} />
      <Tx x={6} y={106} t="dyrt sjelden, billig ellers: amortisert O(1)" c={C.mu} size={9} />
    </Svg>
  ),
  "MULTIPOP (aggregert analyse)": () => (
    <Svg label="MULTIPOP">
      {[17, 39, 26, 30, 14].map((v, i) => <Box key={i} x={90} y={84 - i * 20} s={36} v={v} dim={i < 3} c={i === 4 ? C.hl : undefined} lab={i === 4 ? "topp" : undefined} />)}
      <Tx x={140} y={58} t="k = 3" c={C.hl} size={12} w={700} />
      <Tx x={140} y={74} t="fjerner de 3 øverste" c={C.mu} size={9} />
      <Tx x={6} y={106} t="hvert element kan bare fjernes én gang" c={C.mu} size={9} />
    </Svg>
  )
};

// Fallback: en nøytral figur for oppføringer uten egen figur ennå.
function Fallback({ name }) {
  return (
    <Svg label={name}>
      <Tx x={W / 2} y={H / 2 + 4} t="Figur kommer" c={C.mu} size={11} anchor="middle" />
    </Svg>
  );
}

export function Forhandsvisning({ name }) {
  const F = P[name];
  return F ? <F /> : <Fallback name={name} />;
}
export function harForhandsvisning(name) { return !!P[name]; }
