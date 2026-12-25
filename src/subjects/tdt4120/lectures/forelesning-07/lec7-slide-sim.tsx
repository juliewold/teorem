// ---------- Forelesning 7: simuleringer med pseudokoden fra lysarkene ----------
// GREEDY-ACTIVITY-SELECTOR: lysark trykt 138–145 (PDF 100–107). Pseudokoden er gjengitt linje for linje.
//   Figuren følger lysark 98 (aktivitetene som bokser på en felles tidslinje). Data er som lysark 98 (CLRS 15.1).
// HUFFMAN: lysark trykt 214–225 (PDF 123–134). Frekvensene A=5, B=9, C=12, D=35 er fra lysark 225.
//   Treet tegnes med sirkelnoder og tegn under bladene, slik lysarkene gjør (s. 225). Eksemplet er forenklet til fire tegn
//   (A = 5, B = 9, C = 12, D = 35), slik at hele algoritmen og treet får plass på skjermen. Eksamenskortene bruker sine egne tall.
//
// Fargene er rollene i lec7-farger.tsx (chip7). Samme rolle har samme farge i figur, pseudokode, variabelpanel og gul boks.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim7, type Step7 } from "./lec7-felles";
import { lt, txt7 } from "./lec7-farger";

// ---- GREEDY-ACTIVITY-SELECTOR ----
const ACT_NAMES = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11"];
const ACT_S = [1, 3, 0, 5, 3, 5, 6, 8, 8, 2, 12];
const ACT_F = [4, 5, 6, 7, 9, 9, 10, 11, 12, 14, 16];
export const ACT_CODE: CodeLine[] = [
  { hdr: true, t: "Greedy-Activity-Selector(s, f, n)" },
  { n: "1", ln: 1, t: "A = {a1}", m: "Det lønner seg alltid å ta med første element. a1 slutter tidligst." },
  { n: "2", ln: 2, t: "k = 1", m: "k er indeksen til den siste valgte aktiviteten." },
  { n: "3", ln: 3, t: "for m = 2 to n", m: "Gå gjennom de andre aktivitetene (sortert etter sluttid)." },
  { n: "4", ln: 4, t: "  if s[m] ≥ f[k]", m: "Starter aₘ etter at aₖ er ferdig? Da overlapper de ikke." },
  { n: "5", ln: 5, t: "    A = A ∪ {a_m}", m: "Vi fant et lovlig intervall, og legger det til i løsningen." },
  { n: "6", ln: 6, t: "    k = m", m: "aₘ er nå det som slutter sist av de valgte." },
  { n: "7", ln: 7, t: "return A", m: "Den grådige løsningen er ferdig." }
];
const ACT_DESC = {
  "A": "valgte aktiviteter så langt",
  "k": "siste valgte aktivitet",
  "m": "aktiviteten vi vurderer nå",
  "s[m]": "starttiden til aₘ",
  "f[k]": "sluttiden til aₖ (siste valgte)"
};

const navnene = (list: readonly number[]) => list.map(i => ACT_NAMES[i]).join(", ");

