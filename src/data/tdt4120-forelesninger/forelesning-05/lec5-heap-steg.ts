// @ts-nocheck
// Forelesning 5: steg for heap-simuleringene. Rene funksjoner uten React, så de kan kjøres og kontrolleres.
// Pseudokoden er lysarkets (forelesn05_kort.pdf, s. 118–213). Navn og linjenumre er de samme som på lysarkene.
// Hvert steg har: line (aktiv linje), nxt (neste hopp), eq (formel i gul boks), txt, cond, vars, counters og fig.
// fig er tilstanden til figuren: ids (element på hver plass), val (verdi per element), size (A.size),
// roles (rolle per plass), swap (plassene som bytter, med bue under tabellen) og sorted (første ferdige plass).

// ============ Kodelinjer ============

export const HEAPIFY_CODE = [
  { hdr: true, t: "MAX-HEAPIFY(A, i)" },
  { n: "1", ln: 1, t: "l = LEFT(i)", m: "Venstre barn av i ligger på plass 2i." },
  { n: "2", ln: 2, t: "r = RIGHT(i)", m: "Høyre barn av i ligger på plass 2i + 1." },
  { n: "3", ln: 3, t: "if l ≤ A.size and A[l] > A[i]", m: "Finnes venstre barn i heapen, og er det større enn forelderen?" },
  { n: "4", ln: 4, t: "  m = l", m: "Ja: det største så langt er venstre barn." },
  { n: "5", ln: 5, t: "else m = i", m: "Nei: forelderen er størst så langt." },
  { n: "6", ln: 6, t: "if r ≤ A.size and A[r] > A[m]", m: "Finnes høyre barn i heapen, og er det større enn det største så langt?" },
  { n: "7", ln: 7, t: "  m = r", m: "Ja: høyre barn er det største." },
  { n: "8", ln: 8, t: "if m ≠ i", m: "Er det største et barn? Da er heapegenskapen brutt." },
  { n: "9", ln: 9, t: "  exchange A[i] with A[m]", m: "Bytt forelderen med det største barnet." },
  { n: "10", ln: 10, t: "  MAX-HEAPIFY(A, m)", m: "Forelderen er nå på riktig plass. Det bytte barnet kan ha brutt heapen lenger ned, så vi fortsetter der." }
];

export const BUILD_CODE = [
  { hdr: true, t: "BUILD-MAX-HEAP(A, n)" },
  { n: "B1", ln: 1, t: "A.size = n", m: "Hele tabellen er med i heapen." },
  { n: "B2", ln: 2, t: "for i = ⌊n/2⌋ downto 1", m: "Gå baklengs fra den siste forelderen til roten. Bladene er allerede heaper." },
  { n: "B3", ln: 3, t: "  MAX-HEAPIFY(A, i)", m: "Gjør delen under i til en heap. Delene under i er allerede heaper." }
];

export const HEAPSORT_CODE = [
  { hdr: true, t: "HEAPSORT(A, n)" },
  { n: "H1", ln: 1, t: "BUILD-MAX-HEAP(A, n)", m: "Gjør hele tabellen om til en maks-heap." },
  { n: "H2", ln: 2, t: "for i = n downto 2", m: "Hent ut det største elementet én gang for hver plass, bakfra." },
  { n: "H3", ln: 3, t: "  exchange A[1] with A[i]", m: "Det største står på toppen. Flytt det til plass i." },
  { n: "H4", ln: 4, t: "  A.size = A.size − 1", m: "Plass i er ferdig sortert, så den er ikke lenger en del av heapen." },
  { n: "H5", ln: 5, t: "  MAX-HEAPIFY(A, 1)", m: "Det nye elementet på toppen kan være for lite. Heapify fra roten." }
];

