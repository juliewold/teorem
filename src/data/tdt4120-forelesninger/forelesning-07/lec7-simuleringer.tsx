// Migrert fra TDT4120-artifacten (20-lec7-simuleringer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoBoard, CL, colX } from "../shared/felles-algoritmefigurer";
import { AlgoPlayer, StartTable } from "../shared/felles-simuleringer-clrs";
import { DP_LEG, DpGrid } from "../forelesning-06/lec6-dp-simuleringer";

// ---------- Forelesning 7: grådige algoritmer (aktivitetsutvelgelse, fraksjonell ryggsekk, Huffman, mynter) ----------
// Fargene følger de samme reglene som resten: amber = vurderes nå, grønn = valgt/ferdig, rød = hoppes over,
// oransje = valgt i løsningen, lilla = siste valgte / beste valg.

// ---------- Aktivitetsutvelgelse: GREEDY-ACTIVITY-SELECTOR (CLRS 15.1) ----------
// Data fra øving 7, oppgave 5–6. Aktivitetene vises i sluttidsrekkefølge (a1, a2, a6, a7, a3, a8, a4, a5).
export const GA_S = [2, 2, 5, 10, 8, 1, 4, 5], GA_F = [3, 4, 8, 12, 16, 5, 7, 11];
export const GA_ORD = [0, 1, 5, 6, 2, 7, 3, 4];
export const GA_CODE = [
  { hdr: true, t: "GREEDY-ACTIVITY-SELECTOR(s, f)" },
  { n: "1", ln: 1, t: "n = s.length", m: "Antall aktiviteter." },
  { n: "2", ln: 2, t: "A = {a1}", m: "Aktivitetene er sortert etter sluttid. a1 slutter tidligst, så den tas alltid med." },
  { n: "3", ln: 3, t: "k = 1", m: "k er den siste valgte aktiviteten. Den slutter ved f[k]." },
  { n: "4", ln: 4, t: "for m = 2 to n", m: "Gå gjennom de andre aktivitetene i sluttidsrekkefølge." },
  { n: "5", ln: 5, t: "  if s[m] ≥ f[k]", m: "Starter aktivitet m etter at den siste valgte er slutt?" },
  { n: "6", ln: 6, t: "    A = A ∪ {a_m}", m: "Ja: ta med aktiviteten. Den slutter tidligst av de som gjenstår." },
  { n: "7", ln: 7, t: "    k = m", m: "Den nye siste valgte aktiviteten er m." },
  { n: "8", ln: 8, t: "return A", m: "Den grådige løsningen er ferdig." }
];
export function gaRun() {
  const n = GA_S.length, out = [];
  const sel = [], rej = [];
  let k = null, cur = null, cmpN = 0;
  const names = list => list.map(i => "a" + (i + 1)).join(", ");
  const snap = o => {
    const items = GA_ORD.map(i => ({ id: "a" + i, x: 0, y: 0, v: (sel.includes(i) ? "s" : rej.includes(i) ? "r" : "") + (cur === i ? "c" : ""), op: 1 }));
    out.push(Object.assign({ items, arrows: [], vars: [["valgt", names(sel), "v-n"]], counters: [["Valgte", sel.length]], line: null, banner: null, what: "", why: "", cond: "", view: { sel: sel.slice(), rej: rej.slice(), cur, kT: k === null ? null : GA_F[k] } }, o));
  };
  snap({ banner: "Aktivitetene er sortert etter sluttid", what: "Åtte aktiviteter med start- og sluttid. Målet er å velge flest mulig som ikke overlapper.", why: "Den grådige regelen er: ta alltid den som slutter tidligst og ikke overlapper de valgte." });
  sel.push(GA_ORD[0]); k = GA_ORD[0];
  snap({ line: "2", banner: "A = {a1}: a1 slutter tidligst (kl. 3)", what: "a1 tas med først, fordi den slutter tidligst av alle.", why: "Dette er det første grådige valget, og det er trygt.", cond: "Ingen aktivitet slutter før kl. 3" });
  snap({ line: "3", banner: "k = 1: siste valgte er a1", what: "Vi ser nå bare på aktiviteter som starter etter at a1 er ferdig.", why: "Alt som starter før kl. 3 overlapper a1." });
  for (let m = 1; m < n; m++) {
    const i = GA_ORD[m];
    cur = i; cmpN++;
    const ok = GA_S[i] >= GA_F[k];
    if (ok) {
      snap({ line: "4", banner: `m = ${m + 1}: aktivitet a${i + 1}`, cond: `s = ${GA_S[i]} ≥ f[k] = ${GA_F[k]}? Ja`, what: `a${i + 1} starter kl. ${GA_S[i]}, etter at a${k + 1} er ferdig kl. ${GA_F[k]}.`, why: "Den kan være med uten å overlappe noen valgt aktivitet." });
      sel.push(i);
      snap({ line: "6", banner: `A = A ∪ {a${i + 1}}`, what: `a${i + 1} blir med i løsningen.`, why: "Den slutter tidligst av de som gjenstår." });
      k = i;
      snap({ line: "7", banner: `k = ${m + 1}: nå er a${i + 1} siste valgte`, what: `Videre sjekker vi aktiviteter som starter etter kl. ${GA_F[i]}.`, why: "Alt som starter før det, overlapper a" + (i + 1) + "." });
    } else {
      rej.push(i);
      snap({ line: "5", banner: `m = ${m + 1}: aktivitet a${i + 1}`, cond: `s = ${GA_S[i]} ≥ f[k] = ${GA_F[k]}? Nei`, what: `a${i + 1} starter kl. ${GA_S[i]}, før a${k + 1} er ferdig kl. ${GA_F[k]}. Den overlapper, og hoppes over.`, why: "Vi hopper over den, og sjekker neste aktivitet." });
    }
    cur = null;
  }
  snap({ line: "8", banner: `Ferdig: {${names(sel)}}`, what: `Vi valgte ${sel.length} aktiviteter, og det er maksimalt.`, why: "Grådig valg av den tidligst sluttende aktiviteten gir optimal løsning. Beviset er i tema 2.", vars: [["valgt", names(sel), "v-n"]], view: { sel: sel.slice(), rej: rej.slice(), cur: null, kT: null } });
  return out;
}
export const GA_STEPS = gaRun();
export function GaTimeline({ view }) {
  const rowH = 28, labW = 46, maxT = 18;
  const pct = t => (t / maxT) * 100;
  const H = GA_ORD.length * rowH + 24;
  return (
    <div style={{ position: "relative", height: H, margin: "0 0 10px", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", overflow: "hidden" }}>
      {GA_ORD.map((i, r) => (
        <div key={"l" + i} style={{ position: "absolute", left: 6, top: r * rowH + 6, fontWeight: 800, fontSize: 13 }}>a{i + 1}</div>
      ))}
      <div style={{ position: "absolute", left: labW, right: 10, top: 0, bottom: 22 }}>
        {view.kT !== null && <div style={{ position: "absolute", left: pct(view.kT) + "%", top: 0, bottom: 0, borderLeft: `2px dashed ${CL.ptr}` }} />}
        {GA_ORD.map((i, r) => {
          const selected = view.sel.includes(i), rejected = view.rej.includes(i), current = view.cur === i;
          const col = current ? CL.cur : selected ? CL.ok : rejected ? CL.bad : CL.idle;
          return (
            <div key={"b" + i} style={{ position: "absolute", top: r * rowH + 4, left: pct(GA_S[i]) + "%", width: pct(GA_F[i] - GA_S[i]) + "%", height: 20, boxSizing: "border-box", borderRadius: 6, background: rejected ? col + "55" : col, border: `2px solid ${col}`, color: "#fff", fontSize: 12, fontWeight: 800, lineHeight: "16px", textAlign: "center", transition: "background .4s, border-color .4s" }}>
              {GA_S[i]}–{GA_F[i]}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: labW, right: 10, bottom: 2, height: 18 }}>
        {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map(t => (
          <div key={"t" + t} style={{ position: "absolute", left: pct(t) + "%", transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}
export function SimAktivitet() {
  return (
    <AlgoPlayer fit title="Aktivitetsutvelgelse: velg flest mulig som ikke overlapper" steps={GA_STEPS} codeLines={GA_CODE}
      legend={[[CL.cur, "Vurderes nå"], [CL.ok, "Valgt"], [CL.bad, "Overlapper, hoppes over"], [CL.ptr, "Siste valgte slutter her"]]}
      intro={"Aktivitetsutvelgelse: vi vil velge flest mulig aktiviteter som ikke overlapper. Vi sorterer etter sluttid, og tar alltid den som slutter tidligst og ikke overlapper de valgte. Den lilla streken viser sluttiden til siste valgte aktivitet."}
      start={<StartTable caption="Åtte aktiviteter med starttid og sluttid. Den grådige algoritmen bruker sluttidsrekkefølgen a1, a2, a6, a7, a3, a8, a4, a5." colLabels={GA_S.map((_, i) => "a" + (i + 1))} rowLabels={["start", "slutt"]} cells={[GA_S, GA_F]} />}
      varNotes={[["k", "siste valgte aktivitet"], ["m", "posisjonen i den sorterte listen vi ser på nå"], ["s[m]", "starttiden til aktivitet m"], ["f[k]", "sluttiden til siste valgte aktivitet"]]}
      render={st => <GaTimeline view={st.view} />} />
  );
}

// ---------- Fraksjonell ryggsekk (grådig) mot 0-1 (samme data som eksamen 2026 aug., oppgave 9) ----------
export const FK_V = [32, 30, 45], FK_W = [8, 12, 15], FK_CAP = 20;
export const FK_ORD = [0, 2, 1]; // synkende kilopris: 4,0 · 3,0 · 2,5
export const FK_CODE = [
  { hdr: true, t: "FRACTIONAL-KNAPSACK(v, w, W)  (egen formulering)" },
  { n: "1", ln: 1, t: "sorter gjenstandene etter v[i] / w[i], synkende", m: "Kilopris først: den beste verdien per kilo." },
  { n: "2", ln: 2, t: "rest = W", m: "Hele sekken er ledig." },
  { n: "3", ln: 3, t: "for hver gjenstand i i den sorterte rekkefølgen", m: "Gå fra høyest til lavest kilopris." },
  { n: "4", ln: 4, t: "  ta med min(w[i], rest) av gjenstand i", m: "Ta hele gjenstanden hvis den får plass, ellers så mye som passer." },
  { n: "5", ln: 5, t: "  rest = rest − min(w[i], rest)", m: "Oppdater ledig plass." }
];
export function fkRun() {
  const out = [], taken = [];
  let rest = FK_CAP, total = 0, cur = null;
  const snap = o => {
    const items = taken.map(t => ({ id: "t" + t.i, x: 0, y: 0, v: t.u + ":" + t.f, op: 1 })).concat([{ id: "rest", x: 0, y: 0, v: String(rest), op: 1 }]);
    out.push(Object.assign({ items, arrows: [], vars: [["rest", rest, "v-n"], ["verdi", Math.round(total * 10) / 10, "v-n"]], counters: [["Verdi", Math.round(total * 10) / 10]], line: null, banner: null, what: "", why: "", cond: "", view: { taken: taken.map(t => Object.assign({}, t)), rest, cur, ord: FK_ORD } }, o));
  };
  snap({ banner: "Kilopris v/w: gj. 1 = 32/8 = 4, gj. 3 = 45/15 = 3, gj. 2 = 30/12 = 2,5", what: "Sekken har kapasitet 20. Vi tar først den gjenstanden med best verdi per kilo.", why: "Hvis vi kan dele gjenstander, er det alltid best å fylle med det dyreste per kilo først." });
  snap({ line: "1", banner: "Sorter etter kilopris: gj. 1, gj. 3, gj. 2", what: "Rekkefølgen er klar.", why: "Dette er det grådige valget: sorteringen bestemmer alt." });
  for (const i of FK_ORD) {
    cur = i;
    const kp = Math.round(FK_V[i] / FK_W[i] * 100) / 100;
    snap({ line: "3", banner: `Gjenstand ${i + 1}: kilopris ${kp}, vekt ${FK_W[i]}`, what: `Vi har ${rest} enheter ledig.`, why: "Vi går til neste gjenstand i kilopris-rekkefølge." , cond: `Får ${FK_W[i]} plass i ${rest}? ${FK_W[i] <= rest ? "Ja" : "Nei"}` });
    if (FK_W[i] <= rest) {
      taken.push({ i, u: FK_W[i], f: 1, val: FK_V[i] });
      rest -= FK_W[i]; total += FK_V[i];
      snap({ line: "4", banner: `Tar hele gjenstand ${i + 1}: +${FK_V[i]}`, what: `Gjenstanden får plass, og verdien blir ${total}.`, why: "Hele gjenstanden er best, så lenge den får plass." });
    } else {
      const u = rest, frac = rest / FK_W[i], val = FK_V[i] * frac;
      taken.push({ i, u, f: frac, val });
      total += val; rest = 0;
      snap({ line: "4", banner: `Tar ${u}/${FK_W[i]} av gjenstand ${i + 1}: +${Math.round(val * 10) / 10}`, what: `Sekken er full. Vi tar bare brøkdelen som får plass.`, why: "Det er tillatt med brøkdeler, og det gir mer enn å la sekken stå halvtom." });
    }
    snap({ line: "5", banner: `rest = ${rest}`, what: rest > 0 ? "Det er fortsatt plass, så vi fortsetter." : "Sekken er full.", why: "" });
    cur = null;
    if (rest === 0) break;
  }
  snap({ line: null, banner: `Totalverdi: ${Math.round(total * 10) / 10}`, what: "Sekken er full. Med 0-1 ryggsekk ville vi fått 62, ved å ta gjenstand 1 og 2.", why: "Brøkdelen av gjenstand 3 gir en større verdi enn å ta med 2 i stedet for 3." , view: { taken: taken.map(t => Object.assign({}, t)), rest: 0, cur: null, ord: FK_ORD } });
  return out;
}
export const FK_STEPS = fkRun();
export function FkView({ view }) {
  return (
    <div>
      <table className="tab" style={{ marginBottom: 8 }}>
        <thead><tr><th>Gjenstand</th><th>Verdi</th><th>Vekt</th><th>Kilopris</th></tr></thead>
        <tbody>
          {[0, 1, 2].map(i => (
            <tr key={i} style={{ background: view.cur === i ? "#fde68a" : undefined, fontWeight: view.cur === i ? 800 : 400 }}>
              <td>{i + 1}</td><td>{FK_V[i]}</td><td>{FK_W[i]}</td><td>{Math.round(FK_V[i] / FK_W[i] * 100) / 100}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", height: 46, border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden", background: "var(--surface)" }}>
        {view.taken.map(t => (
          <div key={t.i} style={{ width: (t.u / FK_CAP * 100) + "%", background: t.f < 1 ? CL.piv : CL.ok, color: "#fff", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, transition: "width .5s" }}>
            {"g" + (t.i + 1)}{t.f < 1 ? " " + Math.round(t.f * 100) + " %" : ""}
          </div>
        ))}
        {view.rest > 0 && <div style={{ flex: 1, background: "var(--line)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>ledig {view.rest}</div>}
      </div>
      <div className="muted small" style={{ marginTop: 4 }}>Sekken har kapasitet {FK_CAP}. Hver rute er én enhet av vekten.</div>
    </div>
  );
}
export function SimFraksjonell() {
  return (
    <AlgoPlayer fit title="Fraksjonell ryggsekk: grådig etter kilopris" steps={FK_STEPS} codeLines={FK_CODE}
      legend={[[CL.cur, "Vurderes nå"], [CL.ok, "Tatt hele"], [CL.piv, "Tatt en brøkdel"]]}
      intro={"Fraksjonell ryggsekk: vi kan ta en brøkdel av en gjenstand. Derfor tar vi først gjenstandene med best verdi per kilo, v/w. Sekken fylles til den er full, og den siste gjenstanden tas med en brøkdel om nødvendig."}
      varNotes={[["rest", "ledig plass i sekken, i kilo"], ["verdi", "samlet verdi av det vi har tatt med"], ["v/w", "kiloprisen til gjenstanden"]]}
      render={st => <FkView view={st.view} />} />
  );
}

// ---------- Huffman-koding: HUFFMAN(C) (CLRS 15.3) ----------
// Frekvensene er fra eksamen 2024 aug., oppgave 14 (lengde 2072 bit). Treet og kodene er kontrollert mot løsningsforslaget.
export const HF_LET = ["A", "B", "C", "D", "E", "F"], HF_FREQ = [86, 253, 127, 53, 210, 116];
export const HF_CODE = [
  { hdr: true, t: "HUFFMAN(C)" },
  { n: "1", ln: 1, t: "n = |C|", m: "Antall tegn." },
  { n: "2", ln: 2, t: "Q = C", m: "Køen starter med alle tegnene. Den minste frekvensen står først." },
  { n: "3", ln: 3, t: "for i = 1 to n − 1", m: "Gjenta n − 1 ganger: slå sammen de to minste trærne." },
  { n: "4", ln: 4, t: "  allocate a new node z", m: "Et nytt indre node-objekt." },
  { n: "5", ln: 5, t: "  z.left = x = EXTRACT-MIN(Q)", m: "Den minste blir venstre barn, med kode 0." },
  { n: "6", ln: 6, t: "  z.right = y = EXTRACT-MIN(Q)", m: "Den nest minste blir høyre barn, med kode 1." },
  { n: "7", ln: 7, t: "  z.freq = x.freq + y.freq", m: "Frekvensen til det nye treet er summen av barna." },
  { n: "8", ln: 8, t: "  INSERT(Q, z)", m: "Det nye treet settes tilbake i køen." },
  { n: "9", ln: 9, t: "return EXTRACT-MIN(Q)", m: "Det siste treet er Huffman-treet." }
];
export function hfBuild() {
  let Q = HF_LET.map((ch, k) => ({ id: "L" + k, name: ch, freq: HF_FREQ[k], left: null, right: null, leaf: true, it: 0 }));
  const leaves = Q.slice(), recs = [];
  const minIdx = arr => { let b = 0; for (let i = 1; i < arr.length; i++) if (arr[i].freq < arr[b].freq) b = i; return b; };
  for (let it = 1; it < HF_LET.length; it++) {
    const qBefore = Q.slice();
    const x = Q.splice(minIdx(Q), 1)[0];
    const y = Q.splice(minIdx(Q), 1)[0];
    const z = { id: "Z" + it, name: "", freq: x.freq + y.freq, left: x, right: y, leaf: false, it };
    Q.push(z);
    recs.push({ it, x, y, z, qBefore });
  }
  return { root: Q[0], leaves, recs };
}
export function hfLayout(root) {
  const pos = {};
  let k = 0;
  const walk = nd => {
    if (nd.leaf) { pos[nd.id] = { k, h: 0 }; k++; return; }
    walk(nd.left); walk(nd.right);
    const a = pos[nd.left.id], b = pos[nd.right.id];
    pos[nd.id] = { k: (a.k + b.k) / 2, h: Math.max(a.h, b.h) + 1 };
  };
  walk(root);
  return pos;
}
export function hfCodes(root) {
  const codes = {};
  const go = (nd, c) => { if (nd.leaf) { codes[nd.name] = c; return; } go(nd.left, c + "0"); go(nd.right, c + "1"); };
  go(root, "");
  return codes;
}
export function hfRun() {
  const { root, leaves, recs } = hfBuild();
  const pos = hfLayout(root), codes = hfCodes(root);
  const bits = leaves.reduce((a, l) => a + l.freq * codes[l.name].length, 0);
  const all = leaves.concat(recs.map(r => r.z));
  const maxH = pos[root.id].h;
  const out = [];
  const snap = (o, s) => {
    const items = all.map(nd => {
      const visible = nd.leaf || nd.it <= s.made;
      const p = pos[nd.id];
      let c = CL.idle;
      if (nd.id === s.xid || nd.id === s.yid) c = CL.mov;
      else if (nd.id === s.newId) c = CL.out;
      else if (s.final) c = CL.ok;
      else if (s.q.includes(nd.id)) c = CL.cmp;
      return { id: nd.id, x: colX(p.k, leaves.length), y: (maxH - p.h) * 62 + 6, v: nd.freq, c, op: visible ? 1 : 0, sz: 40, fs: 14, tag: nd.leaf ? (s.final ? nd.name + ": " + codes[nd.name] : nd.name) : "", tc: CL.ptr };
    });
    const arrows = [];
    for (const nd of recs.map(r => r.z)) {
      if (nd.it > s.made) continue;
      const pp = pos[nd.id];
      for (const ch of [nd.left, nd.right]) {
        const cp = pos[ch.id];
        const chVisible = ch.leaf || ch.it <= s.made;
        if (!chVisible) continue;
        arrows.push({ x1: colX(pp.k, leaves.length), y1: (maxH - pp.h) * 62 + 6 + 40, x2: colX(cp.k, leaves.length), y2: (maxH - cp.h) * 62 + 6, c: CL.idle, plain: true });
      }
    }
    out.push(Object.assign({ items, arrows, vars: [], counters: [["Trær i køen", s.q.length]], line: null, banner: null, what: "", why: "", cond: "", view: {} }, o));
  };
  const qIds = arr => arr.map(nd => nd.id);
  snap({ line: "2", banner: "Køen: alle bokstavene. Vi velger alltid de to med lavest frekvens", what: "Hvert tegn er et tre med ett blad. Vi slår sammen de to minste, gjentatt.", why: "Det er den grådige regelen: slå sammen de to minste først." }, { made: 0, q: qIds(leaves), xid: null, yid: null, newId: null, final: false });
  for (const r of recs) {
    const before = qIds(r.qBefore);
    const afterXY = r.qBefore.filter(nd => nd !== r.x && nd !== r.y);
    snap({ line: "5", banner: `Iterasjon ${r.it}: x = ${r.x.name || r.x.freq} (${r.x.freq}) er minst`, cond: `x = ${r.x.freq} er minst i køen`, what: `Vi tar ut det minste treet, x. Det blir venstre barn i det nye treet.`, why: "EXTRACT-MIN tar alltid det minste." , vars: [["x", r.x.freq, "v-n"]] }, { made: r.it - 1, q: before, xid: r.x.id, yid: null, newId: null, final: false });
    snap({ line: "6", banner: `y = ${r.y.name || r.y.freq} (${r.y.freq}) er nest minst`, cond: `y = ${r.y.freq} er nest minst`, what: "Det nest minste treet, y, blir høyre barn.", why: "Venstre får kode 0, og høyre får kode 1.", vars: [["x", r.x.freq, "v-n"], ["y", r.y.freq, "v-n"]] }, { made: r.it - 1, q: before, xid: r.x.id, yid: r.y.id, newId: null, final: false });
    snap({ line: "7", banner: `z.freq = ${r.x.freq} + ${r.y.freq} = ${r.z.freq}`, what: "Det nye treet z har frekvens lik summen av barna.", why: "Frekvensen til et tre er summen av frekvensene i bladene.", vars: [["z", r.z.freq, "v-n"]] }, { made: r.it, q: qIds(afterXY), xid: r.x.id, yid: r.y.id, newId: r.z.id, final: false });
    snap({ line: "8", banner: `Legg z (${r.z.freq}) tilbake i køen`, what: "Det nye treet settes tilbake i køen, og kan slås sammen igjen.", why: "Til slutt står bare ett tre igjen, roten.", vars: [["z", r.z.freq, "v-n"]] }, { made: r.it, q: qIds(afterXY.concat([r.z])), xid: null, yid: null, newId: null, final: false });
  }
  snap({ line: "9", banner: `Roten har frekvens ${root.freq}: total lengde ${bits} bit`, what: "Venstre kant gir 0, høyre kant gir 1. Hver bokstav har nå sin kode.", why: `Summen av frekvens · kodelengde er ${bits}. Det er den minste mulige lengden for denne teksten.`, counters: [["Bits totalt", bits]] }, { made: maxH + 999, q: [], xid: null, yid: null, newId: null, final: true });
  return out;
}
export const HF_STEPS = hfRun();
export function SimHuffman() {
  return (
    <AlgoPlayer fit title="Huffman: slå sammen de to minste, gjentatt" steps={HF_STEPS} codeLines={HF_CODE}
      legend={[[CL.mov, "Velges nå"], [CL.out, "Nytt tre"], [CL.cmp, "I køen"], [CL.idle, "Barn i et tre"], [CL.ok, "Ferdig med kode"]]}
      intro={"Huffman-koding: vi bygger et binærtre der hvert tegn er et blad. Vi slår sammen de to minste trærne, gjentatt, til ett tre gjenstår. Venstre kant er 0 og høyre kant er 1. Koden for et tegn er stien fra roten ned til bladet."}
      start={<StartTable caption="Seks tegn med frekvens, altså hvor mange ganger de forekommer i teksten. Køen starter med alle tegnene som blader." colLabels={HF_LET} rowLabels={["frekvens"]} cells={[HF_FREQ]} />}
      varNotes={[["x, y", "de to minste trærne, som slås sammen"], ["z", "det nye treet, med frekvens x.freq + y.freq"], ["kode", "stien fra roten: 0 for venstre kant, 1 for høyre"], ["bits totalt", "summen av frekvens · kodelengde for alle tegn"]]}
      render={st => <AlgoBoard h={262} items={st.items} arrows={st.arrows} />} />
  );
}

// ---------- Myntveksling (grådig) mot dynamisk programmering: mynter 1, 3, 4 og beløp 6 ----------
export const MD_COINS = [1, 3, 4], MD_AMT = 6;
export const MD_CODE = [
  { hdr: true, t: "MIN-MYNTER(D, x)  (dynamisk programmering)" },
  { n: "1", ln: 1, t: "c[0] = 0", m: "Beløpet 0 krever ingen mynter." },
  { n: "2", ln: 2, t: "for x = 1 to X", m: "Løs for hvert beløp x, fra det minste." },
  { n: "3", ln: 3, t: "  c[x] = ∞", m: "Start med en verdi som ikke kan vinne." },
  { n: "4", ln: 4, t: "  for hver mynt d ≤ x", m: "Prøv hver mynt d som kan være den siste." },
  { n: "5", ln: 5, t: "    c[x] = min(c[x], c[x − d] + 1)", m: "Ta mynt d, og løs resten optimalt." },
  { hdr: true, t: "GRÅDIG-VEKSLING(D, x)" },
  { n: "G1", ln: 1, t: "while x > 0", m: "Så lenge det er noe igjen å betale." },
  { n: "G2", ln: 2, t: "  d = største mynt med d ≤ x", m: "Velg den største mynten som ikke er for stor." },
  { n: "G3", ln: 3, t: "  x = x − d", m: "Betal med den, og gå videre med resten." }
];
export function mdRun() {
  const X = MD_AMT, c = [];
  const out = [];
  let cur = null, cand = [], arr = [], path = [], cmpN = 0;
  const snap = o => {
    const items = [];
    for (let x = 0; x <= X; x++) {
      let st = "idle";
      if (x === cur) st = "cur";
      else if (path.includes(x)) st = "piv";
      else if (cand.includes(x)) st = "cmp";
      else if (c[x] !== undefined) st = "ok";
      items.push({ id: "m" + x, x, y: 0, r: 0, c: x, v: c[x] === undefined ? "" : c[x], op: st, st });
    }
    out.push(Object.assign({ items, arrows: arr.slice(), vars: [], counters: [["Sammenligninger", cmpN]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  c[0] = 0;
  snap({ line: "1", banner: "c[0] = 0", what: "Beløpet 0 kan betales med 0 mynter.", why: "Det er grunntilfellet." });
  for (let x = 1; x <= X; x++) {
    cur = x; cand = []; arr = [];
    let best = Infinity;
    snap({ line: "2", banner: `x = ${x}`, what: `Vi finner færrest mulige mynter for beløpet ${x}.`, why: "Alle mindre beløp er ferdige." });
    for (const d of MD_COINS) {
      if (d > x) continue;
      cmpN++;
      const val = c[x - d] + 1;
      cand = [x - d];
      arr = [{ from: [0, x - d], to: [0, x], c: CL.cmp, arc: true, dash: true }];
      snap({ line: "4", banner: `mynt ${d}: c[${x - d}] + 1 = ${c[x - d]} + 1 = ${val}`, cond: `${val} < ${best === Infinity ? "∞" : best}? ${val < best ? "Ja" : "Nei"}`, what: `Vi prøver å betale med en mynt på ${d} til slutt.`, why: `Resten ${x} − ${d} = ${x - d} er allerede løst.` });
      if (val < best) {
        best = val;
        arr = [{ from: [0, x - d], to: [0, x], c: CL.ptr, arc: true }];
        snap({ line: "5", banner: `c[${x}] = ${best} med mynt ${d}`, what: `Det er den beste så langt for beløpet ${x}.`, why: "Vi husker den, og sjekker de andre myntene." });
      }
    }
    c[x] = best; cur = null; cand = []; arr = [];
    snap({ line: "5", banner: `c[${x}] = ${c[x]}`, what: `Beløpet ${x} kan betales med ${c[x]} mynter.`, why: "Denne verdien brukes videre." });
  }
  // Den grådige strategien følger de samme pilene, men tar bare det største valget i hvert steg.
  arr = []; cand = []; cur = null; path = [];
  let rem = X; const picks = [];
  snap({ line: "G1", banner: `Grådig: betal ${X}`, what: "Nå følger vi den grådige strategien: ta alltid den største mynten som ikke er for stor.", why: "Det er ett valg per steg, og vi angrer aldri." });
  path = [rem];
  while (rem > 0) {
    const d = Math.max(...MD_COINS.filter(v => v <= rem));
    cur = rem;
    arr = [{ from: [0, rem], to: [0, rem - d], c: CL.piv, arc: true }];
    snap({ line: "G2", banner: `største mynt ≤ ${rem}: ${d}`, what: `Vi tar mynt ${d}. Resten blir ${rem - d}.`, why: "Grådig velger alltid den største mynten, uten å se på resten." });
    picks.push(d); rem -= d; path.push(rem);
    cur = rem;
    snap({ line: "G3", banner: `x = ${rem}`, what: rem > 0 ? "Vi fortsetter med resten." : "Beløpet er betalt.", why: "" });
  }
  arr = []; cur = null;
  snap({ line: null, banner: `Grådig: ${picks.length} mynter. Optimalt: ${c[X]} mynter (3 + 3)`, what: `Grådig ga ${picks.join(" + ")}. DP fant 3 + 3, med ${c[X]} mynter.`, why: "Her er den grådige strategien ikke optimal. Ta mynt 4 gir for dårlig rest, så vi må ta to mynter på 3." });
  return out;
}
export const MD_STEPS = mdRun();
export function SimMynterDP() {
  const cols = Array.from({ length: MD_AMT + 1 }, (_, x) => String(x));
  return (
    <AlgoPlayer fit title={`Mynter ${MD_COINS.join(", ")}: betal ${MD_AMT}`} steps={MD_STEPS} codeLines={MD_CODE} legend={DP_LEG}
      intro={"Myntveksling med dynamisk programmering: c[x] er færrest mynter for beløpet x. Vi prøver hver mynt d som kan være den siste, og bruker c[x − d] + 1. Pilene viser hvilken celle som ble brukt til å beregne hver verdi."}
      start={<StartTable caption="Mynter 1, 3 og 4. Vi vil betale beløpene x = 0…6 med færrest mulige mynter. c[0] = 0, fordi beløpet 0 krever ingen mynter." colLabels={["0","1","2","3","4","5","6"]} rowLabels={["c[x]"]} cells={[["0", "?", "?", "?", "?", "?", "?"]]} />}
      varNotes={[["x", "beløpet vi løser for nå"], ["d", "mynten vi prøver"], ["c[x]", "færrest mynter for beløpet x"], ["c[x − d]", "færrest mynter for resten x − d"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={["c[x]"]} cells={st.items} arrows={st.arrows} top={46} />} />
  );
}

// Grådig veksling der den grådige strategien feiler: mynter 1, 15, 30, 45, 50, 60, 100 og beløp 95.
export const GC_COINS = [1, 15, 30, 45, 50, 60, 100];
export const GC_CODE = MD_CODE.slice(6);
export function gcRun() {
  const out = [], picked = [];
  let rem = 95, cur = null;
  const snap = o => out.push(Object.assign({ items: picked.map((d, k) => ({ id: "p" + k, x: k, y: 0, v: d, op: 1 })).concat([{ id: "rem", x: 0, y: 0, v: rem, op: 1 }]), arrows: [], vars: [["beløp", rem, "v-n"], ["mynter", picked.length, "v-n"]], counters: [["Mynter brukt", picked.length]], line: null, banner: null, what: "", why: "", cond: "", view: { rem, picked: picked.slice(), cur, opt: null } }, o));
  snap({ line: null, banner: "Beløp 95 skal betales med færrest mulige mynter", what: "Mynter: 1, 15, 30, 45, 50, 60 og 100.", why: "Grådig: ta alltid den største mynten som ikke er større enn det som gjenstår." });
  while (rem > 0) {
    const d = Math.max(...GC_COINS.filter(v => v <= rem));
    cur = d;
    snap({ line: "G2", banner: `Største mynt ≤ ${rem}: ${d}`, cond: `${d} er største mynt ≤ ${rem}`, what: `Vi tar mynt ${d}.`, why: "Den grådige regelen ser bare på det som er størst akkurat nå." });
    picked.push(d); rem -= d; cur = null;
    snap({ line: "G3", banner: `Gjenstår ${rem}`, what: rem > 0 ? "Vi fortsetter med resten." : "Beløpet er betalt.", why: "" });
  }
  snap({ line: null, banner: `Grådig: ${picked.length} mynter`, what: `${picked.join(" + ")} = 95. Men 50 + 45 = 95 med bare to mynter.`, why: "Her feiler grådigheten: den største mynten, 60, blokkerer den beste kombinasjonen.", view: { rem: 0, picked: picked.slice(), cur: null, opt: [50, 45] } });
  return out;
}
export const GC_STEPS = gcRun();
export function GcView({ view }) {
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
        {GC_COINS.map(d => (
          <div key={d} style={{ minWidth: 46, textAlign: "center", padding: "6px 4px", borderRadius: 10, border: `3px solid ${view.cur === d ? CL.cur : CL.idle}`, fontWeight: 800, boxShadow: view.cur === d ? `0 0 0 4px ${CL.cur}55` : "none", transition: "border-color .4s" }}>{d}</div>
        ))}
      </div>
      <div className="small"><b>Grådig valgt:</b></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, minHeight: 36, marginBottom: 6 }}>
        {view.picked.map((d, k) => (
          <div key={k} style={{ minWidth: 40, textAlign: "center", padding: "5px 4px", borderRadius: 8, background: CL.ok, color: "#fff", fontWeight: 800 }}>{d}</div>
        ))}
      </div>
      <div style={{ fontWeight: 800 }}>Gjenstår: {view.rem}</div>
      {view.opt && (
        <div style={{ marginTop: 8 }}>
          <div className="small"><b>Optimalt:</b></div>
          <div style={{ display: "flex", gap: 4 }}>
            {view.opt.map((d, k) => (
              <div key={k} style={{ minWidth: 40, textAlign: "center", padding: "5px 4px", borderRadius: 8, background: CL.piv, color: "#fff", fontWeight: 800 }}>{d}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export function SimMyntGrådig() {
  return (
    <AlgoPlayer fit title="Grådig veksling: 95 med mynter 1, 15, 30, 45, 50, 60 og 100" steps={GC_STEPS} codeLines={GC_CODE}
      legend={[[CL.cur, "Største mynt ≤ beløpet"], [CL.ok, "Valgt grådig"], [CL.piv, "Optimalt"]]}
      intro={"Grådig veksling: vi tar alltid den største mynten som ikke er større enn beløpet som gjenstår. Det er enkelt og raskt, men det er ikke alltid optimalt. Det vises med et motseksempel."}
      start={<div className="small">Myntene er 1, 15, 30, 45, 50, 60 og 100. Beløpet er 95. Vi betaler med den største mynten som ikke er større enn det som gjenstår, til beløpet er 0.</div>}
      varNotes={[["beløp", "det som gjenstår å betale"], ["mynter", "hvor mange mynter vi har valgt så langt"]]}
      render={st => <GcView view={st.view} />} />
  );
}

