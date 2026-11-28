// Migrert fra TDT4120-artifacten (46-lec13.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, rt } from "../shared/felles-komponenter";
import { GraphBoard } from "../forelesning-08/lec8-tegning";
import { SimSteps } from "../forelesning-12/lec12-sim";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 13: NP-kompletthet (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.1–34.3 (P, NP, co-NP, reduksjoner, NP-kompletthet, CIRCUIT-SAT), appendiks B.2 (søk, beslutning, optimering) og appendiks E i pensumheftet (ryggsekk).
// Lysarkene forelesn13.pdf (242 sider) er kilden for alle pseudokoder. Alle linjene er lest av sidene.
// Kilden mangler for HAS-LONG-PATH: lysarkene viser den som grå blokk (side 70), og vi har ingen kode for den.
// Derfor behandler vi den som en svart boks. Vi bruker bare at den svarer riktig.

// Graf G fra lysarkene (side 69): 7 noder. Hamiltonsykelen er 1–2–4–5–7–6–3–1.
export const N13_NODES = { "1": [128, 46], "2": [73, 103], "3": [260, 103], "4": [166, 149], "5": [73, 195], "6": [260, 195], "7": [166, 231] };
export const N13_EDGES = [["1", "2"], ["1", "3"], ["2", "3"], ["2", "4"], ["2", "5"], ["3", "4"], ["3", "6"], ["4", "5"], ["4", "6"], ["5", "6"], ["5", "7"], ["6", "7"]];
// G' etter linje 2–4 i HAS-HAM-CYCLE: ny node 1' med kanter til 2 og 3, som er naboene til 1.
export const N13_HAM_NODES = { ...N13_NODES, "1'": [203, 46] };
export const N13_HAM_ALL = N13_EDGES.concat([["1'", "2"], ["1'", "3"]]);

// ---------- Pseudokode nøyaktig fra lysarkene ----------
// Tittelen står i PseudoBlock.title, så linjene under er nummerert 1, 2, 3 … som på lysarkene.
export const N13_HAS_SHORT = [
  "BFS(G, u)",
  "return v.d ≤ k"
];
export const N13_FIND_PATH_K = [
  "// TODO: Find shortest path p from s to t",
  "if the length of p is at most k",
  "  return p",
  "else return NIL"
];
export const N13_FIND_SHORTEST = [
  "for k = 0 to |G.V| − 1",
  "  // TODO: Find a path p with length ≤ k from s to t",
  "  if p ≠ NIL",
  "    return p"
];
export const N13_FIND_WEIGHTED = [
  "let p be some path s ⇝ t",
  "lo, hi = 0, w(p)",
  "while lo < hi",
  "  k = ⌊(lo + hi)/2⌋",
  "  // TODO: Find a path q with w(q) ≤ k",
  "  if q ≠ NIL",
  "    p, hi = q, k",
  "    else lo = k + 1",
  "return p"
];
export const N13_FIND_PATH_REC = [
  "for each vertex v in G.Adj[s]",
  "  // TODO: Is there a path from v to t?",
  "  if there is such a path",
  "    p = FIND-PATH(G, v, t)",
  "    return ⟨s, v, p₁, . . . , t⟩",
  "return NIL"
];
export const N13_HAM_REDUCTION = [
  "choose some vertex u",
  "add a new vertex u'",
  "for each vertex v in G.Adj[u]",
  "  add the edge (u', v)",
  "k = |G.V| − 1",
  "return HAS-LONG-PATH(G, u, u', k)"
];
export const N13_VERIFY_SHORT = [
  "if n − 1 > k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "return TRUE"
];
export const N13_VERIFY_LONG = [
  "if n − 1 < k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "return TRUE"
];

export const N13Style = () => <style>{".n13 table.tab{display:table;overflow:visible}.n13 table.tab th,.n13 table.tab td{white-space:normal}"}</style>;

export function N13Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[blue:$x$]] instans · [[sky:$c$]] sertifikat · [[brown:$f$]] reduksjon · [[teal:$A$]] kjent problem · [[pink:$B$]] nytt problem")}
    </p>
  );
}

// Figur 1: de tre problemtypene og hvordan de henger sammen, med Has-Short-Path som eksempel.
export function N13TypesFig() {
  const box = (x, y, t, s, c) => (
    <g key={t}>
      <rect x={x} y={y} width="150" height="58" rx="12" style={{ fill: c.soft, stroke: c.col, strokeWidth: 2 }} />
      <text x={x + 75} y={y + 24} textAnchor="middle" style={{ fill: c.col, fontSize: 15, fontWeight: 800 }}>{t}</text>
      <text x={x + 75} y={y + 44} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>{s}</text>
    </g>
  );
  const blue = { soft: "var(--blue-soft)", col: "var(--blue)" };
  const purple = { soft: "var(--purple-soft)", col: "var(--purple)" };
  const teal = { soft: "var(--teal-soft)", col: "var(--teal)" };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxHeight: 230 }} role="img" aria-label="Søk, beslutning og optimering for korteste sti">
        <defs>
          <marker id="n13t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
        </defs>
        {box(10, 20, "Søk", "finn en sti fra u til v", teal)}
        {box(200, 20, "Optimering", "finn den korteste stien", purple)}
        {box(105, 130, "Beslutning", "finnes det en sti med ≤ k kanter?", blue)}
        <line x1="160" y1="49" x2="196" y2="49" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="178" y="42" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>sjekk</text>
        <line x1="240" y1="80" x2="200" y2="126" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="290" y="112" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>terskling: k</text>
        <line x1="82" y1="128" x2="60" y2="82" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="40" y="112" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>finn steg for steg</text>
      </svg>
    </figure>
  );
}

