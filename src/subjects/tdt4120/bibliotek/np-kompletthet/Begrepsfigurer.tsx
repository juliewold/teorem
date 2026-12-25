// The concept figures that both the lectures and the curriculum summary show.
// P is green, NP is blue, co-NP is purple, NP-hard is orange and NPC is pink.
import { rt } from "../../../../components/lesson/teachingText";
import { EXAMPLE_EDGES, EXAMPLE_NODES } from "./eksempelgraf";
import { MAP_COLOURS, NODE_COLOURS } from "./farger";
import type { Point } from "./grafkanter";

const CYCLE = new Set(["1-2", "2-4", "4-5", "5-7", "6-7", "3-6", "1-3"]);
const inCycle = (a: string, b: string) => CYCLE.has(a + "-" + b) || CYCLE.has(b + "-" + a);

/** The three kinds of problems, for shortest paths. */
export function ProblemTypes() {
  const box = (x: number, y: number, w: number, t: string, s: string, col: string, soft: string) => (
    <g key={t}>
      <rect x={x} y={y} width={w} height="58" rx="12" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" style={{ fill: col, fontSize: 15, fontWeight: 600 }}>{t}</text>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>{s}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Søk, beslutning og optimering for korteste sti">
        <defs>
          <marker id="n13t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker>
        </defs>
        {box(8, 20, 150, "Søk", "finn en sti fra u til v", "var(--green)", "var(--surface)")}
        {box(202, 20, 150, "Optimering", "finn den korteste stien", "var(--amber)", "var(--surface)")}
        {box(85, 132, 190, "Beslutning", "finnes en sti med ≤ k kanter?", "var(--blue)", "var(--surface)")}
        <line x1="160" y1="49" x2="198" y2="49" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="180" y="42" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>beste</text>
        <line x1="262" y1="80" x2="250" y2="130" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="318" y="112" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>terskling: k</text>
        <line x1="120" y1="130" x2="92" y2="82" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13t)" />
        <text x="8" y="150" textAnchor="start" style={{ fill: "var(--muted)", fontSize: 11 }}>finn steg</text><text x="8" y="164" textAnchor="start" style={{ fill: "var(--muted)", fontSize: 11 }}>for steg</text>
      </svg>
    </figure>
  );
}

/** Finding a Hamiltonian cycle is hard, and checking a suggestion is easy. */
export function CertificateFigure() {
  const edges = EXAMPLE_EDGES;
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10 }}>
        <svg viewBox="0 0 290 250" width="250" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="Graf med en hamiltonsykel markert som sertifikat">
          {edges.map(([a, b]) => {
            const [x1, y1] = EXAMPLE_NODES[a]; const [x2, y2] = EXAMPLE_NODES[b];
            const on = inCycle(a, b);
            return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: on ? "var(--blue)" : "var(--line)", strokeWidth: on ? 4 : 2 }} />;
          })}
          {Object.entries(EXAMPLE_NODES).map(([k, [x, y]]) => (
            <g key={k}>
              <circle cx={x} cy={y} r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
              <text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{k}</text>
            </g>
          ))}
        </svg>
        <div style={{ flex: "1 1 180px", minWidth: 0 }}>
          <div className="small" style={{ marginBottom: 8 }}><b>Å finne selv:</b> vi kan prøve opptil {"(n − 1)!"} rekkefølger. Med 7 noder er det 720 rekkefølger å velge mellom.</div>
          <div className="small" style={{ marginBottom: 8 }}><b>Å sjekke et gitt forslag:</b> sertifikatet er 1 → 2 → 4 → 5 → 7 → 6 → 3 → 1. Vi sjekker 7 kanter, én etter én. Hver kant er enten i grafen eller ikke.</div>
          <div className="small"><span style={{ color: "var(--blue)", fontWeight: 600 }}>Blå kanter</span> = sertifikatet. Grå kanter er ikke med i sertifikatet.</div>
        </div>
      </div>
      <figcaption className="small muted">Sertifikatet er et bevis på at svaret er ja. Vi sjekker det, vi lar være å lete.</figcaption>
    </figure>
  );
}

