// Migrert fra TDT4120-artifacten (47-lec14.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { SRC_23A, SRC_23D } from "../eksamen/lec1-eksamenskort";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { N13_EDGES, N13_NODES } from "../forelesning-13/lec13";

// ---------- Forelesning 14: NP-komplette problemer (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.4–34.5 og læringsmål N1–N6 i pensumheftet 2026.
// Kilde: lysarkene forelesn14.pdf (153 sider). Alle sidene er gjennomgått visuelt, og reduksjonene er fulgt steg for steg.
// Lysarkene har ingen pseudokode for NP-komplette problemer, så det finnes ingen pseudokode her.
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

// ---------- Hjelpere ----------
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

// Legend med faste farger for hele forelesningen.
export function N14Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[blue:$x$]] instans · [[sky:$c$]] sertifikat · [[brown:$f$]] reduksjon · [[teal:$A$]] kjent NPC · [[pink:$B$]] nytt problem · [[purple:NP-hard]] (pensum)")}
    </p>
  );
}

// Stegvis figur: knapper for forrige og neste steg. Figuren og teksten endrer seg for hvert steg.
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

// Graf med faste posisjoner. hi: node → farge. he: kant "a|b" → farge. lab: node → tekst. ew: "dash" gir stiplet kant.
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
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" style={{ fill: c ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 800 }}>{L[id] !== undefined ? L[id] : id}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Eksempelgrafer fra lysarkene (CLIQUE og VERTEX-COVER, side 83–87) ----------
// G har 6 noder og 10 kanter. En klikk med 4 noder er {1, 2, 4, 5}.
export const N14_P = { "4": [40, 25], "5": [125, 25], "3": [24, 85], "6": [146, 85], "2": [40, 145], "1": [125, 145] };
export const N14_G = [["4", "5"], ["4", "3"], ["4", "2"], ["4", "1"], ["5", "1"], ["5", "2"], ["3", "6"], ["3", "1"], ["6", "2"], ["2", "1"]];
// Komplementet Ḡ har 5 kanter. Et nodedekke med 2 noder er {3, 6}.
export const N14_GBAR = [["1", "6"], ["2", "3"], ["3", "5"], ["4", "6"], ["5", "6"]];
export const N14_CLIQUE_G = ["1", "2", "4", "5"];
export const N14_COVER = ["3", "6"];

// ---------- 3-CNF-eksemplet fra lysark 70–72: (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3) ----------
// Én kolonne per ledd. Literalene i ulike ledd har kant, med mindre de er motsatte.
export const N14_LIT = [
  { id: "A1", t: "x1", c: 0, p: [60, 40] }, { id: "A2", t: "¬x2", c: 0, p: [60, 110] }, { id: "A3", t: "¬x3", c: 0, p: [60, 180] },
  { id: "B1", t: "¬x1", c: 1, p: [180, 40] }, { id: "B2", t: "x2", c: 1, p: [180, 110] }, { id: "B3", t: "x3", c: 1, p: [180, 180] },
  { id: "C1", t: "x1", c: 2, p: [300, 40] }, { id: "C2", t: "x2", c: 2, p: [300, 110] }, { id: "C3", t: "x3", c: 2, p: [300, 180] }
];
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
// Klikken med k = 3 noder: ¬x2, x3 og x3. Den gir x2 = 0 og x3 = 1, og x1 er fri.
export const N14_LIT_CLIQUE = ["A2", "B3", "C3"];

// ---------- Figurer ----------