// Figur 2: Venn-diagram over klassene. P ligger i NP og co-NP. NP-komplette problemer er i NP og NP-harde.
// Ukjent: om NP-hard og co-NP overlapper. Derfor tegnes ingen overlapp der.
export function N13Venn() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 250" width="100%" style={{ display: "block", maxHeight: 270 }} role="img" aria-label="Venn-diagram for P, NP, co-NP, NP-hard og NP-komplett">
        <rect x="3" y="3" width="354" height="244" rx="12" style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 2 }} />
        <text x="12" y="22" style={{ fill: "var(--muted)", fontSize: 12, fontWeight: 700 }}>Alle beslutningsproblemer</text>
        <ellipse cx="150" cy="120" rx="120" ry="90" style={{ fill: "rgba(37,99,235,0.14)", stroke: "var(--blue)", strokeWidth: 2 }} />
        <ellipse cx="230" cy="100" rx="110" ry="80" style={{ fill: "rgba(124,58,237,0.10)", stroke: "var(--purple)", strokeWidth: 2, strokeDasharray: "6 4" }} />
        <circle cx="120" cy="190" r="45" style={{ fill: "rgba(219,39,119,0.10)", stroke: "var(--pink)", strokeWidth: 2, strokeDasharray: "4 4" }} />
        <ellipse cx="190" cy="110" rx="45" ry="35" style={{ fill: "rgba(15,148,136,0.28)", stroke: "var(--teal)", strokeWidth: 2 }} />
        <text x="190" y="116" textAnchor="middle" style={{ fill: "var(--teal)", fontSize: 17, fontWeight: 800 }}>P</text>
        <text x="60" y="70" style={{ fill: "var(--blue)", fontSize: 15, fontWeight: 800 }}>NP</text>
        <text x="300" y="70" textAnchor="middle" style={{ fill: "var(--purple)", fontSize: 14, fontWeight: 800 }}>co-NP</text>
        <text x="120" y="200" textAnchor="middle" style={{ fill: "var(--red)", fontSize: 13, fontWeight: 800 }}>NPC</text>
      </svg>
      <figcaption className="small muted">
        <span style={{ color: "var(--teal)", fontWeight: 700 }}>Grønn</span> = P, som ligger i både NP og co-NP. <span style={{ color: "var(--blue)", fontWeight: 700 }}>Blå</span> = NP. <span style={{ color: "var(--purple)", fontWeight: 700 }}>Lilla stiplet</span> = co-NP. <span style={{ color: "var(--pink)", fontWeight: 700 }}>Rosa stiplet</span> = NP-hard, som kan ligge utenfor NP. <span style={{ color: "var(--red)", fontWeight: 700 }}>NPC</span> = NP og NP-hard. Dette er den vanlige tegningen, men ingen vet om det er riktig.
      </figcaption>
    </figure>
  );
}

// Figur 3: reduksjon. Pilen går fra det kjente vanskelige problemet A til det nye problemet B.
export function N13ReduksjonFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 210" width="100%" style={{ display: "block", maxHeight: 250 }} role="img" aria-label="Reduksjon fra A til B: pilen går fra det kjente problemet til det nye">
        <defs>
          <marker id="n13ra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#b45309" /></marker>
          <marker id="n13rr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#c81e1e" /></marker>
        </defs>
        <text x="180" y="24" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Vi viser at B er minst like vanskelig ved å redusere fra A til B</text>
        <rect x="12" y="62" width="120" height="70" rx="12" style={{ fill: "var(--teal-soft)", stroke: "var(--teal)", strokeWidth: 2 }} />
        <text x="72" y="91" textAnchor="middle" style={{ fill: "var(--teal)", fontSize: 19, fontWeight: 800 }}>A</text>
        <text x="72" y="114" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>kjent, vanskelig</text>
        <rect x="228" y="62" width="120" height="70" rx="12" style={{ fill: "var(--pink-soft)", stroke: "var(--pink)", strokeWidth: 2 }} />
        <text x="288" y="91" textAnchor="middle" style={{ fill: "var(--pink)", fontSize: 19, fontWeight: 800 }}>B</text>
        <text x="288" y="114" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>nytt problem</text>
        <line x1="138" y1="97" x2="220" y2="97" stroke="#b45309" strokeWidth="4" markerEnd="url(#n13ra)" />
        <text x="179" y="86" textAnchor="middle" style={{ fill: "#b45309", fontSize: 15, fontWeight: 800 }}>f</text>
        <text x="179" y="120" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>x ↦ f(x)</text>
        <path d="M228,150 C205,190 155,190 132,150" fill="none" stroke="#c81e1e" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#n13rr)" />
        <text x="180" y="200" textAnchor="middle" style={{ fill: "#c81e1e", fontSize: 11, fontWeight: 700 }}>feil retning: sier ingenting om B</text>
      </svg>
      <figcaption className="small muted">{rt("Brun pil ($f$): riktig retning, fra det kjente vanskelige problemet [[teal:$A$]] til det nye [[pink:$B$]]. Rød stiplet pil: feil retning.")}</figcaption>
    </figure>
  );
}

