// Migrert fra TDT4120-artifacten (47-lec14.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { SRC_23A, SRC_23D } from "../eksamen/lec1-eksamenskort";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { SimCircuit, SimHamCycle, SimSubsetSum, SimVertexCover } from "../forelesning-12/sim-ekstra";

// ---------- Forelesning 14: NP-komplette problemer (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.4–34.5 og læringsmål N1–N6 i pensumheftet. Forelesning 13 (klasser, reduksjon, CIRCUIT-SAT) er i p4p-13.jsx og lenkes til, ikke gjentas.
// Lysark forelesn14.pdf: CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE og VERTEX-COVER. Øving 13 og CLRS gir resten; reduksjonen VERTEX-COVER → HAM-CYCLE er fra Har-Peled, Ch. 3.1 (UIUC).
// Eksamenskortene er ekte oppgaver fra eksamensbanken, med fasit fra løsningsforslagene.

// Eksamenskort for forelesning 14. Oppgavetekst og fasit er fra løsningsforslagene (Drive). Svaralternativene er laget for kortet.
export const EXAM_CARDS_PART_12 = [
  {
    id: "e23d-9a", lecture: 14, theme: 7, year: 2023, term: "12. desember 2023", oppg: 9,
    title: "Spilleliste: vis at problemet er vanskelig", source: SRC_23D,
    text: [
      "Du skal lage en spilleliste som er nøyaktig t sekunder lang. Du har n sanger å velge mellom. Du kan anta at alle sangene varer et helt antall sekunder.",
      "Hvordan kan du vise at dette er et vanskelig problem? (Oppgave a.)"
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Fasit er fra løsningsforslaget: reduksjon fra SUBSET-SUM, der heltallene blir sekunder.",
    ownOptions: true,
    options: [
      { t: "Reduser fra SUBSET-SUM: sangenes lengder er tallene, og t er målsummen. Det finnes en spilleliste hvis og bare hvis det finnes en delmengde med sum t.", ok: true },
      { t: "Reduser spillelisteproblemet til SUBSET-SUM. Da vet vi at det er NP-komplett.", ok: false },
      { t: "Det er lett, fordi vi kan prøve alle sangene i polynomisk tid.", ok: false },
      { t: "Det er lett, fordi grådig velger den lengste sangen som ikke overskrider t.", ok: false }
    ],
    steps: [
      "Vi kjenner SUBSET-SUM som NP-komplett. Spørsmålet er om vi kan bruke det som kjent vanskelig problem.",
      "Sett lengdene $\\ell_i = a_i$ og $t = t$. En spilleliste med lengde nøyaktig $t$ er akkurat en delmengde med sum $t$.",
      "Reduksjonen er polynomisk, siden vi bare bruker tallene som de er. Derfor er spillelisteproblemet NP-hardt.",
      "Riktig retning: vi reduserer fra SUBSET-SUM til spillelisteproblemet. Retningen gjør at beviset holder."
    ],
    thinking: ["Hvilket kjent problem har samme struktur som spillelisten?"],
    traps: [
      { t: "Reduser til SUBSET-SUM", why: "Det er feil retning. Vi må redusere fra det kjente vanskelige problemet til vårt problem." },
      { t: "Grådig", why: "Grådig fungerer ikke for delsumproblemet, og det viser ikke vanskelighet." }
    ],
    answer: "[[green:Reduser fra SUBSET-SUM: lengdene blir tallene, og t blir målsummen. Dermed er spillelisteproblemet NP-hardt.]]"
  },
  {
    id: "e23a-8", lecture: 14, theme: 6, year: 2023, term: "10. august 2023", oppg: 8,
    title: "Lurvik og Smartnes om togruten", source: SRC_23A,
    text: [
      "Lurvik og Smartnes skal på togferie. Det går direktetog mellom mange av byene de skal besøke, og Lurvik vil finne en rute som går innom hver by nøyaktig én gang, om mulig. Smartnes mener det er urealistisk. Hva mener du?"
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det er realistisk, fordi en grådig rute alltid finner en slik rute.", ok: false },
      { t: "Det er urealistisk. Å finne en slik rute er HAM-CYCLE, som er NP-komplett. Vi kjenner ingen polynomisk algoritme, og en slik ville gitt P = NP.", ok: true },
      { t: "Det er urealistisk, fordi grafen alltid er for stor til at Dijkstra kan kjøres.", ok: false },
      { t: "Det er realistisk, siden problemet kan løses med en enkel DFS.", ok: false }
    ],
    steps: [
      "Ruten som besøker hver by nøyaktig én gang, og kommer tilbake, er en Hamilton-sykel. Problemet heter HAM-CYCLE.",
      "HAM-CYCLE er NP-komplett. Det finnes ingen kjent polynomisk algoritme for det.",
      "En polynomisk algoritme for HAM-CYCLE ville gitt polynomisk algoritme for alle problemer i NP, altså P = NP. Det er ikke bevist, men mange tror det ikke stemmer.",
      "Derfor er Smartnes mest rett. Svaret må nevne HAM-CYCLE eller NP-kompletthet for full uttelling."
    ],
    thinking: ["Hvilket problem beskriver ruten? Er det en sti eller en sykel?"],
    traps: [
      { t: "Grådig", why: "En grådig regel finner ikke alltid en hamiltonsykel. Det finnes ikke en enkel grådig regel som alltid virker." },
      { t: "DFS", why: "DFS finner en traversering, ikke en rute som besøker hver node nøyaktig én gang og lukker sykelen." }
    ],
    answer: "[[green:Smartnes har rett. Å avgjøre om det finnes en Hamilton-sykel er NP-komplett, så vi kjenner ingen effektiv algoritme.]]"
  },
  {
    id: "e23a-20", lecture: 14, theme: 5, year: 2023, term: "10. august 2023", oppg: 20,
    title: "Minst nodedekke med en beslutningsprosedyre", source: SRC_23A,
    text: [
      "Anta at du har en prosedyre A som avgjør beslutningsproblemet VERTEX-COVER i konstant tid. Beskriv hvordan du kan bruke A til å finne et minst mulig nodedekke. Du skal finne selve nodedekket, ikke bare størrelsen."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Finn størrelsen k med binærsøk på 1 … |V|. Fjern så en node v og spør A om resten har et nodedekke med k − 1 noder. Hvis ja, fjern v permanent. Hvis nei, behold v. Gjenta.", ok: true },
      { t: "Sjekk alle nodene én gang. Hvis en node dekker flere kanter enn en annen, ta den med.", ok: false },
      { t: "Kjør A på hele grafen med k = 1, 2, 3, … og ta med alle nodene som A sier ja til.", ok: false },
      { t: "Finn en maksimal klikk i komplementgrafen. Da er komplementet av klikken et minst mulig nodedekke.", ok: false }
    ],
    steps: [
      "A svarer bare ja eller nei. Først må vi finne den minste størrelsen k. Binærsøk på 1 … |V| gjør det med få kall til A.",
      "Fjern en node v og de tilstøtende kantene. Spør A om resten har et nodedekke med k − 1 noder.",
      "Hvis ja, må v være med i det minste dekket, så vi tar den med. Hvis nei, kan v ikke være med, og vi forkaster den.",
      "Når alle nodene er sjekket, er mengden av de tatt med noder et minst mulig nodedekke."
    ],
    thinking: ["Hva spør vi A om etter at vi har fjernet v?"],
    traps: [
      { t: "Grådig dekning", why: "Den nodene som dekker flest kanter, gir ikke alltid et minst mulig dekke. Vi må få ja/nei fra A." },
      { t: "Alle k", why: "Å kjøre A med alle k gir bare størrelsen, ikke et dekke." }
    ],
    answer: "[[green:Binærsøk på størrelsen k, og for hver node: fjern den og spør om resten har et dekke med k − 1 noder. Behold noden bare hvis svaret er nei.]]"
  }
];

// Tabellen for NP-problemene (kompakt, brukes i tema 1 og 9).
export function N14Table({ head, rows }) {
  return (
    <div className="n14" style={{ margin: "8px 0" }}>
      <style>{".n14 table.tab{display:table;overflow:visible;width:100%}.n14 table.tab th,.n14 table.tab td{white-space:normal;word-break:break-word;font-size:13px;padding:4px 6px}"}</style>
      <table className="tab" style={{ display: "table", width: "100%" }}>
        <thead><tr>{head.map((h, i) => <th key={i}>{rt(h)}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{rt(c)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

// Legend med faste farger for hele forelesningen: instans, sertifikat, reduksjon, kjent problem og nytt problem.
export function N14Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[blue:$x$]] instans · [[sky:$c$]] sertifikat · [[brown:$f$]] reduksjon · [[teal:$A$]] kjent NPC · [[pink:$B$]] nytt problem · [[purple:NPH]] bare NP-hard")}
    </p>
  );
}

// Enkel stegvis visualisering: knapper for forrige og neste steg. Hele figuren og teksten vises samtidig for hvert steg.
export function N14Stepper({ steps, render, label }) {
  const [i, setI] = React.useState(0);
  const n = steps.length;
  const btn = { padding: "6px 12px", borderRadius: 8, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--fg)", fontWeight: 700, cursor: "pointer" };
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12, margin: "10px 0", background: "var(--surface)" }}>
      <div className="small muted">{label + " · steg " + (i + 1) + " av " + n}</div>
      <div style={{ margin: "6px 0" }}>{render(i)}</div>
      <p style={{ margin: "6px 0", minHeight: 40 }}>{rt(steps[i])}</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button style={btn} disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}>← Forrige</button>
        <button style={btn} disabled={i === n - 1} onClick={() => setI(Math.min(n - 1, i + 1))}>Neste →</button>
        <button style={btn} onClick={() => setI(0)}>Start på nytt</button>
      </div>
    </div>
  );
}