// Reduksjonskartet. Pilene går fra det kjente problemet til det nye. Tallene viser lysarkene.
export function N14ChainFig() {
  const box = (x, y, t, c) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width="96" height="36" rx="10" style={{ fill: c.soft, stroke: c.col, strokeWidth: 2 }} />
      <text x={x + 48} y={y + 23} textAnchor="middle" style={{ fill: c.col, fontSize: 10.5, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const teal = { soft: "var(--teal-soft)", col: "var(--teal)" };
  const purple = { soft: "var(--purple-soft)", col: "var(--purple)" };
  const arrow = (x1, y1, x2, y2, label, lx, ly) => (
    <g key={x1 + "," + y1 + "," + x2 + "," + y2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b45309" strokeWidth="2.5" markerEnd="url(#n14ch)" />
      <text x={lx} y={ly} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>{label}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 344" width="100%" style={{ display: "block", maxHeight: 360 }} role="img" aria-label="Reduksjonskart for NP-komplette problemer i forelesning 14">
        <defs>
          <marker id="n14ch" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#b45309" /></marker>
        </defs>
        {box(6, 20, "CIRCUIT-SAT", teal)}
        {box(132, 20, "SAT", teal)}
        {box(258, 20, "3-CNF-SAT", teal)}
        {box(132, 96, "SUBSET-SUM", teal)}
        {box(6, 96, "KNAPSACK", purple)}
        {box(258, 96, "CLIQUE", teal)}
        {box(258, 172, "VERTEX-COVER", teal)}
        {box(258, 248, "HAM-CYCLE", teal)}
        {box(132, 248, "TSP", teal)}
        {box(258, 304, "LONG-PATH", purple)}
        {arrow(103, 38, 131, 38, "lys. 33–40", 117, 14)}
        {arrow(229, 38, 257, 38, "lys. 42–60", 243, 14)}
        {arrow(262, 57, 200, 95, "lys. 133–148", 226, 76)}
        {arrow(131, 114, 103, 114, "lys. 150", 117, 90)}
        {arrow(306, 57, 306, 95, "lys. 64–72", 332, 80)}
        {arrow(306, 133, 306, 171, "lys. 74–87", 332, 156)}
        {arrow(306, 209, 306, 247, "lys. 91–119", 332, 232)}
        {arrow(257, 266, 229, 266, "lys. 124–128", 243, 240)}
        {arrow(306, 285, 306, 303, "F13", 332, 298)}
      </svg>
      <figcaption className="small muted">{rt("Pilene går fra [[teal:det kjente problemet]] til det nye. [[purple:Lilla]] er NP-harde problemer i pensum (N4, N5), og de er ikke vist som NP-komplette her. Kjeden er det viktigste å huske.")}</figcaption>
    </figure>
  );
}

// Krets for CIRCUIT-SAT. Den er et lite eksempel: y = (x1 ∨ x2) ∧ ¬x3.
export function N14SmallCircuitFig({ hi }) {
  const H = hi || {};
  const wire = { stroke: "#64748b", strokeWidth: 2, fill: "none" };
  const gate = (x, y, w, h, t, key) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={h} rx="8" style={{ fill: "var(--surface)", stroke: H[key] || "var(--fg)", strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const sig = (x, y, t, key) => (
    <g key={key}>
      <circle cx={x} cy={y} r="14" style={{ fill: H[key] || "var(--blue-soft)", stroke: "var(--blue)", strokeWidth: 2 }} />
      <text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 12, fontWeight: 800 }}>{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxHeight: 210 }} role="img" aria-label="Krets med OR, NOT og AND">
      {sig(24, 40, "x1", "x1")}
      {sig(24, 100, "x2", "x2")}
      {sig(24, 150, "x3", "x3")}
      {gate(110, 30, 60, 40, "OR", "g1")}
      {gate(110, 124, 60, 36, "NOT", "g2")}
      {gate(220, 70, 60, 40, "AND", "y")}
      <path d="M38,40 H110" style={wire} />
      <path d="M38,100 H100 V60 H110" style={wire} />
      <path d="M38,150 H110" style={wire} />
      <path d="M170,50 H190 V80 H220" style={wire} />
      <path d="M170,142 H195 V108 H220" style={wire} />
      <path d="M280,90 H330" style={{ stroke: "#15803d", strokeWidth: 3, fill: "none" }} />
      <text x="338" y="95" style={{ fill: "#15803d", fontSize: 14, fontWeight: 800 }}>y</text>
      <text x="140" y="22" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>g1</text>
      <text x="140" y="172" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>g2</text>
    </svg>
  );
}

// Trinn for CIRCUIT-SAT → SAT. Hvert signal blir en variabel, og hver port blir ett ledd.
export const N14_CIRC_STEPS = [
  "Kretsen y = (x1 ∨ x2) ∧ ¬x3. Spørsmålet: finnes en inngang der utgangen y blir 1?",
  "Gi hvert signal sin egen variabel: x1, x2, x3, g1, g2 og y. Hver port er nå en sammenheng mellom variablene.",
  "Hver port blir ett lite ledd: g1 ↔ (x1 ∨ x2), g2 ↔ ¬x3 og y ↔ (g1 ∧ g2).",
  "Krev at utgangen er 1: legg til leddet y. Da er φ = y ∧ (g1 ↔ (x1 ∨ x2)) ∧ (g2 ↔ ¬x3) ∧ (y ↔ (g1 ∧ g2)).",
  "φ er sann nøyaktig når kretsen gir 1 ut. Hver port gir bare et konstant antall ledd, så reduksjonen er polynomisk."
];

export function N14CircuitStepper() {
  const formulas = [
    <span key="a">{rt("$y = (x_1 \\vee x_2) \\wedge \\neg x_3$")}</span>,
    <span key="b">{rt("variablene: $x_1, x_2, x_3, g_1, g_2, y$")}</span>,
    <span key="c">{rt("$g_1 \\leftrightarrow (x_1 \\vee x_2)$, $g_2 \\leftrightarrow \\neg x_3$, $y \\leftrightarrow (g_1 \\wedge g_2)$")}</span>,
    <span key="d">{rt("$\\varphi = y \\wedge (g_1 \\leftrightarrow (x_1 \\vee x_2)) \\wedge (g_2 \\leftrightarrow \\neg x_3) \\wedge (y \\leftrightarrow (g_1 \\wedge g_2))$")}</span>,
    <span key="e">{rt("$\\varphi$ er sann nøyaktig når kretsen gir $1$ ut")}</span>
  ];
  return (
    <N14Stepper label="CIRCUIT-SAT → SAT" steps={N14_CIRC_STEPS} render={(i) => (
      <div>
        <N14SmallCircuitFig hi={i >= 1 ? { x1: "var(--blue)", x2: "var(--blue)", x3: "var(--blue)" } : {}} />
        <div className="small" style={{ marginTop: 4 }}>{formulas[i]}</div>
      </div>
    )} />
  );
}

// Tre-CNF-eksemplet fra lysark 58–60: (y1 ∧ ...), delt opp i CNF og så 3-CNF.
export const N14_SAT_STEPS = [
  "Formelen er φ = ((x1 → x2) ∨ ¬((¬x1 ↔ x3) ∨ x4)) ∧ ¬x2. Den er ikke i CNF.",
  "Syntakstreet: gi hver delformel en ny variabel y1 … y6. Da blir φ' en konjunksjon av likheter: y1 ∧ (y1 ↔ (y2 ∧ ¬x2)) ∧ (y2 ↔ (y3 ∨ y4)) ∧ (y3 ↔ (x1 → x2)) ∧ (y4 ↔ ¬y5) ∧ (y5 ↔ (y6 ∨ x4)) ∧ (y6 ↔ (¬x1 ↔ x3)).",
  "CNF: hver likhet har høyst tre variabler, så vi skriver den som CNF med sannhetstabell. Det gir en CNF φ''. Hver variabel i en likhet er med i ett lite ledd.",
  "3-CNF: ledd med færre enn tre literaler får en ekstra variabel p, som vi bruker i to ledd: (a ∨ b) blir (a ∨ b ∨ p) ∧ (a ∨ b ∨ ¬p). Da er φ''' i 3-CNF, og den er sann nøyaktig når φ er sann."
];

export function N14SatStepper() {
  return (
    <N14Stepper label="SAT → 3-CNF-SAT" steps={N14_SAT_STEPS} render={(i) => (
      <div className="small" style={{ fontSize: 14, lineHeight: 1.6 }}>
        {i === 0 && rt("$\\varphi = ((x_1 \\to x_2) \\vee \\neg((\\neg x_1 \\leftrightarrow x_3) \\vee x_4)) \\wedge \\neg x_2$")}
        {i === 1 && rt("$y_1 \\wedge (y_1 \\leftrightarrow (y_2 \\wedge \\neg x_2)) \\wedge (y_2 \\leftrightarrow (y_3 \\vee y_4)) \\wedge (y_3 \\leftrightarrow (x_1 \\to x_2)) \\wedge (y_4 \\leftrightarrow \\neg y_5) \\wedge (y_5 \\leftrightarrow (y_6 \\vee x_4)) \\wedge (y_6 \\leftrightarrow (\\neg x_1 \\leftrightarrow x_3))$")}
        {i === 2 && rt("Hver likhet blir CNF med sannhetstabell, og hver likhet har høyst $3$ variabler.")}
        {i === 3 && rt("$(a \\vee b) \\to (a \\vee b \\vee p) \\wedge (a \\vee b \\vee \\neg p)$, der $p$ er en ny variabel")}
      </div>
    )} />
  );
}

// 3-CNF-eksempel fra lysark 45: (x ∨ y ∨ ¬z) ∧ (¬y ∨ w ∨ u) ∧ (¬v ∨ ¬x ∨ ¬z).
export function N14ThreeCnfFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10, fontSize: 16 }}>
        {rt("$(x \\vee y \\vee \\neg z) \\wedge (\\neg y \\vee w \\vee u) \\wedge (\\neg v \\vee \\neg x \\vee \\neg z)$")}
      </div>
      <figcaption className="small muted">{rt("Hvert ledd har nøyaktig $3$ literaler. Dette er 3-CNF-form. Lysark 46–47 viser det samme med sertifikatet: sannhetsverdier for variablene.")}</figcaption>
    </figure>
  );
}