export const PQ_CODE = [
  { hdr: true, t: "MAX-HEAP-INSERT(A, x, n)" },
  { n: "I1", ln: 1, t: "if A.size == n", m: "Er heapen full?" },
  { n: "I2", ln: 2, t: "  error \"heap overflow\"", m: "Bare hvis heapen er full." },
  { n: "I3", ln: 3, t: "A.size = A.size + 1", m: "Heapen får en plass til, nederst til høyre." },
  { n: "I4", ln: 4, t: "k = x.key", m: "Husk den nye verdien i k." },
  { n: "I5", ln: 5, t: "x.key = −∞", m: "Sett den nye plassen til −∞ først." },
  { n: "I6", ln: 6, t: "A[A.size] = x", m: "Legg x nederst til høyre." },
  { n: "I7", ln: 7, t: "MAX-HEAP-INCREASE-KEY(A, x, k)", m: "Øk verdien til k. Den kan stige oppover i treet." },
  { hdr: true, t: "MAX-HEAP-INCREASE-KEY(A, x, key)" },
  { n: "K1", ln: 1, t: "if key < x.key", m: "Den nye nøkkelen må ikke være mindre enn den gamle." },
  { n: "K2", ln: 2, t: "  error \"new key is smaller\"", m: "Bare ved feil." },
  { n: "K3", ln: 3, t: "x.key = key", m: "Sett den nye verdien." },
  { n: "K4", ln: 4, t: "i = plassen til x i A", m: "Finn plassen i som x står på." },
  { n: "K5", ln: 5, t: "while i > 1 and A[PARENT(i)].key < A[i].key", m: "Så lenge vi ikke er i roten, og forelderen er mindre enn oss ..." },
  { n: "K6", ln: 6, t: "  exchange A[i] with A[PARENT(i)]", m: "... bytt med forelderen, slik at den største stiger opp." },
  { n: "K7", ln: 7, t: "  i = PARENT(i)", m: "Fortsett fra den nye plassen." },
  { hdr: true, t: "MAX-HEAP-EXTRACT-MAX(A)" },
  { n: "X1", ln: 1, t: "max = MAX-HEAP-MAXIMUM(A)", m: "Det største står alltid på toppen, A[1]." },
  { n: "X2", ln: 2, t: "A[1] = A[A.size]", m: "Flytt det siste elementet til toppen." },
  { n: "X3", ln: 3, t: "A.size = A.size − 1", m: "Heapen blir ett element mindre." },
  { n: "X4", ln: 4, t: "MAX-HEAPIFY(A, 1)", m: "Gjenopprett heapegenskapen fra roten." },
  { n: "X5", ln: 5, t: "return max", m: "Returner det største elementet." }
];

// ============ Tilstand og steg ============
// Et steg har: line (aktive pseudokodelinjer), nxt, eq (overskrift i gul boks), txt, cond,
// vars ([navn, verdi], variabelpanelet), at ({navn: plass}: hvilke variabler peker på hvilken plass),
// fill ({plass: tilstand}: bytt eller ok), swap (bytte-bue) og counters.
// Figuren fyller hver plass med fargen til den første variabelen som peker dit, og viser en marker per variabel.

export function mkState(values, capacity) {
  return { ids: values.map((_, k) => k), val: values.slice(), size: values.length, n: capacity || values.length, sorted: null };
}

function push(out, S, o) {
  const { at, fill, swap, vars, ...rest } = o;
  out.push(Object.assign({ line: null, nxt: [], eq: "", txt: "", cond: "", counters: [] }, rest, {
    vars: vars || [],
    fig: { ids: S.ids.slice(), val: S.val.slice(), size: S.size, n: S.n, sorted: S.sorted, at: at || {}, fill: fill || {}, swap: swap || null }
  }));
}

