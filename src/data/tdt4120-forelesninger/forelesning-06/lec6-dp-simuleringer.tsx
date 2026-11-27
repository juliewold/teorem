// Migrert fra TDT4120-artifacten (18-lec6-dp-simuleringer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { CL, SimTree } from "../shared/felles-algoritmefigurer";
import { AlgoPlayer, StartArray, StartTable } from "../shared/felles-simuleringer-clrs";
import { cv } from "../forelesning-08/lec8-tegning";

// ---------- Dynamisk programmering (forelesning 6): tabeller med piler og rekonstruksjon ----------
// Fargene er de samme som i resten av figurene: amber = beregnes nå, blå = brukes til beregningen,
// lilla = valgt beste, grønn = ferdig, oransje = valgt i løsningen (rekonstruksjon).
export const DP_LBL = 78, DP_CW = 46, DP_RH = 38;
export const DP_LEG = [[CL.cur, "Beregnes nå"], [CL.cmp, "Brukes til beregningen"], [CL.ptr, "Valgt beste"], [CL.ok, "Ferdig"], [CL.piv, "Valgt i løsningen"]];
export const DP_BORDER = { idle: CL.idle, cur: CL.cur, cmp: CL.cmp, ok: CL.ok, ptr: CL.ptr, piv: CL.piv };