// Trinn for 3-CNF-SAT → CLIQUE, med eksempelformelen fra lysark 70–72.
export const N14_CLIQUE_STEPS = [
  "Formelen φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3). Vi skal finne en klikk med k = 3 noder, som er antall ledd.",
  "Lag én node for hver literal, og grupper dem etter ledd. Det blir 9 noder. Ingen kanter innen samme ledd.",
  "Legg til kanter mellom literaler i ulike ledd, unntatt når de er motsatte, som x1 og ¬x1. Da kan en klikk velge sanne literaler som ikke strider mot hverandre.",
  "En klikk med 3 noder: ¬x2, x3 og x3. Den gir x2 = 0 og x3 = 1, og da er alle ledd sanne. Omvendt: en tilordning som gjør φ sann gir en klikk."
];

export function N14CliqueStepper() {
  return (
    <N14Stepper label="3-CNF-SAT → CLIQUE" steps={N14_CLIQUE_STEPS} render={(i) => (
      <N14Graph
        nodes={Object.fromEntries(N14_LIT.map(v => [v.id, v.p]))}
        edges={i >= 2 ? N14_LIT_EDGES : []}
        lab={Object.fromEntries(N14_LIT.map(v => [v.id, v.t]))}
        hi={i === 3 ? Object.fromEntries(N14_LIT_CLIQUE.map(v => [v, "var(--teal)"])) : {}}
        he={i === 3 ? { "A2|B3": "var(--teal)", "A2|C3": "var(--teal)", "B3|C3": "var(--teal)" } : {}}
        w={360} h={210}
      />
    )} />
  );
}

// Figur: G med klikken {1, 2, 4, 5} og Ḡ med nodedekket {3, 6}.
export function N14CliqueVcFig({ mode }) {
  const H = mode === "G" ? Object.fromEntries(N14_CLIQUE_G.map(v => [v, "var(--teal)"])) : Object.fromEntries(N14_COVER.map(v => [v, "var(--pink)"]));
  const E = {};
  const pairs = [];
  for (let i = 0; i < N14_CLIQUE_G.length; i++) for (let j = i + 1; j < N14_CLIQUE_G.length; j++) pairs.push([N14_CLIQUE_G[i], N14_CLIQUE_G[j]]);
  if (mode === "G") pairs.forEach(([a, b]) => { E[a < b ? a + "|" + b : b + "|" + a] = "var(--teal)"; });
  if (mode === "GBAR") N14_GBAR.forEach(([a, b]) => { if (N14_COVER.includes(a) || N14_COVER.includes(b)) E[a < b ? a + "|" + b : b + "|" + a] = "var(--pink)"; });
  return (
    <N14Graph nodes={N14_P} edges={mode === "G" ? N14_G : N14_GBAR} hi={H} he={E} w={170} h={170} />
  );
}

