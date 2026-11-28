// Migrert fra TDT4120-artifacten (16-lec4-simuleringer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoBoard, CL, SimTree, colX, spanX } from "../shared/felles-algoritmefigurer";
import { VARC } from "../shared/felles-farger";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { LVL } from "../algoritmebank/levels";

// ---------- Forelesning 4: simuleringer (CLRS-pseudokode, samme figursystem og to detaljnivåer) ----------
// Fargeregler (samme i alle simuleringene i forelesning 4):
//   Variabler har fast farge overalt: i blå, j oransje, k brun, n rosa, A turkis, key lilla,
//   p gul/brun, r grønn, q lilla. C (tellerarray) er oliven og B (utgangstabell/bøtter) er indigo.
//   Tall som tilhører en variabel, får samme rolle og farge som variabelen ({{rolle:verdi}}).
//   Elementstatus bruker CL: behandles nå (turkis), flyttes (rosa), ferdig/plassert (grønn).
// Ekstra farger for variablene i forelesning 4 legges til CL her, før simuleringene beregnes.
Object.assign(CL, { cmpJ: VARC.j, iBlue: VARC.i, key: VARC.key, kBrown: VARC.k });
export const VI_BLUE = VARC.i;
// Fargene følger Insertion-Sort-standarden: svart er standard, oransje er elementet som sammenlignes eller flyttes,
// lilla er key eller pivot, blå er i, grønn er ferdig, og grønn gruppe er et aktivt område. Rosa er bare variabelen n.
const BLK = "var(--fg)";
const GRP = "#16a34a";

// Variabelverdier (n, k, i, j, p, q, r, d, key og bøttenummer) vises som farget tekst uten boks i forklaringene.
// Elementverdier ({{val:…}}) beholder boksen, fordi de er kopier av elementboksene i illustrasjonen.
const PLAIN_VAR_RE = /\{\{(n|k|i|j|p|q|r|d|key|ptr):([^}]*)\}\}/g;
export const plainVars = t => (typeof t === "string" ? t.replace(PLAIN_VAR_RE, (_m, role, v) => "[[v" + role + ":" + v + "]]") : t);
export const plainStep = st => Object.assign({}, st, { banner: plainVars(st.banner), what: plainVars(st.what), why: plainVars(st.why), cond: plainVars(st.cond) });

// ===== Tellesortering (CLRS 8.2) =====
export const CS_A = [2, 0, 2, 3, 0, 1];
export const CS_K = 3;
export const CS_CODE = [
  { hdr: true, t: "COUNTING-SORT(A, n, k)" },
  { n: "CS1", ln: 1, t: "new: B[1 : n], C[0 : k]", m: "Ny tabell B for resultatet, og ny teller-tabell C med én plass for hver verdi 0…k." },
  { n: "CS2", ln: 2, t: "for i = 0 to k", m: "Gå gjennom alle mulige verdier." },
  { n: "CS3", ln: 3, t: "  C[i] = 0", m: "Ingen elementer er talt ennå." },
  { n: "CS4", ln: 4, t: "for j = 1 to n", m: "Gå gjennom alle elementene i A." },
  { n: "CS5", ln: 5, t: "  C[A[j]] = C[A[j]] + 1", m: "Tell ett til for verdien A[j]." },
  { n: "CS6", ln: 6, t: "for i = 1 to k", m: "Gjør tellerne om til akkumulerte summer." },
  { n: "CS7", ln: 7, t: "  C[i] = C[i] + C[i − 1]", m: "C[i] blir antall elementer ≤ i. Det er siste plass for verdi i i B." },
  { n: "CS8", ln: 8, t: "for j = n downto 1", m: "Gå baklengs gjennom A. Det gjør algoritmen stabil." },
  { n: "CS9", ln: 9, t: "  B[C[A[j]]] = A[j]", m: "Legg A[j] på den siste ledige plassen for verdien sin." },
  { n: "CS10", ln: 10, t: "  C[A[j]] = C[A[j]] − 1", m: "Neste element med samme verdi havner én plass lenger til venstre." },
  { n: "CS11", ln: 11, t: "return B", m: "B er den sorterte tabellen." }
];