// Graf-figur med faste posisjoner. hi: node → farge. he: kant "a|b" → farge. lab: node → tekst.
export function N14Graph({ nodes, edges, hi, he, lab, w, h, ew }) {
  const H = hi || {}, E = he || {}, L = lab || {};
  const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  return (
    <svg viewBox={"0 0 " + (w || 360) + " " + (h || 240)} width="100%" style={{ display: "block", maxHeight: 260 }} role="img" aria-label="Graf">
      {edges.map((e, i) => {
        const p = nodes[e[0]], q = nodes[e[1]];
        const c = E[key(e[0], e[1])];
        return <line key={"e" + i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c || "var(--line)"} strokeWidth={c ? 4 : 2} strokeDasharray={ew && ew[i] === "dash" ? "5 4" : undefined} />;
      })}
      {Object.keys(nodes).map(id => {
        const p = nodes[id];
        const c = H[id];
        return (
          <g key={"n" + id}>
            <circle cx={p[0]} cy={p[1]} r="17" style={{ fill: c || "var(--surface)", stroke: c || "var(--fg)", strokeWidth: 2 }} />
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" style={{ fill: c ? "#ffffff" : "var(--fg)", fontSize: 14, fontWeight: 800 }}>{L[id] !== undefined ? L[id] : id}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ----- Felles eksempelgraf for klikk og komplement (samme som forelesning 13). -----
export const N14_G = { a: [60, 60], b: [180, 60], c: [120, 170], d: [290, 150], e: [290, 60] };
export const N14_GE = [["a", "b"], ["a", "c"], ["b", "c"], ["b", "d"], ["c", "d"], ["d", "e"], ["b", "e"]];
export const N14_GCOMP = [["a", "d"], ["a", "e"], ["c", "e"]];

// ----- 3-CNF-eksemplet fra lysarkene: (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3). -----
// Noder i kolonner: én kolonne per ledd, fast plass for hver literal.
export const N14_LIT = [
  { id: "A1", t: "x1", c: 0, p: [60, 40] }, { id: "A2", t: "¬x2", c: 0, p: [60, 110] }, { id: "A3", t: "¬x3", c: 0, p: [60, 180] },
  { id: "B1", t: "¬x1", c: 1, p: [180, 40] }, { id: "B2", t: "x2", c: 1, p: [180, 110] }, { id: "B3", t: "x3", c: 1, p: [180, 180] },
  { id: "C1", t: "x1", c: 2, p: [300, 40] }, { id: "C2", t: "x2", c: 2, p: [300, 110] }, { id: "C3", t: "x3", c: 2, p: [300, 180] }
];
// Kanter: literaler fra ulike ledd, som ikke er motsatte av hverandre.
export const N14_LIT_EDGES = (() => {
  const out = [];
  for (let i = 0; i < N14_LIT.length; i++) for (let j = i + 1; j < N14_LIT.length; j++) {
    const a = N14_LIT[i], b = N14_LIT[j];
    if (a.c === b.c) continue;
    const neg = (s) => s[0] === "¬";
    const base = (s) => (neg(s) ? s.slice(1) : s);
    if (base(a.t) === base(b.t) && neg(a.t) !== neg(b.t)) continue;
    out.push([a.id, b.id]);
  }
  return out;
})();
// Klikken med én literal fra hvert ledd, valgt så den ikke har motsatte literaler: x1, x2, x3 (alle sanne).
export const N14_LIT_CLIQUE = ["A1", "B2", "C3"];

// ----- Nodedekket i komplementet: V − {a, b, c} = {d, e}. -----

// Ett enkelt stegvis figur for CIRCUIT-SAT: kretsen med porter. Bokser for porter, linjer for signaler.
export function N14CircuitFig({ hi }) {
  const H = hi || {};
  const col = (k, d) => H[k] || d;
  return (
    <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxHeight: 230 }} role="img" aria-label="Krets med tre innganger">
      {[["x1", 40, 40], ["x2", 40, 100], ["x3", 40, 160]].map(([t, x, y]) => (
        <g key={t}>
          <line x1={x} y1={y} x2={110} y2={y} stroke="var(--line)" strokeWidth="2" />
          <text x={x - 6} y={y + 5} textAnchor="end" style={{ fill: col(t, "var(--blue)"), fontSize: 14, fontWeight: 800 }}>{t}</text>
        </g>
      ))}
      {/* Port g1 = x1 ∧ x2 */}
      <rect x="110" y="55" width="50" height="50" rx="6" style={{ fill: "var(--surface)", stroke: col("g1", "var(--teal)"), strokeWidth: 2 }} />
      <text x="135" y="85" textAnchor="middle" style={{ fill: col("g1", "var(--teal)"), fontSize: 13, fontWeight: 800 }}>∧</text>
      <line x1="110" y1="40" x2="110" y2="70" stroke="var(--line)" strokeWidth="2" />
      <line x1="160" y1="80" x2="230" y2="80" stroke={col("g1", "var(--teal)")} strokeWidth="2" />
      {/* Port g2 = ¬x3 */}
      <circle cx="112" cy="160" r="6" style={{ fill: "var(--surface)", stroke: col("g2", "var(--purple)"), strokeWidth: 2 }} />
      <rect x="118" y="146" width="36" height="28" rx="6" style={{ fill: "var(--surface)", stroke: col("g2", "var(--purple)"), strokeWidth: 2 }} />
      <text x="136" y="165" textAnchor="middle" style={{ fill: col("g2", "var(--purple)"), fontSize: 13, fontWeight: 800 }}>¬</text>
      <line x1="154" y1="160" x2="200" y2="160" stroke={col("g2", "var(--purple)")} strokeWidth="2" />
      <line x1="200" y1="160" x2="200" y2="120" stroke={col("g2", "var(--purple)")} strokeWidth="2" />
      {/* Port ut = g1 ∨ g2 */}
      <rect x="230" y="60" width="50" height="50" rx="6" style={{ fill: "var(--surface)", stroke: col("out", "var(--red)"), strokeWidth: 2 }} />
      <text x="255" y="90" textAnchor="middle" style={{ fill: col("out", "var(--red)"), fontSize: 13, fontWeight: 800 }}>∨</text>
      <line x1="200" y1="120" x2="240" y2="110" stroke={col("g2", "var(--purple)")} strokeWidth="2" />
      <line x1="280" y1="85" x2="330" y2="85" stroke={col("out", "var(--red)")} strokeWidth="2" />
      <text x="338" y="90" style={{ fill: col("out", "var(--red)"), fontSize: 14, fontWeight: 800 }}>ut</text>
      <text x="180" y="30" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Kan utverdien bli 1?</text>
    </svg>
  );
}

// Eksempelkrets for CIRCUIT-SAT → SAT: stegene viser formelen som bygges, ett ledd om gangen.
export const N14_CIRC_STEPS = [
  "Kretsen har tre innganger $x_1, x_2, x_3$. Porten $g_1$ er $x_1 \\wedge x_2$. Porten $g_2$ er $\\neg x_3$. Utgangen er $\\mathrm{out} = g_1 \\vee g_2$.",
  "Hver port får en variabel. Vi skriver ett ledd per port: $g_1 \\leftrightarrow (x_1 \\wedge x_2)$. Dette ledd er sant nøyaktig når porten gir riktig verdi.",
  "Neste port: $g_2 \\leftrightarrow \\neg x_3$. Igjen er leddet sant nøyaktig når porten gir riktig verdi.",
  "Utgangen: $\\mathrm{out} \\leftrightarrow (g_1 \\vee g_2)$. Vi krever at utgangen er 1, så legger vi til ledd $\\mathrm{out}$.",
  "Formelen $\\varphi = \\mathrm{out} \\wedge (\\mathrm{out} \\leftrightarrow (g_1 \\vee g_2)) \\wedge (g_1 \\leftrightarrow (x_1 \\wedge x_2)) \\wedge (g_2 \\leftrightarrow \\neg x_3)$ er sann nøyaktig når kretsen gir 1. Vi har en formel av polynomisk størrelse."
];
export const N14_CIRC_HI = [
  {},
  { g1: "var(--teal)", x1: "var(--blue)", x2: "var(--blue)" },
  { g2: "var(--purple)", x3: "var(--blue)" },
  { out: "var(--red)", g1: "var(--teal)", g2: "var(--purple)" },
  { out: "var(--red)", g1: "var(--teal)", g2: "var(--purple)", x1: "var(--blue)", x2: "var(--blue)", x3: "var(--blue)" }
];

// Rekkefølge i SAT → 3-CNF (eksempel fra lysarkene, forenklet): φ = (x1 ∨ x2) ∧ ¬x1.
export const N14_CNF_STEPS = [
  "Start: $\\varphi = (x_1 \\vee x_2) \\wedge \\neg x_1$. Vi gir hver delformel en ny variabel. $y_1 = x_1 \\vee x_2$, $y_2 = \\neg x_1$, og $y_3 = y_1 \\wedge y_2$ er hele formelen.",
  "Hver likhet blir ledd i CNF. Eksempel: $y_1 \\leftrightarrow (x_1 \\vee x_2)$ gir $(\\neg y_1 \\vee x_1 \\vee x_2) \\wedge (y_1 \\vee \\neg x_1) \\wedge (y_1 \\vee \\neg x_2)$, som kan sjekkes med sannhetstabell.",
  "Det samme for $y_2 \\leftrightarrow \\neg x_1$ og $y_3 \\leftrightarrow (y_1 \\wedge y_2)$. Vi krever at $y_3 = 1$, så det legges til ledd $(y_3)$. Nå har vi en CNF.",
  "Til slutt 3-CNF: hvert ledd med to literaler får en ny variabel $z$. Leddet $(a \\vee b)$ blir $(a \\vee b \\vee z) \\wedge (a \\vee b \\vee \\neg z)$. Ledd med én literal, som $(y_3)$, får to nye variabler og fire ledd.",
  "Resultatet er en 3-CNF-formel $\\varphi''$ med polynomisk størrelse. $\\varphi$ er sann nøyaktig når $\\varphi''$ er sann, og vi kan finne oppfyllingen av $\\varphi$ fra oppfyllingen av $\\varphi''$."
];

// Enkel figur for 3-CNF: ledd som bokser, med literaler i hvert ledd.
export function N14ThreeCnfFig() {
  const clauses = [["x1", "¬x2", "¬x3"], ["¬x1", "x2", "x3"], ["x1", "x2", "x3"]];
  const cols = ["var(--blue)", "var(--purple)", "var(--teal)"];
  return (
    <svg viewBox="0 0 360 110" width="100%" style={{ display: "block", maxHeight: 130 }} role="img" aria-label="Tre ledd med tre literaler">
      {clauses.map((c, i) => (
        <g key={i}>
          <rect x={10 + i * 118} y="20" width="104" height="60" rx="10" style={{ fill: "var(--surface)", stroke: cols[i], strokeWidth: 2 }} />
          <text x={62 + i * 118} y="56" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 800 }}>{"(" + c.join(" ∨ ") + ")"}</text>
          {i < 2 && <text x={116 + i * 118} y="56" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 18, fontWeight: 800 }}>∧</text>}
        </g>
      ))}
      <text x="180" y="100" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Hvert ledd har nøyaktig tre literaler.</text>
    </svg>
  );
}