// Trinn for CLIQUE → VERTEX-COVER.
export const N14_VC_STEPS = [
  "G har en klikk med k = 4 noder: {1, 2, 4, 5}. Alle de 6 parene er kanter i G.",
  "Ḡ er komplementet: den har en kant der G ikke har det. Klikken i G er en uavhengig mengde i Ḡ, altså ingen kanter mellom dem i Ḡ.",
  "Da utgjør de andre nodene, {3, 6}, et nodedekke i Ḡ: hver kant i Ḡ må ha et endepunkt utenfor den uavhengige mengden.",
  "Generelt: G har en k-klikk hvis og bare hvis Ḡ har et nodedekke med |V| − k noder. Her er |V| − k = 6 − 4 = 2."
];

export function N14VcStepper() {
  return (
    <N14Stepper label="CLIQUE → VERTEX-COVER" steps={N14_VC_STEPS} render={(i) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="small muted">G</div>
          <N14CliqueVcFig mode="G" />
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="small muted">Ḡ</div>
          <N14CliqueVcFig mode="GBAR" />
        </div>
      </div>
    )} />
  );
}

// Schematisk figur for VERTEX-COVER → HAM-CYCLE. Dette er ideen, ikke hele konstruksjonen.
export const N14_HAM_STEPS = [
  "Vi reduserer fra VERTEX-COVER: finnes et nodedekke med k = 2 noder i Ḡ? Svaret er ja, med {3, 6}.",
  "Widget for hver kant uv. En hamiltonsykel må gå gjennom widgeten. Den kan gå på venstre side, da velger vi u. Den kan gå på høyre side, da velger vi v. Den kan gå på begge sider, da velger vi begge.",
  "Nabolister: for hver node v lager vi en liste av widgetene til kantene ut av v. Sykelen kan besøke hele listen, og da dekkes alle kantene til v.",
  "Selektorer: k noder kobles til starten og slutten av listene. Sykelen velger k lister, og det tilsvarer et nodedekke med k noder.",
  "Hamiltonsykel finnes hvis og bare hvis nodedekke med k noder finnes. Konstruksjonen er polynomisk. Detaljene står på lysark 94–119, og du trenger ideen."
];

function N14HamWidget({ mode }) {
  const wire = { stroke: "#64748b", strokeWidth: 2, fill: "none" };
  const on = { stroke: "var(--pink)", strokeWidth: 4, fill: "none" };
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxHeight: 200 }} role="img" aria-label="Widget og nabolister for VERTEX-COVER-reduksjonen">
      {mode === "widget" && (
        <g>
          <rect x="130" y="50" width="100" height="70" rx="10" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x="180" y="92" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 18, fontWeight: 800 }}>uv</text>
          <path d="M140,50 V20 M220,50 V20 M140,120 V150 M220,120 V150" style={wire} />
          <path d="M140,20 H100 V40" style={on} />
          <text x="60" y="36" style={{ fill: "var(--pink)", fontSize: 12, fontWeight: 800 }}>venstre: u</text>
          <path d="M220,20 H260 V40" style={on} />
          <text x="268" y="36" style={{ fill: "var(--pink)", fontSize: 12, fontWeight: 800 }}>høyre: v</text>
        </g>
      )}
      {mode === "lists" && (
        <g>
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x={60 + i * 90} y="40" width="60" height="50" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
              <text x={90 + i * 90} y="70" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>{"uv" + ["", "", ""][i]}</text>
            </g>
          ))}
          <path d="M120,65 H150 M210,65 H240" style={on} />
          <text x="180" y="120" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>en liste for v: sykelen går gjennom alle widgetene</text>
        </g>
      )}
      {mode === "selectors" && (
        <g>
          <circle cx="90" cy="50" r="18" style={{ fill: "var(--blue-soft)", stroke: "var(--blue)", strokeWidth: 2 }} />
          <text x="90" y="55" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 13, fontWeight: 800 }}>1</text>
          <circle cx="270" cy="50" r="18" style={{ fill: "var(--blue-soft)", stroke: "var(--blue)", strokeWidth: 2 }} />
          <text x="270" y="55" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 13, fontWeight: 800 }}>2</text>
          <rect x="60" y="100" width="240" height="40" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x="180" y="125" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>listen til én node i nodedekket</text>
          <path d="M90,68 V100 M270,68 V100" style={on} />
        </g>
      )}
      {mode === "done" && (
        <g>
          <text x="180" y="60" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 800 }}>Hamiltonsykel ⇔ nodedekke med k noder</text>
          <text x="180" y="100" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13 }}>k selektorer velger k lister, og hver liste er en node i nodedekket.</text>
        </g>
      )}
    </svg>
  );
}

export function N14HamStepper() {
  const modes = ["lists", "widget", "lists", "selectors", "done"];
  return (
    <N14Stepper label="VERTEX-COVER → HAM-CYCLE (idé)" steps={N14_HAM_STEPS} render={(i) => (
      <div>
        {i === 0 && <N14CliqueVcFig mode="GBAR" />}
        {i > 0 && <N14HamWidget mode={i === 1 ? "widget" : i === 2 ? "lists" : i === 3 ? "selectors" : "done"} />}
      </div>
    )} />
  );
}

// Trinn for HAM-CYCLE → TSP. Kanter i G har kostnad 0, andre kanter har kostnad 1, og k = 0.
export const N14_TSP_STEPS = [
  "G fra forelesning 13 har en hamiltonsykel 1–2–4–5–7–6–3–1. Spørsmålet er om den finnes.",
  "TSP-instans: komplett graf der kanter i G har kostnad 0 (tykk teal), og andre kanter har kostnad 1 (stiplet). Vi setter k = 0.",
  "Hamiltonsykelen i G gir en rundtur der hver kant har kostnad 0. Total kostnad er 0, så 0 ≤ k.",
  "Omvendt: en rundtur med kostnad 0 bruker bare kanter i G. Den besøker hver node én gang, så det er en hamiltonsykel i G."
];