// Figur 4: binær kodeing av input. Nabomatrisen for en graf med 3 noder gir en bitstreng på 9 bits.
export function N13EncodingFig() {
  const M = [[0, 1, 0], [1, 0, 1], [0, 1, 0]];
  const bits = "010101010".split("");
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10 }}>
        <div>
          <div className="small muted" style={{ marginBottom: 4 }}>Nabomatrise for en graf med 3 noder</div>
          <table className="tab" style={{ width: "auto", margin: 0 }}>
            <tbody>
              {M.map((r, i) => (
                <tr key={i}>{r.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 800, background: v ? "var(--green-soft)" : "transparent", color: v ? "var(--green)" : "var(--muted)", minWidth: 30 }}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--muted)" }}>→</div>
        <div>
          <div className="small muted" style={{ marginBottom: 4 }}>Radene skrevet etter hverandre: 9 bits</div>
          <div style={{ display: "flex", gap: 4 }}>
            {bits.map((b, i) => (
              <span key={i} style={{ display: "inline-grid", placeItems: "center", width: 26, height: 30, borderRadius: 6, fontWeight: 800, background: b === "1" ? "var(--green)" : "var(--line)", color: b === "1" ? "#fff" : "var(--fg)" }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="small muted">Input-størrelsen er antall bits i encodingen, ikke antall noder. Det er bitene som teller når vi måler kjøretid.</figcaption>
    </figure>
  );
}

// Figur 5: tallet W i bits. Antall bokser er antall bits, og det vokser med logaritmen av W.
export function N13BitsFig() {
  const w1000 = "1111101000".split("");
  const w40 = ("1" + "0".repeat(40)).split("");
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10 }}>
        <div className="small"><b>W = 1000</b> skrevet i binær: 10 bits</div>
        <div style={{ display: "flex", gap: 3, margin: "4px 0 10px" }}>
          {w1000.map((b, i) => <span key={i} style={{ display: "inline-grid", placeItems: "center", width: 22, height: 24, borderRadius: 5, fontWeight: 800, fontSize: 13, background: b === "1" ? "var(--amber)" : "var(--line)", color: b === "1" ? "#fff" : "var(--fg)" }}>{b}</span>)}
        </div>
        <div className="small"><b>W = 2<sup>40</sup></b>: 41 bits (en 1-er og 40 nuller)</div>
        <div style={{ display: "flex", gap: 2, margin: "4px 0" }}>
          {w40.map((b, i) => <span key={i} style={{ display: "inline-block", width: 7, height: 18, borderRadius: 2, background: b === "1" ? "var(--amber)" : "var(--line)" }} />)}
        </div>
      </div>
      <figcaption className="small muted">{rt("Med $n = 100$ gjenstander tar $n \\cdot W$ steg: ca. $10^5$ for $W = 1000$, og ca. $10^{14}$ for $W = 2^{40}$. Tallet $W$ blir eksponentielt stort i forhold til antall bits.")}</figcaption>
    </figure>
  );
}

// Figur 6: kretsen y = (x1 og x2) eller ikke x1. Med x1 = 0 blir y = 1.
export function N13CircuitFig() {
  const gate = (x, y, w, h, t) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width={w} height={h} rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const wire = { stroke: "#64748b", strokeWidth: 2, fill: "none" };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxHeight: 230 }} role="img" aria-label="En boolsk krets med tre porter">
        <circle cx="30" cy="60" r="14" style={{ fill: "var(--blue-soft)", stroke: "var(--blue)", strokeWidth: 2 }} />
        <text x="30" y="65" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 12, fontWeight: 800 }}>x1</text>
        <circle cx="30" cy="150" r="14" style={{ fill: "var(--blue-soft)", stroke: "var(--blue)", strokeWidth: 2 }} />
        <text x="30" y="155" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 12, fontWeight: 800 }}>x2</text>
        {gate(100, 40, 60, 40, "NOT")}
        {gate(170, 90, 60, 50, "AND")}
        {gate(250, 60, 60, 60, "OR")}
        <path d="M44,60 H100" style={wire} />
        <path d="M44,60 H60 V105 H170" style={wire} />
        <path d="M44,150 H120 V125 H170" style={wire} />
        <path d="M160,60 H205 V75 H250" style={wire} />
        <path d="M230,115 H240 V105 H250" style={wire} />
        <path d="M310,90 H340" style={{ stroke: "#15803d", strokeWidth: 3, fill: "none" }} />
        <text x="346" y="95" textAnchor="start" style={{ fill: "#15803d", fontSize: 14, fontWeight: 800 }}>y</text>
        <text x="180" y="190" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>y = (x1 og x2) eller (ikke x1)</text>
      </svg>
      <figcaption className="small muted">{rt("Ja-instans: med $x_1 = 0$ blir NOT lik 1, og så blir $y = 1$, uansett $x_2$. Svaret er ja, fordi det finnes en inngang som gir 1.")}</figcaption>
    </figure>
  );
}