// ----- Stegvis CLIQUE-konstruksjon -----
export function N14CliqueFig() {
  return (
    <div>
      <N14Graph nodes={N14_G} edges={N14_GE} hi={{ a: "var(--teal)", b: "var(--teal)", c: "var(--teal)" }} he={{ "a|b": "var(--teal)", "a|c": "var(--teal)", "b|c": "var(--teal)" }} />
      <p className="small muted">Noder a, b og c er en klikk av størrelse 3: alle parene er kanter. Samme graf som i forelesning 13.</p>
    </div>
  );
}

export const N14_CLIQUE_STEPS = [
  "Vi har en formel i 3-CNF med tre ledd. Vi lager én node for hver literal i hvert ledd, og setter hvert ledd i sin kolonne.",
  "Ingen kanter mellom literaler fra samme ledd. Da kan en klikk bare ta én literal fra hvert ledd.",
  "Kanter mellom literaler fra ulike ledd, bare når literalene ikke er motsatte, som $x_1$ og $\\neg x_1$. Da kan begge være sanne samtidig.",
  "Vi setter $k = 3$, lik antall ledd. En klikk med tre noder velger én literal fra hvert ledd, og alle valgene er forenlige.",
  "Klikken $\\{x_1, x_2, x_3\\}$ gir oppfyllingen $x_1 = x_2 = x_3 = 1$. Den gjør alle tre leddene sanne. Omvendt gir en oppfylling en klikk med tre noder."
];