export function N14TspStepper() {
  const N = N13_NODES;
  const allPairs = [];
  for (const a of Object.keys(N)) for (const b of Object.keys(N)) if (a < b) allPairs.push([a, b]);
  const isG = (a, b) => N13_EDGES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const cyc = ["1|2", "2|4", "4|5", "5|7", "6|7", "3|6", "1|3"];
  return (
    <N14Stepper label="HAM-CYCLE → TSP" steps={N14_TSP_STEPS} render={(i) => {
      const edges = i === 0 ? N13_EDGES : allPairs;
      const ew = i === 0 ? undefined : allPairs.map(([a, b]) => (isG(a, b) ? "solid" : "dash"));
      const he = {};
      if (i >= 1) N13_EDGES.forEach(([a, b]) => { he[a < b ? a + "|" + b : b + "|" + a] = "var(--teal)"; });
      if (i === 2) cyc.forEach(k => { he[k] = "var(--pink)"; });
      return <N14Graph nodes={N13_NODES} edges={edges} he={he} ew={ew} w={360} h={250} />;
    }} />
  );
}

// Trinn for 3-CNF-SAT → SUBSET-SUM: tabellen fra lysark 136–148.
export const SS_ROWS = [
  { n: "x1", v: [1, 0, 0, 1, 0, 0, 1], sel: true },
  { n: "¬x1", v: [1, 0, 0, 0, 1, 1, 0] },
  { n: "x2", v: [0, 1, 0, 0, 0, 0, 1] },
  { n: "¬x2", v: [0, 1, 0, 1, 1, 1, 0], sel: true },
  { n: "x3", v: [0, 0, 1, 0, 0, 1, 1], sel: true },
  { n: "¬x3", v: [0, 0, 1, 1, 1, 0, 0] },
  { n: "slakk for (4): 1", v: [0, 0, 0, 1, 0, 0, 0] },
  { n: "slakk for (4): 2", v: [0, 0, 0, 2, 0, 0, 0], sel: true },
  { n: "slakk for (5): 1", v: [0, 0, 0, 0, 1, 0, 0], sel: true },
  { n: "slakk for (5): 2", v: [0, 0, 0, 0, 2, 0, 0], sel: true },
  { n: "slakk for (6): 1", v: [0, 0, 0, 0, 0, 1, 0] },
  { n: "slakk for (6): 2", v: [0, 0, 0, 0, 0, 2, 0], sel: true },
  { n: "slakk for (7): 1", v: [0, 0, 0, 0, 0, 0, 1] },
  { n: "slakk for (7): 2", v: [0, 0, 0, 0, 0, 0, 2], sel: true }
];
export const SS_T = [1, 1, 1, 4, 4, 4, 4];

export function N14SubsetTable() {
  const sum = SS_T.map((_, j) => SS_ROWS.filter(r => r.sel).reduce((a, r) => a + r.v[j], 0));
  const ok = sum.every((s, j) => s === SS_T[j]);
  const cell = (v, j) => (
    <td key={j} style={{ textAlign: "center", fontWeight: v ? 800 : 400, color: v ? "var(--fg)" : "var(--muted)", background: v ? "var(--teal-soft)" : "transparent", minWidth: 22 }}>{v}</td>
  );
  return (
    <div style={{ overflowX: "auto", margin: "8px 0" }}>
      <table className="tab" style={{ width: "auto", margin: 0 }}>
        <thead><tr><th>Tall</th>{["x1", "x2", "x3", "(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center" }}>{h}</th>)}<th>valgt</th></tr></thead>
        <tbody>
          {SS_ROWS.map((r, i) => (
            <tr key={i} style={{ background: r.sel ? "var(--teal-soft)" : "transparent" }}>
              <td style={{ whiteSpace: "nowrap", fontSize: 12 }}>{r.n}</td>
              {r.v.map((v, j) => cell(v, j))}
              <td style={{ textAlign: "center" }}>{r.sel ? "✓" : ""}</td>
            </tr>
          ))}
          <tr>
            <td style={{ fontWeight: 800 }}>t</td>
            {SS_T.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 800 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", color: v === SS_T[j] ? "var(--green)" : "var(--red)", fontWeight: 800 }}>{v}</td>)}
            <td style={{ fontSize: 12 }}>{ok ? "stemmer med t" : "stemmer ikke"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// Enkel graf for CLIQUE-eksemplet i tema 4 (samme graf som lysark 83).
export function N14CliqueExampleFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <N14CliqueVcFig mode="G" />
      <figcaption className="small muted">{rt("Klikken {1, 2, 4, 5} er markert. Alle de 6 parene er kanter i G, så den er en 4-klikk.")}</figcaption>
    </figure>
  );
}