/** A graph written as a string of bits. */
export function GraphEncoding() {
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
                <tr key={i}>{r.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 600, color: v ? "var(--green)" : "var(--muted)", minWidth: 30 }}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 22, fontWeight: 600, color: "var(--muted)" }}>→</div>
        <div>
          <div className="small muted" style={{ marginBottom: 4 }}>Radene skrevet etter hverandre: 9 bits</div>
          <div style={{ display: "flex", gap: 4 }}>
            {bits.map((b, i) => (
              <span key={i} style={{ display: "inline-grid", placeItems: "center", width: 26, height: 30, borderRadius: 6, fontWeight: 600, background: b === "1" ? "var(--green)" : "var(--line)", color: b === "1" ? "var(--surface)" : "var(--fg)" }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="small muted">Input-størrelsen er antall bits i kodingen, ikke antall noder. Det er bitene som teller når vi måler kjøretid.</figcaption>
    </figure>
  );
}

/** The number W written in bits. Knapsack is pseudo-polynomial. */
export function NumberInBits() {
  const w1000 = "1111101000".split("");
  const w40 = ("1" + "0".repeat(40)).split("");
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10 }}>
        <div className="small"><b>W = 1000</b> skrevet i binær: 10 bits</div>
        <div style={{ display: "flex", gap: 3, margin: "4px 0 10px" }}>
          {w1000.map((b, i) => <span key={i} style={{ display: "inline-grid", placeItems: "center", width: 22, height: 24, borderRadius: 5, fontWeight: 600, fontSize: 13, background: b === "1" ? "var(--amber)" : "var(--line)", color: b === "1" ? "var(--surface)" : "var(--fg)" }}>{b}</span>)}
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

/** Which way a reduction goes. */
export function ReductionDirectionFigure() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 240" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Retningen på reduksjonspilen: fra kjent vanskelig problem til det nye problemet">
        <defs>
          <marker id="n13ra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--green)" /></marker>
          <marker id="n13rr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--red)" /></marker>
        </defs>
        <text x="180" y="20" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Vi vil vise at B er minst like vanskelig som A</text>
        <rect x="14" y="40" width="110" height="60" rx="12" style={{ fill: "var(--surface)", stroke: "var(--pink)", strokeWidth: 2 }} />
        <text x="69" y="66" textAnchor="middle" style={{ fill: "var(--pink)", fontSize: 18, fontWeight: 600 }}>A</text>
        <text x="69" y="88" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>kjent, vanskelig</text>
        <rect x="236" y="40" width="110" height="60" rx="12" style={{ fill: "var(--surface)", stroke: "var(--amber)", strokeWidth: 2 }} />
        <text x="291" y="66" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 18, fontWeight: 600 }}>B</text>
        <text x="291" y="88" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>nytt problem</text>
        <line x1="128" y1="70" x2="228" y2="70" style={{ stroke: "var(--green)", strokeWidth: 4 }} markerEnd="url(#n13ra)" />
        <text x="178" y="60" textAnchor="middle" style={{ fill: "var(--green)", fontSize: 13, fontWeight: 600 }}>A ≤P B</text>
        <text x="178" y="92" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>riktig: fra A til B</text>
        <path d="M236,124 C210,168 150,168 124,124" fill="none" style={{ stroke: "var(--red)", strokeWidth: 2, strokeDasharray: "6 4" }} markerEnd="url(#n13rr)" />
        <text x="180" y="172" textAnchor="middle" style={{ fill: "var(--red)", fontSize: 12, fontWeight: 600 }}>B ≤P A: feil vei</text>
        <text x="180" y="188" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>Gir ingen ny info om B.</text>
        <rect x="14" y="198" width="332" height="34" rx="10" style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
        <text x="180" y="219" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>Pilen går fra kjent til nytt problem.</text>
      </svg>
      <figcaption className="small muted">{rt("Pilen går fra det som er kjent vanskelig, til det som er nytt. Vi vil vise at $B$ er minst like vanskelig.")}</figcaption>
    </figure>
  );
}

