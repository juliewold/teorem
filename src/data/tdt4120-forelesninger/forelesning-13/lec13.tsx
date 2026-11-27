// Migrert fra TDT4120-artifacten (46-lec13.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, rt } from "../shared/felles-komponenter";
import { GraphBoard } from "../forelesning-08/lec8-tegning";
import { SimSteps } from "../forelesning-12/lec12-sim";

// ---------- Forelesning 13: NP-kompletthet (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.1–34.3 (P, NP, co-NP, reduksjoner, NP-kompletthet, CIRCUIT-SAT) og appendiks B.2 (søk, beslutning, optimering).
// Lysark forelesn13.pdf og øving 13 (2026) er brukt for læringsmålene M1–M11. Eksamenskortene er ekte oppgaver fra eksamen eller øvinger.

// Felles grafeksempel: klikk a, b, c. Alle parene er kanter, og a–d og a–e er ikke kanter.
export const N13_NODES = { a: [60, 60], b: [180, 60], c: [120, 170], d: [290, 150], e: [290, 60] };
export const N13_EDGES = [["a", "b"], ["a", "c"], ["b", "c"], ["b", "d"], ["c", "d"], ["d", "e"], ["b", "e"]];
// Komplementet: kantene som mangler i G.
export const N13_COMP_EDGES = [["a", "d"], ["a", "e"], ["c", "e"]];
// Hamilton-sykel-eksemplet: G er en 4-sykel, og 1' er en kopi av node 1 med kanter til 2 og 4.
export const N13_HAM_NODES = { "1": [50, 130], "2": [160, 30], "3": [290, 130], "4": [160, 220], "1'": [300, 230] };
export const N13_HAM_G = [["1", "2"], ["2", "3"], ["3", "4"], ["4", "1"]];
export const N13_HAM_ALL = N13_HAM_G.concat([["1'", "2"], ["1'", "4"]]);

// Tabeller i denne forelesningen skal bryte linjer i stedet for å scrolle sideveis på telefon.
export function N13Style() {
  return <style>{".n13 table.tab{display:table;overflow:visible}.n13 table.tab th,.n13 table.tab td{white-space:normal}"}</style>;
}

export function N13Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[blue:$x$]] instans · [[sky:$c$]] sertifikat · [[brown:$f$]] reduksjon · [[purple:$k$]] grense · [[teal:$A$]] kjent problem · [[pink:$B$]] nytt problem")}
    </p>
  );
}

// Figur 1: klikk-grafen med de tre valgte nodene markert.
export function N13KlikkFig() {
  return (
    <div>
      <GraphBoard nodes={N13_NODES} edges={N13_EDGES} state={{ a: "b", b: "b", c: "b" }} tree={["a-b", "a-c", "b-c"]} h={210} />
      <p className="small muted">Noder a, b og c er en klikk med 3 noder: alle parene er kanter (grønne). Klikk-problemet spør: finnes det en klikk med k noder?</p>
    </div>
  );
}

// Figur 2: problemtyper og hvordan de henger sammen.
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
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxHeight: 230 }} role="img" aria-label="Søk, beslutning og optimering">
        <defs>
          <marker id="n13t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
        </defs>
        {box(10, 20, "Søk", "finn en klikk med k noder", teal)}
        {box(200, 20, "Optimering", "finn den største klikken", purple)}
        {box(105, 130, "Beslutning", "finnes det en klikk med k noder?", blue)}
        <line x1="160" y1="49" x2="196" y2="49" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="178" y="42" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>sjekk</text>
        <line x1="200" y1="62" x2="170" y2="126" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="262" y="112" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>terskling: ≥ k?</text>
        <line x1="82" y1="128" x2="60" y2="82" stroke="#64748b" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="42" y="112" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>én node om gangen</text>
      </svg>
    </figure>
  );
}

// Figur 3: Venn-diagram over klassene. P ligger i NP og co-NP. NP-komplette problemer er i NP og NP-harde.
// Hvordan NP-hard og co-NP henger sammen, er ikke kjent, så figuren tegner ingen overlapp der.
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
        <span style={{ color: "var(--teal)", fontWeight: 700 }}>Grønn</span> = P, som ligger i både NP og co-NP. <span style={{ color: "var(--blue)", fontWeight: 700 }}>Blå</span> = NP. <span style={{ color: "var(--purple)", fontWeight: 700 }}>Lilla stiplet</span> = co-NP. <span style={{ color: "var(--pink)", fontWeight: 700 }}>Rosa stiplet</span> = NP-hard, som kan ligge utenfor NP. <span style={{ color: "var(--red)", fontWeight: 700 }}>NPC</span> = NP og NP-hard. Ukjent: om NP-hard og co-NP overlapper, så vi tegner ingen overlapp der.
      </figcaption>
    </figure>
  );
}