/** sel er valgt, rej er forkastet, kT er f[k], og band er tiden der aktiviteten overlapper den siste valgte. */
type ActView = { sel: number[]; rej: number[]; cur: number | null; kT: number | null; band?: readonly [fra: number, til: number]; done: boolean };
type ActSteg = Step7 & { view: ActView };
function actSteps() {
  const n = ACT_NAMES.length, out: ActSteg[] = [];
  const sel: number[] = [], rej: number[] = [];
  let k = 0, cur: number | null = null, cmp = 0;
  const snap = ({ band, ...o }: Partial<Step7> & Pick<Step7, "banner" | "what"> & Pick<ActView, "band">) => {
    out.push({
      line: null, vars: [], ...o, counters: [["Sammenligninger", cmp]],
      view: { sel: sel.slice(), rej: rej.slice(), cur, kT: sel.length ? ACT_F[k] : null, band, done: !!o.final }
    });
  };
  snap({ banner: "Elleve aktiviteter, sortert etter sluttid", what: "Sluttidene står i rekkefølge. Ingen er valgt ennå." });
  sel.push(0);
  snap({ line: "1", banner: "[[A:A = {a1}]]: [[A:a1]] slutter tidligst", what: "[[A:a1]] tas med først. Den etterlater mest tid til de andre.", vars: [["A", navnene(sel), "A"]] });
  snap({ line: "2", banner: "{{pk:1}}: siste valgte er [[k:a1]], som slutter kl. {{f:4}}", what: "Vi ser nå bare på aktiviteter som starter etter {{f:4}}.", vars: [["k", 1], ["f[k]", ACT_F[0], "f"]] });
  for (let m = 1; m < n; m++) {
    cur = m; cmp++;
    const ok = ACT_S[m] >= ACT_F[k];
    const cond = `{{s:${ACT_S[m]}}} ≥ {{f:${ACT_F[k]}}}: ${ok ? "[[ok:Ja]]" : "[[bad:Nei]]"}`;
    const vars: Step7["vars"] = [["m", m + 1], ["s[m]", ACT_S[m], "s"], ["f[k]", ACT_F[k], "f"]];
    if (ok) {
      snap({ line: ["3", "4"], banner: `Aktivitet {{pm:${m + 1}}} starter kl. {{s:${ACT_S[m]}}}`, cond, what: `[[m:a${m + 1}]] starter etter at [[k:a${k + 1}]] er ferdig, så den overlapper ikke.`, nxt: [{ n: "5", c: "ja", tag: "sant: ta med" }], vars });
      sel.push(m);
      snap({ line: "5", banner: `Legg til [[m:a${m + 1}]]: [[A:A = {${navnene(sel)}}]]`, what: "Intervallet passer, så det er med i løsningen.", vars: [["A", navnene(sel), "A"]] });
      k = m;
      snap({ line: "6", banner: `Ny {{pk:${m + 1}}}: [[k:a${m + 1}]] slutter kl. {{f:${ACT_F[m]}}}`, what: `Vi ser nå på aktiviteter som starter etter {{f:${ACT_F[m]}}}.`, vars: [["k", m + 1], ["f[k]", ACT_F[m], "f"]] });
    } else {
      rej.push(m);
      snap({ line: ["3", "4"], banner: `Aktivitet {{pm:${m + 1}}} starter kl. {{s:${ACT_S[m]}}}`, cond, what: `[[m:a${m + 1}]] overlapper [[A:det vi har valgt]], og hoppes over.`, nxt: [{ n: "3", c: "nei", tag: "usant: neste m" }], vars, band: [ACT_S[m], ACT_F[k]] });
    }
    cur = null;
  }
  snap({ final: true, line: "7", banner: `[[A:A = {${navnene(sel)}}]]: [[ok:${sel.length} aktiviteter]]`, what: "Ingen av dem overlapper.", vars: [["A", navnene(sel), "ok"]] });
  return out;
}
const ACT_STEPS = actSteps();