// Variabelrollene i tellesorteringen: n (rosa), k (brun), j (oransje), i (blå). Verdier i A og C er data (grå-blå).
export function countingRun() {
  const A = CS_A, n = A.length, k = CS_K, out = [];
  const Cc = Array(k + 1).fill(0);
  const placed = {};           // j (0-basert) -> posisjon i B (0-basert)
  let cur = { a: -1, c: -1 }, cmp = 0;
  let jv = null, iv = null;    // aktiv j og i (1-basert), vises i variabeloversikten
  const YA = 22, YC = 110, YB = 200;
  const base = () => {
    const v = [["n", n, "v-n", "n"], ["k", k, "v-k", "k"]];
    if (jv !== null) v.push(["j", jv, "v-j", "j"]);
    if (iv !== null) v.push(["i", iv, "v-i", "i"]);
    return v;
  };
  const snap = (o, arrow) => {
    const items = [];
    A.forEach((v, j) => {
      const inB = placed[j] !== undefined;
      const act = cur.a === j;
      items.push({ id: "e" + j, v, x: colX(inB ? placed[j] : j, n), y: inB ? YB : YA, c: act ? CL.cmpJ : inB ? CL.ok : BLK, glow: act ? CL.cmpJ : null, sz: 40, fs: 16, tag: "A" + (j + 1), tc: VARC.A });
    });
    for (let i = 0; i <= k; i++) {
      const act = cur.c === i;
      const col = cur.cCol && act ? cur.cCol : (act ? CL.cmpJ : BLK);
      items.push({ id: "c" + i, v: Cc[i], x: colX(i, k + 1), y: YC, c: col, glow: act ? col : null, fs: 16, sz: 40, tag: "C[" + i + "]", tc: VARC.C });
    }
    for (let p = 0; p < n; p++) {
      if (!Object.values(placed).includes(p)) items.push({ id: "s" + p, v: "", x: colX(p, n), y: YB, c: VARC.B, dashed: true, op: 0.45, sz: 40, tag: "B[" + (p + 1) + "]", tc: VARC.B });
    }
    out.push(Object.assign({ items, arrows: arrow ? [arrow] : [], brackets: [], aux: null, vars: base(), counters: [["Sammenligninger", cmp]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ line: "CS1", banner: "COUNTING-SORT(A, n, [[vk:k]]) med k = {{k:" + k + "}}", what: "Vi lager en teller-tabell [[vC:C]] med k + 1 plasser, én for hver mulig verdi 0…k. Vi sammenligner aldri to elementer.", why: "Vi teller hvor mange som har hver verdi. Derfor trenger vi ingen sammenligninger." });
  snap({ line: "CS2", banner: "for i = 0 til k", what: "Vi går gjennom alle mulige verdier fra 0 til k.", why: "Hver teller må nullstilles før vi teller." });
  snap({ line: "CS3", banner: "[[vC:C]][0…{{k:" + k + "}}] = 0", what: "Alle tellerne starter på 0.", why: "Ingen elementer er talt ennå." });
  for (let j = 0; j < n; j++) {
    cur = { a: j, c: -1 }; jv = j + 1; iv = null;
    snap({ line: "CS4", banner: `j = {{j:${j + 1}}}: [[vA:A]][{{j:${j + 1}}}] = {{val:${A[j]}}}`, what: `Vi tar element nummer {{j:${j + 1}}} fra [[vA:A]], altså [[vA:A]][{{j:${j + 1}}}] = {{val:${A[j]}}}.`, why: "Løkken går gjennom alle elementene i A én gang." });
    Cc[A[j]]++;
    cur = { a: j, c: A[j], cCol: CL.cmpJ };
    snap({ line: "CS5", banner: `[[vC:C]][[[vptr:${A[j]}]]] = [[vC:C]][[[vptr:${A[j]}]]] + 1 = {{val:${Cc[A[j]]}}}`, what: `Telleren for verdi {{val:${A[j]}}} går opp. Så langt er det {{val:${Cc[A[j]]}}} element${Cc[A[j]] > 1 ? "er" : ""} med verdi {{val:${A[j]}}}.`, why: "[[vC:C]] teller hvor mange elementer som har hver verdi." });
  }
  cur = { a: -1, c: -1 }; jv = null; iv = null;
  snap({ line: "CS6", banner: "[[vC:C]] = antall elementer lik verdien", what: "Tellerne sier nå hvor mange elementer det er av hver verdi.", why: "Men vi trenger plassen til hver verdi i B, ikke bare antallet." });
  for (let i = 1; i <= k; i++) {
    cur = { a: -1, c: i, cCol: VI_BLUE }; iv = i;
    snap({ line: "CS7", banner: `i = {{i:${i}}}: legg til [[vC:C]][{{i:${i - 1}}}] i [[vC:C]][{{i:${i}}}]`, what: `Vi legger verdien i [[vC:C]][{{i:${i - 1}}}] til [[vC:C]][{{i:${i}}}].`, why: `Da sier [[vC:C]][{{i:${i}}}] hvor mange elementer som er ≤ {{i:${i}}}.` });
    Cc[i] += Cc[i - 1];
    snap({ line: "CS7", banner: `[[vC:C]][{{i:${i}}}] = [[vC:C]][{{i:${i}}}] + [[vC:C]][{{i:${i - 1}}}] = {{val:${Cc[i]}}}`, what: `[[vC:C]][{{i:${i}}}] er nå {{val:${Cc[i]}}}: antall elementer ≤ {{i:${i}}}.`, why: "Denne summen er den siste plassen for verdi i i B." });
  }
  cur = { a: -1, c: -1 }; iv = null;
  snap({ line: "CS8", banner: "[[vC:C]][i] = antall elementer ≤ i", what: "Nå vet vi hvor den siste plassen for hver verdi er.", why: "Vi fyller B baklengs fra A." });
  for (let j = n - 1; j >= 0; j--) {
    const v = A[j];
    cur = { a: j, c: -1 }; jv = j + 1;
    snap({ line: "CS8", banner: `j = {{j:${j + 1}}}: [[vA:A]][{{j:${j + 1}}}] = {{val:${v}}} (baklengs)`, what: `Vi tar [[vA:A]][{{j:${j + 1}}}] = {{val:${v}}} først fra høyre.`, why: "Baklengs sikrer at den siste av to like verdier havner sist i B. Det er stabilitet." });
    const pos = Cc[v] - 1;
    placed[j] = pos;
    const arrow = { x1: colX(j, n), y1: YA + 48, x2: colX(pos, n), y2: YB - 4, c: CL.cmpJ, dash: true };
    cur = { a: j, c: v, cCol: CL.cmpJ };
    snap({ line: "CS9", banner: `[[vB:B]][[[vptr:${pos + 1}]]] = {{val:${v}}}`, what: `Elementet {{val:${v}}} settes på plass [[[vptr:${pos + 1}]]] i [[vB:B]].`, why: `[[vC:C]][[[vptr:${v}]]] sier den siste ledige plassen for verdi {{val:${v}}}.` }, arrow);
    Cc[v]--;
    snap({ line: "CS10", banner: `[[vC:C]][[[vptr:${v}]]] = {{val:${Cc[v]}}}`, what: `Telleren for {{val:${v}}} går ned, så neste {{val:${v}}} havner rett foran.`, why: "Like verdier kommer i samme rekkefølge som i A." });
  }
  cur = { a: -1, c: -1 }; jv = null;
  snap({ line: "CS11", banner: "return B: B er sortert og stabil", what: "B står i sortert rekkefølge. De to 2-erne står i samme rekkefølge som i A: A1 før A3.", why: "Stabilitet er viktig når Counting-Sort brukes som subrutine i Radix-Sort." });
  return out.map(plainStep);
}
export const CS_STEPS = countingRun();
export function SimCounting() {
  return (
    <AlgoPlayer title={`Tellesortering: A = ⟨${CS_A.join(", ")}⟩, k = ${CS_K}`} steps={CS_STEPS} codeLines={CS_CODE} fit varsOpen varsPlain codeMaxH="none"
      legend={[[CL.cmpJ, "Behandles nå (j), og teller C[A[j]]"], [VI_BLUE, "Teller C[i] i steg 7–8"], [CL.cmpJ, "Flyttes til B"], [CL.ok, "Plassert i B"]]}
      intro={"Tellesortering teller hvor mange ganger hver verdi forekommer, og bruker tellerne til å finne plassene. Verdiene må være heltall i et lite område 0…k. Vi sammenligner aldri to tall, og det er derfor den kan være raskere enn Ω(n lg n)."}
      varNotes={[["[[vA:A]]", "input-tabellen som skal sorteres"], ["[[vB:B]]", "utgangstabellen, som fylles med sortert innhold"], ["[[vC:C]][i]", "først: hvor mange elementer som er lik i; senere: hvor mange som er ≤ i"], ["[[vk:k]]", "største mulige verdi (her 3)"], ["[[vj:j]]", "plassen i A vi leser fra, baklengs i andre runde"], ["[[vi:i]]", "løkkevariabelen for tellerne i steg 7–8"]]}
      render={st => <AlgoBoard h={300} items={st.items} arrows={st.arrows} minW={0} />} />
  );
}

// ===== Radikssortering (CLRS 8.3) =====
export const RX_A = [457, 839, 329, 657];
// Pseudokoden er identisk med lysarkene (s. 209): RADIX-SORT(A, n, d), linje 1 og 2.
export const RX_CODE = [
  { hdr: true, t: "RADIX-SORT(A, n, d)" },
  { n: "RX1", ln: 1, t: "for i = 1 to d", m: "Sorter på ett siffer om gangen, fra det minste (enerne) mot det største." },
  { n: "RX2", ln: 2, t: "  sort A[1 : n] by digit i", m: "Sorteringen per siffer må være stabil: elementer med samme siffer beholder rekkefølgen sin." }
];
// Hver runde får sin egen rad under den forrige. Bøttene ligger mellom radene, og den ferdige raden er inngangen til neste runde.
// Elementer som havner i samme bøtte, står side om side (ikke under hverandre), så illustrasjonen får plass i den faste høyden.
export function radixRun() {
  const n = RX_A.length, out = [];
  const digit = (v, p) => Math.floor(v / Math.pow(10, p - 1)) % 10;
  const TOP = 6, ROW_H = 120, LABEL_Y = 46, BIN_Y = 74, EL = 40, SL = 22;
  const rowY = r => TOP + r * ROW_H;
  const orders = [RX_A.map((_, j) => j)];   // orders[r] = rekkefølgen av elementer i rad r (rad 0 = input)
  let done = 0, pass = 0, open = false;     // done = antall fullførte runder, open = en runde pågår
  let placed = {}, curJ = -1, total = [];   // placed[j] = {b, lvl} for elementene som er fordelt; total[b] = antall i bøtte b denne runden
  const xIn = (b, lvl) => total[b] > 1 ? colX(b, 10) + (lvl === 0 ? -3.2 : 3.2) : colX(b, 10);
  const snap = (o, arrow) => {
    const items = [];
    for (let r = 0; r <= done; r++) {
      orders[r].forEach((j, pos) => {
        const isInput = open && r === done;
        const moved = isInput && placed[j] !== undefined;
        const active = isInput && j === curJ;
        const finalRow = !open && done === 3;
        const c = active ? CL.cmpJ : moved ? BLK : finalRow ? CL.ok : BLK;
        items.push({ id: "r" + r + "e" + j, v: RX_A[j], x: colX(pos, n), y: rowY(r), c, op: moved ? 0.35 : 1, sz: EL, fs: 14 });
      });
    }
    if (open) {
      for (let b = 0; b < 10; b++) items.push({ id: "s" + b, v: b, x: colX(b, 10), y: rowY(done) + LABEL_Y, c: CL.idle, dashed: true, op: 0.6, sz: SL, fs: 12 });
      Object.keys(placed).forEach(k => {
        const j = Number(k), l = placed[k];
        items.push({ id: "b" + j, v: RX_A[j], x: xIn(l.b, l.lvl), y: rowY(done) + BIN_Y, c: j === curJ ? CL.cmpJ : BLK, sz: EL, fs: 14 });
      });
    }
    out.push(Object.assign({ items, arrows: arrow ? [arrow] : [], brackets: [], aux: null, vars: [["i", pass, "v-i", "i"], ["d", 3, "v-d", "plain"]], counters: [], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ line: null, banner: `Vi sorterer ${RX_A.join(", ")} med Radix-Sort`, what: "Tallene har tre siffer. Vi sorterer først på enerne, så tiere, så hundrere. Hver runde får sin egen rad, så du ser hele utviklingen nedover.", why: "Hver sortering er enkel, og til sammen gir de en sortert tabell." });
  for (pass = 1; pass <= 3; pass++) {
    open = true; placed = {}; curJ = -1;
    const navn = pass === 1 ? "enerne" : pass === 2 ? "tierne" : "hundrene";
    snap({ line: "RX1", banner: `for i = ${pass}: sorter på siffer ${pass}`, what: `Vi sorterer på siffer ${pass} (${navn}). Bøttene 0…9 ligger under raden.`, why: "Radix-Sort sorterer på ett siffer om gangen, og hver sortering må være stabil." });
    total = Array(10).fill(0);
    orders[done].forEach(j => { total[digit(RX_A[j], pass)]++; });
    const cnt = Array(10).fill(0);
    const bins = Array.from({ length: 10 }, () => []);
    orders[done].forEach(j => {
      const d = digit(RX_A[j], pass);
      const from = { x1: colX(orders[done].indexOf(j), n), y1: rowY(done) + EL + 2, x2: xIn(d, cnt[d]), y2: rowY(done) + BIN_Y - 2 , c: CL.cmpJ, dash: true };
      curJ = j;
      placed[j] = { b: d, lvl: cnt[d] };
      cnt[d]++;
      bins[d].push(j);
      const note = pass === 2 && RX_A[j] === 457 ? "457 og 657 har samme tiersiffer (5). 457 står først i raden over, så den legges først i bøtta." : pass === 2 && RX_A[j] === 657 ? "657 havner til høyre for 457 i samme bøtte, fordi 457 ble lagt der først. Stabil sortering bevarer denne rekkefølgen." : "Elementet legges i bøtta for sitt siffer.";
      snap({ line: "RX2", banner: `${RX_A[j]}: siffer ${pass} er ${d}, så bøtte ${d}`, what: note, why: "Stabil sortering: like sifre beholder rekkefølgen de hadde før denne runden." }, from);
    });
    const next = [];
    for (let b = 0; b < 10; b++) bins[b].forEach(j => next.push(j));
    orders[pass] = next;
    open = false; placed = {}; curJ = -1; done = pass;
    snap({ line: "RX2", banner: `Samler bøttene 0…9 i rekkefølge`, what: `Ny rekkefølge: ${next.map(j => RX_A[j]).join(", ")}.`, why: pass === 3 ? "Etter siste siffer er tabellen sortert." : "Denne raden er inngangen til neste runde." });
  }
  return out.map(plainStep);
}
export const RX_STEPS = radixRun();
export function SimRadix() {
  return (
    <AlgoPlayer title={`Radikssortering: ⟨${RX_A.join(", ")}⟩, tre siffer`} steps={RX_STEPS} codeLines={RX_CODE} fit varsOpen varsPlain codeMaxH="none"
      legend={[[CL.cmpJ, "Behandles nå"], [BLK, "I bøtte"], [CL.ok, "Sortert"]]}
      intro={"Radixsortering sorterer tall siffer for siffer, fra det minste sifferet (enerne) til det største. Hver sortering på ett siffer må være stabil: like sifre beholder rekkefølgen de hadde før. Da er tallene sortert etter alle sifrene når vi er ferdige."}
      varNotes={[["[[vi:i]]", "hvilket siffer vi sorterer på: 1 = enere, 2 = tiere, 3 = hundrere"], ["[[vd:d]]", "antall siffer (3)"], ["siffer", "sifferet i tallet som bestemmer bøtta (lilla)"]]}
      render={st => <AlgoBoard h={416} items={st.items} arrows={st.arrows} />} />
  );
}

// ===== Bøttesortering (CLRS 8.4) =====
export const BK_A = [0.78, 0.17, 0.39, 0.26, 0.72];
// Pseudokoden er identisk med lysarkene (s. 246 og 298): BUCKET-SORT(A, n), linje 1–9.
export const BK_CODE = [
  { hdr: true, t: "BUCKET-SORT(A, n)" },
  { n: "BK1", ln: 1, t: "new: B[0 : n − 1]", m: "Lag n bøtter, B[0] til B[n − 1]." },
  { n: "BK2", ln: 2, t: "for i = 0 to n − 1", m: "Gå gjennom alle bøttene." },
  { n: "BK3", ln: 3, t: "  make B[i] an empty list", m: "Hver bøtte starter tom." },
  { n: "BK4", ln: 4, t: "for i = 1 to n", m: "Gå gjennom alle elementene." },
  { n: "BK5", ln: 5, t: "  add A[i] to B[⌊n · A[i]⌋]", m: "Bøtte nummer ⌊n · A[i]⌋. For verdier i [0, 1) er den mellom 0 og n − 1." },
  { n: "BK6", ln: 6, t: "for i = 0 to n − 1", m: "Gå gjennom bøttene én og én." },
  { n: "BK7", ln: 7, t: "  sort list B[i]", m: "Sorter listen i bøtta. Bøttene er korte, så vi bruker Insertion-Sort (samme prinsipp som forelesning 1)." },
  { n: "BK8", ln: 8, t: "concatenate B[0] … B[n − 1]", m: "Les bøttene fra 0 til n − 1, og sett dem sammen." },
  { n: "BK9", ln: 9, t: "return the resulting list", m: "Den sorterte listen." }
];
// Fargene følger Insertion-Sort-referansen: lilla key (løftet ut), oransje element som sammenlignes,
// stiplet tom plass der key ble løftet ut, og indigo bøtter. Bøttenummeret ⌊n·x⌋ regnes ut i forklaringen.
export function bucketRun() {
  const A = BK_A, n = A.length, out = [];
  const bucketOf = v => Math.floor(n * v);
  const ROW_Y = 6, BIN_Y = 56, STACK = 100, LVL = 44, EL = 40;
  let bins = Array.from({ length: n }, () => []);
  let rowOn = A.map(() => true), rowX = A.map((_, j) => j);
  let curJ = -1, iv = null, jv = null, kv = null, sub = null, sortedAll = false;
  const fmt = v => v.toFixed(2);
  const snap = (o, arrow) => {
    const items = [];
    for (let b = 0; b < n; b++) items.push({ id: "k" + b, v: b, x: colX(b, n), y: BIN_Y, c: VARC.B, dashed: true, op: 0.7, sz: 30, fs: 12 });
    A.forEach((v, j) => { if (rowOn[j]) items.push({ id: "e" + j, v: fmt(v), x: colX(rowX[j], n), y: ROW_Y, c: j === curJ ? CL.iBlue : sortedAll ? CL.ok : BLK, sz: EL, fs: 12, tc: CL.ptr }); });
    for (let b = 0; b < n; b++) {
      const list = sub && sub.b === b ? sub.arr : bins[b];
      list.forEach((j, lvl) => {
        const y = BIN_Y + STACK - 56 + lvl * LVL;
        if (j < 0) items.push({ id: "h" + b + "-" + lvl, v: "", x: colX(b, n), y, c: VARC.B, dashed: true, op: 0.45, sz: EL });
        else items.push({ id: "e" + j, v: fmt(A[j]), x: colX(b, n), y, c: sub && sub.cmp === j ? CL.cmpJ : sortedAll ? CL.ok : BLK, sz: EL, fs: 12, tc: CL.ptr });
      });
    }
    if (sub && sub.key !== null) items.push({ id: "key", v: fmt(A[sub.key]), x: colX(sub.b, n), y: ROW_Y, c: CL.key, sz: EL, fs: 12, tc: CL.key });
    const vars = [["n", n, "v-n", "n"]];
    if (iv !== null) vars.push(["i", iv, "v-i", "i"]);
    if (jv !== null) vars.push(["j", jv, "v-j", "j"]);
    if (kv !== null) vars.push(["key", kv, "v-key", "key"]);
    out.push(Object.assign({ items, arrows: arrow ? [arrow] : [], brackets: [], aux: null, vars, counters: [], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ line: "BK1", banner: `BUCKET-SORT(A): ${n} = n`, what: `Vi har ${n} tall i [0, 1), og lager ${n} bøtter. Hver bøtte dekker et intervall av lengde 1/${n}.`, why: "Bøtte nummer ⌊n·x⌋ inneholder tall fra x-intervallet for den bøtta." });
  snap({ line: "BK3", banner: `B[0…${n - 1}] er tomme lister`, what: "Alle bøttene starter tomme.", why: "Nå fordeler vi elementene i bøttene." });
  for (let j = 0; j < n; j++) {
    curJ = j; iv = j + 1;
    snap({ line: "BK4", banner: `i = ${j + 1}: A[${j + 1}] = ${fmt(A[j])}`, what: `Vi tar A[${j + 1}] = ${fmt(A[j])}.`, why: "Løkken går gjennom alle elementene." });
    const b = bucketOf(A[j]);
    const prod = (n * A[j]).toFixed(2);
    rowOn[j] = false;
    bins[b].push(j);
    const from = { x1: colX(rowX[j], n), y1: ROW_Y + EL + 2, x2: colX(b, n), y2: BIN_Y + STACK - 60, c: CL.cmpJ, dash: true };
    snap({ line: "BK5", banner: `B[⌊${n}·${fmt(A[j])}⌋] = B[${b}]`, what: `Beregning: ${n} · ${fmt(A[j])} = ${prod}. Nedre heltall ⌊${prod}⌋ = ${b}, så ${fmt(A[j])} havner i bøtte ${b}.`, why: "Denne plasseringen tar konstant tid per element." }, from);
  }
  curJ = -1; iv = null;
  // Insertion-Sort i hver bøtte med minst to elementer
  for (let b = 0; b < n; b++) {
    if (bins[b].length < 2) {
      if (bins[b].length === 1) snap({ line: "BK6", banner: `i = ${b}: bøtte ${b} har bare ett tall`, what: `Bøtte ${b} har ${fmt(A[bins[b][0]])}, og den er allerede sortert.`, why: "Ingen sammenligninger trengs." });
      continue;
    }
    const arr = bins[b].slice();
    sub = { b, arr, key: null, cmp: null }; iv = b;
    snap({ line: "BK6", banner: `i = ${b}: sorter bøtte ${b} med Insertion-Sort`, what: `Bøtte ${b} inneholder ${arr.map(j => fmt(A[j])).join(" og ")}. Vi sorterer den som i Insertion-Sort.`, why: "Samme prinsipp som i forelesning 1: løft ut, sammenlign, flytt, og sett inn." });
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      arr[i] = -1;
      sub.key = key; kv = fmt(A[key]);
      snap({ line: "BK7", banner: `key = ${fmt(A[key])} løftes ut av plass ${i + 1}`, what: `${fmt(A[key])} løftes ut, og plassen er tom. Nå sammenligner vi med tallene til venstre.`, why: "Løftet ut kan vi sammenligne uten å overskrive andre tall." });
      let j = i - 1;
      while (j >= 0 && A[arr[j]] > A[key]) {
        jv = j + 1; sub.cmp = arr[j];
        snap({ line: "BK7", banner: `${fmt(A[arr[j]])} > ${fmt(A[key])}? Ja`, what: `${fmt(A[arr[j]])} er større enn ${fmt(A[key])}, så ${fmt(A[arr[j]])} må flyttes ett hakk til høyre.`, why: "Tallene som er større enn key, flyttes til høyre." });
        arr[j + 1] = arr[j]; arr[j] = -1; sub.cmp = null;
        snap({ line: "BK7", banner: `${fmt(A[arr[j + 1]])} flyttes til plass ${j + 2}`, what: `Hullet flyttes til plass ${j + 1}, og vi sammenligner videre til venstre.`, why: "Når alle større tall er flyttet, finnes det en ledig plass for key." });
        j--;
      }
      if (j >= 0) {
        jv = j + 1; sub.cmp = arr[j];
        snap({ line: "BK7", banner: `${fmt(A[arr[j]])} > ${fmt(A[key])}? Nei`, what: `${fmt(A[arr[j]])} er ikke større enn ${fmt(A[key])}. Riktig plass for ${fmt(A[key])} er rett til høyre for ${fmt(A[arr[j]])}.`, why: "Da stopper løkken." });
        sub.cmp = null;
      } else {
        jv = 0;
        snap({ line: "BK7", banner: `Ingen tall til venstre: plass 1`, what: `Det finnes ingen tall til venstre, så ${fmt(A[key])} settes først.`, why: "Da stopper løkken." });
      }
      arr[j + 1] = key; sub.key = null; kv = null; jv = null;
      snap({ line: "BK7", banner: `${fmt(A[key])} settes inn på plass ${j + 2}`, what: `Plass 1 til ${i + 1} er nå sortert.`, why: "Neste tall i bøtta løftes ut." });
    }
    bins[b] = arr; sub = null; iv = null;
  }
  sortedAll = true;
  snap({ line: "BK6", banner: "Alle bøttene er sortert hver for seg", what: "Hver bøtte har nå sine elementer i sortert rekkefølge.", why: "Nå kan vi lese dem ut i rekkefølge." });
  let p = 0;
  for (let b = 0; b < n; b++) bins[b].forEach(j => { rowOn[j] = true; rowX[j] = p++; });
  bins = Array.from({ length: n }, () => []);
  snap({ line: "BK8", banner: "Sett sammen B[0], B[1], …, B[n − 1]", what: "Vi leser bøttene fra venstre og legger elementene etter hverandre.", why: "Bøttene er i økende rekkefølge, og innen hver bøtte er elementene sortert. Da er hele tabellen sortert." });
  snap({ line: "BK9", banner: "return the resulting list", what: `Listen er sortert: ${A.slice().sort((x, y) => x - y).map(fmt).join(", ")}.`, why: "Hver bøtte er sortert, og bøttene er i riktig rekkefølge." });
  return out.map(plainStep);
}
export const BK_STEPS = bucketRun();
export function SimBucket() {
  return (
    <AlgoPlayer fit title={`Bøttesortering: ⟨${BK_A.map(v => v.toFixed(2)).join(", ")}⟩`} steps={BK_STEPS} codeLines={BK_CODE} fit varsOpen varsPlain codeMaxH="none"
      legend={[[CL.iBlue, "Behandles nå (i)"], [BLK, "I bøtte"], [CL.key, "key (løftet ut)"], [CL.cmpJ, "Sammenlignes"], [CL.ok, "Sortert"]]}
      intro={"Bucket-Sort antar at tallene er jevnt fordelt i intervallet [0, 1). Vi deler intervallet i n bøtter, og legger hvert tall x i bøtta ⌊n·x⌋. Hver bøtte sorteres med Insertion-Sort, og til slutt leser vi bøttene fra venstre til høyre."}
      varNotes={[["[[vn:n]]", "antall tall, som også er antall bøtter (5)"], ["[[vi:i]]", "bøtta vi sorterer nå (0…4), som i BK6"], ["[[vj:j]]", "posisjonen vi sammenligner med i bøtta"], ["key", "tallet som er løftet ut av bøtta"]]}
      render={st => <AlgoBoard h={236} items={st.items} arrows={st.arrows} minW={0} />} />
  );
}

// ===== Randomisert seleksjon (CLRS 9.2, lysark forelesning 4) =====
export const RS_CODE = [
  { hdr: true, t: "RS(A, p, r, i)" },
  { n: "RS1", ln: 1, t: "if p == r", m: "Bare ett element igjen: det må være det vi leter etter." },
  { n: "RS2", ln: 2, t: "  return A[p]", m: "Da er A[p] det i-te minste." },
  { n: "RS3", ln: 3, t: "q = RAND-PARTITION(A, p, r)", m: "Del området rundt en tilfeldig pivot. Pivot står nå på sin endelige plass q." },
  { n: "RS4", ln: 4, t: "k = q − p + 1", m: "k er rangen til pivot innen A[p…r]." },
  { n: "RS5", ln: 5, t: "if i == k", m: "Er pivot det i-te minste?" },
  { n: "RS6", ln: 6, t: "  return A[q]", m: "Ja: pivot er svaret." },
  { n: "RS7", ln: 7, t: "elseif i < k", m: "Nei: svaret må ligge blant de små elementene." },
  { n: "RS8", ln: 8, t: "  return RS(A, p, q − 1, i)", m: "Søk videre i den lille delen." },
  { n: "RS9", ln: 9, t: "else return RS(A, q + 1, r, i − k)", m: "Søk i den store delen. Vi har allerede hoppet over k elementer." },
  { hdr: true, t: "RAND-PARTITION(A, p, r)" },
  { n: "RP1", ln: 1, t: "i = RANDOM(p, r)", m: "Velg en tilfeldig indeks mellom p og r." },
  { n: "RP2", ln: 2, t: "bytt A[r] og A[i]", m: "Flytt den valgte verdien bakerst, der pivot skal være." },
  { n: "RP3", ln: 3, t: "return PARTITION(A, p, r)", m: "Vanlig PARTITION (som i Quicksort) deler området rundt pivot." }
];
export const RS_A = [7, 2, 9, 4, 1, 8, 5];
export const RS_I = 4;
export const RS_SEEDS = [6, 2, 3];   // deterministisk "tilfeldig" valg, så simuleringen kan følges
export function randSelRun() {
  const A = RS_A.slice(), out = [];
  let cmp = 0, pc = 0;
  // Variabler: i (blå), p (gul/brun), r (grønn), q (lilla), k (brun). Pivot-indeksen er oransje som før.
  const snap = (o, p, r, hi) => {
    const items = A.map((v, c) => {
      const inR = c + 1 >= p && c + 1 <= r;
      const isHi = hi && hi.pos === c;
      return { id: "v" + v, v, x: colX(c, A.length), y: 62, sz: 40, c: isHi ? hi.c : BLK, glow: isHi ? hi.c : null, op: inR ? 1 : 0.3, idx: c + 1, tag: isHi ? hi.tag : null, tc: hi ? hi.tcol || hi.c : CL.ptr };
    });
    const brackets = p <= r ? [{ a: spanX(p, r, A.length).a, b: spanX(p, r, A.length).b, y: 40, c: GRP, t: `A[${p}…${r}]` }] : [];
    const vars = [["i", o.i, "v-i", "i"], ["p", p, "v-p", "p"], ["r", r, "v-r", "r"]];
    if (o.q !== undefined) vars.push(["q", o.q, "v-q", "q"]);
    if (o.k !== undefined) vars.push(["k", o.k, "v-k", "k"]);
    out.push(Object.assign({ items, arrows: [], brackets, aux: null, vars, counters: [["Sammenligninger", cmp]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  const rec = (p, r, i, depth) => {
    snap({ line: "RS1", banner: `RS(A, {{p:${p}}}, {{r:${r}}}, {{i:${i}}}): if p == r`, cond: `${p} == ${r}? ${p === r ? "Ja" : "Nei"}`, what: p === r ? `Bare ett element: A[${p}] = ${A[p - 1]}.` : `Vi leter etter det {{i:${i}}}-te minste i A[{{p:${p}}}…{{r:${r}}}].`, why: p === r ? "Det må være svaret." : "Vi deler området rundt en tilfeldig pivot og ser hvilken side svaret ligger på.", i }, p, r, null);
    if (p === r) {
      snap({ line: "RS2", banner: `return A[${p}] = {{val:${A[p - 1]}}}`, what: `Svaret er {{val:${A[p - 1]}}}.`, why: "Det er det eneste elementet igjen.", i }, p, r, { pos: p - 1, c: CL.ok, tag: "svar" });
      return A[p - 1];
    }
    // RAND-PARTITION
    const seed = RS_SEEDS[pc++ % RS_SEEDS.length];
    const pick = p + ((seed - 1) % (r - p + 1));
    snap({ line: "RP1", banner: `RANDOM(${p}, ${r}) velger plass ${pick}`, what: `RANDOM velger plass ${pick}, med verdi {{val:${A[pick - 1]}}}.`, why: "Tilfeldig valg av pivot gir forventet lineær tid.", i }, p, r, { pos: pick - 1, c: CL.cmpJ, tag: "valgt" });
    if (pick !== r) {
      [A[r - 1], A[pick - 1]] = [A[pick - 1], A[r - 1]];
      snap({ line: "RP2", banner: `bytt A[${r}] og A[${pick}]`, what: `Det valgte elementet {{val:${A[r - 1]}}} flyttes bakerst. Pivot er nå {{val:${A[r - 1]}}}.`, why: "PARTITION bruker alltid siste element som pivot.", i }, p, r, { pos: r - 1, c: CL.key, tag: "pivot" });
    }
    // PARTITION (som i Quicksort): elementer ≤ pivot til venstre, > pivot til høyre
    const x = A[r - 1];
    let ii = p - 1;
    for (let j = p; j <= r - 1; j++) { cmp++; if (A[j - 1] <= x) { ii++; [A[ii - 1], A[j - 1]] = [A[j - 1], A[ii - 1]]; } }
    [A[ii], A[r - 1]] = [A[r - 1], A[ii]];
    const q = ii + 1;
    snap({ line: "RP3", banner: `PARTITION: pivot {{val:${x}}} står nå på plass {{q:${q}}}`, what: `Elementene ≤ {{val:${x}}} står til venstre, og de større står til høyre. Pivot står på plass {{q:${q}}}.`, why: "Nå er pivot på sin endelige plass, slik som i Quicksort.", i, q }, p, r, { pos: q - 1, c: CL.key, tag: "q", tcol: CL.key });
    const k = q - p + 1;
    snap({ line: "RS3", banner: `q = {{q:${q}}}`, what: `q = {{q:${q}}} er den endelige plassen til pivot.`, why: "Vi bruker q til å finne ut hvor svaret ligger.", i, q }, p, r, { pos: q - 1, c: CL.key, tag: "q", tcol: CL.key });
    snap({ line: "RS4", banner: `k = q − p + 1 = {{k:${k}}}`, what: `Pivot er det {{k:${k}}}-te minste innen A[${p}…${r}].`, why: "Vi sammenligner rangen til pivot med i.", i, q, k }, p, r, { pos: q - 1, c: CL.key, tag: `k=${k}`, tcol: CL.kBrown });
    if (i === k) {
      snap({ line: "RS5", banner: `i == k? {{i:${i}}} == {{k:${k}}}? Ja`, cond: `${i} == ${k}? Ja`, what: `Pivot er det {{i:${i}}}-te minste. Da er svaret A[{{q:${q}}}] = {{val:${x}}}.`, why: "Vi er ferdige, uten å sortere resten.", i, q, k }, p, r, { pos: q - 1, c: CL.ok, tag: "svar" });
      snap({ line: "RS6", banner: `return A[{{q:${q}}}] = {{val:${x}}}`, what: `Svaret er {{val:${x}}}.`, why: "Det er det i-te minste elementet.", i, q, k }, p, r, { pos: q - 1, c: CL.ok, tag: "svar" });
      return x;
    }
    if (i < k) {
      snap({ line: "RS5", banner: `i == k? {{i:${i}}} == {{k:${k}}}? Nei`, cond: `${i} == ${k}? Nei`, what: `{{i:${i}}} er ikke lik {{k:${k}}}.`, why: "Da sjekker vi om svaret ligger til venstre.", i, q, k }, p, r, { pos: q - 1, c: CL.key, tag: `k=${k}`, tcol: CL.kBrown });
      snap({ line: "RS7", banner: `i < k? {{i:${i}}} < {{k:${k}}}? Ja`, cond: `${i} < ${k}? Ja`, what: `{{i:${i}}} er mindre enn {{k:${k}}}. Svaret ligger blant de små elementene.`, why: "Den store delen kan vi se bort fra.", i, q, k }, p, r, { pos: q - 1, c: CL.key, tag: `k=${k}`, tcol: CL.kBrown });
      snap({ line: "RS8", banner: `RS(A, {{p:${p}}}, {{r:${q - 1}}}, {{i:${i}}})`, what: `Vi søker videre i A[{{p:${p}}}…{{r:${q - 1}}}]. Pivot og alt til høyre er fjernet.`, why: "Området har blitt mindre, så vi kommer raskere frem.", i, q, k }, p, q - 1, null);
      return rec(p, q - 1, i, depth + 1);
    }
    snap({ line: "RS5", banner: `i == k? {{i:${i}}} == {{k:${k}}}? Nei`, cond: `${i} == ${k}? Nei`, what: `{{i:${i}}} er ikke lik {{k:${k}}}.`, why: "Da sjekker vi om svaret ligger til venstre.", i, q, k }, p, r, { pos: q - 1, c: CL.key, tag: `k=${k}`, tcol: CL.kBrown });
    snap({ line: "RS7", banner: `i < k? {{i:${i}}} < {{k:${k}}}? Nei`, cond: `${i} < ${k}? Nei`, what: `{{i:${i}}} er større enn {{k:${k}}}. Svaret ligger blant de store elementene.`, why: "De små elementene og pivot kan vi se bort fra.", i, q, k }, p, r, { pos: q - 1, c: CL.key, tag: `k=${k}`, tcol: CL.kBrown });
    snap({ line: "RS9", banner: `RS(A, {{p:${q + 1}}}, {{r:${r}}}, {{i:${i - k}}})`, what: `Vi søker i A[{{p:${q + 1}}}…{{r:${r}}}] etter det {{i:${i - k}}}-te minste der. Vi har allerede talt {{k:${k}}} elementer.`, why: "Derfor reduserer vi i med k.", i, q, k }, q + 1, r, null);
    return rec(q + 1, r, i - k, depth + 1);
  };
  snap({ line: null, banner: `Finn det {{i:${RS_I}}}-te minste i ⟨${RS_A.join(", ")}⟩`, what: `Det {{i:${RS_I}}}-te minste tallet er svaret. Vi sorterer ikke hele tabellen.`, why: "Randomisert seleksjon bruker partisjonering, men går bare inn i den ene siden hver gang.", i: RS_I }, 1, RS_A.length, null);
  const ans = rec(1, A.length, RS_I, 0);
  snap({ line: null, banner: `Svaret er {{val:${ans}}}`, what: `{{val:${ans}}} er det {{i:${RS_I}}}-te minste tallet i tabellen.`, why: "Forventet kjøretid er Θ(n), fordi hver runde halverer det som gjenstår i gjennomsnitt.", i: RS_I }, 1, RS_A.length, { pos: A.indexOf(ans), c: CL.ok, tag: "svar" });
  return out.map(plainStep);
}
export const RS_STEPS = randSelRun();
export function SimRandSelect() {
  return (
    <AlgoPlayer title={`Randomisert seleksjon: det ${RS_I}-te minste i ⟨${RS_A.join(", ")}⟩`} steps={RS_STEPS} codeLines={RS_CODE} fit varsOpen varsPlain codeMaxH="none"
      legend={[[GRP, "Aktivt område [p…r]"], [CL.cmpJ, "Tilfeldig valgt"], [CL.key, "Pivot"], [CL.ok, "Svar / funnet"]]}
      intro={"Vi vil finne det i-te minste tallet uten å sortere hele tabellen. Randomized-Select velger en tilfeldig pivot, deler tabellen rundt den, og går bare inn i den delen som inneholder svaret. Simuleringen bruker faste «tilfeldige» valg (6, 2, 3), så du kan følge med."}
      varNotes={[["[[vi:i]]", "rangen vi leter etter: det i-te minste tallet"], ["[[vp:p]], [[vr:r]]", "start og slutt på området vi søker i"], ["[[vq:q]]", "pivot sin plass etter partisjonering"], ["[[vk:k]]", "pivot sin rang innen området: q − p + 1"]]}
      render={st => <AlgoBoard h={130} items={st.items} brackets={st.brackets} minW={0} />} />
  );
}

// ===== Nedre grense: beslutningstreet (CLRS 8.1) =====
export const LB_ORDERS = ["a₁ < a₂ < a₃", "a₁ < a₃ < a₂", "a₂ < a₁ < a₃", "a₂ < a₃ < a₁", "a₃ < a₁ < a₂", "a₃ < a₂ < a₁"];
export const LB_TREE = {
  banners: ["Alle 6 rekkefølger er mulige", "Første spørsmål: a₁ < a₂?", "Etter to spørsmål: høyst 2 igjen", "Tre spørsmål holder: 6 ≤ 2³"],
  intro: "Vi kan tegne et sammenligningssortering som et beslutningstre. Hver indre node er ett ja/nei-spørsmål om to tall, og hver løvnode er én ferdig rekkefølge. Høyden av treet er antall spørsmål i verste tilfelle.",
  start: <div className="small">Input: tre ulike tall a₁, a₂, a₃, der vi ikke kjenner verdiene. Det finnes 3! = 3 · 2 · 1 = 6 mulige rekkefølger, og sorteringen må finne den riktige: <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>{LB_ORDERS.map(o => <span key={o} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: "2px 8px", background: "var(--surface)", fontWeight: 700 }}>{o}</span>)}</div></div>,
  varNotes: [["a₁ < a₂?", "ett ja/nei-spørsmål, en intern node i treet"], ["løv", "én ferdig rekkefølge, altså ett mulig svar"], ["høyde", "antall spørsmål i verste tilfelle"]],
  rows: [
    { boxes: [{ t: "6 utfall (3!)", c: BLK }], cost: "", cc: BLK },
    { boxes: [{ t: "Ja: 3", c: CL.cmpJ }, { t: "Nei: 3", c: CL.cmpJ }], cost: "", cc: CL.cmpJ },
    { boxes: [{ t: "≤ 2", c: BLK }, { t: "≤ 2", c: BLK }, { t: "≤ 2", c: BLK }, { t: "≤ 2", c: BLK }], cost: "", cc: BLK },
    { boxes: [{ t: "1", c: CL.ok }, { t: "1", c: CL.ok }, { t: "1", c: CL.ok }, { t: "1", c: CL.ok }, { t: "1", c: CL.ok }, { t: "1", c: CL.ok }, { t: "–", c: CL.idle }, { t: "–", c: CL.idle }], cost: "", cc: CL.ok }
  ],
  texts: [
    { what: "Start: alle 6 rekkefølger er mulige, og sorteringen må finne den riktige. Alle 6 står i boksen øverst.", why: "Hver rekkefølge må gi et annet svar, ellers kan vi ikke skille dem." },
    { what: "Første spørsmål: er a₁ < a₂? Ja gir 3 rekkefølger igjen, og nei gir 3 andre. Etter ett spørsmål er det høyst 3 igjen i hver gren.", why: "Et ja/nei-spørsmål kan halvere høyst antallet mulige utfall." },
    { what: "Etter to spørsmål er det høyst 2 igjen i hver av de fire grenene.", why: "To spørsmål kan bare skille fire grener, og vi må skille seks rekkefølger." },
    { what: "Etter tre spørsmål er det 8 plasser, og 6 av dem er brukt. Hver løvnode er én ferdig rekkefølge. Vi trenger minst 3 spørsmål, fordi 2² = 4 < 6 ≤ 8 = 2³.", why: "For n elementer er høyden minst lg n! = Θ(n lg n). Det er sorteringsgrensen." }
  ]
};
export function SimLowerBound() {
  return <SimTree tree={LB_TREE} title="Beslutningstreet: hvorfor sortering trenger Ω(n lg n)" />;
}