// Tabell der cellene er absolutt posisjonert, og piler tegnes over (buer for samme rad, rette piler ellers).
export function DpGrid({ colLabels, rowLabels, cells, arrows, top }) {
  const T = top || 26;
  const nr = rowLabels.length, nc = colLabels.length;
  const W = DP_LBL + nc * DP_CW + 6, H = T + nr * DP_RH + 8;
  const cx = c => DP_LBL + c * DP_CW + DP_CW / 2;
  const cy = r => T + r * DP_RH + DP_RH / 2;
  const mk = c => "url(#dpa" + c.slice(1) + ")";
  return (
    <div style={{ overflowX: "auto", margin: "0 0 10px" }}>
      <div style={{ position: "relative", width: W, height: H }}>
        {colLabels.map((l, c) => (
          <div key={"h" + c} style={{ position: "absolute", left: DP_LBL + c * DP_CW, top: 2, width: DP_CW, textAlign: "center", fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>{l}</div>
        ))}
        {rowLabels.map((l, r) => (
          <div key={"rl" + r} style={{ position: "absolute", left: 0, top: T + r * DP_RH, width: DP_LBL - 8, height: DP_RH, lineHeight: DP_RH + "px", textAlign: "right", fontSize: 13, fontWeight: 800 }}>{l}</div>
        ))}
        {(cells || []).map(e => {
          const b = DP_BORDER[e.st] || CL.idle;
          const hot = e.st === "cur" || e.st === "ptr" || e.st === "piv";
          return (
            <div key={e.id} style={{ position: "absolute", left: DP_LBL + e.c * DP_CW + 3, top: T + e.r * DP_RH + 3, width: DP_CW - 6, height: DP_RH - 6, boxSizing: "border-box", borderRadius: 8, border: `3px solid ${b}`, background: "var(--surface)", color: e.st === "idle" ? "var(--muted)" : "var(--fg)", fontWeight: 800, fontSize: 15, lineHeight: (DP_RH - 12) + "px", textAlign: "center", boxShadow: hot ? `0 0 0 4px ${b}55` : "none", transition: "border-color .4s, box-shadow .4s, color .4s" }}>
              {e.v}
              {e.sub && <span style={{ position: "absolute", right: 2, bottom: -2, fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>{e.sub}</span>}
            </div>
          );
        })}
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}>
          <defs>
            {Object.values(DP_BORDER).map(c => (
              <marker key={c} id={"dpa" + c.slice(1)} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill={c} />
              </marker>
            ))}
          </defs>
          {(arrows || []).map((a, k) => {
            const [r1, c1] = a.from, [r2, c2] = a.to;
            const col = a.c || CL.cmp;
            const dash = a.dash ? "5 4" : undefined;
            if (a.arc) {
              const x1 = cx(c1), x2 = cx(c2), y = T + r1 * DP_RH + 2;
              const bend = 6 + Math.abs(c2 - c1) * 2.5;
              return <path key={"a" + k} d={`M${x1},${y} Q${(x1 + x2) / 2},${y - 2 * bend} ${x2},${y}`} fill="none" stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={mk(col)} />;
            }
            const x1 = cx(c1), y1 = cy(r1), x2 = cx(c2), y2 = cy(r2);
            const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, s = 17 / L;
            return <line key={"a" + k} x1={x1 + dx * s} y1={y1 + dy * s} x2={x2 - dx * s} y2={y2 - dy * s} stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={mk(col)} />;
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------- Stavkapping (Rod-Cutting), CLRS 14.1 utvidet med s ----------
export const RC_P = [1, 5, 8, 9, 10, 17, 17, 20];
export const RC_N = RC_P.length;
export const RC_COLS = Array.from({ length: RC_N + 1 }, (_, j) => String(j));
export const RC_CODE = [
  { hdr: true, t: "EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] and s[0 : n] be new arrays", m: "To tabeller: r[j] er beste pris for stav j, og s[j] er lengden til første bit i den løsningen." },
  { n: "2", ln: 2, t: "r[0] = 0", m: "En stav med lengde 0 gir ingen fortjeneste." },
  { n: "3", ln: 3, t: "for j = 1 to n", m: "Løs for stavlengder j = 1, 2, …, n. Alle kortere staver er allerede løst." },
  { n: "4", ln: 4, t: "  q = −∞", m: "Start med en verdi som er lavere enn alle mulige." },
  { n: "5", ln: 5, t: "  for i = 1 to j", m: "Prøv alle mulige lengder i for første bit." },
  { n: "6", ln: 6, t: "    if q < p[i] + r[j − i]", m: "Er denne kuttingen bedre enn den beste vi har sett så langt?" },
  { n: "7", ln: 7, t: "      q = p[i] + r[j − i]", m: "Ny beste verdi. Resten j − i er allerede løst i r[j − i]." },
  { n: "8", ln: 8, t: "      s[j] = i", m: "Husk at første bit i den beste løsningen har lengde i." },
  { n: "9", ln: 9, t: "  r[j] = q", m: "Lagre den beste verdien for lengde j." },
  { n: "10", ln: 10, t: "return r and s", m: "Alle delinstanser er løst og lagret." },
  { hdr: true, t: "PRINT-CUT-ROD-SOLUTION(p, n)" },
  { n: "P1", ln: 1, t: "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)", m: "Først fylles tabellene ut." },
  { n: "P2", ln: 2, t: "while n > 0", m: "Så lenge det er igjen stav å kutte." },
  { n: "P3", ln: 3, t: "  print s[n]", m: "Skriv ut lengden til første bit i den beste løsningen for resten." },
  { n: "P4", ln: 4, t: "  n = n − s[n]", m: "Fjern den biten, og gå videre med resten." }
];
export function rodRun() {
  const n = RC_N, p = [0, ...RC_P];
  const r = [0], s = [0], out = [];
  let done = 0, cur = null, qv = -Infinity, curS = null, inR = null, inP = null, chosen = false, rec = null, cmpN = 0;
  const qTxt = () => (qv === -Infinity ? "−∞" : qv);
  const snap = o => {
    const items = [];
    for (let j = 0; j <= n; j++) {
      let st = "idle", v = "";
      if (j === cur) { st = "cur"; v = qTxt(); }
      else if (j === inR) { st = "cmp"; v = r[j]; }
      else if (j <= done) { st = "ok"; v = r[j]; }
      if (j === rec) { st = "piv"; v = r[j]; }
      items.push({ id: "r" + j, x: j, y: 0, r: 0, c: j, v, op: st, st });
      let ss = "idle", sv = "";
      if (j >= 1 && j <= done) { ss = "ok"; sv = s[j]; }
      if (j === cur && curS !== null) { ss = "ptr"; sv = curS; }
      if (j === rec) { ss = "piv"; sv = s[j]; }
      items.push({ id: "s" + j, x: j, y: 1, r: 1, c: j, v: sv, op: ss, st: ss });
      const ps = j >= 1 && j === inP ? "cmp" : "idle";
      items.push({ id: "p" + j, x: j, y: 2, r: 2, c: j, v: j >= 1 ? p[j] : "", op: ps, st: ps });
    }
    const arrows = [];
    if (cur !== null && inR !== null) arrows.push({ from: [0, inR], to: [0, cur], c: chosen ? CL.ptr : CL.cmp, arc: true, dash: !chosen });
    if (rec !== null && rec > 0) arrows.push({ from: [0, rec], to: [0, rec - s[rec]], c: CL.piv, arc: true });
    out.push(Object.assign({ items, arrows, vars: [], counters: [["Sammenligninger", cmpN]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ banner: "Vi fyller r[1…n] fra venstre. r[0] = 0 er gitt.", what: "Hver celle bruker bare celler til venstre for seg, og de er allerede ferdige.", why: "Slik løser vi hver delinstans bare én gang.", vars: [["n", n, "v-n"]] });
  for (let j = 1; j <= n; j++) {
    cur = j; qv = -Infinity; curS = null; inR = null; inP = null; chosen = false;
    snap({ line: "3", banner: `j = ${j}: beregner r[${j}]`, what: `Vi finner beste pris for en stav av lengde ${j}.`, why: "Alle kortere staver er allerede løst og lagret i r.", vars: [["j", j, "v-n"]] });
    snap({ line: "4", banner: "q = −∞", what: "Vi starter med en verdi som er lavere enn alle mulige.", why: "Den første kuttingen vi prøver blir alltid bedre.", vars: [["j", j, "v-n"], ["q", "−∞", "v-n"]] });
    for (let i = 1; i <= j; i++) {
      inR = j - i; inP = i; chosen = false;
      const cand = p[i] + r[j - i];
      const better = qv < cand;
      cmpN++;
      snap({ line: "6", banner: `i = ${i}: p[${i}] + r[${j - i}] = ${p[i]} + ${r[j - i]} = ${cand}`, cond: `q < ${cand}? ${qTxt()} < ${cand}? ${better ? "Ja" : "Nei"}`, what: `Første bit har lengde ${i}. Resten ${j} − ${i} = ${j - i} er allerede løst i r[${j - i}].`, why: better ? "Denne kuttingen er bedre enn den beste vi har sett så langt." : "Denne kuttingen er ikke bedre enn den beste vi har sett så langt.", vars: [["j", j, "v-n"], ["i", i, "v-n"], ["q", qTxt(), "v-n"]] });
      if (better) {
        qv = cand; chosen = true; curS = i;
        snap({ line: "7", banner: `q = ${cand}`, what: `Ny beste verdi for lengde ${j}: ${cand}.`, why: "Vi husker den, og sjekker de andre mulighetene.", vars: [["j", j, "v-n"], ["i", i, "v-n"], ["q", qv, "v-n"]] });
        snap({ line: "8", banner: `s[${j}] = ${i}`, what: `Første bit i den beste løsningen for lengde ${j} har lengde ${i}.`, why: "s trengs senere for å hente ut selve løsningen, ikke bare verdien.", vars: [["j", j, "v-n"], ["i", i, "v-n"], ["q", qv, "v-n"]] });
      }
    }
    r[j] = qv; s[j] = curS; done = j; cur = null; inR = null; inP = null; chosen = false;
    snap({ line: "9", banner: `r[${j}] = ${r[j]}`, what: `r[${j}] = ${r[j]} er nå ferdig og kan brukes videre.`, why: `Den beste løsningen for lengde ${j} starter med en bit på ${s[j]}.`, vars: [["j", j, "v-n"], ["r[j]", r[j], "v-n"], ["s[j]", s[j], "v-n"]] });
  }
  snap({ line: "10", banner: `Tabellene er ferdige: r[${n}] = ${r[n]}`, what: `Vi har verdien for staven. Nå henter vi ut selve kuttingen.`, why: "Vi følger s-verdiene baklengs fra n.", vars: [["n", n, "v-n"]] });
  let nn = n; const pieces = [];
  while (nn > 0) {
    rec = nn;
    snap({ line: "P2", banner: `while n > 0: n = ${nn}`, what: `Det er ${nn} enheter igjen å kutte.`, why: "Så lenge det er noe igjen, tar vi av én bit.", vars: [["n", nn, "v-n"], ["biter", pieces.join(", ") || "–", "v-n"]] });
    snap({ line: "P3", banner: `print s[${nn}] = ${s[nn]}`, what: `Første bit har lengde ${s[nn]}.`, why: "s[n] er lengden til første bit i den beste løsningen for resten.", vars: [["n", nn, "v-n"], ["biter", pieces.concat([s[nn]]).join(", "), "v-n"]] });
    pieces.push(s[nn]);
    nn -= s[nn];
    rec = nn > 0 ? nn : null;
    snap({ line: "P4", banner: `n = ${nn}`, what: nn > 0 ? `Gjenstår ${nn} enheter, og de løses på samme måte.` : "Ingenting er igjen.", why: "Vi bruker s på den nye restlengden, til alt er kuttet.", vars: [["n", nn, "v-n"], ["biter", pieces.join(", "), "v-n"]] });
  }
  rec = null;
  snap({ banner: `Biter: ${pieces.join(", ")}`, what: `Summen av bitene er ${n}, og verdien er r[${n}] = ${r[n]}.`, why: "Det er samme løsning som tabellen gir, men nå er den hentet ut.", vars: [["biter", pieces.join(", "), "v-n"], ["verdi", r[n], "v-n"]] });
  return out;
}
export const RC_STEPS = rodRun();
export function SimRodCut() {
  return (
    <AlgoPlayer fit title={`Stavkapping: n = ${RC_N}, priser p = ⟨${RC_P.join(", ")}⟩`} steps={RC_STEPS} codeLines={RC_CODE} legend={DP_LEG}
      intro={"Stavkapping: en stav på n enheter kuttes i biter med heltallslengde. Hver bit gir en pris p[i]. r[j] er beste pris for en stav av lengde j. Tabellene fylles fra venstre, slik at alle kortere staver er ferdige før vi bruker dem."}
      start={<StartArray values={RC_P} idxBase={1} caption="Prisene p[1…8] = 1, 5, 8, 9, 10, 17, 17, 20. Tabellen r[0…8] er tom, bortsett fra r[0] = 0, fordi en stav av lengde 0 gir ingen pris." />}
      varNotes={[["j", "lengden vi løser for nå"], ["i", "lengden på første bit vi prøver"], ["q", "beste pris funnet så langt for lengde j"], ["r[j]", "beste pris for en stav av lengde j"], ["s[j]", "lengden på første bit i den beste løsningen for j"], ["p[i]", "prisen for en bit av lengde i"]]}
      render={st => <DpGrid colLabels={RC_COLS} rowLabels={["r[j]", "s[j]", "p[j]"]} cells={st.items} arrows={st.arrows} top={46} />} />
  );
}

// Rekursjonstre for Cut-Rod(4): 16 kall, men bare 5 ulike delinstanser.
export const RC_TREE = {
  banners: ["Cut-Rod(4) gjør 4 kall", "Nivå 2: 6 kall", "Nivå 3: 4 kall", "Nivå 4: ett kall", "16 kall, men 5 ulike delinstanser"],
  intro: "Cut-Rod(n) prøver alle første biter: lengde 1, 2, … n. For hver velger den det resterende n − i og kaller seg selv på det. Treet viser alle kallene, én node per kall, med størrelsen som står i noden.",
  start: <div className="small">Vi starter med Cut-Rod(4). Hver node er ett kall, og tallet i noden er størrelsen n. Et kall med n gjør n nye kall, med størrelsene n − 1, n − 2, … 0. Prisene påvirker ikke treet, bare antall kall. Kallet med n = 0 gjør ingen nye kall.</div>,
  varNotes: [["n = 4", "størrelsen på staven i kallet"], ["n = 0", "grunntilfellet: ingen stav, og det gjør ingen nye kall"], ["kall", "én node i treet, med én beregning av Cut-Rod"]],
  rows: [
    { boxes: [{ t: "n=4", c: CL.cur }], cost: "1 kall", cc: CL.cur },
    { boxes: [{ t: "n=3", c: CL.cur }, { t: "n=2", c: CL.cur }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }], cost: "4 kall", cc: CL.cur },
    { boxes: [{ t: "n=2", c: CL.cur }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }], cost: "6 kall", cc: CL.cur },
    { boxes: [{ t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }], cost: "4 kall", cc: CL.cur },
    { boxes: [{ t: "n=0", c: CL.mov }], cost: "1 kall", cc: CL.cur }
  ],
  texts: [
    { what: "Cut-Rod(4) gjør fire rekursive kall: Cut-Rod(3), (2), (1) og (0).", why: "Hvert kall gjør like mange nye kall som størrelsen tilsier, så det vokser raskt." },
    { what: "Nivå 2: hvert av de fire kallene kaller videre. Det blir 6 kall.", why: "Legg merke til at Cut-Rod(1) og Cut-Rod(0) dukker opp flere steder i treet." },
    { what: "Nivå 3: 4 nye kall. Cut-Rod(1) og Cut-Rod(0) står der flere ganger.", why: "Samme delinstans løses på nytt hver gang, og det er det som koster." },
    { what: "Nivå 4: bare ett kall gjenstår, Cut-Rod(0).", why: "Totalt 1 + 4 + 6 + 4 + 1 = 16 kall. For n = 8 blir det 2⁸ = 256 kall." },
    { what: "Ferdig: 16 kall, men bare 5 ulike delinstanser (n = 0…4).", why: "Det er overlappende delinstanser. Det er grunnen til å memoisere, eller å gå bottom-up." }
  ]
};
export function SimRodCallTree() {
  return <SimTree tree={RC_TREE} title="Rekursjonstre for Cut-Rod(4): 16 kall, men bare 5 ulike delinstanser" />;
}

// Sammenligning: antall beregninger for rekursjon, memoisering og bottom-up.
export function SimDpCompare() {
  const rows = [
    { n: 4, rek: 16, memo: 5, bu: 5, it: 10 },
    { n: 8, rek: 256, memo: 9, bu: 9, it: 36 }
  ];
  const bar = (v, mx, col) => (
    <div style={{ height: 16, width: Math.max(4, Math.round(v / mx * 100)) + "%", background: col, borderRadius: 6 }} />
  );
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Samme rekurrens, tre måter å kjøre den på</b>
      <div style={{ fontSize: 13, margin: "6px 0" }}>
        Tallene gjelder stavkapping for staver av lengde n. Vi teller tre ting. Regnestykkene vises under hvert tall.
        <ul style={{ margin: "4px 0 0 18px", padding: 0 }}>
          <li><b>Rekursjon</b> teller kall. Hvert kall med størrelse n gjør n nye kall, og treet fra Cut-Rod(4) har 1 + 4 + 6 + 4 + 1 = 16 noder. Det er 2<sup>n</sup> kall.</li>
          <li><b>Memoisering og bottom-up</b> teller delinstanser som løses. Det er én per lengde 0…n, altså n + 1 stykker.</li>
          <li><b>Innerste løkke</b> gjør j sammenligninger for delinstans j, så totalt 1 + 2 + … + n = n(n + 1)/2 sammenligninger. Det gjelder både memoisering og bottom-up.</li>
        </ul>
      </div>
      {rows.map(R => (
        <div key={R.n} style={{ margin: "10px 0" }}>
          <b>n = {R.n}</b>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 48px", gap: "4px 8px", alignItems: "center", fontSize: 13, marginTop: 4 }}>
            <span>Rekursjon (kall)</span>{bar(R.rek, R.rek, CL.mov)}<b>{R.rek}</b>
            <span>Memoisering</span>{bar(R.memo, R.rek, CL.cmp)}<b>{R.memo}</b>
            <span>Bottom-up</span>{bar(R.bu, R.rek, CL.ok)}<b>{R.bu}</b>
          </div>
          <div className="muted small" style={{ marginTop: 2 }}>Regnestykket: rekursjon 2<sup>{R.n}</sup> = {R.rek} kall. Memoisering og bottom-up: {R.n} + 1 = {R.memo} delinstanser. Innerste løkke: {R.n}({R.n} + 1)/2 = {R.it} sammenligninger.</div>
        </div>
      ))}
      <div style={{ fontSize: 13, marginTop: 6 }}>Legg merke til at skalaen er den samme for alle tre radene i hvert eksempel. Radene med memoisering og bottom-up er nesten usynlige, men de er mye mindre enn rekursjon.</div>
    </section>
  );
}

// ---------- Lengste felles delsekvens (LCS), CLRS 14.4 ----------
export const LCS_X = "ABCBDAB", LCS_Y = "BDCABA";
export const LCS_CODE = [
  { hdr: true, t: "LCS-LENGTH(X, Y)" },
  { n: "1", ln: 1, t: "m = X.length", m: "Antall tegn i X." },
  { n: "2", ln: 2, t: "n = Y.length", m: "Antall tegn i Y." },
  { n: "3", ln: 3, t: "let b[1..m, 1..n] and c[0..m, 0..n] be new tables", m: "c[i, j] er lengden av LCS for prefiksene. b[i, j] husker hvilken vei vi kom, så vi kan hente ut løsningen." },
  { n: "4", ln: 4, t: "for i = 1 to m", m: "Første kolonne: tomt prefiks av Y." },
  { n: "5", ln: 5, t: "  c[i, 0] = 0", m: "Et tomt prefiks av Y gir lengde 0." },
  { n: "6", ln: 6, t: "for j = 0 to n", m: "Første rad: tomt prefiks av X." },
  { n: "7", ln: 7, t: "  c[0, j] = 0", m: "Et tomt prefiks av X gir lengde 0." },
  { n: "8", ln: 8, t: "for i = 1 to m", m: "Gå gjennom prefiksene av X, ett tegn om gangen." },
  { n: "9", ln: 9, t: "  for j = 1 to n", m: "For hvert prefiks av X: gå gjennom prefiksene av Y." },
  { n: "10", ln: 10, t: "    if x_i == y_j", m: "Er de to siste tegnene like?" },
  { n: "11", ln: 11, t: "      c[i, j] = c[i − 1, j − 1] + 1", m: "Ta med tegnet. Da får vi ett tegn mer enn for prefiksene før." },
  { n: "12", ln: 12, t: "      b[i, j] = ↖", m: "Husk at vi kom fra diagonalen." },
  { n: "13", ln: 13, t: "    elseif c[i − 1, j] ≥ c[i, j − 1]", m: "Ikke like: sjekk hvilken av cellene over og til venstre er størst." },
  { n: "14", ln: 14, t: "      c[i, j] = c[i − 1, j]", m: "Ta verdien fra cellen over." },
  { n: "15", ln: 15, t: "      b[i, j] = ↑", m: "Husk retningen opp." },
  { n: "16", ln: 16, t: "    else c[i, j] = c[i, j − 1]", m: "Ellers er cellen til venstre størst." },
  { n: "17", ln: 17, t: "      b[i, j] = ←", m: "Husk retningen til venstre." },
  { n: "18", ln: 18, t: "return c and b", m: "c[m, n] er lengden på LCS. b brukes til å hente ut tegnene." },
  { hdr: true, t: "PRINT-LCS(b, X, i, j)" },
  { n: "P1", ln: 1, t: "if i == 0 or j == 0", m: "Tomt prefiks: ingen tegn å skrive ut." },
  { n: "P2", ln: 2, t: "  return", m: "Denne grenen er ferdig." },
  { n: "P3", ln: 3, t: "if b[i, j] == ↖", m: "Kom vi fra diagonalen? Da er x_i med i løsningen." },
  { n: "P4", ln: 4, t: "  PRINT-LCS(b, X, i − 1, j − 1)", m: "Skriv ut løsningen for prefiksene før tegnet først." },
  { n: "P5", ln: 5, t: "  print x_i", m: "Skriv ut tegnet når alle tegnene før det er skrevet." },
  { n: "P6", ln: 6, t: "elseif b[i, j] == ↑", m: "Kom vi ovenfra?" },
  { n: "P7", ln: 7, t: "  PRINT-LCS(b, X, i − 1, j)", m: "Fortsett oppover. x_i er ikke med." },
  { n: "P8", ln: 8, t: "else PRINT-LCS(b, X, i, j − 1)", m: "Ellers kom vi fra venstre. Fortsett til venstre." }
];
export function lcsRun() {
  const X = LCS_X.split(""), Y = LCS_Y.split(""), m = X.length, nY = Y.length;
  const cv = [], bv = [];
  for (let i = 0; i <= m; i++) { cv.push(new Array(nY + 1).fill(null)); bv.push(new Array(nY + 1).fill("")); }
  const out = [];
  let cur = null, cand = [], arr = [], path = [], printed = "", cmpN = 0;
  const has = (list, i, j) => list.some(q => q[0] === i && q[1] === j);
  const snap = o => {
    const items = [];
    for (let i = 0; i <= m; i++) for (let j = 0; j <= nY; j++) {
      let s = "idle";
      if (cur && cur[0] === i && cur[1] === j) s = "cur";
      else if (has(path, i, j)) s = "piv";
      else if (has(cand, i, j)) s = "cmp";
      else if (cv[i][j] !== null) s = "ok";
      items.push({ id: "c" + i + "_" + j, x: j, y: i, r: i, c: j, v: cv[i][j] === null ? "" : cv[i][j], op: s, st: s, sub: bv[i][j] || "" });
    }
    out.push(Object.assign({ items, arrows: arr.slice(), vars: [], counters: [["Sammenligninger", cmpN]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  for (let i = 0; i <= m; i++) cv[i][0] = 0;
  for (let j = 0; j <= nY; j++) cv[0][j] = 0;
  snap({ banner: "Første rad og første kolonne er 0: tomme prefikser har LCS-lengde 0.", what: `Vi fyller tabellen for X = ${LCS_X} og Y = ${LCS_Y}, én celle om gangen.`, why: "Hver celle bruker bare celler til venstre og over seg, som allerede er ferdige." });
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= nY; j++) {
      cur = [i, j]; cand = []; arr = [];
      snap({ line: "9", banner: `i = ${i}, j = ${j}: sammenlign ${X[i - 1]} og ${Y[j - 1]}`, what: `Vi vurderer prefiksene X[1…${i}] = ${LCS_X.slice(0, i)} og Y[1…${j}] = ${LCS_Y.slice(0, j)}.`, why: "Vi må finne ut om de to siste tegnene er like." });
      const eq = X[i - 1] === Y[j - 1];
      cmpN++;
      snap({ line: "10", banner: `${X[i - 1]} = ${Y[j - 1]}?`, cond: `${X[i - 1]} = ${Y[j - 1]}? ${eq ? "Ja" : "Nei"}`, what: eq ? "De to siste tegnene er like." : "De to siste tegnene er ulike.", why: eq ? "Da er det alltid lurt å ta med tegnet." : "Da kan ikke begge være med, så vi må velge det beste av to delproblemer." });
      if (eq) {
        const d = cv[i - 1][j - 1] + 1;
        cand = [[i - 1, j - 1]];
        arr = [{ from: [i - 1, j - 1], to: [i, j], c: CL.ptr }];
        snap({ line: "11", banner: `c[${i},${j}] = c[${i - 1},${j - 1}] + 1 = ${d}`, what: "Tegnet tas med, og det gir ett tegn mer enn for prefiksene før.", why: "Diagonalen er den eneste cellen vi trenger her." });
        cv[i][j] = d; bv[i][j] = "↖";
        snap({ line: "12", banner: `b[${i},${j}] = ↖`, what: "Pilen peker tilbake på diagonalen.", why: "Den forteller hvor vi kom fra, når vi henter ut løsningen." });
      } else {
        const up = cv[i - 1][j], left = cv[i][j - 1];
        cand = [[i - 1, j], [i, j - 1]];
        arr = [{ from: [i - 1, j], to: [i, j], c: CL.cmp, dash: true }, { from: [i, j - 1], to: [i, j], c: CL.cmp, dash: true }];
        const ge = up >= left;
        cmpN++;
        snap({ line: "13", banner: `c[${i - 1},${j}] = ${up} ≥ c[${i},${j - 1}] = ${left}?`, cond: `${up} ≥ ${left}? ${ge ? "Ja" : "Nei"}`, what: `Vi sammenligner cellen over (${up}) med cellen til venstre (${left}).`, why: "Den største av de to er den beste verdien vi har for dette prefiksparet." });
        if (ge) {
          arr = [{ from: [i - 1, j], to: [i, j], c: CL.ptr }];
          cv[i][j] = up; bv[i][j] = "↑";
          snap({ line: "14", banner: `c[${i},${j}] = ${up}`, what: "Vi tar verdien fra cellen over.", why: "Tegnet y_j er ikke med i den beste løsningen." });
          snap({ line: "15", banner: `b[${i},${j}] = ↑`, what: "Pilen peker opp.", why: "Den viser hvor vi må fortsette når vi henter ut løsningen." });
        } else {
          arr = [{ from: [i, j - 1], to: [i, j], c: CL.ptr }];
          cv[i][j] = left; bv[i][j] = "←";
          snap({ line: "16", banner: `c[${i},${j}] = ${left}`, what: "Vi tar verdien fra cellen til venstre.", why: "Tegnet x_i er ikke med i den beste løsningen." });
          snap({ line: "17", banner: `b[${i},${j}] = ←`, what: "Pilen peker til venstre.", why: "Den viser hvor vi må fortsette når vi henter ut løsningen." });
        }
      }
      cur = null; cand = []; arr = [];
    }
  }
  snap({ line: "18", banner: `c[${m},${nY}] = ${cv[m][nY]}: lengden på LCS`, what: `Den lengste felles delsekvensen har ${cv[m][nY]} tegn.`, why: "Nå henter vi ut tegnene ved å følge pilene baklengs fra nederst til høyre." });
  // PRINT-LCS: vi følger pilene nedover i rekursjonen, og skriver ut når vi kommer tilbake.
  const calls = [];
  let pi = m, pj = nY;
  for (;;) {
    const base = pi === 0 || pj === 0;
    calls.push({ i: pi, j: pj, base, mv: base ? null : bv[pi][pj] });
    if (base) break;
    const mv = bv[pi][pj];
    if (mv === "↖") { pi--; pj--; } else if (mv === "↑") pi--; else pj--;
  }
  arr = []; cand = []; cur = null;
  snap({ line: null, banner: `PRINT-LCS(b, X, ${m}, ${nY})`, what: "Nå henter vi ut selve løsningen. Vi følger pilene baklengs fra nederst til høyre.", why: "Hver pil viser hvilken celle vi kom fra, så vi vet om tegnet er med.", vars: [["i", m, "v-n"], ["j", nY, "v-n"]] });
  for (const cl of calls) {
    cur = [cl.i, cl.j];
    snap({ line: "P1", banner: `PRINT-LCS(b, X, ${cl.i}, ${cl.j})`, cond: `i = 0 eller j = 0? ${cl.base ? "Ja" : "Nei"}`, what: cl.base ? "Vi er ved kanten av tabellen. Dette er grunntilfellet, og kallet returnerer." : `b[${cl.i},${cl.j}] = ${cl.mv}`, why: "Vi følger pilen tilbake til cellen den peker på.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
    if (cl.base) { snap({ line: "P2", banner: "return", what: "Grunntilfellet returnerer uten å skrive noe ut.", why: "Nå går rekursjonen tilbake, og skriver ut tegn én gang per ↖-pil.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] }); break; }
    path.push([cl.i, cl.j]);
    if (cl.mv === "↖") {
      snap({ line: "P3", banner: `b[${cl.i},${cl.j}] = ↖`, cond: "↖? Ja", what: `Pilen er diagonal, så ${X[cl.i - 1]} er med i løsningen.`, why: "Vi går til prefiksene før tegnet.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
      arr = [{ from: [cl.i, cl.j], to: [cl.i - 1, cl.j - 1], c: CL.piv }];
      snap({ line: "P4", banner: `PRINT-LCS(b, X, ${cl.i - 1}, ${cl.j - 1})`, what: "Kallet går til cellen på diagonalen.", why: "Tegnet skrives ut først når dette kallet er ferdig.", vars: [["i", cl.i - 1, "v-n"], ["j", cl.j - 1, "v-n"]] });
    } else if (cl.mv === "↑") {
      snap({ line: "P3", banner: `b[${cl.i},${cl.j}] = ↑`, cond: "↖? Nei", what: "Pilen er ikke diagonal.", why: "Vi sjekker de neste grenene.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
      snap({ line: "P6", banner: `b[${cl.i},${cl.j}] = ↑`, cond: "↑? Ja", what: "Pilen peker opp, så x_i er ikke med.", why: "Vi fortsetter oppover.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
      arr = [{ from: [cl.i, cl.j], to: [cl.i - 1, cl.j], c: CL.piv }];
      snap({ line: "P7", banner: `PRINT-LCS(b, X, ${cl.i - 1}, ${cl.j})`, what: "Kallet går til cellen over.", why: "Tegnet skal ikke skrives ut.", vars: [["i", cl.i - 1, "v-n"], ["j", cl.j, "v-n"]] });
    } else {
      snap({ line: "P3", banner: `b[${cl.i},${cl.j}] = ←`, cond: "↖? Nei", what: "Pilen er ikke diagonal.", why: "Vi sjekker de neste grenene.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
      snap({ line: "P6", banner: `b[${cl.i},${cl.j}] = ←`, cond: "↑? Nei", what: "Pilen peker til venstre.", why: "Vi fortsetter til venstre.", vars: [["i", cl.i, "v-n"], ["j", cl.j, "v-n"]] });
      arr = [{ from: [cl.i, cl.j], to: [cl.i, cl.j - 1], c: CL.piv }];
      snap({ line: "P8", banner: `PRINT-LCS(b, X, ${cl.i}, ${cl.j - 1})`, what: "Kallet går til cellen til venstre.", why: "Tegnet y_j er ikke med.", vars: [["i", cl.i, "v-n"], ["j", cl.j - 1, "v-n"]] });
    }
  }
  // Oppstigning: utskrift i riktig rekkefølge.
  arr = []; cand = [];
  for (let k = calls.length - 2; k >= 0; k--) {
    const cl = calls[k];
    if (cl.mv !== "↖") continue;
    cur = [cl.i, cl.j];
    printed += X[cl.i - 1];
    snap({ line: "P5", banner: `print x_${cl.i} = ${X[cl.i - 1]}`, what: `Skriver ut ${X[cl.i - 1]}. Utskriften er nå ${printed}.`, why: "Tegnet skrives ut først når alle tidligere tegn er skrevet.", vars: [["i", cl.i, "v-n"], ["utskrift", printed, "v-n"]] });
  }
  cur = null;
  snap({ line: null, banner: `Løsning: ${printed} (lengde ${printed.length})`, what: `Den lengste felles delsekvensen er ${printed}. Lengden er c[${m},${nY}] = ${cv[m][nY]}.`, why: "Løsningen er hentet ut fra tabellen, uten at vi måtte prøve alle delsekvenser.", vars: [["utskrift", printed, "v-n"]] });
  return out;
}
export const LCS_STEPS = lcsRun();
export function SimLCS() {
  const X = LCS_X.split(""), Y = LCS_Y.split("");
  const cols = ["0", ...Y.map((ch, k) => (k + 1) + "·" + ch)];
  const rows = ["0", ...X.map((ch, k) => (k + 1) + "·" + ch)];
  return (
    <AlgoPlayer fit title={`LCS: X = ${LCS_X}, Y = ${LCS_Y}`} steps={LCS_STEPS} codeLines={LCS_CODE} legend={DP_LEG}
      intro={"Lengste felles delsekvens: en følge som finnes i begge tekstene, i samme rekkefølge, men ikke nødvendigvis sammenhengende. Vi fyller tabellen c fra venstre og opp. Hver celle bruker bare cellene til venstre, over og diagonalt til venstre, som allerede er ferdige."}
      start={<StartTable caption="Tabellen c med X = ABCBDAB (rader) og Y = BDCABA (kolonner). Første rad og første kolonne er 0, fordi et tomt prefiks har lengde 0. Resten fylles inn." colLabels={["∅"].concat(LCS_Y.split(""))} rowLabels={["∅"].concat(LCS_X.split(""))} cells={Array.from({ length: LCS_X.length + 1 }, () => Array.from({ length: LCS_Y.length + 1 }, () => "·"))} />}
      varNotes={[["i, j", "rad i (tegn i X) og kolonne j (tegn i Y)"], ["c[i,j]", "lengden av LCS for prefiksene X[1…i] og Y[1…j]"], ["b[i,j]", "pilen som viser hvilken celle verdien kom fra"], ["x_i, y_j", "tegn nummer i i X, og tegn nummer j i Y"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={rows} cells={st.items} arrows={st.arrows} />} />
  );
}

// ---------- 0-1 ryggsekk (Knapsack), pensum appendiks E: Knapsack′ ----------
export const KN_W = [2, 3, 4, 5], KN_V = [3, 4, 5, 6], KN_CAP = 5;
export const KN_CODE = [
  { hdr: true, t: "KNAPSACK′(n, W)  (pensum, appendiks E)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new table", m: "K[i, j] er beste verdi med gjenstandene 1…i og kapasitet j." },
  { n: "2", ln: 2, t: "for j = 0 to W", m: "Første rad: uten gjenstander er verdien 0 for alle kapasiteter." },
  { n: "3", ln: 3, t: "  K[0, j] = 0", m: "Ingen gjenstander gir ingen verdi." },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Behandle gjenstand i, én om gangen." },
  { n: "5", ln: 5, t: "  for j = 0 to W", m: "Gå gjennom alle kapasiteter." },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]", m: "Verdien uten gjenstand i." },
  { n: "7", ln: 7, t: "    if j < w_i", m: "Får gjenstand i plass i sekken?" },
  { n: "8", ln: 8, t: "      K[i, j] = x", m: "Nei: gjenstand i kan ikke være med, så verdien er den samme som før." },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i", m: "Ja: y er verdien hvis vi tar med i, og resten av sekken brukes på beste delløsning." },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)", m: "Ta det beste av å la være og å ta med i." },
  { n: "11", ln: 11, t: "return K[n, W]", m: "Svaret ligger nederst til høyre." },
  { hdr: true, t: "Rekonstruksjon (vår utvidelse, samme idé som PRINT-LCS)" },
  { n: "R1", ln: 1, t: "j = W", m: "Start nederst til høyre, med hele kapasiteten igjen." },
  { n: "R2", ln: 2, t: "for i = n downto 1", m: "Gå bakover gjennom gjenstandene." },
  { n: "R3", ln: 3, t: "  if K[i, j] ≠ K[i − 1, j]", m: "Endret verdien seg da i ble lagt til? Da må i være med." },
  { n: "R4", ln: 4, t: "    ta med i; j = j − w_i", m: "Gå til kapasiteten som var før i ble lagt til." }
];
export function knRun() {
  const n = KN_W.length, W = KN_CAP;
  const K = [];
  for (let i = 0; i <= n; i++) K.push(new Array(W + 1).fill(null));
  const out = [];
  let cur = null, cand = [], arr = [], pivs = [], cmpN = 0;
  const has = (list, i, j) => list.some(q => q[0] === i && q[1] === j);
  const snap = o => {
    const items = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= W; j++) {
      let s = "idle";
      if (cur && cur[0] === i && cur[1] === j) s = "cur";
      else if (has(pivs, i, j)) s = "piv";
      else if (has(cand, i, j)) s = "cmp";
      else if (K[i][j] !== null) s = "ok";
      items.push({ id: "k" + i + "_" + j, x: j, y: i, r: i, c: j, v: K[i][j] === null ? "" : K[i][j], op: s, st: s });
    }
    out.push(Object.assign({ items, arrows: arr.slice(), vars: [], counters: [["Sammenligninger", cmpN]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  for (let j = 0; j <= W; j++) K[0][j] = 0;
  snap({ banner: `Tom sekk: K[0, j] = 0 for j = 0…${W}`, what: `Vi har ${n} gjenstander: vekter ⟨${KN_W.join(", ")}⟩ og verdier ⟨${KN_V.join(", ")}⟩.`, why: "Rad 0 viser at uten gjenstander er verdien 0 uansett kapasitet.", vars: [["W", W, "v-n"]] });
  for (let i = 1; i <= n; i++) {
    const w = KN_W[i - 1], v = KN_V[i - 1];
    snap({ line: "4", banner: `Gjenstand ${i}: vekt ${w}, verdi ${v}`, what: `Vi vurderer gjenstand ${i} for hver kapasitet j fra 0 til ${W}.`, why: "Radene over er ferdige, og de bruker vi." , vars: [["i", i, "v-n"], ["w_i", w, "v-n"], ["v_i", v, "v-n"]] });
    for (let j = 0; j <= W; j++) {
      cur = [i, j];
      const x = K[i - 1][j];
      cand = [[i - 1, j]];
      arr = [{ from: [i - 1, j], to: [i, j], c: CL.cmp, dash: true }];
      snap({ line: "6", banner: `x = K[${i - 1},${j}] = ${x}`, what: `x er verdien uten gjenstand ${i}.`, why: "Vi tar først vare på verdien vi har uten gjenstanden.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["x", x, "v-n"]] });
      cmpN++;
      snap({ line: "7", banner: `j < w_${i}? ${j} < ${w}`, cond: `${j} < ${w}? ${j < w ? "Ja" : "Nei"}`, what: j < w ? `Gjenstanden får ikke plass med kapasitet ${j}.` : `Gjenstanden får plass med kapasitet ${j}, så vi kan prøve å ta den med.`, why: j < w ? "Da kan vi ikke ta den med, og verdien er x." : "Nå sammenligner vi med å ta den med.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["x", x, "v-n"]] });
      if (j < w) {
        K[i][j] = x;
        arr = [{ from: [i - 1, j], to: [i, j], c: CL.ptr }];
        snap({ line: "8", banner: `K[${i},${j}] = x = ${x}`, what: "Gjenstanden er ikke med, så verdien er den samme som før.", why: "Vi kopierer verdien rett ned fra raden over.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["x", x, "v-n"]] });
      } else {
        const y = K[i - 1][j - w] + v;
        cand = [[i - 1, j - w], [i - 1, j]];
        arr = [{ from: [i - 1, j - w], to: [i, j], c: CL.cmp, dash: true }, { from: [i - 1, j], to: [i, j], c: CL.cmp, dash: true }];
        snap({ line: "9", banner: `y = K[${i - 1},${j - w}] + v_${i} = ${K[i - 1][j - w]} + ${v} = ${y}`, what: `Vi tar med gjenstand ${i}, og bruker den beste verdien for de ${j - w} enhetene som gjenstår.`, why: "Den blå pilen fra raden over viser hvilken celle vi henter verdien fra.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["x", x, "v-n"], ["y", y, "v-n"]] });
        const val = Math.max(x, y);
        K[i][j] = val;
        arr = [y > x ? { from: [i - 1, j - w], to: [i, j], c: CL.ptr } : { from: [i - 1, j], to: [i, j], c: CL.ptr }];
        snap({ line: "10", banner: `K[${i},${j}] = max(${x}, ${y}) = ${val}`, cond: `max(${x}, ${y}) = ${val}`, what: y > x ? "Med gjenstanden er verdien høyere, så vi tar den med." : "Det er bedre å la gjenstanden ligge.", why: "Den lilla pilen viser hvilket valg som ga den beste verdien.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["x", x, "v-n"], ["y", y, "v-n"]] });
      }
      cur = null; cand = []; arr = [];
    }
  }
  snap({ line: "11", banner: `return K[${n},${W}] = ${K[n][W]}`, what: "Tabellen er ferdig. Svaret ligger nederst til høyre.", why: "Nå henter vi ut hvilke gjenstander som gir den verdien.", vars: [["W", W, "v-n"]] });
  // Rekonstruksjon: gå bakover og sjekk om verdien endret seg da gjenstand i ble lagt til.
  let j = W;
  const chosen = [];
  let wSum = 0;
  snap({ line: "R1", banner: `j = ${W}`, what: "Vi starter med hele kapasiteten igjen.", why: "Vi går bakover, gjenstand for gjenstand.", vars: [["j", j, "v-n"]] });
  for (let i = n; i >= 1; i--) {
    const w = KN_W[i - 1];
    cur = [i, j];
    arr = [{ from: [i - 1, j], to: [i, j], c: CL.cmp, dash: true }];
    cand = [[i - 1, j]];
    const a = K[i][j], b = K[i - 1][j];
    const taken = a !== b;
    cmpN++;
    snap({ line: "R3", banner: `i = ${i}, j = ${j}: K[${i},${j}] = ${a} ≠ K[${i - 1},${j}] = ${b}?`, cond: `${a} ≠ ${b}? ${taken ? "Ja" : "Nei"}`, what: taken ? `Verdien endret seg da gjenstand ${i} ble lagt til, så gjenstand ${i} er med.` : `Verdien er den samme uten gjenstand ${i}, så den er ikke med.`, why: taken ? "Da må vi fortsette med den lavere kapasiteten." : "Da kan vi gå rett opp til raden over, med samme kapasitet.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
    if (taken) {
      const jOld = j;
      chosen.push(i);
      wSum += w;
      pivs.push([i, jOld]);
      arr = [{ from: [i - 1, jOld - w], to: [i, jOld], c: CL.piv }];
      j -= w;
      snap({ line: "R4", banner: `ta med gjenstand ${i}; j = ${jOld} − ${w} = ${j}`, what: `Gjenstand ${i} er med. Vi fortsetter med kapasitet ${j}.`, why: "Den lavere kapasiteten er det som var igjen før gjenstand i ble lagt til.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
    }
  }
  cur = null; arr = []; cand = [];
  const sorted = chosen.slice().sort((a, b) => a - b);
  snap({ line: null, banner: `Valgt: gjenstand ${sorted.join(", ")}`, what: `Totalvekt ${wSum} (av ${W}) og totalverdi ${K[n][W]}.`, why: "Løsningen er hentet ut fra tabellen, og den er optimal.", vars: [["valgt", sorted.join(", "), "v-n"], ["verdi", K[n][W], "v-n"]] });
  return out;
}
export const KN_STEPS = knRun();
export function SimKnapsack() {
  const cols = Array.from({ length: KN_CAP + 1 }, (_, j) => String(j));
  const rows = Array.from({ length: KN_W.length + 1 }, (_, i) => "i = " + i);
  return (
    <AlgoPlayer fit title={`0-1 ryggsekk: vekter ⟨${KN_W.join(", ")}⟩, verdier ⟨${KN_V.join(", ")}⟩, W = ${KN_CAP}`} steps={KN_STEPS} codeLines={KN_CODE} legend={DP_LEG}
      intro={"0-1 ryggsekk: hver gjenstand kan velges én gang, og den samlede vekten må være høyst W. K[i, j] er beste verdi med de første i gjenstandene og kapasitet j. Tabellen fylles rad for rad, fra første gjenstand."}
      start={<StartTable caption="Fire gjenstander med vekt w og verdi v, og kapasitet W = 5. Rad 0 i tabellen K er 0 for alle kapasiteter, fordi uten gjenstander er verdien 0." colLabels={["gj. 1", "gj. 2", "gj. 3", "gj. 4"]} rowLabels={["vekt w", "verdi v"]} cells={[KN_W, KN_V]} />}
      varNotes={[["i", "antall gjenstander vi har vurdert (1…4)"], ["j", "kapasiteten vi regner med (0…W)"], ["x", "verdien uten gjenstand i: K[i−1, j]"], ["y", "verdien med gjenstand i: K[i−1, j − w_i] + v_i"], ["w_i, v_i", "vekt og verdi til gjenstand i"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={rows} cells={st.items} arrows={st.arrows} />} />
  );
}