export function N14CliqueSim() {
  return (
    <N14Stepper label="3-CNF-SAT ≤ CLIQUE" steps={N14_CLIQUE_STEPS} render={(i) => {
      const nodes = {}; N14_LIT.forEach(n => { nodes[n.id] = n.p; });
      const lab = {}; N14_LIT.forEach(n => { lab[n.id] = n.t; });
      const hi = {}, he = {}, ew = [];
      if (i >= 1) N14_LIT.forEach(n => { hi[n.id] = n.c === 0 ? "var(--blue)" : n.c === 1 ? "var(--purple)" : "var(--teal)"; });
      if (i >= 2) N14_LIT_EDGES.forEach(([a, b]) => { he[a < b ? a + "|" + b : b + "|" + a] = "var(--line)"; });
      if (i >= 3) N14_LIT_CLIQUE.forEach(id => { hi[id] = "var(--pink)"; });
      if (i >= 3) N14_LIT_CLIQUE.forEach((a, k) => N14_LIT_CLIQUE.slice(k + 1).forEach(b => { he[a < b ? a + "|" + b : b + "|" + a] = "var(--pink)"; }));
      const edges = i >= 2 ? N14_LIT_EDGES : [];
      return (
        <svg viewBox="0 0 360 220" width="100%" style={{ display: "block", maxHeight: 260 }} role="img" aria-label="CLIQUE-konstruksjon">
          {[0, 1, 2].map(c => <text key={c} x={60 + c * 120} y="16" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12, fontWeight: 700 }}>{"ledd " + (c + 1)}</text>)}
          <N14Graph nodes={nodes} edges={edges} hi={hi} he={he} lab={lab} w={360} h={220} />
        </svg>
      );
    }} />
  );
}

// ----- VERTEX-COVER og komplementet -----
export const N14_VC_STEPS = [
  "Klikken $\\{a, b, c\\}$ fra forelesning 13 er gitt. Vi vil redusere CLIQUE til VERTEX-COVER.",
  "Tegn komplementgrafen $\\bar{G}$: kantene som mangler i $G$. Der det er en kant i $\\bar{G}$, er det ingen kant i $G$.",
  "Hvis $\\{a, b, c\\}$ er en klikk i $G$, har $\\bar{G}$ ingen kanter mellom $a$, $b$ og $c$. Da er $\\{a, b, c\\}$ en stabil mengde i $\\bar{G}$.",
  "Komplementet av en stabil mengde dekker alle kantene: hver kant i $\\bar{G}$ har minst ett endepunkt utenfor $\\{a, b, c\\}$. Dermed er $V \\setminus \\{a, b, c\\} = \\{d, e\\}$ et nodedekke med $n - k = 5 - 3 = 2$ noder.",
  "Omvendt: et nodedekke $D$ med $n - k$ noder gir en stabil mengde $V \\setminus D$ med $k$ noder i $\\bar{G}$, altså en klikk med $k$ noder i $G$. Reduksjonen gir $k' = n - k$."
];