// MAX-HEAPIFY(A, i) på tilstand S. Linjer som hører sammen vises i ett steg.
export function heapifyRun(S, i, out, ctx) {
  const vAt = p => S.val[S.ids[p - 1]];
  const l = 2 * i, r = 2 * i + 1;
  const hasL = l <= S.size, hasR = r <= S.size;
  const vi = vAt(i);
  const at0 = () => ({ i, ...(hasL ? { l } : {}), ...(hasR ? { r } : {}) });

  // Linje 1–2: finn barna.
  push(out, S, { line: ["1", "2"], at: at0(),
    eq: `[[l:l]] = 2 · [[i:i]] = ${l},   [[r:r]] = 2 · [[i:i]] + 1 = ${r}`,
    txt: (hasL ? `Venstre barn ligger på plass {{pl:${l}}}, med verdien {{l:${vAt(l)}}}. ` : `Plass {{pl:${l}}} er utenfor heapen. `) + (hasR ? `Høyre barn ligger på plass {{pr:${r}}}, med verdien {{r:${vAt(r)}}}.` : `Plass {{pr:${r}}} er utenfor heapen (A.size er ${S.size}).`),
    vars: [["i", i], ["l", l], ["r", r]] });

  // Linje 3–5: er venstre barn større enn forelderen? Da er m = l, ellers m = i.
  let m = i;
  if (hasL && vAt(l) > vi) {
    m = l;
    push(out, S, { line: ["3", "4"], at: { i, l, m },
      eq: `A[{{pl:${l}}}] = {{l:${vAt(l)}}} > A[{{pi:${i}}}] = {{i:${vi}}}?   Ja`, cond: "Ja",
      txt: `Venstre barn er større, så [[m:m]] = [[l:l]] = {{pm:${m}}}.`, vars: [["i", i], ["l", l], ["m", m]] });
  } else {
    push(out, S, { line: ["3", "5"], at: { i, ...(hasL ? { l } : {}), m: i },
      eq: hasL ? `A[{{pl:${l}}}] = {{l:${vAt(l)}}} > A[{{pi:${i}}}] = {{i:${vi}}}?   Nei` : `${l} ≤ A.size?   Nei`, cond: "Nei",
      txt: `Ingen venstre barn er større enn {{i:${vi}}}, så [[m:m]] = [[i:i]] = {{pm:${i}}}.`, vars: [["i", i], ["l", l], ["m", i]] });
  }

  // Linje 6–7: er høyre barn større enn m?
  const prev = m;
  if (hasR && vAt(r) > vAt(prev)) {
    m = r;
    push(out, S, { line: ["6", "7"], at: { i, m, r },
      eq: `A[{{pr:${r}}}] = {{r:${vAt(r)}}} > A[{{pm:${prev}}}] = {{m:${vAt(prev)}}}?   Ja`, cond: "Ja",
      txt: `Høyre barn er større, så [[m:m]] = [[r:r]] = {{pm:${m}}}.`, vars: [["i", i], ["m", m], ["r", r]] });
  } else {
    push(out, S, { line: ["6"], at: { i, m, ...(hasR ? { r } : {}) },
      eq: hasR ? `A[{{pr:${r}}}] = {{r:${vAt(r)}}} > A[{{pm:${m}}}] = {{m:${vAt(m)}}}?   Nei` : `${r} ≤ A.size?   Nei`, cond: "Nei",
      txt: hasR ? `{{r:${vAt(r)}}} er ikke større enn {{m:${vAt(m)}}}, så [[m:m]] står på plass {{pm:${m}}}.` : `Plass {{pr:${r}}} er utenfor heapen.`,
      vars: [["i", i], ["m", m], ["r", r]] });
  }

  // Linje 8–10: bytt hvis m ≠ i.
  if (m !== i) {
    const vm = vAt(m);
    push(out, S, { line: ["8", "9"], at: { i, m }, fill: { [i]: "bytt", [m]: "bytt" },
      eq: `m ≠ i?  ${m} ≠ ${i}: Ja.  exchange A[${i}] with A[${m}]`, cond: "Ja",
      txt: `[[m:m]] ≠ [[i:i]], så {{i:${vi}}} og {{m:${vm}}} bytter plass.`, vars: [["i", i], ["m", m]], swap: [i, m] });
    [S.ids[i - 1], S.ids[m - 1]] = [S.ids[m - 1], S.ids[i - 1]];
    ctx.swaps++;
    push(out, S, { line: ["10"], at: { i: m }, fill: { [m]: "bytt" },
      eq: `MAX-HEAPIFY(A, ${m})`, txt: `{{i:${vi}}} står nå på plass {{pi:${m}}}. Vi fortsetter nedover fra plass {{pi:${m}}}.`, vars: [["i", m]] });
    heapifyRun(S, m, out, ctx);
  } else {
    push(out, S, { line: ["8"], at: { i }, fill: { [i]: "ok" },
      eq: `m ≠ i?   ${m} ≠ ${i}: Nei`, cond: "Nei",
      txt: `Forelderen {{i:${vi}}} er størst, så heapegenskapen holder. MAX-HEAPIFY er ferdig.`, vars: [["i", i], ["m", m]] });
  }
}