// Figur 4: reduksjon. Pilen går fra det kjente vanskelige problemet A til det nye problemet B.
export function N13ReduksjonFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 210" width="100%" style={{ display: "block", maxHeight: 250 }} role="img" aria-label="Reduksjon fra A til B: pilen går fra det kjente problemet til det nye">
        <defs>
          <marker id="n13ra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#b45309" /></marker>
          <marker id="n13rr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#c81e1e" /></marker>
        </defs>
        <text x="180" y="24" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Vi viser at B er vanskelig ved å redusere fra A til B</text>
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

// Figur 5: binær kodeing av input. Matrisen for en graf med 3 noder gir en bitstreng på 9 bits.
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
      <figcaption className="small muted">Input-størrelsen er 9 bits, ikke 3 noder. Det er bitene som teller når vi måler kjøretid.</figcaption>
    </figure>
  );
}

// Figur 6: tallet W i bits. Antall bokser er antall bits, og det vokser med logaritmen av W.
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

// Figur 7: kretsen y = (x1 og x2) eller ikke x1. Med x1 = 0 blir y = 1.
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

// Simulering 1: verifisere et sertifikat for klikk. Vi må sjekke parene, og da er det raskt.
export const N13_VERIFY_STEPS = [
  { banner: "Spørsmål: har grafen en klikk med 3 noder?", what: "Vi vet ikke hvilke tre noder det er. Å finne dem kan kreve mange forsøk.", why: "Svaret er ja eller nei. Det er et beslutningsproblem.", st: {}, tree: [], cur: null },
  { banner: "Sertifikat: foreslått klikk {a, b, c}", what: "Vi får et forslag. Sertifikatet er bevis på at svaret er ja, hvis det holder.", why: "Forslaget er lett å sjekke. Det trenger ikke være lett å finne.", st: { a: "b", b: "b", c: "b" }, tree: [], cur: null },
  { banner: "Sjekk paret a–b", what: "Er det en kant mellom a og b? Ja.", why: "Alle parene i klikken må være kanter.", st: { a: "b", b: "b", c: "b" }, tree: [], cur: "a-b" },
  { banner: "Sjekk paret a–c", what: "Er det en kant mellom a og c? Ja.", why: "Vi sjekker ett par om gangen.", st: { a: "b", b: "b", c: "b" }, tree: ["a-b"], cur: "a-c" },
  { banner: "Sjekk paret b–c", what: "Er det en kant mellom b og c? Ja.", why: "Når alle tre parene er kanter, er mengden en klikk.", st: { a: "b", b: "b", c: "b" }, tree: ["a-b", "a-c"], cur: "b-c" },
  { banner: "Ja: {a, b, c} er en klikk", what: "Vi brukte 3 kantsjekker. Det tar polynomisk tid i størrelsen på grafen.", why: "Ja-svaret kan dermed sjekkes raskt med sertifikatet.", st: { a: "b", b: "b", c: "b" }, tree: ["a-b", "a-c", "b-c"], cur: null },
  { banner: "Nei-forslag: {a, d, e}", what: "a–d og a–e finnes ikke som kanter. Forslaget er ugyldig, selv om d–e er en kant.", why: "Ett manglende par er nok til å forkaste sertifikatet.", st: { a: "g", d: "g", e: "g" }, tree: ["d-e"], cur: null }
];

export function N13VerifySim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Verifisere et sertifikat for klikk</b>
      <div className="small muted">Klikk gjennom stegene. Grønne kanter er sjekket og godkjent.</div>
      <SimSteps steps={N13_VERIFY_STEPS} render={st => <GraphBoard nodes={N13_NODES} edges={N13_EDGES} state={st.st} tree={st.tree} curEdge={st.cur} h={210} />} />
    </section>
  );
}

