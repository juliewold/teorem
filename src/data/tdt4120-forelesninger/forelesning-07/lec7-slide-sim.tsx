// @ts-nocheck
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-algoritmefigurer";

// ---------- Forelesning 7: simuleringer med pseudokoden fra lysarkene ----------
// GREEDY-ACTIVITY-SELECTOR: lysark trykt 138–145 (PDF 100–107). Pseudokoden er gjengitt linje for linje.
// Eksempeldataene er CLRS 15.1 (elleve aktiviteter). De står ikke på lysarkene 138–145.
// HUFFMAN: lysark trykt 214–225 (PDF 123–134). Frekvensene A=5, B=9, C=12, D=13, E=16, F=35 er fra lysark 225.

// ---- GREEDY-ACTIVITY-SELECTOR ----
export const ACT_NAMES = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11"];
export const ACT_S = [1, 3, 0, 5, 3, 5, 6, 8, 8, 2, 12];
export const ACT_F = [4, 5, 6, 7, 9, 9, 10, 11, 12, 14, 16];
export const ACT_CODE = [
  { hdr: true, t: "Greedy-Activity-Selector(s, f, n)" },
  { n: "1", ln: 1, t: "A = {a1}", m: "Det lønner seg alltid å ta med første element. a1 slutter tidligst." },
  { n: "2", ln: 2, t: "k = 1", m: "k er indeksen til den siste valgte aktiviteten." },
  { n: "3", ln: 3, t: "for m = 2 to n", m: "Gå gjennom de andre aktivitetene (sortert etter sluttid)." },
  { n: "4", ln: 4, t: "  if s[m] ≥ f[k]", m: "Finn første lovlige: starter a_m etter at a_k er ferdig?" },
  { n: "5", ln: 5, t: "    A = A ∪ {a_m}", m: "Vi fant et lovlig intervall, og legger det til i løsningen." },
  { n: "6", ln: 6, t: "    k = m", m: "a_m er nå det som slutter sist av de valgte." },
  { n: "7", ln: 7, t: "return A", m: "Den grådige løsningen er ferdig." }
];

export function actSteps() {
  const n = ACT_NAMES.length, out = [];
  const sel = [], rej = [];
  let k = 0, cur = null, cmp = 0;
  const names = list => list.map(i => ACT_NAMES[i]).join(", ");
  const snap = o => {
    out.push({
      line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "",
      vars: o.vars || [], counters: [["Sammenligninger", cmp]],
      view: { sel: sel.slice(), rej: rej.slice(), cur, kT: sel.length ? ACT_F[k] : null },
      nxt: o.nxt || []
    });
  };
  snap({ banner: "Elleve aktiviteter, sortert etter sluttid", what: "Hver aktivitet har en starttid s og en sluttid f. Vi vil velge flest mulig som ikke overlapper.", why: "Den grådige regelen er: ta alltid den som slutter tidligst og som passer etter det vi allerede har valgt." });
  sel.push(0);
  snap({ line: "1", banner: "A = {a1}: a1 slutter tidligst (kl. 4)", what: "a1 tas med først. Det er trygt, fordi den slutter tidligst av alle.", vars: [["A", names(sel)]] });
  snap({ line: "2", banner: "k = 1: siste valgte er a1", what: "Vi ser nå bare på aktiviteter som starter etter at a1 er ferdig.", vars: [["k", 1], ["f[k]", ACT_F[0]]] });
  for (let m = 1; m < n; m++) {
    cur = m; cmp++;
    const ok = ACT_S[m] >= ACT_F[k];
    if (ok) {
      snap({ line: ["3", "4"], banner: `m = ${m + 1}: ${ACT_NAMES[m]} starter kl. ${ACT_S[m]}`, cond: `s[m] = ${ACT_S[m]} ≥ f[k] = ${ACT_F[k]}? Ja`, nxt: [{ n: "5", c: "ja", tag: "sant → ta med" }], what: `${ACT_NAMES[m]} starter etter at ${ACT_NAMES[k]} er ferdig kl. ${ACT_F[k]}, så den overlapper ikke.`, vars: [["m", m + 1], ["s[m]", ACT_S[m]], ["f[k]", ACT_F[k]]] });
      sel.push(m);
      snap({ line: "5", banner: `A = A ∪ {${ACT_NAMES[m]}}`, what: `${ACT_NAMES[m]} blir med i løsningen.`, vars: [["A", names(sel)]] });
      k = m;
      snap({ line: "6", banner: `k = ${m + 1}: ${ACT_NAMES[m]} er siste valgte`, what: `Nå ser vi på aktiviteter som starter etter kl. ${ACT_F[m]}.`, vars: [["k", m + 1], ["f[k]", ACT_F[m]]] });
    } else {
      rej.push(m);
      snap({ line: ["3", "4"], banner: `m = ${m + 1}: ${ACT_NAMES[m]} starter kl. ${ACT_S[m]}`, cond: `s[m] = ${ACT_S[m]} ≥ f[k] = ${ACT_F[k]}? Nei`, nxt: [{ n: "3", c: "nei", tag: "usant → neste m" }], what: `${ACT_NAMES[m]} starter før ${ACT_NAMES[k]} er ferdig kl. ${ACT_F[k]}. Den overlapper, og hoppes over.`, vars: [["m", m + 1], ["s[m]", ACT_S[m]], ["f[k]", ACT_F[k]]] });
    }
    cur = null;
  }
  snap({ line: "7", banner: `Ferdig: {${names(sel)}}`, what: `Vi valgte ${sel.length} aktiviteter.`, vars: [["A", names(sel)]] });
  return out;
}
export const ACT_STEPS = actSteps();