// ---- MAX-HEAPIFY: A = ⟨2, 9, 3, 6, 5⟩, kall MAX-HEAPIFY(A, 1). Bare plass 1 bryter heapegenskapen. ----
export const MH_VALUES = [2, 9, 3, 6, 5];
export const MH_STEPS = (() => {
  const S = mkState(MH_VALUES), out = [], ctx = { swaps: 0 };
  push(out, S, { line: null, at: { i: 1 }, eq: "A = ⟨2, 9, 3, 6, 5⟩", txt: `[[i:i]] = 1 har {{i:2}}, som er mindre enn barna {{l:9}} og {{r:3}}. Resten er allerede heaper.`, vars: [["i", 1], ["A.size", S.size]] });
  heapifyRun(S, 1, out, ctx);
  push(out, S, { line: null, at: { i: 1 }, fill: { 1: "ok" }, eq: "Ferdig", txt: `Heapegenskapen gjelder nå overalt. Det største, {{max:9}}, står på toppen.`, vars: [["A.size", S.size]] });
  out.forEach(s => { s.counters = [["Bytt", ctx.swaps]]; });
  return out;
})();

// ---- BUILD-MAX-HEAP: A = ⟨4, 1, 3, 14, 7⟩ ----
export const HB_VALUES = [4, 1, 3, 14, 7];
export const HB_STEPS = (() => {
  const S = mkState(HB_VALUES), out = [], ctx = { swaps: 0 };
  push(out, S, { line: "B1", eq: `[[n:A.size]] = [[n:n]] = ${S.n}`, txt: `Tabellen er ikke en heap ennå. Vi gjør om delene fra bunnen og opp.`, vars: [["n", S.n], ["A.size", S.size]] });
  for (let i = Math.floor(S.n / 2); i >= 1; i--) {
    push(out, S, { line: "B2", at: { i }, eq: i === Math.floor(S.n / 2) ? `[[i:i]] = ⌊[[n:n]]/2⌋ = ${i}` : `[[i:i]] = ${i}`,
      txt: `Vi går fra den siste forelderen mot roten. Nå er [[i:i]] på plass {{pi:${i}}}.`, vars: [["i", i], ["n", S.n]] });
    push(out, S, { line: "B3", at: { i }, eq: `MAX-HEAPIFY(A, [[i:${i}]])`, txt: `Vi gjør delen under plass {{pi:${i}}} til en heap.`, vars: [["i", i]] });
    heapifyRun(S, i, out, ctx);
  }
  push(out, S, { line: null, fill: { 1: "ok" }, eq: "Ferdig", txt: `Tabellen er nå en maks-heap. Hver forelder er minst like stor som barna sine.`, vars: [["A.size", S.size]] });
  out.forEach(s => { s.counters = [["Bytt", ctx.swaps]]; });
  return out;
})();

// ---- HEAPSORT: starter fra maks-heapen ⟨14, 7, 3, 1, 4⟩ som BUILD-MAX-HEAP ga over ----
export const HS_VALUES = [14, 7, 3, 1, 4];
export const HS_STEPS = (() => {
  const S = mkState(HS_VALUES), out = [], ctx = { swaps: 0 };
  push(out, S, { line: "H1", at: { max: 1 }, eq: "A = ⟨14, 7, 3, 1, 4⟩", txt: `Tabellen er en maks-heap, slik BUILD-MAX-HEAP lagde den. Det største, {{max:14}}, står på toppen.`, vars: [["A.size", S.size]] });
  for (let i = S.n; i >= 2; i--) {
    const mx = S.val[S.ids[0]];
    push(out, S, { line: ["2", "3"], at: { max: 1, i }, fill: { 1: "bytt", [i]: "bytt" }, swap: [1, i],
      eq: `[[i:i]] = ${i}.   exchange A[1] with A[${i}]`,
      txt: `{{max:${mx}}} flyttes til plass {{pi:${i}}}, og {{bytt:${S.val[S.ids[i - 1]]}}} flyttes til toppen.`, vars: [["i", i], ["max", mx], ["A.size", S.size]] });
    [S.ids[0], S.ids[i - 1]] = [S.ids[i - 1], S.ids[0]];
    ctx.swaps++;
    S.size -= 1;
    S.sorted = i;
    push(out, S, { line: "4", at: { i }, fill: { [i]: "ok" }, eq: `A.size = ${i} − 1 = ${S.size}`,
      txt: `Plass {{pi:${i}}} er ferdig sortert, og er utenfor heapen. Heapen er nå plass 1 til ${S.size}.`, vars: [["i", i], ["A.size", S.size]] });
    heapifyRun(S, 1, out, ctx);
  }
  push(out, S, { line: null, eq: "Ferdig", txt: `Hele tabellen er sortert stigende: ⟨${S.ids.map(e => S.val[e]).join(", ")}⟩.`, vars: [["A.size", S.size]] });
  S.sorted = 1;
  out[out.length - 1].fig.sorted = 1;
  out.forEach(s => { s.counters = s.counters && s.counters.length ? s.counters : []; });
  return out;
})();