export function N14VcSim() {
  return (
    <N14Stepper label="CLIQUE ≤ VERTEX-COVER" steps={N14_VC_STEPS} render={(i) => {
      const hi = {}, he = {};
      if (i === 0) { hi.a = "var(--teal)"; hi.b = "var(--teal)"; hi.c = "var(--teal)"; }
      if (i === 0) { he["a|b"] = "var(--teal)"; he["a|c"] = "var(--teal)"; he["b|c"] = "var(--teal)"; }
      if (i === 1) { N14_GCOMP.forEach(([a, b]) => { he[a + "|" + b] = "var(--purple)"; }); }
      if (i >= 2) { hi.a = "var(--teal)"; hi.b = "var(--teal)"; hi.c = "var(--teal)"; }
      if (i >= 3) { hi.d = "var(--pink)"; hi.e = "var(--pink)"; }
      if (i === 4) { hi.d = "var(--pink)"; hi.e = "var(--pink)"; }
      const edgesToShow = i === 1 || i === 2 || i === 3 || i === 4 ? N14_GCOMP : N14_GE;
      return (
        <div>
          <N14Graph nodes={N14_G} edges={edgesToShow} hi={hi} he={he} w={360} h={220} />
          <p className="small muted">{i <= 0 ? "Graf G" : "Komplementet $\\bar{G}$ (kantene som mangler i G)"}</p>
        </div>
      );
    }} />
  );
}

// ----- HAM-CYCLE og TSP -----
export const N14_PENT = { "1": [180, 30], "2": [320, 110], "3": [270, 220], "4": [90, 220], "5": [40, 110] };
export const N14_PENT_E = [["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"], ["5", "1"], ["2", "5"]];
export const N14_HC = [["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"], ["5", "1"]];

// TSP-eksempel: fire byer med avstander. Rundtur 1-2-3-4-1 har lengde 4+3+2+5 = 14.
export const N14_TSP_W = { "1-2": 4, "2-3": 3, "3-4": 2, "4-1": 5, "1-3": 9, "2-4": 6 };

export const N14_TSP_STEPS = [
  "Gitt en graf $G$ på $n$ noder. Hamilton-sykel: en sykel som besøker hver node nøyaktig én gang. Vi vil redusere HAM-CYCLE til TSP.",
  "Lag en komplett graf $G'$ på de samme nodene. Kantene som finnes i $G$, får vekt $0$. Kantene som mangler i $G$, får vekt $1$.",
  "Velg grensen $k = 0$. TSP spør: finnes det en rundtur med total vekt høyst $0$?",
  "En rundtur med vekt $0$ bruker bare kanter med vekt $0$, altså kanter fra $G$. Den besøker hver node nøyaktig én gang, så den er en Hamilton-sykel i $G$.",
  "Omvendt: en Hamilton-sykel i $G$ er en rundtur i $G'$ med vekt $0$. Derfor er reduksjonen korrekt. Den går i polynomisk tid, siden vi bare legger til kanter."
];

export function N14TspSim() {
  return (
    <N14Stepper label="HAM-CYCLE ≤ TSP" steps={N14_TSP_STEPS} render={(i) => {
      const hi = {}, he = {};
      N14_PENT_E.forEach(([a, b]) => { he[a + "|" + b] = i >= 1 ? "var(--line)" : "var(--line)"; });
      if (i >= 3) N14_HC.forEach(([a, b]) => { he[a < b ? a + "|" + b : b + "|" + a] = "var(--pink)"; });
      if (i >= 3) Object.keys(N14_PENT).forEach(k => { hi[k] = "var(--pink)"; });
      const edges = N14_PENT_E;
      return (
        <div>
          <N14Graph nodes={N14_PENT} edges={edges} hi={hi} he={he} w={360} h={250} />
          <p className="small muted">{i >= 2 ? "Grense k = 0. Kanter med vekt 0 er de fra G. De andre har vekt 1." : "Graf G med 5 noder. Hamilton-sykelen er 1-2-3-4-5-1."}</p>
        </div>
      );
    }} />
  );
}

// ----- SUBSET-SUM -----
export const N14_SS_SET = [3, 34, 4, 12, 5, 2];
export const N14_SS_T = 9;
export const N14_SS_STEPS = [
  "Gitt tallene $\\{3, 34, 4, 12, 5, 2\\}$ og målet $t = 9$. Finnes det en delmengde som summerer til $9$?",
  "Prøv $\\{34\\}$: summen er $34$, for stor. Vi kan kaste bort alle tall større enn $t$.",
  "Prøv $\\{3, 4\\}$: summen er $7$, for liten. Legg til $2$: $\\{3, 4, 2\\}$ gir $9$. Funnet!",
  "Sertifikatet er delmengden $\\{3, 4, 2\\}$. Å sjekke at summen blir $9$ tar polynomisk tid. Derfor er SUBSET-SUM i NP.",
  "Å finne delmengden blant alle $2^6 = 64$ mulighetene er lett for 6 tall, men vokser eksponentielt med antall tall. SUBSET-SUM er NP-komplett."
];

export function N14SubsetSim() {
  return (
    <N14Stepper label="SUBSET-SUM" steps={N14_SS_STEPS} render={(i) => {
      const pick = i === 2 || i === 3 || i === 4 ? [0, 2, 5] : i === 1 ? [1] : [];
      return (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {N14_SS_SET.map((v, k) => (
            <span key={k} style={{ minWidth: 40, padding: "8px 10px", textAlign: "center", borderRadius: 10, fontWeight: 800, border: "2px solid " + (pick.indexOf(k) >= 0 ? "var(--pink)" : "var(--line)"), background: pick.indexOf(k) >= 0 ? "var(--pink)" : "var(--surface)", color: pick.indexOf(k) >= 0 ? "#ffffff" : "var(--fg)" }}>{v}</span>
          ))}
          <span className="small muted">{"mål t = " + N14_SS_T}</span>
        </div>
      );
    }} />
  );
}

