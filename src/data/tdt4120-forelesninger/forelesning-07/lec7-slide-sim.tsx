// @ts-nocheck
import "./lec7.css";
import * as React from "react";
import { CL } from "../shared/felles-algoritmefigurer";
import { F7Player } from "./lec7-player";
import { VCOL7 } from "./lec7-farger";
import { rt } from "../shared/felles-komponenter";

// ---------- Forelesning 7: simuleringer med pseudokoden fra lysarkene ----------
// GREEDY-ACTIVITY-SELECTOR: lysark trykt 138–145 (PDF 100–107). Pseudokoden er gjengitt linje for linje.
//   Figuren følger lysark 98 (aktivitetene som bokser på en felles tidslinje). Data er som lysark 98 (CLRS 15.1).
// HUFFMAN: lysark trykt 214–225 (PDF 123–134). Frekvensene A=5, B=9, C=12, D=13, E=16, F=35 er fra lysark 225.
//   Treet tegnes med sirkelnoder og tegn under bladene, slik lysarkene gjør (s. 225). Eksemplet er forenklet til fire tegn
//   (A = 5, B = 9, C = 12, D = 35), slik at hele algoritmen og treet får plass på skjermen. Eksamenskortene bruker sine egne tall.
//
// Fargene: hver variabel har én farge i pseudokoden (pseudoPal), i variabelpanelet (klasse), i formler og i den gule boksen
// ([[vX:…]]). Tallet på en aktiv node får variabelens farge. Den aktive markeringen er en ring.

const A_ = "[[vA:A]]", K_ = "[[vk:k]]", M_ = "[[vm:m]]";
const X_ = "[[vx:x]]", Y_ = "[[vy:y]]", Z_ = "[[vz:z]]", Q_ = "[[vQ:Q]]", I_ = "[[vi:i]]";