// Simulering 2: CLIQUE reduseres til INDEPENDENT-SET ved å bruke komplementet av grafen.
export const N13_COMP_STEPS = [
  { banner: "Gitt: G og k = 3. Finnes en klikk med 3 noder?", what: "Klikken a, b, c er markert. Alle parene er kanter i G.", why: "Vi skal oversette dette til et annet problem.", edges: N13_EDGES, state: { a: "b", b: "b", c: "b" }, tree: ["a-b", "a-c", "b-c"] },
  { banner: "Lag komplementet: kanter der G har ingen kant", what: "Kantene som mangler i G er a–d, a–e og c–e. Komplementet har bare disse tre kantene.", why: "Komplementet er samme nodemengde, men med de manglende kantene.", edges: N13_COMP_EDGES, state: {}, tree: [] },
  { banner: "I komplementet har a, b og c ingen kanter mellom seg", what: "Det er en stabil mengde (uavhengig mengde) med 3 noder: ingen to av dem har en kant.", why: "Klikk i G er det samme som stabil mengde i komplementet.", edges: N13_COMP_EDGES, state: { a: "b", b: "b", c: "b" }, tree: [] },
  { banner: "Reduksjonen: (G, k) ↦ (komplementet av G, k)", what: "Den er polynomisk: vi snur hver kant og bruker samme k. Ja-svar i den ene gir ja-svar i den andre.", why: "Vi har oversatt klikk til stabil mengde med samme k.", edges: N13_COMP_EDGES, state: {}, tree: [] }
];

export function N13CompSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Reduksjon: CLIQUE til stabil mengde</b>
      <div className="small muted">Samme noder i alle steg. Bare kantene endrer seg.</div>
      <SimSteps steps={N13_COMP_STEPS} render={st => <GraphBoard nodes={N13_NODES} edges={st.edges} state={st.state} tree={st.tree} h={210} />} />
    </section>
  );
}

// Simulering 3: HAM-CYCLE reduseres til LONG-PATH. Kopien 1' kobles til naboene til 1.
export const N13_HAM_STEPS = [
  { banner: "Har G en hamiltonsykel?", what: "G er en 4-sykel: 1 → 2 → 3 → 4 → 1 besøker hver node nøyaktig én gang.", why: "En hamiltonsykel er en sykel som besøker alle nodene.", edges: N13_HAM_G, state: {}, tree: [] },
  { banner: "Velg u = 1 og lag en ny node 1'", what: "1' får kanter til de samme naboene som 1, altså 2 og 4.", why: "Nå må en lang sti gå fra 1 til 1' i stedet for å gå tilbake til 1.", edges: N13_HAM_ALL, state: { "1'": "g" }, tree: [] },
  { banner: "Finn en lang sti fra 1 til 1' med 4 kanter", what: "Stien 1 → 2 → 3 → 4 → 1' bruker 4 kanter og besøker alle nodene.", why: "k = antall noder i G' − 1 = 4. Det er den lange stien vi leter etter.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "b" }, tree: ["1-2", "2-3", "3-4", "4-1'"] },
  { banner: "Stien tilsvarer hamiltonsykelen i G", what: "Fjern 1' og sett på 1 igjen i enden: 1 → 2 → 3 → 4 → 1 er en hamiltonsykel i G.", why: "Hvis G har en hamiltonsykel, har G' en lang sti, og omvendt. Dermed er HAM-CYCLE ≤P LONG-PATH.", edges: N13_HAM_ALL, state: {}, tree: ["1-2", "2-3", "3-4", "4-1'"] }
];

export function N13HamSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Reduksjon: HAM-CYCLE til LONG-PATH</b>
      <div className="small muted">Grønne kanter er den lange stien. Den har k = 4 kanter.</div>
      <SimSteps steps={N13_HAM_STEPS} render={st => <GraphBoard nodes={N13_HAM_NODES} edges={st.edges} state={st.state} tree={st.tree} h={230} />} />
    </section>
  );
}