// Figur 7: Cook-Levin-ideen. Vi låser x inn i kretsen, og lar y være frie innganger.
export function N13CookFig() {
  const box = (x, y, w, h, t, s, c) => (
    <g key={t}>
      <rect x={x} y={y} width={w} height={h} rx="10" style={{ fill: c.soft, stroke: c.col, strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" style={{ fill: c.col, fontSize: 14, fontWeight: 800 }}>{t}</text>
      <text x={x + w / 2} y={y + 38} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>{s}</text>
    </g>
  );
  const blue = { soft: "var(--blue-soft)", col: "var(--blue)" };
  const teal = { soft: "var(--teal-soft)", col: "var(--teal)" };
  const amber = { soft: "var(--amber-soft, #fef3c7)", col: "var(--amber, #b45309)" };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 170" width="100%" style={{ display: "block", maxHeight: 210 }} role="img" aria-label="Krets for verifikasjonsalgoritmen A(x, y) med x låst og y fri">
        <defs>
          <marker id="n13ck" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
        </defs>
        {box(8, 20, 100, 52, "x (låst)", "instansen som konstanter", blue)}
        {box(8, 100, 100, 52, "y (fri)", "sertifikatet, frie innganger", amber)}
        {box(140, 50, 130, 70, "krets for A", "simulerer A(x, y)", teal)}
        {box(296, 58, 58, 54, "utgang", "1 = ja", blue)}
        <line x1="108" y1="46" x2="136" y2="78" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13ck)" />
        <line x1="108" y1="126" x2="136" y2="98" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13ck)" />
        <line x1="270" y1="85" x2="292" y2="85" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13ck)" />
        <text x="180" y="150" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>x ∈ L hvis og bare hvis det finnes en y med A(x, y) = 1</text>
      </svg>
      <figcaption className="small muted">{rt("Vi bygger inn den kjente instansen $x$ i kretsen. Da finnes det en tilordning til $y$ som gir 1 ut, hvis og bare hvis $x$ er med i språket.")}</figcaption>
    </figure>
  );
}

// Simulering 1: VERIFY-SHORT-PATH på G fra lysarkene, med u = 1, v = 7 og k = 4.
export const N13_VERIFY_STEPS = [
  { banner: "Spørsmål: finnes det en sti fra 1 til 7 med høyst 4 kanter?", what: "Vi får et forslag p = (1, 2, 4, 5, 7). Det er et sertifikat, og vi må sjekke at det holder.", why: "Å sjekke et gitt forslag er enklere enn å lete etter en sti selv.", edges: N13_EDGES, state: {}, tree: [], cur: null },
  { banner: "Linje 1: n − 1 > k? Her er n − 1 = 4 og k = 4", what: "Stien har 5 noder, altså 4 kanter. Den er ikke for lang, så vi går videre.", why: "Lengdesjekken er bare én sammenligning.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: null },
  { banner: "Linje 3: p[1] = u og p[n] = v", what: "Stien starter i 1 og slutter i 7.", why: "En sti må starte og slutte der vi ber om.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: null },
  { banner: "Linje 6, i = 1: (1, 2) ∈ G.E", what: "1–2 er en kant.", why: "Hvert par i stien må være en kant i G.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: "1-2" },
  { banner: "Linje 6, i = 2: (2, 4) ∈ G.E", what: "2–4 er en kant.", why: "Vi sjekker ett par om gangen.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2"], cur: "2-4" },
  { banner: "Linje 6, i = 3: (4, 5) ∈ G.E", what: "4–5 er en kant.", why: "Det er n − 1 = 4 slike sjekker totalt.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4"], cur: "4-5" },
  { banner: "Linje 6, i = 4: (5, 7) ∈ G.E", what: "5–7 er en kant. Alle parene er kanter.", why: "Ingen linje ga FALSE, så vi kommer til linje 8.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4", "4-5"], cur: "5-7" },
  { banner: "Linje 8: return TRUE. Sertifikatet holder.", what: "Det tok bare 4 kantsjekker. Vi lette ikke etter stien selv.", why: "Ja-svaret kan dermed sjekkes raskt med sertifikatet.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4", "4-5", "5-7"], cur: null },
  { banner: "Ugyldig sertifikat: p = (1, 2, 6, 7)", what: "Stien har 3 kanter, så lengden er lov. Men (2, 6) er ikke en kant, og vi kommer til linje 7.", why: "Ett manglende par er nok til å forkaste sertifikatet.", edges: N13_EDGES, state: { "1": "b", "7": "b", "6": "g" }, tree: ["1-2"], cur: "2-6" },
  { banner: "Linje 7: return FALSE", what: "Sertifikatet er ugyldig. Det betyr ikke at det ikke finnes noen sti, bare at dette forslaget ikke er en sti med høyst 4 kanter.", why: "Å verifisere sier noe om sertifikatet. Svaret på spørsmålet krever et gyldig sertifikat for ja.", edges: N13_EDGES, state: { "1": "b", "7": "b", "6": "g" }, tree: ["1-2"], cur: null }
];

export function N13VerifySim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Verifisere et sertifikat for korteste sti</b>
      <div className="small muted">Samme graf som i lysarkene (side 69). Grønne kanter er sjekket og godkjent.</div>
      <SimSteps steps={N13_VERIFY_STEPS} render={st => <GraphBoard nodes={N13_NODES} edges={st.edges} state={st.state} tree={st.tree} curEdge={st.cur} h={250} />} />
    </section>
  );
}