/** How to show that a problem is NP-complete. */
export function ProofSteps() {
  const step = (y: number, n: number, tittel: string, txt: string, col: string, soft: string) => (
    <g key={n}>
      <rect x="8" y={y} width="344" height="58" rx="12" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text x="26" y={y + 24} style={{ fill: col, fontSize: 14, fontWeight: 600 }}>{n}. {tittel}</text>
      <text x="26" y={y + 44} style={{ fill: "var(--fg)", fontSize: 12 }}>{txt}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 330" style={{ display: "block", width: "100%", maxWidth: 560, height: "auto", margin: "0 auto" }} role="img" aria-label="Fire steg for å bevise at et problem er NP-komplett">
        <defs>
          <marker id="n13bp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
        </defs>
        {step(6, 1, "Er problemet i NP?", "Finn et sertifikat, og sjekk det raskt.", "var(--blue)", "var(--surface)")}
        {step(76, 2, "Velg et kjent NPC-problem A", "Velg A som ligner på problemet du vil vise.", "var(--pink)", "var(--surface)")}
        {step(146, 3, "Lag en reduksjon f fra A til B", "f er polynomisk: x ∈ A ⇔ f(x) ∈ B.", "var(--amber)", "var(--surface)")}
        {step(216, 4, "Vis at svaret bevares", "Ja-svar til ja-svar, og nei-svar til nei-svar.", "var(--green)", "var(--surface)")}
        <line x1="180" y1="64" x2="180" y2="74" style={{ stroke: "var(--fg)", strokeWidth: 2 }} markerEnd="url(#n13bp)" />
        <line x1="180" y1="134" x2="180" y2="144" style={{ stroke: "var(--fg)", strokeWidth: 2 }} markerEnd="url(#n13bp)" />
        <line x1="180" y1="204" x2="180" y2="214" style={{ stroke: "var(--fg)", strokeWidth: 2 }} markerEnd="url(#n13bp)" />
        <text x="180" y="300" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 12, fontWeight: 600 }}>Steg 1: B er i NP.</text>
        <text x="180" y="318" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 12, fontWeight: 600 }}>Steg 2–4: B er NP-hard.</text>
      </svg>
      <figcaption className="small muted">{rt("Steg 1 viser at $B$ er i NP. Steg 2 til 4 viser at $B$ er NP-hard. Begge deler må med for at $B$ skal være NP-komplett.")}</figcaption>
    </figure>
  );
}

/** P, NP, co-NP, NP-hard and NPC, when NP ≠ co-NP and P ≠ NP ∩ co-NP. A sketch, not a proof. */
export function ClassMap() {
  const NP = "var(--blue)", CONP = "var(--purple)", P = "var(--green)", HARD = "var(--amber)", NPC = "var(--pink)";
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 560 290" width="100%" style={{ display: "block", maxWidth: 560, margin: "0 auto" }} role="img" aria-label="Klassekart: P ligger inni både NP og co-NP. NPC er både NP-hard og i NP. NP-hard strekker seg utenfor NP.">
        <ellipse cx="260" cy="215" rx="200" ry="70" style={{ fill: "none", stroke: HARD, strokeWidth: 2.5, strokeDasharray: "7 5" }} />
        <ellipse cx="200" cy="140" rx="135" ry="92" style={{ fill: NP, fillOpacity: 0.14, stroke: NP, strokeWidth: 2.5 }} />
        <ellipse cx="310" cy="140" rx="135" ry="92" style={{ fill: CONP, fillOpacity: 0.14, stroke: CONP, strokeWidth: 2.5 }} />
        <ellipse cx="175" cy="190" rx="58" ry="30" style={{ fill: NPC, fillOpacity: 0.35, stroke: NPC, strokeWidth: 2 }} />
        <circle cx="255" cy="116" r="28" style={{ fill: P, fillOpacity: 0.22, stroke: P, strokeWidth: 2 }} />
        <text x="110" y="68" textAnchor="middle" style={{ fill: NP, fontSize: 18, fontWeight: 600 }}>NP</text>
        <text x="405" y="68" textAnchor="middle" style={{ fill: CONP, fontSize: 18, fontWeight: 600 }}>co-NP</text>
        <text x="255" y="122" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 18, fontWeight: 600 }}>P</text>
        <text x="175" y="196" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 15, fontWeight: 600 }}>NPC</text>
        <text x="350" y="262" textAnchor="middle" style={{ fill: HARD, fontSize: 18, fontWeight: 600 }}>NP-hard</text>
      </svg>
      <figcaption className="small muted">P ligger inni både NP og co-NP. NPC er NP-hard og i NP. NP-hard kan også ligge utenfor NP, for eksempel stopp-problemet. Hvis P = NP, blir P og NP samme klasse, og alle ikke-trivielle språk i P er NP-komplette.</figcaption>
    </figure>
  );
}