// ---- MAX-HEAP-INSERT og HEAP-EXTRACT-MAX: heapen ⟨9, 4, 7, 2, 1⟩, vi setter inn 8 og henter ut det største ----
export const PQ_START = [9, 4, 7, 2, 1];
export const PQ_KEY = 8;
export const PQ_PARTS = (() => {
  let S = mkState(PQ_START, PQ_START.length + 1), out = [], ctx = { swaps: 0 };
  push(out, S, { line: null, at: { max: 1 }, eq: `A = ⟨${PQ_START.join(", ")}⟩`, txt: `Prioritetskøen er en maks-heap. Toppen, {{max:9}}, er det største elementet.`, vars: [["A.size", S.size], ["n", S.n]] });
  push(out, S, { line: "I1", eq: `A.size == n?   ${S.size} == ${S.n}`, cond: "Nei", txt: `Det er plass til ett element til.`, vars: [["A.size", S.size], ["n", S.n]] });
  const id = S.val.length;
  S.ids.push(id); S.val.push(-Infinity); S.size += 1;
  push(out, S, { line: "I3", at: { x: S.size }, eq: `A.size = ${S.size}`, txt: `Heapen utvides med én plass nederst til høyre, på plass {{pi:${S.size}}}.`, vars: [["A.size", S.size], ["n", S.n]] });
  push(out, S, { line: "I4", at: { x: S.size }, eq: `[[k:k]] = ${PQ_KEY}`, txt: `Vi husker den nye verdien, {{key:${PQ_KEY}}}, i [[k:k]].`, vars: [["k", PQ_KEY], ["n", S.n]] });
  push(out, S, { line: "I5", at: { x: S.size }, eq: "x.key = −∞", txt: `Den nye plassen settes først til −∞.`, vars: [["k", PQ_KEY]] });
  push(out, S, { line: "I6", at: { x: S.size }, eq: `A[${S.size}] = x`, txt: `Noden [[x:x]] ligger nederst til høyre.`, vars: [["k", PQ_KEY]] });
  push(out, S, { line: "I7", at: { x: S.size }, eq: `MAX-HEAP-INCREASE-KEY(A, x, ${PQ_KEY})`, txt: `Nå øker vi verdien fra −∞ til {{key:${PQ_KEY}}}, og lar den stige opp.`, vars: [["key", PQ_KEY]] });
  push(out, S, { line: "K1", at: { x: S.size }, eq: `${PQ_KEY} < −∞?   Nei`, cond: "Nei", txt: `Den nye nøkkelen er ikke mindre enn den gamle.`, vars: [["key", PQ_KEY]] });
  S.val[id] = PQ_KEY;
  push(out, S, { line: "K3", at: { x: S.size }, eq: `x.key = ${PQ_KEY}`, txt: `Vi setter {{key:${PQ_KEY}}} på plass {{pi:${S.size}}}.`, vars: [["key", PQ_KEY]] });
  push(out, S, { line: "K4", at: { i: S.size, x: S.size }, eq: `[[i:i]] = ${S.size}`, txt: `[[x:x]] står nå på plass {{pi:${S.size}}}.`, vars: [["i", S.size], ["key", PQ_KEY]] });
  let i = S.size;
  while (i > 1 && S.val[S.ids[(i >> 1) - 1]] < S.val[S.ids[i - 1]]) {
    const p = i >> 1, vp = S.val[S.ids[p - 1]];
    push(out, S, { line: "K5", at: { i, y: p }, eq: `A[{{py:${p}}}].key = {{y:${vp}}} < A[{{pi:${i}}}].key = {{key:${PQ_KEY}}}?   Ja`, cond: "Ja",
      txt: `Forelderen {{y:${vp}}} er mindre enn {{key:${PQ_KEY}}}, så de bytter plass.`, vars: [["i", i], ["y", p]] });
    push(out, S, { line: "K6", at: { i, y: p }, fill: { [i]: "bytt", [p]: "bytt" }, swap: [i, p],
      eq: `exchange A[${i}] with A[${p}]`, txt: `{{key:${PQ_KEY}}} stiger opp til plass {{pi:${p}}}, og {{y:${vp}}} synker ned til plass {{pi:${i}}}.`, vars: [["i", i], ["y", p]] });
    [S.ids[i - 1], S.ids[p - 1]] = [S.ids[p - 1], S.ids[i - 1]];
    ctx.swaps++;
    i = p;
    push(out, S, { line: "K7", at: { i, x: i }, eq: `[[i:i]] = ${i}`, txt: `Vi fortsetter fra plass {{pi:${i}}}.`, vars: [["i", i], ["key", PQ_KEY]] });
  }
  push(out, S, { line: "K5", at: { i, x: i }, eq: i === 1 ? "[[i:i]] > 1?   Nei" : `A[{{py:${i >> 1}}}].key = {{y:${S.val[S.ids[(i >> 1) - 1]]}}} < {{key:${PQ_KEY}}}?   Nei`, cond: "Nei",
    txt: i === 1 ? `{{key:${PQ_KEY}}} er nådd roten, og stopper der.` : `Forelderen er større, så {{key:${PQ_KEY}}} er på riktig plass.`, vars: [["i", i], ["key", PQ_KEY]] });
  const innsatt = S.ids.slice();
  // Innsettingen er ferdig. Uttaket starter fra heapen etter innsettingen, i en egen simulering.
  const insSwaps = ctx.swaps;
  const outIns = out;
  outIns.forEach(s => { s.counters = [["Bytt", insSwaps]]; });
  out = []; ctx = { swaps: 0 };
  S = { ids: innsatt, val: S.val.slice(), size: S.size, n: S.n, sorted: null };
  push(out, S, { line: null, at: { max: 1 }, eq: `A = ⟨${S.ids.map(e => S.val[e]).join(", ")}⟩`, txt: `Heapen etter innsettingen. Toppen er fortsatt {{max:9}}, og den er det største.`, vars: [["A.size", S.size], ["n", S.n]] });
  // MAX-HEAP-EXTRACT-MAX
  const mx = S.val[S.ids[0]];
  push(out, S, { line: "X1", at: { max: 1 }, eq: `[[max:max]] = A[1] = ${mx}`, txt: `Det største, {{max:${mx}}}, står på toppen.`, vars: [["max", mx]] });
  { const topId = S.ids[0]; S.ids[0] = S.ids[S.size - 1]; S.ids[S.size - 1] = topId; }
  push(out, S, { line: "X2", at: { max: S.size }, eq: `A[1] = A[${S.size}] = ${S.val[S.ids[0]]}`, txt: `Det siste elementet, {{bytt:${S.val[S.ids[0]]}}}, flyttes til toppen.`, vars: [["max", mx]] });
  S.size -= 1;
  push(out, S, { line: "X3", at: { max: S.size + 1 }, eq: `A.size = ${S.size}`, txt: `Heapen blir ett element mindre. Det hentede {{max:${mx}}} er ikke lenger i heapen.`, vars: [["max", mx], ["A.size", S.size]] });
  push(out, S, { line: "X4", eq: "MAX-HEAPIFY(A, 1)", txt: `Det nye elementet på toppen kan være for lite. Vi lar det synke ned.`, vars: [["max", mx]] });
  heapifyRun(S, 1, out, ctx);
  push(out, S, { line: "X5", eq: `return ${mx}`, txt: `Vi har hentet ut {{max:${mx}}}. Heapen har nå ${S.size} elementer.`, vars: [["max", mx]] });
  out.forEach(s => { s.counters = [["Bytt", ctx.swaps]]; });
  return { ins: outIns, ext: out };
})();
export const PQ_INS_STEPS = PQ_PARTS.ins;
export const PQ_EXT_STEPS = PQ_PARTS.ext;
export const PQ_STEPS = [...PQ_PARTS.ins, ...PQ_PARTS.ext];
export const PQ_INS_CODE = PQ_CODE.slice(0, 16);
export const PQ_EXT_CODE = [...PQ_CODE.slice(16), ...HEAPIFY_CODE];