// ----- Kjedediagram for alle reduksjonene i forelesningen -----
export function N14ChainFig() {
  const box = (x, y, t, c) => (
    <g key={t}>
      <rect x={x} y={y} width="112" height="34" rx="10" style={{ fill: "var(--surface)", stroke: c, strokeWidth: 2.5 }} />
      <text x={x + 56} y={y + 22} textAnchor="middle" style={{ fill: c, fontSize: 12, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const arr = (x1, y1, x2, y2, dash) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748b" strokeWidth="2" strokeDasharray={dash ? "5 4" : undefined} markerEnd="url(#n14arr)" />;
  const blue = "var(--blue)", purple = "var(--purple)";
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 400 300" width="100%" style={{ display: "block", maxHeight: 330 }} role="img" aria-label="Reduksjonskjeden for NP-komplette problemer">
        <defs>
          <marker id="n14arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
        </defs>
        {box(10, 20, "CIRCUIT-SAT", blue)}
        {box(144, 20, "SAT", blue)}
        {box(278, 20, "3-CNF-SAT", blue)}
        {box(278, 110, "CLIQUE", blue)}
        {box(278, 200, "VERTEX-COVER", blue)}
        {box(144, 200, "HAM-CYCLE", blue)}
        {box(10, 200, "TSP", blue)}
        {box(144, 110, "SUBSET-SUM", blue)}
        {box(10, 110, "KNAPSACK", purple)}
        {box(10, 262, "LENGSTE VEI", purple)}
        {arr(122, 37, 140, 37)}
        {arr(256, 37, 274, 37)}
        {arr(334, 56, 334, 106)}
        {arr(334, 146, 334, 196)}
        {arr(278, 217, 256, 217)}
        {arr(144, 217, 126, 217)}
        {arr(144, 127, 126, 127)}
        {arr(180, 234, 122, 268)}
      </svg>
      <figcaption className="small muted">{rt("[[blue:Blå]]: NP-komplett. [[purple:Lilla]]: bare NP-hard. Pilen går fra kjent problem til nytt. SUBSET-SUM: bevis i CLRS §34.5, ikke gjengitt her.")}</figcaption>
    </figure>
  );
}

export const LECTURE14 = {
  no: "14", title: "NP-komplette problemer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Oversikt og bevisoppskriften", C: function T14t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Vise NP-kompletthet med én reduksjon (N1, N6). Kjenne listen over NP-komplette problemer (N2).")}</div><div><b>Må forstå:</b> {rt("Ideen i bevisene for SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM (N3). At binært ryggsekk og lengste enkle vei er NP-harde (N4–N5).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("De fulle bevisene for HAM-CYCLE og SUBSET-SUM. Lysarket sier at de ikke kreves grundig.")}</div></div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <p>{rt("Forelesning 13 viste at CIRCUIT-SAT er NP-komplett. Nå viser vi at mange andre problemer er NP-komplette ved å [[brown:redusere]] fra et problem vi allerede vet er NP-komplett. Vi bruker ikke nye begrep her; se forelesning 13 for [[sky:sertifikat]], NP og reduksjon.")}</p>
            <N14Table head={["Problem", "Spørsmål", "Input"]} rows={[
              ["[[blue:CIRCUIT-SAT]]", "Kan utverdien bli $1$?", "en krets"],
              ["[[blue:SAT]]", "Kan formelen være sann?", "en logisk formel"],
              ["[[blue:3-CNF-SAT]]", "Kan formelen være sann?", "formel der hvert ledd har $3$ literaler"],
              ["[[blue:CLIQUE]]", "Finnes en klikk med $k$ noder?", "en graf og $k$"],
              ["[[blue:VERTEX-COVER]]", "Finnes et nodedekke med $k$ noder?", "en graf og $k$"],
              ["[[blue:HAM-CYCLE]]", "Finnes en Hamilton-sykel?", "en graf"],
              ["[[blue:TSP]]", "Finnes en rundtur med vekt $\\leq k$?", "en vektet komplett graf og $k$"],
              ["[[blue:SUBSET-SUM]]", "Finnes en delmengde med sum $t$?", "tall og $t$"]
            ]} />
            <h3>Bevisoppskriften</h3>
            <ol className="plain">
              <li><b>Vis at det er i NP.</b> {rt("Finn et [[sky:sertifikat]] og sjekk det i polynomisk tid.")}</li>
              <li><b>{rt("Velg et kjent NPC-problem $A$.")}</b> {rt("Velg et som ligner på ditt problem $B$.")}</li>
              <li><b>{rt("Reduser $A$ til $B$.")}</b> {rt("Gi en algoritme som gjør en instans av $A$ om til en instans av $B$ i polynomisk tid.")}</li>
              <li><b>Vis at svaret bevares.</b> {rt("Ja for $A$ hvis og bare hvis ja for $B$.")}</li>
            </ol>
            <div className="rule"><b>Huskeregel:</b> reduser fra det kjente vanskelige problemet til det nye. Snu aldri retningen.</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å vise at $B$ er NP-hard krever en reduksjon fra et NP-hardt problem til $B$. En reduksjon fra $B$ til noe annet viser ingenting om $B$.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "CIRCUIT-SAT og SAT", C: function T14t2() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel</h3>
            <N14CircuitFig hi={{}} />
            <p className="small muted">{rt("En krets med innganger $x_1, x_2, x_3$. Spørsmålet er om utgangen kan bli $1$.")}</p>
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("instans: en krets med logiske porter og én utgang. Spørsmål: finnes det en inngang som gir $1$ ut?")}</div>
            <div className="rule"><b>SAT:</b> {rt("instans: en logisk formel $\\varphi$. Spørsmål: finnes det en tilordning av sannhetsverdier der $\\varphi$ er sann?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("for begge er sertifikatet en tilordning av verdier til variablene. Vi sjekker den i polynomisk tid, så begge er i NP.")}</div>
            <h3>Prøv alle tilordninger</h3>
            <SimCircuit />
            <h3>Reduksjon: CIRCUIT-SAT ≤ SAT</h3>
            <N14Stepper label="CIRCUIT-SAT → SAT" steps={N14_CIRC_STEPS} render={(i) => <N14CircuitFig hi={N14_CIRC_HI[i]} />} />
            <p className="small">{rt("Ingen av trinnene er dyre. Vi lager ett ledd per port, og det er høyst en konstant mengde ledd per port. Derfor er reduksjonen polynomisk.")}</p>
            <h3>Hvorfor er SAT NP-komplett?</h3>
            <p>{rt("SAT er i NP, siden et sertifikat er en tilordning. Reduksjonen fra CIRCUIT-SAT viser at SAT er NP-hard. Dermed er SAT NP-komplett. Mer om hvorfor CIRCUIT-SAT er NP-komplett: se forelesning 13.")}</p>
            <div className="warn"><b>Snubletråd:</b> {rt("en direkte oversettelse fra krets til formel kan bli eksponentielt stor, fordi en delkrets kan brukes mange ganger. Derfor gir vi hver port en egen variabel.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "3-CNF-SAT", C: function T14t3() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel</h3>
            <N14ThreeCnfFig />
            <div className="rule"><b>CNF:</b> {rt("en konjunksjon av disjunksjoner av literaler. Hvert ledd er en OR, og alle ledd er koblet med AND.")}</div>
            <div className="rule"><b>3-CNF:</b> {rt("CNF der hvert ledd har nøyaktig tre literaler. Eksempel: se figuren over.")}</div>
            <div className="rule"><b>3-CNF-SAT:</b> {rt("instans: en formel på 3-CNF-form. Spørsmål: kan den være sann? Sertifikatet er en tilordning, så problemet er i NP.")}</div>
            <h3>Reduksjon: SAT ≤ 3-CNF-SAT</h3>
            <N14Stepper label="SAT → 3-CNF-SAT" steps={N14_CNF_STEPS} render={(i) => (
              <div style={{ fontSize: 14 }}>
                {i === 0 && rt("$\\varphi = (x_1 \\vee x_2) \\wedge \\neg x_1$, med delformlene $y_1$, $y_2$ og $y_3$.")}
                {i === 1 && rt("$(\\neg y_1 \\vee x_1 \\vee x_2) \\wedge (y_1 \\vee \\neg x_1) \\wedge (y_1 \\vee \\neg x_2)$ for $y_1$.")}
                {i === 2 && rt("Alle leddene: $(y_3)$, $(\\neg y_3 \\vee y_1)$, $(\\neg y_3 \\vee y_2)$, $(y_3 \\vee \\neg y_1 \\vee \\neg y_2)$, $(\\neg y_1 \\vee x_1 \\vee x_2)$, $(y_1 \\vee \\neg x_1)$, $(y_1 \\vee \\neg x_2)$, $(\\neg y_2 \\vee \\neg x_1)$, $(y_2 \\vee x_1)$.")}
                {i === 3 && rt("Ledd med to literaler: $(a \\vee b) \\to (a \\vee b \\vee z) \\wedge (a \\vee b \\vee \\neg z)$. Ledd med én literal får to nye $z$-variabler.")}
                {i === 4 && rt("Ferdig 3-CNF: $18$ ledd. Hver er sann nøyaktig når ledd i den opprinnelige CNF er sann, for en passende verdi av $z$.")}
              </div>
            )} />
            <div className="warn"><b>Snubletråd:</b> {rt("å bruke sannhetstabell på hele formelen gir eksponentiell størrelse. Vi bruker sannhetstabell bare for ett ledd om gangen, med høyst tre variabler, slik at størrelsen forblir polynomisk.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("3-CNF-SAT er NP-komplett.")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "CLIQUE", C: function T14t4() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <N14CliqueFig />
            <div className="rule"><b>CLIQUE:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes en klikk med $k$ noder? En klikk er noder der alle parene er kanter.")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av $k$ noder. Vi sjekker at alle $\\binom{k}{2}$ parene er kanter. Dermed er CLIQUE i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ CLIQUE</h3>
            <N14CliqueSim />
            <div className="warn"><b>Snubletråd:</b> {rt("kanter mellom motsatte literaler, som $x_1$ og $\\neg x_1$, må fjernes. Ellers kan en klikk velge $x_1$ og $\\neg x_1$ sammen, og da finnes ingen oppfylling.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("CLIQUE er NP-komplett.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "VERTEX-COVER", C: function T14t5() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <div className="rule"><b>Nodedekke:</b> {rt("en mengde noder der hver kant har minst ett endepunkt i mengden. Eksempel: i en 5-syklus $1\\text{-}2\\text{-}3\\text{-}4\\text{-}5\\text{-}1$ er $\\{2, 4, 5\\}$ et nodedekke.")}</div>
            <div className="rule"><b>VERTEX-COVER:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes et nodedekke med høyst $k$ noder?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av noder. Vi sjekker at hver kant dekkes. Dermed er VERTEX-COVER i NP.")}</div>
            <h3>Prøv alle mengder</h3>
            <SimVertexCover />
            <h3>Reduksjon: CLIQUE ≤ VERTEX-COVER</h3>
            <N14VcSim />
            <ExamSection ids={["e24a-11", "e23a-20"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "HAM-CYCLE og TSP", C: function T14t6() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <N14Graph nodes={N14_PENT} edges={N14_PENT_E} hi={{ "1": "var(--pink)", "2": "var(--pink)", "3": "var(--pink)", "4": "var(--pink)", "5": "var(--pink)" }} he={{ "1|2": "var(--pink)", "2|3": "var(--pink)", "3|4": "var(--pink)", "4|5": "var(--pink)", "1|5": "var(--pink)" }} w={360} h={250} />
            <p className="small muted">{rt("Hamilton-sykelen $1\\text{-}2\\text{-}3\\text{-}4\\text{-}5\\text{-}1$ besøker hver node nøyaktig én gang. Kanten $2\\text{-}5$ er ikke med i sykelen.")}</p>
            <div className="rule"><b>HAM-CYCLE:</b> {rt("instans: en urettet graf. Spørsmål: finnes en sykel som besøker hver node nøyaktig én gang?")}</div>
            <div className="rule"><b>TSP (handelsreisende):</b> {rt("instans: en komplett vektet graf og $k$. Spørsmål: finnes en rundtur som besøker hver node nøyaktig én gang, med total vekt $\\leq k$?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("for begge er det en sekvens av noder. Vi sjekker at hver node besøkes én gang og at vekten er høyst $k$. Dermed er begge i NP.")}</div>
            <h3>Prøv alle rekkefølger</h3>
            <SimHamCycle />
            <h3>Reduksjon: HAM-CYCLE ≤ TSP</h3>
            <N14TspSim />
            <div className="rule"><b>HAM-CYCLE NP-komplett:</b> {rt("i NP: sekvensen av noder er sertifikatet. Hardhet: reduksjon fra VERTEX-COVER. Idéen: hver node blir en horisontal linje, og hver kant en vertikal gate. Et nodedekke med $k$ noder tilsvarer $k$ linjer som stikker alle gatene. Gatene gjøres om til komponenter som tvinger stien fremover. Den fulle konstruksjonen er ikke gjengitt her, og du trenger ikke kunne den i detalj.")}</div>
            <h3>Eksamensoppgaver</h3>
            <ExamSection ids={["e23a-8", "e26a-20"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "SUBSET-SUM og NP-harde problemer", C: function T14t7() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <N14SubsetSim />
            <div className="rule"><b>SUBSET-SUM:</b> {rt("instans: tall $a_1, \\ldots, a_n$ og et mål $t$. Spørsmål: finnes en delmengde med sum $t$?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("delmengden. Vi summerer tallene i polynomisk tid. Dermed er SUBSET-SUM i NP.")}</div>
            <div className="rule"><b>NP-kompletthet:</b> {rt("i NP: en delmengde er sertifikatet, og summen sjekkes i polynomisk tid. Hardhet: beviset står i CLRS §34.5 og er ikke gjengitt her. Eksamensoppgavene bruker SUBSET-SUM som kjent problem (2023 des 9a, 2024 des 13).")}</div>
            <h3>Prøv alle delmengder</h3>
            <SimSubsetSum />
            <h3>NP-harde problemer</h3>
            <div className="rule"><b>Binært ryggsekkproblem (NP-hardt):</b> {rt("gjenstander med verdi $v_i$ og vekt $w_i$, kapasitet $W$. Vi kan velge hele gjenstander. Spørsmål: finnes en valgmengde med verdi $\\geq k$ og vekt $\\leq W$?")}</div>
            <div className="rule"><b>Bevis:</b> {rt("reduser SUBSET-SUM til ryggsekkproblemet. Sett $v_i = w_i = a_i$, $W = t$ og $k = t$. En valgmengde med verdi $\\geq t$ og vekt $\\leq t$ må ha verdi $= t$, og da er summen av valgte tall lik $t$. Omvendt gir en delmengde med sum $t$ et valg med verdi $t$. Dermed er ryggsekkproblemet NP-hardt.")}</div>
            <div className="rule"><b>Lengste enkle vei (NP-hardt):</b> {rt("gitt en graf, finnes en enkel vei med minst $k$ kanter? Reduksjon fra HAM-CYCLE: velg en node $v$ og lag en kopi $v'$ med samme naboer. Det finnes en hamiltonsykel gjennom $v$ hvis og bare hvis det finnes en enkel vei fra $v$ til $v'$ som besøker alle nodene.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("binært ryggsekkproblem har en tabellløsning med tid $\\Theta(nW)$. Det er ikke polynomisk, fordi $W$ kan være eksponentielt stor i antall bits. Se forelesning 6 for DP-løsningen.")}</div>
            <h3>Eksamensoppgaver</h3>
            <ExamSection ids={["e23d-9a", "e24a-8"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Reduksjonskjeden", C: function T14t8() {
        return (
          <div>
            <N14Legend />
            <h3>Hvordan alle reduksjonene henger sammen</h3>
            <N14ChainFig />
            <div className="rule"><b>Retning:</b> {rt("hver pil går fra et kjent NPC-problem til et nytt. Derfor er kjeden bevis på at alle problemene er like vanskelige.")}</div>
            <div className="rule"><b>Hva må du kunne?</b> {rt("hele kjeden fra CIRCUIT-SAT og ned til SUBSET-SUM. Hver reduksjon skal kunne forklares på ett argument: hva blir ja-svar, og hva blir nei-svar.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("reduksjoner viser bare at problemene er like vanskelige. De sier ingenting om hvor raskt en løsning finnes. Hvis en av dem løses i polynomisk tid, er alle løst i polynomisk tid.")}</div>
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T14t9() {
        return (
          <div>
            <N14Legend />
            <N14Table head={["Problem", "Sertifikat", "Reduksjon fra", "Husk"]} rows={[
              ["[[blue:CIRCUIT-SAT]]", "innverdier", "alt i NP (Cook-Levin)", "første NPC"],
              ["[[blue:SAT]]", "sanne verdier", "CIRCUIT-SAT", "krets → formel kan bli for stor"],
              ["[[blue:3-CNF-SAT]]", "sanne verdier", "SAT", "hvert ledd har $3$ literaler"],
              ["[[blue:CLIQUE]]", "$k$ noder", "3-CNF-SAT", "ingen kanter innen et ledd"],
              ["[[blue:VERTEX-COVER]]", "$k$ noder", "CLIQUE", "komplement, $k' = n - k$"],
              ["[[blue:HAM-CYCLE]]", "sekvens", "VERTEX-COVER (tema 6)", "linjer og gater"],
              ["[[blue:TSP]]", "rundtur", "HAM-CYCLE", "vekt $0$ og $1$, grense $0$"],
              ["[[blue:SUBSET-SUM]]", "delmengde", "bevis i CLRS", "pseudopolynomisk DP"],
              ["[[purple:KNAPSACK]]", "valg", "SUBSET-SUM", "NP-hardt (pensum)"],
              ["[[purple:LENGSTE VEI]]", "vei", "HAM-CYCLE", "dupliser en node"]
            ]} />
            <div className="rule"><b>Huskeregel:</b> reduser fra det vanskelige problemet, legg til ett ledd eller én node om gangen, og sjekk ja og nei i begge retninger.</div>
            <div className="warn"><b>Eksamensfeller:</b> {rt("retningen (reduser fra kjent NPC). NP-harde problemer trenger ikke å være i NP. P = NP er åpent. Pseudopolynomisk er ikke polynomisk.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_14 = LECTURE14;