// Simulering 2: HAS-HAM-CYCLE reduserer til HAS-LONG-PATH. Kopien 1' kobles til naboene til 1.
export const N13_HAM_STEPS = [
  { banner: "Har G en hamiltonsykel?", what: "G har 7 noder. En hamiltonsykel besøker hver node nøyaktig én gang og kommer tilbake til start.", why: "Vi reduserer HAM-CYCLE til LONG-PATH i stedet for å lete etter syklusen direkte.", edges: N13_EDGES, state: {}, tree: [] },
  { banner: "Linje 1: velg u = 1", what: "Vi kan velge hvilken som helst node. Node 1 er nabo til 2 og 3.", why: "u er stedet der vi åpner syklusen.", edges: N13_EDGES, state: { "1": "b" }, tree: [] },
  { banner: "Linje 2–4: ny node u' = 1' med kanter til 2 og 3", what: "1' får kantene til de samme naboene som 1 har, altså 2 og 3.", why: "En lang sti fra 1 til 1' må da gå gjennom alle nodene før den kommer tilbake.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "g" }, tree: [] },
  { banner: "Linje 5: k = |G.V| − 1 = 8 − 1 = 7", what: "Etter linje 2 har grafen 8 noder, altså én mer enn G. Derfor blir k = 7.", why: "Vi ber om en sti med 7 kanter, som besøker alle de 8 nodene.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "g" }, tree: [] },
  { banner: "Linje 6: HAS-LONG-PATH gir ja, med stien 1 → 2 → 4 → 5 → 7 → 6 → 3 → 1'", what: "HAS-LONG-PATH er en svart boks her: vi vet ikke hvordan den fungerer. Vi bruker bare at den svarer riktig.", why: "Svaret er ja, så det finnes en lang sti med 7 kanter.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "b" }, tree: ["1-2", "2-4", "4-5", "5-7", "7-6", "6-3", "3-1'"] },
  { banner: "Fjern 1' og sett 1 på slutten: 1 → 2 → 4 → 5 → 7 → 6 → 3 → 1 er en hamiltonsykel i G", what: "Stien i G' blir til en sykel i G. Det er G sin hamiltonsykel.", why: "Dermed er HAM-CYCLE ≤P LONG-PATH: hvis LONG-PATH er polynomisk, er HAM-CYCLE det også.", edges: N13_EDGES, state: {}, tree: ["1-2", "2-4", "4-5", "5-7", "7-6", "6-3", "3-1"] }
];

export function N13HamSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Reduksjon: HAM-CYCLE til LONG-PATH</b>
      <div className="small muted">Samme graf som i lysarkene (side 69). Den lange stien har k = 7 kanter.</div>
      <SimSteps steps={N13_HAM_STEPS} render={st => <GraphBoard nodes={N13_HAM_NODES} edges={st.edges} state={st.state} tree={st.tree} h={250} />} />
    </section>
  );
}

export const LECTURE13 = {
  no: "13", title: "NP-kompletthet (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Beslutning, søk og optimering", C: function T13t1() {
        return (
          <div className="n13">
            <N13Style />
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Definisjonene av P, NP, co-NP, NP-hard og NP-komplett (M5, M7). Bruke en reduksjon til å vise at et problem er NP-hardt (M6).")}</div><div><b>Må forstå:</b> {rt("Søk, beslutning og optimering, og reduksjoner mellom dem (M8, M10, M11). Ryggsekken er pseudopolynomisk (M2). At P = NP er et åpent spørsmål (M9).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Detaljene i beviset for at CIRCUIT-SAT er NP-komplett (M12).")}</div></div>
            <h3>Tre typer problemer</h3>
            <p>{rt("Tenk på et konkret problem: finnes det en sti fra $u$ til $v$ med høyst $k$ kanter? Vi kan stille tre spørsmål om det samme problemet.")}</p>
            <N13TypesFig />
            <div className="rule"><b>Beslutningsproblem:</b> {rt("svaret er ja eller nei. Hver mulig input er en [[blue:instans]] $x$ av problemet.")}</div>
            <div className="rule"><b>Søkeproblem:</b> {rt("finn en løsning, for eksempel stien selv.")}</div>
            <div className="rule"><b>Optimeringsproblem:</b> {rt("finn den beste løsningen, for eksempel den korteste stien.")}</div>
            <h3>Beslutning: HAS-SHORT-PATH</h3>
            <p>{rt("Beslutning kan løses med den korteste stien: BFS gir avstanden $v.d$ fra $u$, og vi sjekker om den er høyst $k$.")}</p>
            <PseudoBlock title="HAS-SHORT-PATH (lysark 25)" lines={N13_HAS_SHORT} />
            <h3>Terskling: fra optimering til beslutning</h3>
            <div className="rule"><b>Terskling:</b> {rt("optimering blir til beslutning ved å spørre: finnes det en løsning med verdi minst $k$ (maksimering), eller høyst $k$ (minimering)?")}</div>
            <div className="rule"><b>Terskling vha. optimering:</b> {rt("sjekk den beste løsningen, og se om den er god nok.")}</div>
            <div className="rule"><b>Optimering vha. terskling:</b> {rt("prøv flere terskler. Med binærsøk i verdiområdet trenger vi bare $\\lg$ av verdiområdet antall forsøk.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-definisjonen gjelder beslutningsproblemer. Optimeringsproblemer er ikke i NP, så vi bruker tersklingsproblemet når vi snakker om NP-kompletthet.")}</div>
            <h3>Søk vha. beslutning</h3>
            <p>{rt("Bygg løsningen ett steg om gangen, og for hvert steg: prøv hver mulighet. Spør beslutningsproblemet om den delvise løsningen kan fullføres.")}</p>
            <PseudoBlock title="FIND-PATH(G, s, t, k) (lysark 173)" lines={N13_FIND_PATH_K} />
            <PseudoBlock title="FIND-SHORTEST-PATH(G, s, t) (lysark 174)" lines={N13_FIND_SHORTEST} />
            <PseudoBlock title="FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t) (lysark 176)" lines={N13_FIND_WEIGHTED} />
            <p className="small muted">{rt("FIND-SHORTEST-PATH prøver $k = 0, 1, \\ldots, |G.V| - 1$. Det er polynomisk mange forsøk, fordi verdiene er antall kanter. Lysark 175: binærsøk i verdiområdet er raskere, og fungerer også når verdiområdet er eksponentielt stort.")}</p>
            <PseudoBlock title="FIND-PATH(G, s, t) (lysark 178)" lines={N13_FIND_PATH_REC} />
            <div className="rule"><b>Huskeregel:</b> spør alltid: er dette et ja/nei-spørsmål, et søk eller en optimering?</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Verifisere og NP", C: function T13t2() {
        return (
          <div className="n13">
            <N13Style />
            <N13VerifySim />
            <N13Legend />
            <PseudoBlock title="VERIFY-SHORT-PATH(G, u, v, k; p, n) (lysark 89 og 115)" lines={N13_VERIFY_SHORT} />
            <PseudoBlock title="VERIFY-LONG-PATH(G, u, v, k; p, n) (lysark 115)" lines={N13_VERIFY_LONG} />
            <h3>Å finne er vanskeligere enn å sjekke</h3>
            <p>{rt("Et sertifikat er et bevis på at svaret er ja. Verifikasjonsalgoritmen tar inn instansen og sertifikatet, og svarer ja eller nei. Sertifikatet kan i prinsippet være hva som helst, men den må sjekke det på polynomisk tid.")}</p>
            <div className="rule"><b>Sertifikat:</b> {rt("et bevis på at svaret er ja, for eksempel stien $p$ selv.")}</div>
            <div className="rule"><b>Språk:</b> {rt("et beslutningsproblem kan skrives som mengden $L$ av alle instanser $x$ der svaret er ja. Da betyr $x \\in L$ at svaret er ja.")}</div>
            <div className="rule"><b>NP:</b> {rt("klassen av beslutningsproblemer der hvert ja-svar har et [[sky:sertifikat]] som kan [[green:sjekkes i polynomisk tid]].")}</div>
            <div className="rule"><b>P:</b> {rt("klassen av beslutningsproblemer som kan [[teal:løses]] i polynomisk tid, uten å bruke et sertifikat.")}</div>
            <div className="rule"><b>co-NP:</b> {rt("klassen der komplementene ligger i NP. Nei-svaret har et sertifikat som kan sjekkes raskt, for eksempel: finnes det ingen hamiltonsykel?")}</div>
            <div className="rule"><b>Eksempel med hamiltonsykel:</b> {rt("å sjekke en gitt sykel tar polynomisk tid: vi går gjennom nodene og ser om hvert par er en kant. Å finne en sykel kan kreve å prøve nesten alle av de $n!$ rekkefølgene.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("[[green:$P \\subseteq NP$]]: hvis vi kan løse et problem raskt, kan vi verifisere et svar raskt. Vi ignorerer sertifikatet. Det er ikke kjent om $NP \\subseteq P$, altså om $P = NP$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("i NP må vi kunne sjekke et ja-svar raskt, selv om vi ikke vet hvordan vi finner det.")}</div>
            <ExamSection ids={["o2b-4"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Input, encoding og pseudopolynomisk tid", C: function T13t3() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Input-størrelse</h3>
            <p>{rt("Input-størrelsen er antall bits i encoding, og ikke antall noder. Encoding er måten vi skriver instansen som bits, for eksempel som nabomatrisen radene etter hverandre.")}</p>
            <N13EncodingFig />
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger, og vi måler kjøretid i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må først velge en encoding for å kunne måle tid.")}</div>
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (appendiks E)</h3>
            <p>{rt("0-1-ryggsekken med $n$ gjenstander og kapasitet $W$ kan løses med dynamisk programmering på tid $\\Theta(nW)$. Tallet $W$ trenger bare $\\lg W$ bits. Derfor er $nW$ eksponentielt stort i forhold til input.")}</p>
            <N13BitsFig />
            <div className="rule"><b>Pseudopolynomisk:</b> {rt("en algoritme er pseudopolynomisk hvis kjøretiden er polynomisk i $n$ og i tallverdiene, men ikke i antall bits. Ryggsekk er pseudopolynomisk.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("analysen må alltid være i forhold til antall bits. Et stort tall er ikke et stort input.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("$n \\cdot W$ er ikke polynomisk, selv om det ser ut som det. $W$ må måles i bits.")}</div>
            <ExamSection ids={["e24a-9"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Polynomisk reduksjon", C: function T13t4() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Retningen er alt</h3>
            <N13ReduksjonFig />
            <div className="rule"><b>Polynomisk reduksjon:</b> {rt("$A \\leq_P B$ betyr at vi kan oversette en instans $x$ av $A$ til en instans [[brown:$f(x)$]] av $B$ i polynomisk tid, slik at [[blue:$x$]] er i [[teal:$A$]] hvis og bare hvis [[brown:$f(x)$]] er i [[pink:$B$]].")}</div>
            <div className="rule"><b>Konsekvens 1:</b> {rt("hvis $B$ kan løses i polynomisk tid, kan $A$ også det: oversett og kjør $B$.")}</div>
            <div className="rule"><b>Konsekvens 2:</b> {rt("hvis $A$ er vanskelig, er $B$ minst like vanskelig. Vi reduserer fra det vanskelige problemet til det nye.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å redusere fra det nye problemet til et kjent problem sier ingenting om hardheten til det nye problemet. Ukens snubletråd: for å vise at $X$ er vanskelig, må vi redusere til $X$ fra noe vi vet er vanskelig.")}</div>
            <h3>Eksempel: hamiltonsykel til lang sti</h3>
            <p>{rt("Lang sti (LONG-PATH): finnes det en enkel sti fra $u$ til $v$ med minst $k$ kanter? Lysarkene reduserer HAM-CYCLE til LONG-PATH.")}</p>
            <PseudoBlock title="HAS-HAM-CYCLE(G) (lysark 69)" lines={N13_HAM_REDUCTION} />
            <N13HamSim />
            <div className="rule"><b>Hva vi viser:</b> {rt("reduksjonen er polynomisk, og den bevarer svaret. Dermed er $\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$: LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</div>
            <div className="warn"><b>Hva vi ikke viser:</b> {rt("reduksjonen går fra HAM-CYCLE til LONG-PATH, og ikke omvendt. Den sier ikke at HAM-CYCLE er minst like vanskelig som LONG-PATH. For det trenger vi en egen reduksjon.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at [[pink:$B$]] er NP-hard, reduser fra et [[teal:$A$]] som allerede er NP-hardt: $A \\leq_P B$.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "P, NP, co-NP og NP-hard", C: function T13t5() {
        return (
          <div className="n13">
            <N13Style />
            <N13Legend />
            <N13Venn />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[teal:$P$]]")}</td><td>{rt("løses raskt")}</td><td>{rt("korteste sti: finnes en sti med $\\leq k$ kanter?")}</td></tr>
                <tr><td>{rt("[[blue:$NP$]]")}</td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("finnes en hamiltonsykel?")}</td></tr>
                <tr><td>{rt("[[purple:co-NP]]")}</td><td>{rt("nei-svar kan sjekkes raskt")}</td><td>{rt("finnes ingen hamiltonsykel?")}</td></tr>
                <tr><td>{rt("[[pink:NP-hard]]")}</td><td>{rt("minst like vanskelig som alt i NP")}</td><td>{rt("finn en hamiltonsykel (søk)")}</td></tr>
                <tr><td>{rt("[[red:NP-komplett]]")}</td><td>{rt("NP-hard og i NP")}</td><td>{rt("HAM-CYCLE, LONG-PATH, CIRCUIT-SAT")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Definisjon av NP-hard:</b> {rt("et problem $B$ er NP-hardt hvis alt i NP reduserer til $B$ i polynomisk tid. $B$ trenger ikke være i NP.")}</div>
            <div className="rule"><b>Definisjon av NP-komplett:</b> {rt("$B$ er NP-komplett hvis $B$ er NP-hard og $B \\in NP$. Da er $B$ både en øvre grense (i NP) og en nedre grense (NP-hard).")}</div>
            <div className="rule"><b>Hvordan de henger sammen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. Hvis et NP-komplett problem er i $P$, er $P = NP$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-hard betyr ikke at problemet er i NP. Søket etter hamiltonsykelen er NP-hardt, men det er ikke et beslutningsproblem, så det ligger ikke i NP.")}</div>
            <div className="rule"><b>Huskeregel:</b> NP-komplett = NP-hard + i NP. Det er derfor både en øvre grense (i NP) og en nedre grense (NP-hard).</div>
            <ExamSection ids={["e24d-13"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "CIRCUIT-SAT og Cook-Levin", C: function T13t6() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Et konkret eksempel først</h3>
            <p>{rt("En boolsk krets er porter (AND, OR og NOT) koblet sammen. Hvert signal er 0 eller 1. Under er en krets med inngangene $x_1$ og $x_2$.")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("finnes det en inngang som gjør at utgangen $y$ er 1?")}</div>
            <div className="rule"><b>Verifikasjon:</b> {rt("sertifikatet er inngangsverdiene. Vi simulerer kretsen gate for gate, og sjekker at utgangen er 1. Det er polynomisk.")}</div>
            <h3>Cook-Levin: alt i NP reduserer til CIRCUIT-SAT</h3>
            <p>{rt("Ta et vilkårlig språk $L$ i NP med verifikasjonsalgoritmen $A$. Vi bygger en krets som simulerer $A$, med $x$ låst og $y$ fri. Da er kretsen tilfredsstillbar hvis og bare hvis $x \\in L$.")}</p>
            <N13CookFig />
            <div className="rule"><b>Konsekvens:</b> {rt("reduksjonen er polynomisk, fordi kretsen bare har polynomisk mange porter. Dermed er [[teal:CIRCUIT-SAT]] NP-hardt, og siden det er i NP, er det NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("CIRCUIT-SAT er det første problemet som ble vist NP-komplett, så der finnes ingen reduksjon før det. Alle senere NP-kompletthetsbevis bygger på Cook-Levin via en kjede av reduksjoner.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du trenger ideen i beviset, ikke alle detaljene. Konfigurasjoner og maskinmodellen er ikke nødvendig å kunne utenat.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("[[teal:CIRCUIT-SAT]] er det første NP-komplette problemet. Alle andre viser vi NP-kompletthet for ved å redusere fra et kjent NP-komplett problem.")}</div>
          </div>
        );
      }
    },
    {
      id: 7, title: "Bevis for NP-kompletthet og kjent/åpent", C: function T13t7() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Fast fremgangsmåte</h3>
            <ol className="plain">
              <li><b>1. Vis at problemet er i NP:</b> {rt("finn et [[sky:sertifikat]] og en verifikasjonsalgoritme som sjekker det i polynomisk tid.")}</li>
              <li><b>2. Velg et kjent NP-komplett problem</b> {rt("[[teal:$A$]] som ligner på ditt problem.")}</li>
              <li><b>3. Konstruer en reduksjon</b> {rt("[[brown:$f$]] fra [[teal:$A$]] til ditt problem [[pink:$B$]]. Den må være polynomisk.")}</li>
              <li><b>4. Vis at reduksjonen er korrekt i begge retninger:</b> {rt("$x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</li>
            </ol>
            <h3>Eksempel: LONG-PATH er NP-komplett</h3>
            <table className="tab">
              <thead><tr><th>Steg</th><th>Hva vi gjør</th></tr></thead>
              <tbody>
                <tr><td>{rt("1. I NP")}</td><td>{rt("VERIFY-LONG-PATH sjekker sertifikatet $p$ i polynomisk tid (linje 1–8).")}</td></tr>
                <tr><td>{rt("2. Kjent")}</td><td>{rt("[[teal:HAM-CYCLE]] brukes i lysarkene som kjent NP-komplett problem (side 55: «velkjent vanskelig»).")}</td></tr>
                <tr><td>{rt("3. Reduksjon")}</td><td>{rt("HAS-HAM-CYCLE lager $G'$ med en ekstra node $u'$. Etter linje 2 er $|G.V|$ én større, så $k = |G.V| - 1$ blir antall kanter i en sti som besøker alle nodene (linje 1–6).")}</td></tr>
                <tr><td>{rt("4. Korrekt")}</td><td>{rt("$G$ har en hamiltonsykel, hvis og bare hvis $G'$ har en lang sti fra $u$ til $u'$ med $k$ kanter.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Konklusjon:</b> {rt("LONG-PATH er i NP og NP-hard, altså NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å vise at reduksjonen er rask er ikke nok. Du må også vise at svaret bevares i begge retninger.")}</div>
            <h3>Søk og beslutning er like vanskelige for NP-komplette problemer</h3>
            <p>{rt("For en NP-komplett beslutning kan vi finne løsningen med beslutningsproblemet: prøv hvert valg, og sjekk om den delvise løsningen kan fullføres.")}</p>
            <ol className="plain">
              <li>{rt("Er dette en løsning? Det blir polynomisk.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres slik? Bruk samme verifikasjonsalgoritme.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres? Det er altså i NP.")}</li>
              <li>{rt("Søket kan dermed reduseres til beslutningsproblemet.")}</li>
            </ol>
            <h3>Hva vet vi, og hva er åpent?</h3>
            <table className="tab">
              <thead><tr><th>Kjent</th><th>Åpent</th></tr></thead>
              <tbody>
                <tr><td>{rt("$P \\subseteq NP$")}</td><td>{rt("Er $P = NP$?")}</td></tr>
                <tr><td>{rt("$P \\subseteq co\\text{-}NP$")}</td><td>{rt("Er $NP = co\\text{-}NP$?")}</td></tr>
                <tr><td>{rt("Hvis ett NP-komplett problem er i P, er $P = NP$.")}</td><td>{rt("Finnes det problemer som verken er i P eller NP-komplette, altså NP-mellomproblemer?")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Viktig:</b> {rt("ingen har bevist $P = NP$ eller $P \\neq NP$. Den konvensjonelle hypotesen er at $P \\neq NP$. Vi kan derfor ikke si at et NP-komplett problem er umulig å løse raskt. Vi kan bare si at ingen har klart det.")}</div>
            <ExamSection ids={["e26a-12"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T13t8() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>{rt("[[blue:Instans $x$]]")}</b></td><td>{rt("ett konkret input til problemet.")}</td></tr>
                <tr><td><b>Beslutning</b></td><td>{rt("ja eller nei. Søk: finn en løsning. Optimering: finn den beste.")}</td></tr>
                <tr><td><b>{rt("[[sky:Sertifikat]]")}</b></td><td>{rt("bevis på ja-svar, som kan sjekkes raskt.")}</td></tr>
                <tr><td><b>{rt("[[brown:$f$]]")}</b></td><td>{rt("reduksjon: oversetter $x$ i $A$ til $f(x)$ i $B$, polynomisk.")}</td></tr>
                <tr><td><b>Pseudopolynomisk</b></td><td>{rt("polynomisk i tallverdier, men ikke i antall bits.")}</td></tr>
              </tbody>
            </table>
            <h3>Klasser</h3>
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Kjennetegn</th><th>Merk</th></tr></thead>
              <tbody>
                <tr><td><b>P</b></td><td>{rt("avgjøres raskt")}</td><td>{rt("$P \\subseteq NP$, $P \\subseteq co\\text{-}NP$")}</td></tr>
                <tr><td><b>NP</b></td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("$P = NP$ er åpent")}</td></tr>
                <tr><td><b>NP-hard</b></td><td>{rt("alle i NP reduserer til den")}</td><td>{rt("trenger ikke å være i NP")}</td></tr>
                <tr><td><b>NP-komplett</b></td><td>{rt("NP-hard og i NP")}</td><td>{rt("ett i P gir $P = NP$")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Vis NP:</b> {rt("finn sertifikat og sjekk det raskt.")}</li>
              <li><b>Vis NP-hardhet:</b> {rt("reduser fra et kjent NPC-problem [[teal:$A$]] til [[pink:$B$]].")}</li>
              <li><b>Kontroller:</b> {rt("reduksjonen er polynomisk, og svaret bevares i begge retninger.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Retning:</b> {rt("reduser fra det kjente vanskelige problemet til det nye, ikke omvendt.")}</li>
              <li><b>Input:</b> {rt("$n \\cdot W$ er ikke polynomisk. Tall må måles i bits.")}</li>
              <li><b>NP:</b> {rt("NP betyr å sjekke ja-svar raskt, ikke å finne dem raskt.")}</li>
              <li><b>P = NP:</b> {rt("dette er åpent. Ikke bruk det som om det var bevist.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_13 = LECTURE13;