// ---- GREEDY-ACTIVITY-SELECTOR ----
export const ACT_NAMES = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11"];
export const ACT_S = [1, 3, 0, 5, 3, 5, 6, 8, 8, 2, 12];
export const ACT_F = [4, 5, 6, 7, 9, 9, 10, 11, 12, 14, 16];
export const ACT_CODE = [
  { hdr: true, t: "Greedy-Activity-Selector(s, f, n)" },
  { n: "1", ln: 1, t: "A = {a1}", m: "Det lønner seg alltid å ta med første element. a1 slutter tidligst." },
  { n: "2", ln: 2, t: "k = 1", m: "k er indeksen til den siste valgte aktiviteten." },
  { n: "3", ln: 3, t: "for m = 2 to n", m: "Gå gjennom de andre aktivitetene (sortert etter sluttid)." },
  { n: "4", ln: 4, t: "  if s[m] ≥ f[k]", m: "Starter a_m etter at a_k er ferdig? Da overlapper de ikke." },
  { n: "5", ln: 5, t: "    A = A ∪ {a_m}", m: "Vi fant et lovlig intervall, og legger det til i løsningen." },
  { n: "6", ln: 6, t: "    k = m", m: "a_m er nå det som slutter sist av de valgte." },
  { n: "7", ln: 7, t: "return A", m: "Den grådige løsningen er ferdig." }
];
// Variabelfarger i pseudokoden. Samme farger som i variabelpanelet og den gule boksen.
export const ACT_PAL = { A: "v-A", k: "v-k", m: "v-m", "s[m]": "v-p", "f[k]": "v-key" };
export const ACT_VARS = [
  { name: "A", cls: "v-A", note: "valgte aktiviteter så langt" },
  { name: "k", cls: "v-k", note: "siste valgte aktivitet" },
  { name: "m", cls: "v-m", note: "aktiviteten vi vurderer nå" },
  { name: "s[m]", cls: "v-p", note: "starttiden til a_m" },
  { name: "f[k]", cls: "v-key", note: "sluttiden til a_k (siste valgte)" }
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
      view: { sel: sel.slice(), rej: rej.slice(), cur, kT: sel.length ? ACT_F[k] : null, band: o.band || null },
      nxt: o.nxt || []
    });
  };
  snap({ banner: "Elleve aktiviteter, sortert etter sluttid", what: "Sluttidene står i rekkefølge: 4, 5, 6, 7, 9, 9, 10, 11, 12, 14, 16. Ingen aktiviteter er valgt ennå.", why: "Den grådige regelen er: ta alltid den som slutter tidligst og som passer etter det vi allerede har valgt." });
  sel.push(0);
  snap({ line: "1", banner: `${A_} = {a1}: a1 slutter tidligst (kl. 4)`, what: "a1 tas med først. Den slutter tidligst av alle, så den etterlater mest tid til de andre.", vars: [["A", names(sel)]] });
  snap({ line: "2", banner: `${K_} = 1: siste valgte er a1`, what: "Vi ser nå bare på aktiviteter som starter etter at a1 er ferdig (kl. 4).", vars: [["k", 1], ["f[k]", ACT_F[0], "v-f"]] });
  for (let m = 1; m < n; m++) {
    cur = m; cmp++;
    const ok = ACT_S[m] >= ACT_F[k];
    if (ok) {
      snap({ line: ["3", "4"], banner: `${M_} = ${m + 1}: ${ACT_NAMES[m]} starter kl. ${ACT_S[m]}`, cond: `s[m] = ${ACT_S[m]} ≥ f[k] = ${ACT_F[k]}? Ja`, nxt: [{ n: "5", c: "ja", tag: "sant → ta med" }], what: `${ACT_NAMES[m]} starter etter at ${ACT_NAMES[k]} er ferdig kl. ${ACT_F[k]}, så den overlapper ikke.`, vars: [["m", m + 1], ["s[m]", ACT_S[m], "v-s"], ["f[k]", ACT_F[k], "v-f"]] });
      sel.push(m);
      snap({ line: "5", banner: `${A_} = ${A_} ∪ {${ACT_NAMES[m]}}`, what: `${ACT_NAMES[m]} blir med i løsningen.`, vars: [["A", names(sel)]] });
      k = m;
      snap({ line: "6", banner: `${K_} = ${m + 1}: ${ACT_NAMES[m]} er siste valgte`, what: `Nå ser vi på aktiviteter som starter etter kl. ${ACT_F[m]}.`, vars: [["k", m + 1], ["f[k]", ACT_F[m], "v-f"]] });
    } else {
      rej.push(m);
      snap({ line: ["3", "4"], banner: `${M_} = ${m + 1}: ${ACT_NAMES[m]} starter kl. ${ACT_S[m]}`, cond: `s[m] = ${ACT_S[m]} ≥ f[k] = ${ACT_F[k]}? Nei, overlapper`, nxt: [{ n: "3", c: "nei", tag: "usant → neste m" }], what: `${ACT_NAMES[m]} starter før ${ACT_NAMES[k]} er ferdig kl. ${ACT_F[k]}. Den overlapper det vi har valgt, og hoppes over.`, vars: [["m", m + 1], ["s[m]", ACT_S[m], "v-s"], ["f[k]", ACT_F[k], "v-f"]], band: [ACT_S[m], ACT_F[k]] });
    }
    cur = null;
  }
  snap({ line: "7", banner: `Ferdig: {${names(sel)}}`, what: `Vi valgte ${sel.length} aktiviteter. Ingen av dem overlapper.`, vars: [["A", names(sel)]] });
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
        {view.band && <div style={{ position: "absolute", left: pct(view.band[0]) + "%", width: pct(view.band[1] - view.band[0]) + "%", top: 0, bottom: 0, background: "#64748b26", borderLeft: "2px dotted #64748b", borderRight: "2px dotted #64748b" }} />}
        {view.kT !== null && view.kT !== undefined && <div style={{ position: "absolute", left: pct(view.kT) + "%", top: 0, bottom: 0, borderLeft: "2px dashed #b45309" }} />}
        {ACT_NAMES.map((nm, i) => {
          const selected = view.sel.includes(i), rejected = view.rej.includes(i) && view.cur !== i, current = view.cur === i;
          const col = current ? CL.cur : selected ? CL.ok : CL.idle;
          const style = rejected
            ? { background: "var(--surface)", border: "2px dashed #64748b", color: "var(--fg)" }
            : { background: col, border: `2px solid ${col}` };
          return (
            <div key={"b" + i} style={{ position: "absolute", top: i * rowH + 3, left: pct(ACT_S[i]) + "%", width: pct(ACT_F[i] - ACT_S[i]) + "%", height: 20, boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...style }}>
              <span style={{ fontSize: 11, lineHeight: 1, fontWeight: 800, paddingLeft: 4 }}>{ACT_S[i]}–{ACT_F[i]}</span>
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
    <F7Player title="Greedy-Activity-Selector: elleve aktiviteter (CLRS 15.1)" steps={ACT_STEPS} codeLines={ACT_CODE} pseudoPal={ACT_PAL}
      varDefs={ACT_VARS}
      intro={"Vi vil velge flest mulig aktiviteter som ikke overlapper. Aktivitetene er sortert etter sluttid. Den brune streken viser sluttiden til siste valgte aktivitet (k)."}
      render={st => <ActTimeline view={st.view} />} figH={312} explH={100} />
  );
}

// ---- HUFFMAN (lysark trykt 214–225) ----
export const HUFF_LETTERS = ["A", "B", "C", "D"];
export const HUFF_FREQ = [5, 9, 12, 35];
export const HUFF_CODE = [
  { hdr: true, t: "Huffman(C)" },
  { n: "1", ln: 1, t: "n = |C|", m: "Antall tegn." },
  { n: "2", ln: 2, t: "Q = C", m: "Q er en prioritetskø, basert på frekvens: sjeldne tegn først." },
  { n: "3", ln: 3, t: "for i = 1 to n − 1", m: "Vi har n løvnoder og trenger n − 1 interne noder." },
  { n: "4", ln: 4, t: "  allocate a new node z", m: "z er den nye roten for de to trærne." },
  { n: "5", ln: 5, t: "  x = Extract-Min(Q)", m: "x er det minste treet, og blir venstre barn." },
  { n: "6", ln: 6, t: "  y = Extract-Min(Q)", m: "y er det nest minste treet, og blir høyre barn." },
  { n: "7", ln: 7, t: "  z.left, z.right = x, y", m: "Slå sammen de to minste under en felles foreldrenode." },
  { n: "8", ln: 8, t: "  z.freq = x.freq + y.freq", m: "Vi later som om deltreet er ett tegn med summen av frekvensene." },
  { n: "9", ln: 9, t: "  Insert(Q, z)", m: "Sett dette «tegnet» tilbake i køen." },
  { n: "10", ln: 10, t: "return Extract-Min(Q)", m: "Til slutt har vi bare én node i Q: roten i treet." }
];
// Variabelfarger i pseudokoden. x, y og z er de samme som i figuren, panelet og den gule boksen.
export const HUFF_PAL = { n: "v-z", i: "v-i", Q: "v-key", x: "v-R", y: "v-y", z: "v-j", freq: "v-p" };
export const HUFF_VARS = [
  { name: "n", cls: "v-n", note: "antall tegn" },
  { name: "i", cls: "v-i", note: "nummer på sammenslåingen" },
  { name: "Q", cls: "v-key", note: "køen: trærne som ikke er tatt ut ennå" },
  { name: "x", cls: "v-R", note: "tatt ut: minste tre (venstre barn)" },
  { name: "y", cls: "v-y", note: "tatt ut: nest minste tre (høyre barn)" },
  { name: "z", cls: "v-j", note: "ny node som slår sammen x og y" },
  { name: "z.freq", cls: "v-j", note: "frekvensen til z: x.freq + y.freq" }
];
// Tallfargen til en aktiv node er variabelens farge. Ringen markerer at den er aktiv.
const HUFF_ROLE_COL = { x: VCOL7.x, y: VCOL7.y, z: VCOL7.z };

// Bladene står i fast rekkefølge (F | C D | A B E), slik at posisjonene er de samme i alle steg.
// Hver node sentreres over bladene i sitt eget undertre. Høyden er én over det høyeste barnet, så treet bygges nedenfra.
const HUFF_LEAF_SLOT = { C: 0, A: 1, B: 2, D: 3 };
export const HT = {};
HUFF_LETTERS.forEach((l, i) => { HT[l] = { f: HUFF_FREQ[i], kids: null, slot: HUFF_LEAF_SLOT[l], lo: HUFF_LEAF_SLOT[l], hi: HUFF_LEAF_SLOT[l], row: 0 }; });
const htF = id => HT[id].f;

// Kjører algoritmen én gang og husker køen før og etter hvert steg. Navnet på en node er bokstavene i den, sortert.
export function huffMerges() {
  let Q = HUFF_LETTERS.slice();
  const merges = [];
  for (let i = 1; i <= HUFF_LETTERS.length - 1; i++) {
    Q.sort((a, b) => htF(a) - htF(b));
    const qBefore = Q.slice();
    const x = Q[0], y = Q[1];
    Q = Q.slice(2);
    const qMid = Q.slice();
    const z = [...(x + y)].sort().join("");
    const f = htF(x) + htF(y);
    const lo = Math.min(HT[x].lo, HT[y].lo), hi = Math.max(HT[x].hi, HT[y].hi);
    HT[z] = { f, kids: [x, y], lo, hi, slot: (lo + hi) / 2, row: Math.max(HT[x].row, HT[y].row) + 1 };
    Q.push(z);
    Q.sort((a, b) => htF(a) - htF(b));
    merges.push({ i, x, y, z, f, qBefore, qMid, qAfter: Q.slice() });
  }
  return merges;
}
export const HUFF_MERGES = huffMerges();
export const HUFF_ROOT = HUFF_MERGES[HUFF_MERGES.length - 1].z;

// Finner veien fra roten til et tegn, og bitene (venstre = 0, høyre = 1).
export function huffPath(target) {
  const stack = [[HUFF_ROOT, [HUFF_ROOT], ""]];
  while (stack.length) {
    const [id, path, bits] = stack.pop();
    if (id === target) return { path, bits };
    const k = HT[id].kids;
    if (k) {
      stack.push([k[1], path.concat(k[1]), bits + "1"]);
      stack.push([k[0], path.concat(k[0]), bits + "0"]);
    }
  }
  return null;
}

export function huffSteps() {
  const out = [];
  const label = id => id + " = " + htF(id);
  const chips = ids => ids.map(label).join("  ");
  const made = HUFF_LETTERS.slice(); // noder som finnes i treet nå (bladene finnes fra start)
  const snap = o => out.push({
    line: o.line === undefined ? null : o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: "",
    vars: o.vars || [], counters: [["Trær i køen", (o.queue || []).length]],
    made: made.slice(), queue: o.queue || [], hi: o.hi || [], roles: o.roles || {}, zid: o.zid || null,
    formula: o.formula || "", table: o.table || null, path: o.path || null, nxt: []
  });
  const q0 = HUFF_LETTERS.slice().sort((a, b) => htF(a) - htF(b));

  snap({ line: null, banner: "Vi vil gi hvert tegn en kode, slik at teksten blir kortest mulig", what: "Kodelengden til et tegn er dybden i treet. Alle tegnene skal få hver sin kode.", formula: "Bit totalt = Σ (frekvens · kodelengde)", queue: [] });
  snap({ line: "1", banner: `[[vn:n]] = 4: fire tegn, altså fire løvnoder`, what: "Frekvensene: A = 5, B = 9, C = 12, D = 35.", vars: [["n", 4]], queue: [] });
  snap({ line: "2", banner: `${Q_} = C: alle tegn legges i køen`, what: "Køen er sortert etter frekvens. Det minste står først.", vars: [["Q", chips(q0), "v-key"]], queue: q0 });

  for (const m of HUFF_MERGES) {
    const { i, x, y, z, f, qBefore, qMid, qAfter } = m;
    snap({ line: ["3", "4"], banner: `${I_} = ${i}: ny node ${Z_}`, what: `Dette er sammenslåing ${i} av ${HUFF_LETTERS.length - 1}. Vi skal lage en ny node z.`, vars: [["i", i], ["Q", chips(qBefore), "v-key"]], queue: qBefore });
    snap({ line: "5", banner: `${X_} = Extract-Min(${Q_}) = ${label(x)}`, what: `${label(x)} har den minste frekvensen i køen. Den tas ut, og blir x.`, vars: [["x", label(x)], ["Q", chips(qBefore.filter(id => id !== x)), "v-key"]], queue: qBefore.filter(id => id !== x), hi: [x], roles: { [x]: "x" } });
    snap({ line: "6", banner: `${Y_} = Extract-Min(${Q_}) = ${label(y)}`, what: `${label(y)} er nest minst. Den tas ut, og blir y.`, vars: [["x", label(x)], ["y", label(y)], ["Q", chips(qMid), "v-key"]], queue: qMid, hi: [y], roles: { [x]: "x", [y]: "y" } });
    made.push(z);
    snap({ line: ["7", "8"], banner: `${Z_}: ${x} blir venstre barn (0), ${y} høyre barn (1)`, what: `Frekvensen til ${Z_} er ${htF(x)} + ${htF(y)} = ${f}.`, formula: `[[vz:z.freq]] = ${htF(x)} + ${htF(y)} = ${f}`, vars: [["x", label(x)], ["y", label(y)], ["z.freq", f, "v-z"]], queue: qMid, zid: z, roles: { [x]: "x", [y]: "y", [z]: "z" } });
    snap({ line: "9", banner: `Insert(${Q_}, ${Z_}): ${label(z)} settes tilbake i køen`, what: `Køen er nå: ${chips(qAfter)}`, vars: [["Q", chips(qAfter), "v-key"]], queue: qAfter });
  }

  snap({ line: "10", banner: `Return Extract-Min(${Q_}): ${HUFF_ROOT} er roten`, what: "Det er bare ett tre igjen i køen. Roten har frekvens 61, som er summen av alle tegnene.", queue: [HUFF_ROOT], hi: [HUFF_ROOT] });

  for (const L of ["D", "C", "A"]) {
    const { path, bits } = huffPath(L);
    snap({ line: null, banner: `Kode for ${L}: ${bits}`, what: `Gå fra roten ned til ${L}. Venstre kant gir 0, høyre kant gir 1. Koden er bitene du passerer: ${bits.split("").join(" → ")}.`, path, queue: [] });
  }

  const codeRows = HUFF_LETTERS.map(L => { const { bits } = huffPath(L); return { L, bits, f: htF(L) }; });
  snap({ line: null, banner: "Alle kodene", what: "D = 1 er et blad, og alle andre koder starter med 0. Ingen kode er begynnelsen på en annen, så vi kan lese teksten uten skilletegn.", table: { cols: ["Tegn", "Frekvens", "Kode", "Kodelengde"], rows: codeRows.map(r => [r.L, r.f, r.bits, r.bits.length]) } });
  snap({ line: null, banner: "Kostnad: frekvens · kodelengde for hvert tegn", what: "Hvert tegn bidrar med frekvensen ganger antall bit i koden.", formula: "Bit totalt = Σ (frekvens · kodelengde)" });
  snap({ line: null, banner: "Sett inn tallene for hvert tegn", what: "Vi regner ut ett produkt per tegn, og legger dem sammen til slutt.", table: { cols: ["Tegn", "Frekvens", "Kodelengde", "Bit"], rows: codeRows.map(r => [r.L, r.f, r.bits.length, `${r.f} · ${r.bits.length} = ${r.f * r.bits.length}`]) } });
  const total = codeRows.reduce((s, r) => s + r.f * r.bits.length, 0);
  snap({ line: null, banner: `Summen: ${total} bit`, what: "Dette er den minste totale lengden for disse frekvensene.", formula: codeRows.map(r => r.f * r.bits.length).join(" + ") + ` = ${total} bit` });
  return out;
}
export const HUFF_STEPS = huffSteps();

// Figuren: treet, alltid på samme plass. Tegnene står under bladene.
export function HuffFigure({ st }) {
  const W = 480, H = 252, colX = s => 40 + s * 80, rowY = r => 200 - r * 50, R = 21;
  const made = st.made || [];
  const hi = st.hi || [];
  const roles = st.roles || {};
  const path = st.path || null;
  const queue = st.queue || [];
  const onPath = (a, b) => path && path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1;
  const edges = [];
  made.forEach(id => {
    const k = HT[id].kids;
    if (!k) return;
    k.forEach((kid, j) => {
      const x1 = colX(HT[id].slot), y1 = rowY(HT[id].row), x2 = colX(HT[kid].slot), y2 = rowY(HT[kid].row);
      const hot = onPath(id, kid);
      edges.push(
        <g key={id + "-" + kid}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hot ? CL.cur : "var(--fg)"} strokeWidth={hot ? 4 : 2} />
          <text x={(x1 + x2) / 2 + (j === 0 ? -9 : 9)} y={(y1 + y2) / 2 + 4} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: hot ? CL.cur : "var(--fg)" }}>{j}</text>
        </g>
      );
    });
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ height: 240, width: "auto", maxWidth: "100%", display: "block", margin: "0 auto" }} role="img" aria-label="Huffman-treet">
      {edges}
      {made.map(id => {
        const d = HT[id];
        const cx = colX(d.slot), cy = rowY(d.row);
        const active = hi.includes(id), isNew = st.zid === id, inQueue = queue.includes(id);
        const role = roles[id] || null;
        const stroke = active ? CL.cur : isNew ? HUFF_ROLE_COL.z : inQueue ? CL.idle : "var(--fg)";
        const fill = active ? CL.cur + "33" : "var(--surface)";
        const numCol = role ? HUFF_ROLE_COL[role] : "var(--fg)";
        // Trær som er slått sammen, og som ikke er aktive nå, dempes. Det er inaktive elementer.
        const dim = !inQueue && !active && !isNew && !role;
        return (
          <g key={id} opacity={dim ? 0.4 : 1}>
            <circle cx={cx} cy={cy} r={R} fill={fill} stroke={stroke} strokeWidth={active || isNew ? 3 : 2} strokeDasharray={isNew ? "5 4" : undefined} />
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize="17" fontWeight="800" style={{ fill: numCol }}>{d.f}</text>
            {d.kids === null && <text x={cx} y={cy + R + 19} textAnchor="middle" fontSize="18" fontWeight="800" style={{ fill: "var(--fg)" }}>{id}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// Området under figuren: formel, tabell eller køen, alltid med samme høyde.
export function HuffExtra(st) {
  const queue = st.queue || [];
  const hi = st.hi || [];
  return (
    <div>
      {st.formula && <div style={{ textAlign: "center", fontSize: 17, fontWeight: 800, margin: "2px 0 6px" }}>{rt(st.formula)}</div>}
      {st.table && (() => {
        // Tabellen snus til én rad per egenskap og én kolonne per tegn, så den blir lav og bred (kompakt layout).
        const kolonner = ["", ...st.table.rows.map(r => r[0])];
        const rader = st.table.cols.slice(1).map((c, j) => [c, ...st.table.rows.map(r => r[j + 1])]);
        return (
          <div style={{ overflowX: "auto", margin: "0 0 4px" }}>
            <table className="tab" style={{ margin: "0 auto", fontSize: 13 }}>
              <thead><tr>{kolonner.map((c, k) => <th key={k}>{c}</th>)}</tr></thead>
              <tbody>{rader.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ fontWeight: j === 0 ? 800 : 400, padding: "1px 6px" }}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      })()}
      {!st.table && queue.length > 0 && (
        <div>
          <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 700, marginBottom: 4 }}>Prioritetskø Q (minst frekvens først)</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {queue.map(id => (
              <span key={"q" + id} style={{ border: "2px solid " + (hi.includes(id) ? CL.cur : CL.idle), borderRadius: 10, padding: "2px 8px", fontWeight: 800, background: hi.includes(id) ? CL.cur + "33" : "transparent" }}>{id} = {htF(id)}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SimHuffman() {
  return (
    <F7Player title="Huffman: slå sammen de to minste trærne (CLRS 15.3)" steps={HUFF_STEPS} codeLines={HUFF_CODE} pseudoPal={HUFF_PAL}
      varDefs={HUFF_VARS}
      intro={"Huffman bygger treet nedenfra: vi slår sammen de to minste trærne. Sjeldne tegn havner dypt, og får lange koder."}
      render={st => <HuffFigure st={st} />} extra={HuffExtra} figH={240} extraH={170} explH={90} />
  );
}