// Tidslinjen: hver aktivitet er en bar. Valgte er grønnturkis (A), og grønne når algoritmen er ferdig.
// Aktiviteten vi vurderer er gull (m), forkastede er stiplet og grå, og f[k] er den lilla streken.
const rowH = 26;
const TOP = 18; // plass over radene til etiketten for f[k]
const TIMELINE_H = ACT_NAMES.length * rowH + 22 + TOP;
function ActTimeline({ view }: { view: ActView }) {
  const labW = 40, maxT = 17;
  const pct = (t: number) => (t / maxT) * 100;
  // Farger som CSS-variabler (lec7.css): samme roller som før, men mørke, nøytrale bakgrunner i mørk modus.
  const tint = (role: string) => `color-mix(in srgb, var(--t7-${role}) 26%, var(--surface))`;
  return (
    <div style={{ position: "relative", height: TIMELINE_H, boxSizing: "border-box", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", overflow: "hidden" }}>
      {ACT_NAMES.map((nm, i) => (
        <div key={"l" + i} style={{ position: "absolute", left: 6, top: TOP + i * rowH + 5, fontWeight: 600, fontSize: 13 }}>{nm}</div>
      ))}
      <div style={{ position: "absolute", left: labW, right: 8, top: TOP, bottom: 20 }}>
        {view.band && <div data-chip="dim" style={{ position: "absolute", left: pct(view.band[0]) + "%", width: pct(view.band[1] - view.band[0]) + "%", top: 0, bottom: 0, background: "var(--tl-band)", borderLeft: "2px dotted var(--n7-border)", borderRight: "2px dotted var(--n7-border)" }} />}
        {view.kT !== null && <div data-chip="f" style={{ position: "absolute", left: pct(view.kT) + "%", top: -19, transform: "translateX(-50%)", fontSize: 13, fontWeight: 600, color: "var(--t7-f)", background: "var(--surface)", border: "1.5px solid var(--t7-f)", borderRadius: 6, padding: "0 4px", lineHeight: "16px", whiteSpace: "nowrap" }}>f[k] = {view.kT}</div>}
        {view.kT !== null && <div data-chip="f" style={{ position: "absolute", left: pct(view.kT) + "%", top: 0, bottom: 0, borderLeft: "2.5px solid var(--t7-f)" }} />}
        {ACT_NAMES.map((_, i) => {
          const selected = view.sel.includes(i), rejected = view.rej.includes(i) && view.cur !== i, current = view.cur === i;
          const role = rejected ? "dim" : current ? "m" : selected ? (view.done ? "ok" : "A") : "t";
          const style = rejected || role === "t"
            ? { background: "var(--n7-bg)", border: "2px " + (rejected ? "dashed" : "solid") + " var(--n7-border)", color: "var(--n7-text)" }
            // Teksten er rollens farge blandet med skriftfargen, så den har god kontrast i begge moduser.
            : { background: tint(role), border: "2px solid var(--t7-" + role + ")", color: `color-mix(in srgb, var(--t7-${role}) 60%, var(--fg))` };
          return (
            <div key={"b" + i} data-chip={role} style={{ position: "absolute", top: i * rowH + 3, left: pct(ACT_S[i]) + "%", width: pct(ACT_F[i] - ACT_S[i]) + "%", height: 20, boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...style }}>
              <span style={{ fontSize: 11, lineHeight: 1, fontWeight: 600, paddingLeft: 4 }}>{ACT_S[i]}–{ACT_F[i]}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: labW, right: 8, bottom: 2, height: 16 }}>
        {[0, 2, 4, 6, 8, 10, 12, 14, 16].map(t => (
          <div key={"t" + t} style={{ position: "absolute", left: pct(t) + "%", transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

export function SimActivitySelector() {
  return (
    <Sim7 title="Greedy-Activity-Selector: elleve aktiviteter (CLRS 15.1)" steps={ACT_STEPS} code={ACT_CODE} codeTitle="Greedy-Activity-Selector"
      desc={ACT_DESC}
      intro={"Vi vil velge flest mulig aktiviteter som ikke overlapper. Aktivitetene er sortert etter sluttid. Den lilla streken viser sluttiden til siste valgte aktivitet (f[k])."}
      renderFigure={st => <ActTimeline view={st.view} />} figH={TIMELINE_H} />
  );
}

// ---- HUFFMAN (lysark trykt 214–225) ----
const HUFF_LETTERS = ["A", "B", "C", "D"];
const HUFF_FREQ = [5, 9, 12, 35];
export const HUFF_CODE: CodeLine[] = [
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
const HUFF_DESC = {
  "n": "antall tegn",
  "i": "nummer på sammenslåingen",
  "Q": "køen: trærne som ikke er tatt ut ennå",
  "x": "tatt ut: minste tre (venstre barn)",
  "y": "tatt ut: nest minste tre (høyre barn)",
  "z": "ny node som slår sammen x og y",
  "z.freq": "frekvensen til z: x.freq + y.freq"
};

// Bladene står i fast rekkefølge (C A B D), slik at posisjonene er de samme i alle steg.
// Hver node sentreres over bladene i sitt eget undertre. Høyden er én over det høyeste barnet, så treet bygges nedenfra.
const HUFF_LEAF_SLOT: Record<string, number> = { C: 0, A: 1, B: 2, D: 3 };
/** En node i treet: frekvensen, barna, plassen (slot) og høyden (row). lo og hi er bladene lengst til venstre og høyre. */
type HuffNode = { f: number; kids: readonly [venstre: string, hoyre: string] | null; slot: number; lo: number; hi: number; row: number };
export const HT: Record<string, HuffNode> = {};
HUFF_LETTERS.forEach((l, i) => { HT[l] = { f: HUFF_FREQ[i], kids: null, slot: HUFF_LEAF_SLOT[l], lo: HUFF_LEAF_SLOT[l], hi: HUFF_LEAF_SLOT[l], row: 0 }; });
const htF = (id: string) => HT[id].f;

// Kjører algoritmen én gang og husker køen før og etter hvert steg. Navnet på en node er bokstavene i den, sortert.
type Merge = { i: number; x: string; y: string; z: string; f: number; qBefore: string[]; qMid: string[]; qAfter: string[] };
function huffMerges() {
  let Q = HUFF_LETTERS.slice();
  const merges: Merge[] = [];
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
const HUFF_MERGES = huffMerges();
export const HUFF_ROOT = HUFF_MERGES[HUFF_MERGES.length - 1].z;

// Finner veien fra roten til et tegn, og bitene (venstre = 0, høyre = 1).
export function huffPath(target: string, id = HUFF_ROOT, path = [HUFF_ROOT], bits = ""): { path: string[]; bits: string } {
  const kids = HT[id].kids;
  if (id === target || !kids) return { path, bits };
  // Navnet på en node er bokstavene i den, så målet ligger under barnet som har den første bokstaven i målet.
  const j = kids[0].includes(target[0]) ? 0 : 1;
  return huffPath(target, kids[j], [...path, kids[j]], bits + j);
}

const koe = (ids: readonly string[]) => ids.map(id => `${id} = ${htF(id)}`).join("   ");

/** made er nodene som finnes, queue er køen, hi er noder med tykk kant, og roles er rollen (fargen) til en node. */
type HuffSteg = Step7 & {
  made: string[]; queue: string[]; hi: string[]; roles: Record<string, string | undefined>; codes: boolean;
  formula?: string; table?: { cols: string[]; rows: (string | number)[][] }; path?: string[];
};
function huffSteps() {
  const out: HuffSteg[] = [];
  const label = (id: string) => id + " = " + htF(id);
  const made = HUFF_LETTERS.slice(); // bladene finnes i treet fra start
  let visKoder = false; // kodene under bladene vises når treet er ferdig bygget
  const snap = ({ queue = [], ...o }: Partial<HuffSteg> & Pick<Step7, "banner" | "what">) => out.push({
    line: null, vars: [], hi: [], roles: {}, ...o,
    queue, counters: [["Trær i køen", queue.length]], made: made.slice(), codes: visKoder
  });
  const q0 = HUFF_LETTERS.slice().sort((a, b) => htF(a) - htF(b));

  snap({ banner: "Vi vil gi hvert tegn en kode, så teksten blir kortest mulig", what: "Kodelengden er dybden i treet. Sjeldne tegn skal stå dypt.", formula: "Bit totalt = Σ (frekvens · kodelengde)" });
  snap({ line: "1", banner: "Antall tegn: {{n:4}}", what: "Frekvensene: {{tegn:A = 5}} {{tegn:B = 9}} {{tegn:C = 12}} {{tegn:D = 35}}", vars: [["n", 4]] });
  snap({ line: "2", banner: "[[Q:Q]]: alle tegnene, sortert på frekvens", what: "Minst frekvens står først.", vars: [["Q", koe(q0), "Q"]], queue: q0 });

  for (const m of HUFF_MERGES) {
    const { i, x, y, z, f, qBefore, qMid, qAfter } = m;
    snap({ line: ["3", "4"], banner: `Sammenslåing {{pi:${i}}}: ny node [[z:z]]`, what: "Vi tar de to minste trærne ut av køen.", vars: [["i", i], ["Q", koe(qBefore), "Q"]], queue: qBefore });
    snap({ line: "5", banner: `[[x:x]] = Extract-Min([[Q:Q]]) = {{x:${label(x)}}}`, what: "Minst frekvens. Den blir venstre barn.", vars: [["x", label(x), "x"], ["Q", koe(qBefore.filter(id => id !== x)), "Q"]], queue: qBefore.filter(id => id !== x), hi: [x], roles: { [x]: "x" } });
    snap({ line: "6", banner: `[[y:y]] = Extract-Min([[Q:Q]]) = {{y:${label(y)}}}`, what: "Nest minst. Den blir høyre barn.", vars: [["x", label(x), "x"], ["y", label(y), "y"], ["Q", koe(qMid), "Q"]], queue: qMid, hi: [y], roles: { [x]: "x", [y]: "y" } });
    made.push(z);
    snap({ line: ["7", "8"], banner: `Ny node [[z:z]] får barna {{x:${x}}} (venstre) og {{y:${y}}} (høyre)`, what: `[[z:z.freq]] = {{x:${htF(x)}}} + {{y:${htF(y)}}} = {{z:${f}}}`, vars: [["x", label(x), "x"], ["y", label(y), "y"], ["z.freq", f, "z"]], queue: qMid, roles: { [x]: "x", [y]: "y", [z]: "z" } });
    snap({ line: "9", banner: `Sett {{z:${label(z)}}} tilbake i køen`, what: `Køen: ${qAfter.map(id => `{{${id === z ? "z" : "Q"}:${label(id)}}}`).join(" ")}`, vars: [["Q", koe(qAfter), "Q"]], queue: qAfter, roles: { [z]: "z" } });
  }

  visKoder = true;
  snap({ line: "10", banner: `Det er ett tre igjen: roten har frekvens [[ok:${htF(HUFF_ROOT)}]]`, what: "Summen av frekvensene til alle tegnene.", queue: [HUFF_ROOT], hi: [HUFF_ROOT], roles: { [HUFF_ROOT]: "ok" } });

  for (const L of ["D", "C", "A", "B"]) {
    const { path, bits } = huffPath(L);
    snap({ banner: `Kode for [[tegn:${L}]]: [[C:${bits}]]`, what: `Gå fra roten til [[tegn:${L}]]: {{C:0}} er venstre, {{C:1}} er høyre.`, path });
  }

  const codeRows = HUFF_LETTERS.map(L => { const { bits } = huffPath(L); return { L, bits, f: htF(L) }; });
  snap({ banner: "Alle kodene", what: "Ingen kode er begynnelsen på en annen.", table: { cols: ["Tegn", "Frekvens", "Kode", "Kodelengde"], rows: codeRows.map(r => [r.L, r.f, r.bits, r.bits.length]) } });
  snap({ banner: "Kostnad: frekvens · kodelengde for hvert tegn", what: "Hvert tegn bidrar med frekvensen ganger antall bit i koden.", formula: "Bit totalt = Σ (frekvens · kodelengde)" });
  snap({ banner: "Sett inn tallene for hvert tegn", what: "Ett produkt per tegn, så legger vi dem sammen.", table: { cols: ["Tegn", "Frekvens", "Kodelengde", "Bit"], rows: codeRows.map(r => [r.L, r.f, r.bits.length, `${r.f} · ${r.bits.length} = ${r.f * r.bits.length}`]) } });
  const total = codeRows.reduce((s, r) => s + r.f * r.bits.length, 0);
  snap({ final: true, banner: `Summen er [[ok:${total} bit]]`, what: "Med fast lengde (2 bit per tegn) hadde vi brukt {{t:122}} bit.", formula: codeRows.map(r => r.f * r.bits.length).join(" + ") + ` = [[ok:${total}]]`, hi: [HUFF_ROOT], roles: { [HUFF_ROOT]: "ok" } });
  return out;
}
const HUFF_STEPS = huffSteps();

// Figuren: treet, alltid på samme plass. Tegnene står under bladene. Rolle styrer farge (chip7), og en kant på banen er himmelblå (bit).
// Rollefarger i tre og kø: en mørk tone i mørk modus og en lys i lys modus, med lesbar tekst (lec7.css).
const rolleBakgrunn = (r: string) => `color-mix(in srgb, var(--t7-${r}) 12%, var(--surface))`;
const rolleTekst = (r: string) => `color-mix(in srgb, var(--t7-${r}) 60%, var(--fg))`;

function HuffFigure({ st }: { st: HuffSteg }) {
  const W = 436, H = 270, colX = (s: number) => 60 + s * 105, rowY = (r: number) => 196 - r * 50, R = 22;
  const { made, hi, roles, queue, path = [] } = st;
  const edges: ReactNode[] = [];
  made.forEach(id => {
    const k = HT[id].kids;
    if (!k) return;
    k.forEach((kid, j) => {
      const x1 = colX(HT[id].slot), y1 = rowY(HT[id].row), x2 = colX(HT[kid].slot), y2 = rowY(HT[kid].row);
      const lit = path.includes(id) && path.includes(kid);
      edges.push(
        <g key={id + "-" + kid}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: lit ? "var(--t7-C)" : "var(--fg)" }} strokeWidth={lit ? 4 : 2} />
          <text x={(x1 + x2) / 2 + (j === 0 ? -10 : 10)} y={(y1 + y2) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: lit ? "var(--t7-C)" : "var(--fg)" }}>{j}</text>
        </g>
      );
    });
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ display: "block", margin: "0 auto", width: "100%", maxWidth: W, height: "auto", overflow: "visible" }} role="img" aria-label="Huffman-treet">
      {edges}
      {made.map(id => {
        const d = HT[id];
        const cx = colX(d.slot), cy = rowY(d.row);
        const active = hi.includes(id);
        const role = roles[id] ?? (queue.includes(id) ? "Q" : undefined);
        // Trær som er slått sammen, og som ikke er i køen eller aktive nå, dempes. Bladene er alltid synlige.
        const dim = !st.final && d.kids !== null && !role && !active;
        // Nøytrale noder er mørke i mørk modus. Rollene x, y og z står over noden, så de to minste og sammenslåingen er tydelige.
        const stroke = role ? `var(--t7-${role})` : "var(--n7-border)";
        const fill = role ? rolleBakgrunn(role) : "var(--n7-bg)";
        const numCol = role ? rolleTekst(role) : "var(--n7-text)";
        const navn = role && ["x", "y", "z"].includes(role) ? role : null;
        const kode = st.codes && d.kids === null ? huffPath(id).bits : null;
        return (
          <g key={id} opacity={dim ? 0.4 : 1}>
            {navn && <text data-chip={role} x={cx} y={cy - R - 7} textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: `var(--t7-${role})` }}>{navn}</text>}
            <circle data-chip={role || "t"} cx={cx} cy={cy} r={R} style={{ fill, stroke }} strokeWidth={active ? 4 : 2.5} />
            <text data-chip={role || "t"} x={cx} y={cy + 6} textAnchor="middle" fontSize="17" fontWeight="600" style={{ fill: numCol }}>{d.f}</text>
            {d.kids === null && <text data-chip="tegn" x={cx} y={cy + R + 20} textAnchor="middle" fontSize="18" fontWeight="600" style={{ fill: txt7("tegn") }}>{id}</text>}
            {kode && <text data-chip="C" x={cx} y={cy + R + 42} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: "var(--t7-C)" }}>{kode}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// Området under figuren: formel, tabell eller køen. Høyden er reservert, så den ikke hopper mellom stegene.
function HuffExtra(st: HuffSteg) {
  const { queue, roles, table } = st;
  return (
    <div>
      {st.formula && <div style={{ textAlign: "center", fontSize: 17, fontWeight: 600, margin: "2px 0 6px" }}>{lt(st.formula, true)}</div>}
      {table && (() => {
        // Tabellen snus til én rad per egenskap og én kolonne per tegn, så den blir lav og bred (kompakt layout).
        const kolonner = ["", ...table.rows.map(r => r[0])];
        const rader = table.cols.slice(1).map((c, j) => [c, ...table.rows.map(r => r[j + 1])]);
        return (
          <div style={{ overflowX: "auto", margin: "0 0 4px" }}>
            <table className="tab" style={{ margin: "0 auto", fontSize: 13 }}>
              <thead><tr>{kolonner.map((c, k) => <th key={k}>{c}</th>)}</tr></thead>
              <tbody>{rader.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ fontWeight: j === 0 ? 600 : 400, padding: "1px 6px" }}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      })()}
      {!table && queue.length > 0 && (
        <div>
          <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600, marginBottom: 4 }}>Prioritetskø Q (minst frekvens først)</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {queue.map(id => {
              const role = roles[id] || "Q";
              return (
                <span key={"q" + id} data-chip={role} style={{ border: "2px solid var(--t7-" + role + ")", background: rolleBakgrunn(role), color: rolleTekst(role), borderRadius: 10, padding: "2px 8px", fontWeight: 600 }}>{id} = {htF(id)}</span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function SimHuffman() {
  return (
    <Sim7 title="Huffman: slå sammen de to minste trærne (CLRS 15.3)" steps={HUFF_STEPS} code={HUFF_CODE} codeTitle="Huffman"
      desc={HUFF_DESC}
      intro={"Huffman bygger treet nedenfra: vi slår sammen de to minste trærne. Sjeldne tegn havner dypt, og får lange koder."}
      renderFigure={st => <HuffFigure st={st} />} extra={HuffExtra} figH={270} />
  );
}