// ---------- Kapitlene ----------
export const LECTURE14 = {
  no: "14", title: "NP-komplette problemer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Oversikt og bevisoppskriften", C: function T14t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("å vise NP-kompletthet med én reduksjon (N1, N6). Listen over NP-komplette problemer (N2). At binært ryggsekkproblem og lengste enkle vei er NP-harde (N4, N5).")}</div><div><b>Må forstå:</b> {rt("ideen i bevisene for CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM (N3). Ikke alle detaljene.")}</div><div><b>Trenger ikke til eksamen:</b> {rt("gadgetene i VERTEX-COVER → HAM-CYCLE (lysark 94–119), MIP-kommentaren (lysark 152) og euklidsk TSP.")}</div></div>
            <N14Legend />
            <h3>Hva vi skal vise</h3>
            <p>{rt("Forelesning 13 viste at CIRCUIT-SAT er NP-komplett. Nå viser vi at andre problemer er NP-komplette ved å [[brown:redusere]] fra et problem vi allerede vet er NP-komplett. Vi går ett steg om gangen, og hver reduksjon bevares begge veier.")}</p>
            <N14Table head={["Problem", "Spørsmål", "Sertifikat"]} rows={[
              ["[[blue:CIRCUIT-SAT]]", "Kan utverdien bli $1$?", "innverdiene"],
              ["[[blue:SAT]]", "Kan formelen være sann?", "sannhetsverdiene"],
              ["[[blue:3-CNF-SAT]]", "Kan formelen være sann? Hvert ledd har $3$ literaler.", "sannhetsverdiene"],
              ["[[blue:CLIQUE]]", "Finnes en klikk med $k$ noder?", "$k$ noder"],
              ["[[blue:VERTEX-COVER]]", "Finnes et nodedekke med $k$ noder?", "$k$ noder"],
              ["[[blue:HAM-CYCLE]]", "Finnes en sykel som besøker alle nodene?", "en rekkefølge av nodene"],
              ["[[blue:TSP]]", "Finnes en rundtur med kostnad $\\leq k$?", "en rekkefølge av nodene"],
              ["[[blue:SUBSET-SUM]]", "Finnes en delmengde med sum $t$?", "delmengden"],
              ["[[purple:KNAPSACK]] (N4)", "Finnes et valg med verdi $\\geq k$ og vekt $\\leq W$?", "valget"],
              ["[[purple:LONG-PATH]] (N5)", "Finnes en enkel sti med minst $k$ kanter?", "stien"]
            ]} />
            <h3>Reduksjonskartet</h3>
            <p className="small muted">{rt("Kartet viser alle reduksjonene i pensumet. Hver pil er én reduksjon fra det kjente problemet til det nye.")}</p>
            <N14ChainFig />
            <h3>Bevisoppskriften (lysark 8–13)</h3>
            <ol className="plain">
              <li><b>1. Vis at L ∈ NP.</b> {rt("Finn et [[sky:sertifikat]] som kan sjekkes i polynomisk tid.")}</li>
              <li><b>2. Velg et kjent NP-komplett språk</b> {rt("$L'$.")}</li>
              <li><b>3. Lag en polynomisk algoritme</b> {rt("som beregner $f$, og oversetter instanser av $L'$ til instanser av $L$.")}</li>
              <li><b>4. Vis at svaret bevares:</b> {rt("$x \\in L'$ hvis og bare hvis $f(x) \\in L$, for alle $x$.")}</li>
            </ol>
            <div className="rule"><b>Retningen:</b> {rt("$L' \\leq_P L$ betyr at vi reduserer fra det kjente $L'$ til det nye $L$. Derfor viser vi at $L$ er NP-hard.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("om vi vil vise at $X$ er vanskelig, må vi redusere til $X$ fra noe vi vet er vanskelig. En reduksjon fra det nye problemet sier ingenting om hardheten til det.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "CIRCUIT-SAT og SAT", C: function T14t2() {
        return (
          <div>
            <N14Legend />
            <h3>CIRCUIT-SAT (repetisjon)</h3>
            <p>{rt("Alt i NP reduserer til CIRCUIT-SAT (Cook-Levin, forelesning 13). Nå reduserer vi videre fra CIRCUIT-SAT til SAT, og da er SAT NP-komplett.")}</p>
            <div className="rule"><b>SAT:</b> {rt("instans: en logisk formel $\\varphi$. Spørsmål: finnes det en tilordning der $\\varphi$ er sann? Sertifikatet er tilordningen.")}</div>
            <h3>Reduksjon: CIRCUIT-SAT ≤ SAT</h3>
            <N14CircuitStepper />
            <div className="rule"><b>Hvorfor er reduksjonen rask?</b> {rt("Hver port gir bare et konstant antall ledd. Størrelsen på formelen er proporsjonal med antall porter.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("en direkte oversettelse fra krets til formel kan bli eksponentielt stor, fordi en delkrets kan brukes mange ganger. Derfor gir vi hver port en egen variabel (lysark 32–33).")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("SAT er NP-komplett: i NP, siden tilordningen er et sertifikat, og NP-hard, siden CIRCUIT-SAT reduserer til det.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "3-CNF-SAT", C: function T14t3() {
        return (
          <div>
            <N14Legend />
            <h3>CNF og 3-CNF</h3>
            <N14ThreeCnfFig />
            <div className="rule"><b>CNF:</b> {rt("en konjunksjon av disjunksjoner av literaler. Hvert ledd er en OR, og leddene er koblet med AND.")}</div>
            <div className="rule"><b>3-CNF:</b> {rt("CNF der hvert ledd har nøyaktig tre literaler.")}</div>
            <div className="rule"><b>3-CNF-SAT:</b> {rt("instans: en formel på 3-CNF-form. Spørsmål: kan den være sann? Sertifikatet er tilordningen, og den sjekkes i polynomisk tid.")}</div>
            <h3>Reduksjon: SAT ≤ 3-CNF-SAT</h3>
            <N14SatStepper />
            <div className="warn"><b>Snubletråd:</b> {rt("å bruke sannhetstabell på hele formelen gir eksponentiell størrelse. Vi bruker sannhetstabell bare for én likhet om gangen, med høyst tre variabler, slik at størrelsen forblir polynomisk.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("3-CNF-SAT er NP-komplett: i NP, og SAT reduserer til det.")}</div>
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
            <N14CliqueExampleFig />
            <div className="rule"><b>CLIQUE:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes en klikk med $k$ noder? En klikk er noder der alle parene er kanter.")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av $k$ noder. Vi sjekker at alle $\\binom{k}{2}$ parene er kanter. Dermed er CLIQUE i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ CLIQUE</h3>
            <N14CliqueStepper />
            <div className="rule"><b>Hvorfor fungerer det?</b> {rt("En klikk velger én sann literal fra hvert ledd. Literalene i klikken strider ikke mot hverandre, fordi motsatte literaler ikke har kant. Da kan vi sette variablene slik at alle de valgte literalene er sanne. Omvendt gir en tilordning som gjør φ sann én sann literal i hvert ledd, og de danner en klikk med $k$ noder.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("kanter mellom motsatte literaler, som $x_1$ og $\\neg x_1$, må fjernes. Ellers kan en klikk velge $x_1$ og $\\neg x_1$ sammen, og da finnes ingen tilordning.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("CLIQUE er NP-komplett: i NP, og 3-CNF-SAT reduserer til det.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "VERTEX-COVER", C: function T14t5() {
        return (
          <div>
            <N14Legend />
            <h3>Nodedekke</h3>
            <div className="rule"><b>Nodedekke:</b> {rt("en mengde noder der hver kant har minst ett endepunkt i mengden.")}</div>
            <div className="rule"><b>VERTEX-COVER:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes et nodedekke med $k$ noder?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av $k$ noder. Vi sjekker at hver kant dekkes. Dermed er VERTEX-COVER i NP.")}</div>
            <h3>Reduksjon: CLIQUE ≤ VERTEX-COVER</h3>
            <N14VcStepper />
            <div className="rule"><b>Hvorfor fungerer det?</b> {rt("En uavhengig mengde i $\\bar{G}$ er en mengde uten kanter i $\\bar{G}$, altså en klikk i $G$. Nodene utenfor en uavhengig mengde dekker alle kantene i $\\bar{G}$. Derfor er $k$-klikk i $G$ det samme som $(|V| - k)$-nodedekke i $\\bar{G}$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("riktig $k$ er $|V| - k$, ikke $k$. Ellers blir reduksjonen feil.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("VERTEX-COVER er NP-komplett: i NP, og CLIQUE reduserer til det.")}</div>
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
            <N14Graph nodes={N13_NODES} edges={N13_EDGES} hi={{ "1": "var(--pink)", "2": "var(--pink)", "4": "var(--pink)", "5": "var(--pink)", "7": "var(--pink)", "6": "var(--pink)", "3": "var(--pink)" }} he={{ "1|2": "var(--pink)", "2|4": "var(--pink)", "4|5": "var(--pink)", "5|7": "var(--pink)", "6|7": "var(--pink)", "3|6": "var(--pink)", "1|3": "var(--pink)" }} w={360} h={250} />
            <p className="small muted">{rt("Hamiltonsykelen $1\\text{-}2\\text{-}4\\text{-}5\\text{-}7\\text{-}6\\text{-}3\\text{-}1$ besøker hver node nøyaktig én gang (samme graf som forelesning 13).")}</p>
            <div className="rule"><b>HAM-CYCLE:</b> {rt("instans: en urettet graf. Spørsmål: finnes en sykel som besøker hver node nøyaktig én gang?")}</div>
            <div className="rule"><b>TSP:</b> {rt("instans: en komplett vektet graf og $k$. Spørsmål: finnes en rundtur som besøker hver node én gang, med total kostnad $\\leq k$?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("for begge er det en rekkefølge av nodene. For HAM-CYCLE sjekker vi at etterfølgende noder, også siste og første, er naboer. For TSP summerer vi kostnadene.")}</div>
            <h3>Reduksjon: VERTEX-COVER ≤ HAM-CYCLE (idé)</h3>
            <N14HamStepper />
            <h3>Reduksjon: HAM-CYCLE ≤ TSP</h3>
            <N14TspStepper />
            <div className="rule"><b>Hvorfor fungerer det?</b> {rt("Kantene i $G$ har kostnad $0$, og andre kanter har kostnad $1$. Med $k = 0$ må rundturen bruke bare kanter i $G$. Det er akkurat en hamiltonsykel i $G$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("TSP i reduksjonen er en komplett graf, så vi må legge til kanter med kostnad $1$. Ellers finnes ikke rundturen.")}</div>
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
            <div className="rule"><b>SUBSET-SUM:</b> {rt("instans: tall $a_1, \\ldots, a_n$ og et mål $t$. Spørsmål: finnes en delmengde med sum $t$?")}</div>
            <p className="small muted">{rt("Eksempel: $S = \\{1, 2, 4, 7, 9\\}$ og $t = 12$. Svaret er ja, for $1 + 2 + 9 = 12$.")}</p>
            <div className="rule"><b>Sertifikat:</b> {rt("delmengden. Vi summerer tallene i polynomisk tid. Dermed er SUBSET-SUM i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ SUBSET-SUM</h3>
            <p>{rt("Vi antar to enkle ting om formelen (lysark 133–135): ingen ledd inneholder både $x$ og $\\neg x$, og hver variabel står i minst ett ledd.")}</p>
            <div className="rule"><b>Tallene:</b> {rt("hver literal har ett tall. Tallet har et siffer per variabel, og et siffer per ledd. Tallet for $x_i$ har $1$ i sifferet til $x_i$, og $1$ i sifferet til hvert ledd der $x_i$ står. Tallet for $\\neg x_i$ gjør det samme med $\\neg x_i$.")}</div>
            <div className="rule"><b>Slakk:</b> {rt("hvert ledd har to slakktall, med verdiene $1$ og $2$. Sifferet for leddet i målet er $4$. Hvert ledd kan da få $1$, $2$ eller $3$ fra slakken, i tillegg til de sanne literalene.")}</div>
            <p>{rt("Tabellen under er konstruert for formelen $(x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$. De valgte radene svarer til tilordningen $x_1 = 1$, $x_2 = 0$, $x_3 = 1$.")}</p>
            <N14SubsetTable />
            <div className="rule"><b>Hvorfor fungerer det?</b> {rt("Sifferet for $x_i$ i målet er $1$, så vi velger akkurat én av $x_i$ og $\\neg x_i$. Sifferet for hvert ledd er $4$, og slakket kan bare fylle det som mangler. Det går bare hvis minst én literal i leddet er sann. Da svarer delsummen til en tilordning som gjør φ sann.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("tallene blir store, og for at reduksjonen skal fungere må vi kunne håndtere dem. Lysark 149 peker på dette: tallene har polynomisk mange siffer, og det er ikke konstant størrelse i RAM-modellen.")}</div>
            <h3>Reduksjon: SUBSET-SUM ≤ binært ryggsekkproblem (N4)</h3>
            <div className="rule"><b>Konstruksjon:</b> {rt("sett verdi lik vekt for hver gjenstand: $v_i = w_i = a_i$. Sett $W = t$ og $k = t$.")}</div>
            <div className="rule"><b>Hvorfor fungerer det?</b> {rt("En valgmengde med vekt $\\leq t$ og verdi $\\geq t$ må ha vekt og verdi lik $t$. Det er akkurat en delmengde med sum $t$.")}</div>
            <div className="rule"><b>Konsekvens:</b> {rt("det binære ryggsekkproblemet er NP-hardt (appendiks E i pensumheftet). Det gir også en pseudopolynomisk løsning på SUBSET-SUM, med tid $O(nt)$.")}</div>
            <div className="rule"><b>Lengste enkle vei (N5):</b> {rt("reduksjonen fra HAM-CYCLE er i forelesning 13. Lengste enkle vei er derfor NP-hard.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("binært ryggsekkproblem har en tabellløsning med tid $\\Theta(nW)$. Det er ikke polynomisk, fordi $W$ kan være eksponentielt stor i antall bits (forelesning 13).")}</div>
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
            <h3>Hva må du kunne?</h3>
            <N14Table head={["Kategori", "Innhold"]} rows={[
              ["[[green:Må kunne til eksamen]]", "bevisoppskriften i fire steg. Listen over de NP-komplette problemene (N2). Reduksjonene i kartet: SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM. Knapsack og lengste enkle vei er NP-harde (N4, N5)."],
              ["[[blue:Må forstå]]", "ideen i hver reduksjon: hvilke ledd, noder, kanter eller tall som svarer til hva i det andre problemet, og hvorfor svaret bevares begge veier."],
              ["[[brown:Trenger ikke]]", "gadgetene i VERTEX-COVER → HAM-CYCLE, MIP-kommentaren (lysark 152) og euklidsk TSP. Vi trenger ikke bevise alle detaljene."]
            ]} />
            <h3>Hvordan reduksjonene henger sammen</h3>
            <p>{rt("En pil er en reduksjon. Hvis du kjenner én pil, kjenner du både hva som er vanskelig og hva som er lett å bevise.")}</p>
            <N14ChainFig />
            <div className="rule"><b>Retning:</b> {rt("hver pil går fra et kjent NPC-problem til et nytt. Kjeden viser at alle problemene er like vanskelige.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("reduksjoner viser bare at problemene er like vanskelige. De sier ingenting om hvor raskt en løsning finnes. Hvis én av dem løses i polynomisk tid, er alle det.")}</div>
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T14t9() {
        return (
          <div>
            <N14Legend />
            <N14Table head={["Problem", "Sertifikat", "Reduser fra", "Husk"]} rows={[
              ["[[blue:CIRCUIT-SAT]]", "innverdier", "alt i NP (Cook-Levin)", "første NPC"],
              ["[[blue:SAT]]", "sanne verdier", "CIRCUIT-SAT", "ett ledd per port"],
              ["[[blue:3-CNF-SAT]]", "sanne verdier", "SAT", "hvert ledd har $3$ literaler"],
              ["[[blue:CLIQUE]]", "$k$ noder", "3-CNF-SAT", "ingen kant mellom motsatte literaler"],
              ["[[blue:VERTEX-COVER]]", "$k$ noder", "CLIQUE", "komplement, med $|V| - k$"],
              ["[[blue:HAM-CYCLE]]", "rekkefølge", "VERTEX-COVER", "widgets og selektorer"],
              ["[[blue:TSP]]", "rundtur", "HAM-CYCLE", "kostnad $0$ og $1$, grense $k = 0$"],
              ["[[blue:SUBSET-SUM]]", "delmengde", "3-CNF-SAT", "slakk, sifferet $4$ i målet"],
              ["[[purple:KNAPSACK]]", "valg", "SUBSET-SUM", "verdi = vekt"],
              ["[[purple:LONG-PATH]]", "sti", "HAM-CYCLE", "dupliser én node (forelesning 13)"]
            ]} />
            <div className="rule"><b>Huskeregel:</b> reduser fra det vanskelige problemet, og sjekk ja og nei i begge retninger.</div>
            <div className="warn"><b>Eksamensfeller:</b> {rt("retningen (reduser fra kjent NPC). Klikk i $G$ gir nodedekke med $|V| - k$, ikke $k$. NP-harde problemer trenger ikke være i NP. $P = NP$ er åpent. Pseudopolynomisk er ikke polynomisk.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_14 = LECTURE14;