export const LECTURE13 = {
  no: "13", title: "NP-kompletthet (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Beslutning, søk og optimering", C: function T13t1() {
        return (
          <div className="n13">
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Definisjonene av P, NP, co-NP, NP-hard og NP-komplett (M5, M7). Bruke en reduksjon til å vise at et problem er NP-hardt (M6).")}</div><div><b>Må forstå:</b> {rt("Søk, beslutning og optimering, og reduksjoner mellom dem (M8, M10, M11). Ryggsekken er pseudopolynomisk (M2). At P = NP er et åpent spørsmål (M9).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Detaljene i beviset for at CIRCUIT-SAT er NP-komplett (M12).")}</div></div>
            <N13Style />
            <h3>Et konkret eksempel først</h3>
            <p>{rt("Har grafen en klikk med $3$ noder? En klikk er noder der alle parene er kanter. Svaret er ja eller nei.")}</p>
            <N13KlikkFig />
            <div className="rule"><b>Beslutningsproblem:</b> {rt("svaret er ja eller nei. Hver mulig input er en [[blue:instans]] $x$ av problemet.")}</div>
            <div className="rule"><b>Søkeproblem:</b> {rt("finn en løsning, for eksempel klikken selv.")}</div>
            <div className="rule"><b>Optimeringsproblem:</b> {rt("finn den beste løsningen, for eksempel den største klikken.")}</div>
            <N13TypesFig />
            <div className="rule"><b>Terskling:</b> {rt("optimering blir til beslutning ved å spørre: finnes det en løsning med verdi $\\geq k$? Terskling kan også brukes for å finne verdien: prøv flere verdier av $k$.")}</div>
            <div className="rule"><b>Søk og beslutning:</b> hvis vi kan svare ja eller nei raskt, kan vi finne en løsning ved å fjerne eller legge til én node eller kant om gangen.</div>
            <div className="rule"><b>NP-hardhet for søk og optimering:</b> {rt("et søk- eller optimeringsproblem er NP-hardt hvis beslutningsproblemet reduserer til det. Da er det minst like vanskelig.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-definisjonen gjelder beslutningsproblemer. Optimeringsproblemer er vanligvis ikke i NP, fordi det er vanskelig å bevise at en løsning er best. Derfor bruker vi tersklingsproblemet når vi snakker om NP-kompletthet.")}</div>
            <div className="rule"><b>Søk, beslutning og terskling:</b> {rt("Søk → beslutning: bygg løsningen bit for bit, og spør om den kan fullføres. Beslutning → søk: bruk beslutningsproblemet på nytt for å velge hvert steg. Optimering → terskling: spør om det finnes en løsning med verdi minst k (maksimering), eller høyst k (minimering). Terskling → optimering: prøv verdier med binærsøk.")}</div>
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
            <h3>Å finne er vanskeligere enn å sjekke</h3>
            <p>{rt("I grafen over må vi velge $3$ av $5$ noder for å finne en klikk. Det er $\\binom{5}{3} = 10$ mulige valg. Sjekken av ett valg er bare tre kantoppslag. Med $n$ noder vokser antall valg fort, men sjekken vokser bare litt.")}</p>
            <div className="rule"><b>Sertifikat:</b> {rt("et bevis på at svaret er ja, for eksempel [[sky:klikken]] selv. Sertifikatet kalles ofte [[sky:$c$]].")}</div>
            <div className="rule"><b>Språk:</b> {rt("et beslutningsproblem kan skrives som et formelt språk $L$: mengden av alle instanser $x$ der svaret er ja. Da betyr $x \\in L$ at svaret er ja.")}</div>
            <div className="rule"><b>NP:</b> {rt("klassen av beslutningsproblemer der hvert ja-svar har et [[sky:sertifikat]] som kan [[green:sjekkes i polynomisk tid]].")}</div>
            <div className="rule"><b>P:</b> {rt("klassen av beslutningsproblemer som kan [[teal:løses]] i polynomisk tid, uten å bruke et sertifikat.")}</div>
            <div className="rule"><b>co-NP:</b> {rt("klassen der hvert nei-svar har et sertifikat som kan sjekkes i polynomisk tid. For eksempel: har grafen ingen klikk med $3$ noder?")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("[[green:$P \\subseteq NP$]]: hvis vi kan løse et problem raskt, kan vi verifisere et svar raskt: vi ignorerer sertifikatet. Det er ikke kjent om $NP \\subseteq P$, altså om $P = NP$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("i NP må vi kunne sjekke et svar raskt, selv om vi ikke vet hvordan vi finner det.")}</div>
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
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits</h3>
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
            <div className="warn"><b>Snubletråd:</b> {rt("å redusere fra det nye problemet til et kjent problem sier ingenting om hardheten til det nye problemet.")}</div>
            <div className="rule"><b>Stabil mengde (uavhengig mengde):</b> {rt("noder der ingen to har en kant mellom seg. Den er knyttet til klikk: klikk i $G$ er stabil mengde i komplementet av $G$.")}</div>
            <h3>Eksempel 1: klikk til stabil mengde</h3>
            <N13CompSim />
            <h3>Eksempel 2: hamiltonsykel til lang sti</h3>
            <N13HamSim />
            <p className="small muted">{rt("Eksempelet følger konstruksjonen i lysarkene: kopien $1'$ sørger for at den lange stien må gå fra $1$ til $1'$ gjennom alle nodene.")}</p>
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
                <tr><td>{rt("[[teal:$P$]]")}</td><td>{rt("løses raskt")}</td><td>{rt("sortering, korteste vei")}</td></tr>
                <tr><td>{rt("[[blue:$NP$]]")}</td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("finnes en klikk med $k$ noder?")}</td></tr>
                <tr><td>{rt("[[purple:co-NP]]")}</td><td>{rt("nei-svar kan sjekkes raskt")}</td><td>{rt("finnes ingen klikk med $k$ noder?")}</td></tr>
                <tr><td>{rt("[[pink:NP-hard]]")}</td><td>{rt("minst like vanskelig som alle i NP")}</td><td>{rt("finn den største klikken")}</td></tr>
                <tr><td>{rt("[[red:NP-komplett]]")}</td><td>{rt("NP-hard og i NP")}</td><td>{rt("klikk med $k$ noder")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Hvordan de henger sammen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. NPC er akkurat de problemene som er både i NP og NP-harde. NP-harde problemer trenger ikke være i NP. Hvordan NP-hard og co-NP henger sammen, er ikke kjent.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-hard betyr ikke at problemet er i NP. Stoppeproblemet er et eksempel: det er NP-hardt, men kan ikke løses i det hele tatt.")}</div>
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
            <div className="rule"><b>Cook-Levin:</b> {rt("[[teal:CIRCUIT-SAT]] er NP-komplett. Alle problemer i NP kan reduseres til det: vi lager en krets som simulerer en polynomisk sjekk av sertifikatet.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("det er første problem som er vist NP-komplett, og det er derfor ingen reduksjon før det. Alle senere NP-kompletthetsbevis bygger på Cook-Levin via en kjede av reduksjoner.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du trenger ideen i beviset, ikke alle detaljene. Pensumet bruker CIRCUIT-SAT som utgangspunkt. Lysarkene viser også andre reduksjoner.")}</div>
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
            <h3>Stegvis bevis</h3>
            <ol className="plain">
              <li><b>1. I NP:</b> {rt("finn et [[sky:sertifikat]] som kan sjekkes i polynomisk tid.")}</li>
              <li><b>2. Velg et kjent NP-komplett problem</b> {rt("[[teal:$A$]] som ligner på ditt problem.")}</li>
              <li><b>3. Konstruer en reduksjon</b> {rt("[[brown:$f$]] fra [[teal:$A$]] til ditt problem [[pink:$B$]]. Den må være polynomisk.")}</li>
              <li><b>4. Vis at reduksjonen er korrekt i begge retninger:</b> {rt("$x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</li>
            </ol>
            <div className="rule"><b>Eksempel:</b> {rt("stabil mengde (uavhengig mengde) er NP-komplett. Steg 1: i NP, siden vi kan sjekke at ingen to noder i mengden har kant. Steg 2–4: reduser fra klikk med komplementet, som i figuren i tema 4. Dette forutsetter at klikk er NP-komplett, som vises i forelesning 14.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å vise at reduksjonen er rask er ikke nok. Du må også vise at svaret bevares i begge retninger.")}</div>
            <h3>Hva vet vi, og hva er åpent?</h3>
            <table className="tab">
              <thead><tr><th>Kjent</th><th>Åpent</th></tr></thead>
              <tbody>
                <tr><td>{rt("$P \\subseteq NP$")}</td><td>{rt("Er $P = NP$?")}</td></tr>
                <tr><td>{rt("$P \\subseteq co\\text{-}NP$")}</td><td>{rt("Er $NP = co\\text{-}NP$?")}</td></tr>
                <tr><td>{rt("Hvis ett NP-komplett problem er i P, er $P = NP$.")}</td><td>{rt("Er alle NP-komplette problemer utenfor P, altså $P \\neq NP$?")}</td></tr>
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
                <tr><td><b>NP-komplett</b></td><td>{rt("NP-hard og i NP")}</td><td>{rt("én i P gir $P = NP$")}</td></tr>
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