/** A triangle: w has only the neighbours u and v, and they are neighbours too. */
export function TriangleFigure() {
  const P: Record<string, Point> = { u: [60, 40], v: [180, 40], w: [120, 130] };
  const E = [["u", "v"], ["u", "w"], ["v", "w"]];
  return (
    <svg viewBox="0 0 240 170" width="100%" style={{ display: "block", maxWidth: 260, margin: "0 auto" }} role="img" aria-label="Trekant med u, v og w">
      {E.map(([a, b], i) => <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke="var(--line)" strokeWidth="2.5" />)}
      {Object.keys(P).map(id => (
        <g key={id}>
          <circle cx={P[id][0]} cy={P[id][1]} r="17" style={{ fill: id === "w" ? NODE_COLOURS.amber : "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: id === "w" ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 600 }}>{id}</text>
        </g>
      ))}
      <text x="120" y="165" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>Figur 6: w har bare naboene u og v.</text>
    </svg>
  );
}

/** The map of the reductions. The arrows go from the known problem to the new one, and the numbers are the slides. */
export function ReductionMap() {
  const box = (x: number, y: number, t: string, { soft, col }: { soft: string; col: string }) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width="96" height="36" rx="10" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text x={x + 48} y={y + 23} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 10.5, fontWeight: 600 }}>{t}</text>
    </g>
  );
  const npc = { col: MAP_COLOURS.npc, soft: "var(--pink-soft)" };
  const nph = { col: MAP_COLOURS.nph, soft: "var(--orange-soft)" };
  const arrow = (x1: number, y1: number, x2: number, y2: number, label: string, lx: number, ly: number) => (
    <g key={x1 + "," + y1 + "," + x2 + "," + y2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: MAP_COLOURS.red }} strokeWidth="2.5" markerEnd="url(#n14ch)" />
      <text x={lx} y={ly} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>{label}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 344" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Reduksjonskart for NP-komplette problemer i forelesning 14">
        <defs>
          <marker id="n14ch" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: MAP_COLOURS.red }} /></marker>
        </defs>
        {box(6, 20, "CIRCUIT-SAT", npc)}
        {box(132, 20, "SAT", npc)}
        {box(258, 20, "3-CNF-SAT", npc)}
        {box(132, 96, "SUBSET-SUM", npc)}
        {box(6, 96, "RYGGSEKK", nph)}
        {box(258, 96, "CLIQUE", npc)}
        {box(258, 172, "VERTEX-COVER", npc)}
        {box(258, 248, "HAM-CYCLE", npc)}
        {box(132, 248, "TSP", npc)}
        {box(258, 304, "LONG-PATH", nph)}
        {arrow(103, 38, 131, 38, "lys. 32–40", 117, 14)}
        {arrow(229, 38, 257, 38, "lys. 42–60", 243, 14)}
        {arrow(262, 57, 200, 95, "lys. 133–148", 176, 84)}
        {arrow(131, 114, 103, 114, "lys. 150", 117, 90)}
        {arrow(306, 57, 306, 95, "lys. 64–72", 332, 80)}
        {arrow(306, 133, 306, 171, "lys. 74–87", 332, 156)}
        {arrow(306, 209, 306, 247, "lys. 94–119", 332, 232)}
        {arrow(257, 266, 229, 266, "lys. 124–128", 243, 240)}
        {arrow(306, 285, 306, 303, "F13", 332, 298)}
      </svg>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Pilene går fra det kjente problemet til det nye. F13 er forelesning 13. Ryggsekk og LONG-PATH er også NP-komplette når de stilles som ja/nei-spørsmål.")}</figcaption>
      <div className="legend" aria-label="Forklaring til fargene">
        <span><i style={{ background: MAP_COLOURS.npc }} />NP-komplett</span>
        <span><i style={{ background: MAP_COLOURS.nph }} />pensum krever bare NP-hard (N4, N5)</span>
      </div>
    </figure>
  );
}