export function ActTimeline({ view }) {
  const rowH = 26, labW = 40, maxT = 17;
  const pct = t => (t / maxT) * 100;
  const H = ACT_NAMES.length * rowH + 22;
  return (
    <div style={{ position: "relative", height: H, margin: "0 0 10px", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", overflow: "hidden" }}>
      {ACT_NAMES.map((nm, i) => (
        <div key={"l" + i} style={{ position: "absolute", left: 6, top: i * rowH + 5, fontWeight: 800, fontSize: 13 }}>{nm}</div>
      ))}
      <div style={{ position: "absolute", left: labW, right: 8, top: 0, bottom: 20 }}>
        {view.kT !== null && view.kT !== undefined && <div style={{ position: "absolute", left: pct(view.kT) + "%", top: 0, bottom: 0, borderLeft: `2px dashed ${CL.ptr}` }} />}
        {ACT_NAMES.map((nm, i) => {
          const selected = view.sel.includes(i), rejected = view.rej.includes(i), current = view.cur === i;
          const col = current ? CL.cur : selected ? CL.ok : rejected ? CL.bad : CL.idle;
          return (
            <div key={"b" + i} style={{ position: "absolute", top: i * rowH + 3, left: pct(ACT_S[i]) + "%", width: pct(ACT_F[i] - ACT_S[i]) + "%", height: 18, boxSizing: "border-box", borderRadius: 6, background: rejected ? col + "55" : col, border: `2px solid ${col}` }}>
              <span style={{ fontSize: 11, fontWeight: 800, paddingLeft: 4 }}>{ACT_S[i]}–{ACT_F[i]}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: labW, right: 8, bottom: 2, height: 16 }}>
        {[0, 2, 4, 6, 8, 10, 12, 14, 16].map(t => (
          <div key={"t" + t} style={{ position: "absolute", left: pct(t) + "%", transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

export function SimActivitySelector() {
  return (
    <AlgoPlayer fit title="Greedy-Activity-Selector: elleve aktiviteter (CLRS 15.1)" steps={ACT_STEPS} codeLines={ACT_CODE}
      legend={[[CL.cur, "Vurderes nå"], [CL.ok, "Valgt"], [CL.bad, "Overlapper, hoppes over"], [CL.ptr, "Siste valgte slutter her"]]}
      intro={"Vi vil velge flest mulig aktiviteter som ikke overlapper. Aktivitetene er sortert etter sluttid. Den lilla streken viser sluttiden til siste valgte aktivitet."}
      varNotes={[["k", "siste valgte aktivitet"], ["m", "posisjonen vi ser på nå"], ["s[m]", "starttiden til aktivitet m"], ["f[k]", "sluttiden til siste valgte aktivitet"]]}
      render={st => <ActTimeline view={st.view} />} />
  );
}

// ---- HUFFMAN (lysark trykt 214–225) ----
export const HUFF_LETTERS = ["A", "B", "C", "D", "E", "F"];
export const HUFF_FREQ = [5, 9, 12, 13, 16, 35];
export const HUFF_CODE = [
  { hdr: true, t: "Huffman(C)" },
  { n: "1", ln: 1, t: "n = |C|", m: "Antall tegn." },
  { n: "2", ln: 2, t: "Q = C", m: "Q er en prioritetskø, basert på frekvens: sjeldne tegn først." },
  { n: "3", ln: 3, t: "for i = 1 to n − 1", m: "Vi har n løvnoder og trenger n − 1 interne noder." },
  { n: "4", ln: 4, t: "  allocate a new node z", m: "z er den nye roten for de to trærne." },
  { n: "5", ln: 5, t: "  x = Extract-Min(Q)", m: "x er det minste treet, og blir venstre barn." },
  { n: "6", ln: 6, t: "  y = Extract-Min(Q)", m: "y er det nest minste treet, og blir høyre barn." },
  { n: "7", ln: 7, t: "  z.left, z.right = x, y", m: "Slå sammen de to minste, og gi dem felles foreldrenode." },
  { n: "8", ln: 8, t: "  z.freq = x.freq + y.freq", m: "Vi later som om deltreet er ett tegn." },
  { n: "9", ln: 9, t: "  Insert(Q, z)", m: "Sett dette «tegnet» tilbake i køen." },
  { n: "10", ln: 10, t: "return Extract-Min(Q)", m: "Til slutt har vi bare én node i Q: roten i treet." }
];

export function huffSteps() {
  const out = [];
  let Q = HUFF_LETTERS.map((l, i) => ({ label: l, freq: HUFF_FREQ[i] }));
  let pending = null;
  const byFreq = () => Q.sort((a, b) => a.freq - b.freq);
  const chips = () => Q.map(q => q.label + ":" + q.freq).join("  ");
  const snap = o => {
    const items = Q.map((q, i) => ({ id: "q" + i + q.label, label: q.label, freq: q.freq, cur: (o.hi || []).includes(i), merged: false }));
    if (pending) items.push({ id: "zz", label: pending.label, freq: pending.freq, cur: false, merged: true });
    out.push({
      line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: "",
      vars: o.vars || [], counters: [["Trær i køen", Q.length + (pending ? 1 : 0)]],
      items, tree: o.tree || "", nxt: []
    });
  };
  snap({ line: "1", banner: "Seks tegn med frekvenser", what: "A = 5, B = 9, C = 12, D = 13, E = 16, F = 35.", vars: [["n", 6]] });
  snap({ line: "2", banner: "Q = C: alle tegn i køen", what: chips(), vars: [["Q", chips()]] });
  for (let i = 1; i <= 5; i++) {
    byFreq();
    snap({ line: ["3", "4"], banner: `i = ${i}: ny node z`, what: "Vi lager en ny node z, og skal hente de to minste trærne fra køen.", vars: [["i", i], ["Q", chips()]] });
    const x = Q[0];
    snap({ line: "5", banner: `x = Extract-Min(Q) = ${x.label}:${x.freq}`, what: `Det minste treet i køen er ${x.label} med frekvens ${x.freq}.`, vars: [["x", x.label + ":" + x.freq]], hi: [0] });
    const y = Q[1];
    snap({ line: "6", banner: `y = Extract-Min(Q) = ${y.label}:${y.freq}`, what: `Det nest minste treet er ${y.label} med frekvens ${y.freq}.`, vars: [["x", x.label + ":" + x.freq], ["y", y.label + ":" + y.freq]], hi: [0, 1] });
    Q.splice(0, 2);
    const name = `${x.label}${y.label}`;
    const f = x.freq + y.freq;
    pending = { label: name, freq: f };
    snap({ line: ["7", "8"], banner: `z: ${x.label} og ${y.label} blir barn, frekvens ${x.freq} + ${y.freq} = ${f}`, what: `${x.label} blir venstre barn og ${y.label} høyre barn. z får frekvens ${f}.`, why: "De to minste trærne blir ett tre. Frekvensen summeres.", vars: [["z.freq", f]] });
    Q.push({ label: name, freq: f });
    byFreq();
    pending = null;
    snap({ line: "9", banner: `Insert(Q, z): ${name}:${f}`, what: `Køen er nå: ${chips()}`, vars: [["Q", chips()]] });
  }
  const root = Q[0];
  snap({ line: "10", banner: `Return Extract-Min(Q): roten er ${root.label} med frekvens ${root.freq}`, what: "Det er bare ett tre igjen i køen. Det er roten i Huffman-treet, og kodene leses ut fra roten.", tree: "Kodene (venstre = 0, høyre = 1): F = 0 · C = 100 · D = 101 · A = 1100 · B = 1101 · E = 111", why: "Total lengde: 1·35 + 3·12 + 3·13 + 4·5 + 4·9 + 3·16 = 214 bit." });
  return out;
}
export const HUFF_STEPS = huffSteps();

export function HuffQueue({ view }) {
  return (
    <div style={{ margin: "0 0 10px", minHeight: 56 }}>
      <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 700, marginBottom: 4 }}>Prioritetskø Q (minst frekvens først)</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {(view.items || []).map(q => (
          <span key={q.id} style={{ border: "2px solid " + (q.cur ? CL.cur : q.merged ? CL.ok : CL.idle), borderRadius: 10, padding: "2px 8px", fontWeight: 800, background: q.merged ? CL.ok + "33" : q.cur ? CL.cur + "33" : "transparent", borderStyle: q.merged ? "dashed" : "solid" }}>{q.label}:{q.freq}</span>
        ))}
      </div>
      {view.tree && <div style={{ marginTop: 6, fontSize: 13 }}>{view.tree}</div>}
    </div>
  );
}

export function SimHuffman() {
  return (
    <AlgoPlayer fit title="Huffman: slå sammen de to minste trærne (CLRS 15.3)" steps={HUFF_STEPS} codeLines={HUFF_CODE}
      legend={[[CL.cur, "Hentes ut nå (x og y)"], [CL.ok, "Nytt tre z (stiplet)"], [CL.idle, "I køen"]]}
      intro={"Huffman bygger treet nedenfra. Vi slår sammen de to minste trærne, og setter det nye treet tilbake i køen. Sjeldne tegn havner dypt i treet, og får lange koder."}
      varNotes={[["n", "antall tegn"], ["x", "det minste treet i køen (venstre barn)"], ["y", "det nest minste treet (høyre barn)"], ["z", "den nye noden"]]}
      render={st => <HuffQueue view={st} />} />
  );
}
