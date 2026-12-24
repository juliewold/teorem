// Statiske figurer for NP-kompletthet. Farger følger den tematiske paletten i lec13.tsx:
// P grønn, NP blå, co-NP fiolett, NP-hard oransje, NPC rosa, instans grå (muted), reduksjonspil mørk (fg).
// Blå og turkis brukes ikke i samme figur.
import { rt } from "../../../../components/lesson/teachingText";
import type { Noder13 } from "./lec13-sim";

// ---------- Graf fra lysarkene (side 69): 7 noder. Hamiltonsykelen er 1–2–4–5–7–6–3–1. ----------
export const N13_NODES: Noder13 = { "1": [128, 46], "2": [73, 103], "3": [260, 103], "4": [166, 149], "5": [73, 195], "6": [260, 195], "7": [166, 231] };
export const N13_EDGES = [["1", "2"], ["1", "3"], ["2", "3"], ["2", "4"], ["2", "5"], ["3", "4"], ["3", "6"], ["4", "5"], ["4", "6"], ["5", "6"], ["5", "7"], ["6", "7"]];
// G' etter linje 2–4 i HAS-HAM-CYCLE: ny node 1' med kanter til 2 og 3, som er naboene til 1.
export const N13_HAM_NODES: Noder13 = { ...N13_NODES, "1'": [203, 46] };
export const N13_HAM_ALL = N13_EDGES.concat([["1'", "2"], ["1'", "3"]]);

const SYKEL = new Set(["1-2", "2-4", "4-5", "5-7", "6-7", "3-6", "1-3"]);

// Felles hjelpefunksjon: er kanten i sykelen?
export const erSykelKant = (a: string, b: string) => SYKEL.has(a + "-" + b) || SYKEL.has(b + "-" + a);

// ---------- Figur 1: søk, beslutning og optimering ----------
export function N13TypesFig() {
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

// ---------- Figur 2: sertifikat. Å finne er vanskelig, å sjekke et gitt forslag er enkelt. ----------
export function N13CertFig() {
  const edges = N13_EDGES;
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: 10 }}>
        <svg viewBox="0 0 290 250" width="250" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="Graf med en hamiltonsykel markert som sertifikat">
          {edges.map(([a, b]) => {
            const [x1, y1] = N13_NODES[a]; const [x2, y2] = N13_NODES[b];
            const on = erSykelKant(a, b);
            return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: on ? "var(--blue)" : "var(--line)", strokeWidth: on ? 4 : 2 }} />;
          })}
          {Object.entries(N13_NODES).map(([k, [x, y]]) => (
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

// ---------- Figur 3: kodingen av en graf som en bitstreng ----------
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

// ---------- Figur 4: tallet W i bits. Ryggsekk er pseudopolynomisk. ----------
export function N13BitsFig() {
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

// ---------- Figur 5: to scenarier for P og NP. Ingen vet hvilket som stemmer. ----------
// Mengdene er tegnet eksakt: NPC = NP ∩ NP-hard (skjæringen, med klippsti). Halting er NP-hard, men ikke i NP.
// P = NP: alle ikke-trivielle språk i P er NP-komplette. ∅ og Σ* er trivielle (CLRS øvelse 34.3-6): de er i P og NP, men utenfor NP-hard og NPC.
export function N13Scenarier() {
  const NP = { cx: 150, rx: 110, ry: 62, dy: 120 };
  const HARD_A = { cx: 232, rx: 80, ry: 50, dy: 100 };
  // P = NP: NP-hard-ellipsen er forskjøvet mot høyre, slik at et grønt område til venstre (P = NP, men ikke NP-hard) står tomt for NPC.
  const HARD_B = { cx: 215, rx: 125, ry: 80, dy: 110 };
  const pan = (y0: number, tittel: string, lik: boolean) => {
    const npY = y0 + NP.dy;
    const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;
    const hardB = ell(HARD_B.cx, y0 + HARD_B.dy, HARD_B.rx, HARD_B.ry);
    const npPath = ell(NP.cx, npY, NP.rx, NP.ry);
    const id = lik ? "lik" : "ulik";
    return (
      <g key={id}>
        <text x="12" y={y0 + 15} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>{tittel}</text>
        <rect x="8" y={y0 + 18} width="344" height="186" rx="12" style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
        {lik ? (
          <g>
            <defs>
              <clipPath id={"n13-npc-" + id}><path d={hardB} /></clipPath>
            </defs>
            <path d={npPath} style={{ fill: "rgba(21,128,61,0.16)", stroke: "none" }} />
            <path d={hardB} style={{ fill: "rgba(217,119,6,0.10)", stroke: "none" }} />
            <path d={npPath} clipPath={"url(#n13-npc-" + id + ")"} style={{ fill: "rgba(219,39,119,0.38)", stroke: "none" }} />
            <path d={npPath} style={{ fill: "none", stroke: "var(--green)", strokeWidth: 2 }} />
            <path d={hardB} style={{ fill: "none", stroke: "var(--amber)", strokeWidth: 2, strokeDasharray: "6 4" }} />
            <text x="150" y={npY - 40} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>P = NP</text>
            <text x="210" y={npY - 22} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>NPC</text>
            <circle cx="130" cy={npY - 18} r="4" style={{ fill: "var(--fg)" }} />
            <text x="130" y={npY - 4} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>2-SAT</text>
            <circle cx="200" cy={npY + 20} r="4" style={{ fill: "var(--fg)" }} />
            <text x="200" y={npY + 36} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>CLIQUE</text>
            <circle cx="66" cy={y0 + 118} r="4" style={{ fill: "var(--fg)" }} />
            <text x="66" y={y0 + 106} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>∅</text>
            <circle cx="78" cy={y0 + 146} r="4" style={{ fill: "var(--fg)" }} />
            <text x="78" y={y0 + 162} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>Σ*</text>
            <text x="300" y={y0 + 94} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>stopp</text>
            <circle cx="300" cy={y0 + 110} r="4" style={{ fill: "var(--amber)" }} />
            <text x="346" y={y0 + 32} textAnchor="end" style={{ fill: "var(--amber)", fontSize: 13, fontWeight: 600 }}>NP-hard</text>
          </g>
        ) : (
          <g>
            <defs>
              <clipPath id={"n13-npc-" + id}><path d={npPath} /></clipPath>
            </defs>
            <path d={npPath} style={{ fill: "rgba(37,99,235,0.12)", stroke: "var(--blue)", strokeWidth: 2 }} />
            <ellipse cx={HARD_A.cx} cy={y0 + HARD_A.dy} rx={HARD_A.rx} ry={HARD_A.ry} clipPath={"url(#n13-npc-" + id + ")"} style={{ fill: "rgba(219,39,119,0.38)", stroke: "none" }} />
            <ellipse cx={HARD_A.cx} cy={y0 + HARD_A.dy} rx={HARD_A.rx} ry={HARD_A.ry} style={{ fill: "none", stroke: "var(--amber)", strokeWidth: 2, strokeDasharray: "6 4" }} />
            <ellipse cx="95" cy={y0 + 122} rx="46" ry="30" style={{ fill: "rgba(21,128,61,0.22)", stroke: "var(--green)", strokeWidth: 2 }} />
            <text x="120" y={y0 + 80} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>NP</text>
            <text x="95" y={y0 + 106} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>P</text>
            <circle cx="95" cy={y0 + 124} r="4" style={{ fill: "var(--fg)" }} />
            <text x="95" y={y0 + 140} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>2-SAT</text>
            <text x="200" y={y0 + 88} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>NPC</text>
            <circle cx="210" cy={y0 + 118} r="4" style={{ fill: "var(--fg)" }} />
            <text x="210" y={y0 + 136} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>CLIQUE</text>
            <text x="232" y={y0 + 44} textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 13, fontWeight: 600 }}>NP-hard</text>
            <circle cx="284" cy={y0 + 104} r="4" style={{ fill: "var(--amber)" }} />
            <text x="284" y={y0 + 88} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>stopp</text>
          </g>
        )}
      </g>
    );
  };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 430" style={{ display: "block", width: "100%", maxWidth: 600, height: "auto", margin: "0 auto" }} role="img" aria-label="To mulige scenarier: P ulik NP, og P lik NP. NPC er skjæringen mellom NP og NP-hard">
        {pan(0, "Hvis P ≠ NP (den vanlige hypotesen)", false)}
        {pan(214, "Hvis P = NP", true)}
      </svg>
      <figcaption className="small muted">
        {rt("Ingen har bevist noen av figurene. Rosa er NPC, som er skjæringen av NP og NP-hard. Stiplet oransje er NP-hard, som kan gå utenfor NP. Stopp-problemet er et eksempel: det er NP-hardt, men ikke i NP. 2-SAT er beslutningsproblemet «kan en 2-CNF-formel oppfylles?», og er i P.")}
      </figcaption>
      <figcaption className="small muted">
        {rt("Hvis P ≠ NP: P og NPC er disjunkte. Hvis P = NP: alle ikke-trivielle språk i $P$ er NP-komplette. Det grønne området til venstre, utenfor NP-hard, inneholder bare $\\emptyset$ og $\\Sigma^*$. De er i $P$ og $NP$, men ikke NP-harde (CLRS øvelse 34.3-6), og er derfor ikke NPC.")}
      </figcaption>
    </figure>
  );
}

// ---------- Figur 6: polynomisk reduksjon. Ja-svar og nei-svar bevares. ----------
export function N13ReduksjonFlyt() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 250" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Reduksjon: instans av A, polynomisk transformasjon, instans av B, og algoritme for B som gir svaret for A">
        <defs>
          <marker id="n13fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
          <marker id="n13fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--blue)" /></marker>
        </defs>
        <rect x="6" y="6" width="104" height="58" rx="10" style={{ fill: "var(--surface)", stroke: "var(--pink)", strokeWidth: 2 }} />
        <text x="58" y="30" textAnchor="middle" style={{ fill: "var(--pink)", fontSize: 14, fontWeight: 600 }}>A-instans x</text>
        <text x="58" y="50" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>A er kjent NPC</text>
        <line x1="112" y1="35" x2="160" y2="35" style={{ stroke: "var(--fg)", strokeWidth: 3 }} markerEnd="url(#n13fa)" />
        <text x="136" y="26" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>f</text>
        <text x="136" y="54" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>poly. tid</text>
        <rect x="164" y="6" width="104" height="58" rx="10" style={{ fill: "var(--surface)", stroke: "var(--amber)", strokeWidth: 2 }} />
        <text x="216" y="30" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 14, fontWeight: 600 }}>B-instans f(x)</text>
        <text x="216" y="50" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>vårt problem B</text>
        <line x1="216" y1="68" x2="216" y2="112" style={{ stroke: "var(--blue)", strokeWidth: 3 }} markerEnd="url(#n13fb)" />
        <rect x="170" y="116" width="148" height="36" rx="10" style={{ fill: "var(--surface)", stroke: "var(--blue)", strokeWidth: 2 }} />
        <text x="244" y="139" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 13, fontWeight: 600 }}>algoritme for B</text>
        <line x1="168" y1="134" x2="116" y2="134" style={{ stroke: "var(--fg)", strokeWidth: 3 }} markerEnd="url(#n13fa)" />
        <text x="142" y="126" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>svar</text>
        <rect x="6" y="116" width="104" height="36" rx="10" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.5 }} />
        <text x="58" y="139" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>svar for A</text>
        <rect x="6" y="170" width="342" height="70" rx="10" style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
        <text x="18" y="190" style={{ fill: "var(--green)", fontSize: 12, fontWeight: 600 }}>Ja: x ∈ A og f(x) ∈ B. Svaret er ja.</text>
        <text x="18" y="210" style={{ fill: "var(--red)", fontSize: 12, fontWeight: 600 }}>Nei: x ∉ A og f(x) ∉ B. Svaret er nei.</text>
        <text x="18" y="230" style={{ fill: "var(--fg)", fontSize: 11 }}>Derfor løser B-algoritmen også A, via f.</text>
      </svg>
      <figcaption className="small muted">{rt("Reduksjonen $f$ er bare en oversettelse. Den løser ikke problemet. Det er svaret fra $B$-algoritmen som gir svaret for $A$.")}</figcaption>
    </figure>
  );
}

// ---------- Figur 7: retningen på pilen ----------
export function N13RetningFig() {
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

// ---------- Figur 8: fremgangsmåte for NP-kompletthet ----------
export function N13BevisFig() {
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

// ---------- Figur 9: boolsk krets ----------
export function N13CircuitFig() {
  const gate = (x: number, y: number, w: number, h: number, t: string) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width={w} height={h} rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{t}</text>
    </g>
  );
  const wire = { stroke: "var(--muted)", strokeWidth: 2, fill: "none" };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="En boolsk krets med tre porter">
        <circle cx="30" cy="60" r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
        <text x="30" y="65" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>x1</text>
        <circle cx="30" cy="150" r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
        <text x="30" y="155" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>x2</text>
        {gate(100, 40, 60, 40, "NOT")}
        {gate(170, 90, 60, 50, "AND")}
        {gate(250, 60, 60, 60, "OR")}
        <path d="M44,60 H100" style={wire} />
        <path d="M44,60 H60 V105 H170" style={wire} />
        <path d="M44,150 H120 V125 H170" style={wire} />
        <path d="M160,60 H205 V75 H250" style={wire} />
        <path d="M230,115 H240 V105 H250" style={wire} />
        <path d="M310,90 H340" style={{ stroke: "var(--green)", strokeWidth: 3, fill: "none" }} />
        <text x="346" y="95" textAnchor="start" style={{ fill: "var(--green)", fontSize: 14, fontWeight: 600 }}>y</text>
        <text x="180" y="190" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>y = (x1 og x2) eller (ikke x1)</text>
      </svg>
      <figcaption className="small muted">{rt("Ja-instans: med $x_1 = 0$ blir NOT lik 1, og så blir $y = 1$, uansett $x_2$. Svaret er ja, fordi det finnes en inngang som gir 1.")}</figcaption>
    </figure>
  );
}

// ---------- Figur 10: Cook-Levin-ideen. x låst inn, y fri. ----------
export function N13CookFig() {
  const box = (x: number, y: number, w: number, h: number, t: string, s: string, col: string, soft: string) => (
    <g key={t}>
      <rect x={x} y={y} width={w} height={h} rx="10" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" style={{ fill: col, fontSize: 14, fontWeight: 600 }}>{t}</text>
      <text x={x + w / 2} y={y + 38} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>{s}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 184" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Krets for verifikasjonsalgoritmen A(x, y) med x låst og y fri">
        <defs>
          <marker id="n13ck" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker>
        </defs>
        {box(8, 20, 100, 52, "x (låst)", "konstant", "var(--pink)", "var(--surface)")}
        {box(8, 100, 100, 52, "y (fri)", "sertifikat", "var(--blue)", "var(--surface)")}
        {box(140, 50, 130, 70, "krets for A", "simulerer A(x, y)", "var(--fg)", "var(--surface)")}
        {box(296, 58, 58, 54, "utgang", "1 = ja", "var(--green)", "var(--surface)")}
        <line x1="108" y1="46" x2="136" y2="78" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13ck)" />
        <line x1="108" y1="126" x2="136" y2="98" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13ck)" />
        <line x1="270" y1="85" x2="292" y2="85" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#n13ck)" />
        <text x="180" y="174" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>x ∈ L hvis og bare hvis det finnes en y med A(x, y) = 1</text>
      </svg>
      <figcaption className="small muted">{rt("Vi bygger inn den kjente instansen $x$ i kretsen. Da finnes det en tilordning til $y$ som gir 1 ut, hvis og bare hvis $x$ er med i språket.")}</figcaption>
    </figure>
  );
}

// ---------- Graf fra lysarkene 25–28 og 97–112: 8 noder, u = 3 og v = 8 ----------
export const N13_NODES8 = { "1": [110, 30], "2": [250, 30], "3": [110, 85], "4": [250, 85], "5": [110, 140], "6": [250, 140], "7": [110, 195], "8": [250, 195] };
export const N13_EDGES8 = [["1", "2"], ["1", "3"], ["3", "4"], ["4", "5"], ["4", "6"], ["5", "6"], ["5", "7"], ["6", "7"], ["6", "8"], ["7", "8"]];

// ---------- Figur: Cook (Turing), Levin og Karp, som lysark 12 ----------
export function N13ReduksjonTyperFig() {
  const ink = "var(--fg)";
  const ptr = (x: number, y: number, c = ink, o = 1) => <circle cx={x} cy={y} r="3.6" style={{ fill: c }} opacity={o} />;
  const pil = (x1: number, y1: number, x2: number, y2: number, c: string, m: string, dash?: string) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: c, strokeWidth: 1.8 }} strokeDasharray={dash} markerEnd={`url(#${m})`} />
  );
  const navn = (x: number, t: string) => <text x={x} y="186" textAnchor="middle" style={{ fill: ink, fontSize: 15, fontWeight: 600 }}>{t}</text>;
  const etikett = (x: number, y: number, t: string, c: string) => <text x={x} y={y} textAnchor="middle" style={{ fill: c, fontSize: 16, fontWeight: 600 }}>{t}</text>;
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 580 220" width="100%" style={{ display: "block", maxWidth: 620, margin: "0 auto" }} role="img" aria-label="Tre reduksjonstyper: Cook (Turing) med flere kall og O(n^k) tid, Levin med løsning oversatt tilbake med g, og Karp med ett kall og svaret 0 eller 1">
        <defs>
          <marker id="n13r-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: ink }} /></marker>
          <marker id="n13r-x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--blue)" }} /></marker>
          <marker id="n13r-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--amber)" }} /></marker>
        </defs>

        {/* Cook (Turing): fire rader, mange kall til Y */}
        {etikett(70, 40, "X", "var(--blue)")}
        {etikett(160, 40, "Y", "var(--amber)")}
        {ptr(70, 62)}{ptr(70, 92)}{ptr(70, 122)}{ptr(70, 152)}
        {ptr(160, 62)}{ptr(160, 92)}{ptr(160, 122)}{ptr(160, 152)}
        {[100, 107, 114].map((y) => <circle key={y} cx="70" cy={y} r="1.3" style={{ fill: "var(--muted)" }} />)}
        {pil(77, 62, 153, 62, ink, "n13r-ink")}
        {pil(160, 69, 160, 85, "var(--amber)", "n13r-y")}
        {pil(153, 92, 77, 92, ink, "n13r-ink")}
        {pil(77, 122, 153, 122, ink, "n13r-ink")}
        {pil(160, 129, 160, 145, "var(--amber)", "n13r-y")}
        {pil(153, 152, 77, 152, ink, "n13r-ink")}
        <path d="M66,66 Q34,107 66,148" style={{ fill: "none", stroke: "var(--blue)", strokeWidth: 1.8 }} strokeDasharray="5 4" markerEnd="url(#n13r-x)" />
        {navn(115, "Cook (Turing)")}
        <text x="115" y="206" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>O(n<tspan dy="-5" style={{ fontSize: 9 }}>k</tspan><tspan dy="5">) tid</tspan></text>

        {/* Levin: f oversetter instansen, g oversetter løsningen tilbake */}
        {etikett(250, 40, "X", "var(--blue)")}
        {etikett(340, 40, "Y", "var(--amber)")}
        {ptr(250, 62)}{ptr(250, 152)}
        {ptr(340, 62)}{ptr(340, 152)}
        {pil(257, 62, 333, 62, ink, "n13r-ink")}
        {pil(250, 69, 250, 145, "var(--blue)", "n13r-x", "5 4")}
        {pil(340, 69, 340, 145, "var(--amber)", "n13r-y")}
        {pil(333, 152, 257, 152, ink, "n13r-ink")}
        <text x="295" y="56" textAnchor="middle" style={{ fill: ink, fontSize: 13, fontWeight: 600 }}>f</text>
        <text x="295" y="146" textAnchor="middle" style={{ fill: ink, fontSize: 13, fontWeight: 600 }}>g</text>
        {navn(295, "Levin")}

        {/* Karp: ett kall, svaret 0 eller 1 er bevart */}
        {etikett(430, 40, "X", "var(--blue)")}
        {etikett(520, 40, "Y", "var(--amber)")}
        {ptr(430, 62)}{ptr(430, 152, "var(--muted)", 0.5)}
        {ptr(520, 62)}{ptr(520, 152)}
        {pil(437, 62, 513, 62, ink, "n13r-ink")}
        {pil(520, 69, 520, 145, "var(--amber)", "n13r-y")}
        {pil(435, 67, 515, 147, "var(--blue)", "n13r-x", "5 4")}
        <text x="528" y="157" textAnchor="start" style={{ fill: "var(--muted)", fontSize: 13 }}>0,1</text>
        <text x="475" y="56" textAnchor="middle" style={{ fill: ink, fontSize: 13, fontWeight: 600 }}>f</text>
        {navn(475, "Karp")}
      </svg>
      <figcaption className="small muted">{rt("X og Y er to problemer. Mørke piler oversetter instanser og svar mellom dem. Den oransje pilen er løsningen av Y, og den blå stiplede pilen er svaret vi vil ha for X. Cook (Turing): mange kall til Y, O($n^k$) tid. Levin: $f$ oversetter instansen, og $g$ oversetter løsningen av Y tilbake til en løsning av X. Karp: ett kall, og svaret 0 eller 1 er det samme for X og Y.")}</figcaption>
    </figure>
  );
}

// ---------- Figur 11: K3,3 (oppgave i eksamen 2025 des.) ----------
export function N13K33Fig() {
  // Nodenumrene og plasseringen følger originalfiguren i eksamen 2025 des. oppgave 20: 1, 3, 5 til venstre og 2, 4, 6 til høyre.
  const venstre: [string, number, number][] = [["1", 40, 30], ["3", 40, 90], ["5", 40, 150]];
  const hoyre: [string, number, number][] = [["2", 220, 30], ["4", 220, 90], ["6", 220, 150]];
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 260 180" width="100%" style={{ display: "block", maxWidth: 360, margin: "0 auto" }} role="img" aria-label="Grafen K3,3 med to sider på tre noder, og alle kanter mellom sidene">
        {venstre.flatMap(([a, x1, y1]) => hoyre.map(([b, x2, y2]) => (
          <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: "var(--muted)", strokeWidth: 1.5 }} />
        )))}
        {venstre.map(([k, x, y]) => (
          <g key={k}><circle cx={x} cy={y} r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} /><text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{k}</text></g>
        ))}
        {hoyre.map(([k, x, y]) => (
          <g key={k}><circle cx={x} cy={y} r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} /><text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{k}</text></g>
        ))}
      </svg>
      <figcaption className="small muted">K3,3 har tre noder på hver side, og en kant mellom hver node på venstre side og hver node på høyre side. Figuren følger originalen i eksamen 2025 des., med samme nodenummer.</figcaption>
    </figure>
  );
}

// ---------- Figur 12: rettet graf til øving 13, oppgave 7 (nabomatrisen i løsningsforslaget) ----------
export function N13OvingGrafFig() {
  const nodes: Noder13 = { "1": [40, 40], "2": [200, 40], "3": [40, 150], "4": [200, 150] };
  const kanter = [["1", "2"], ["1", "3"], ["2", "4"], ["3", "2"]];
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 240 190" width="100%" style={{ display: "block", maxWidth: 360, margin: "0 auto" }} role="img" aria-label="Rettet graf med fire noder, tegnet etter nabomatrisen">
        <defs>
          <marker id="n13og" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
        </defs>
        {kanter.map(([a, b]) => {
          const [x1, y1] = nodes[a]; const [x2, y2] = nodes[b];
          const dx = x2 - x1, dy = y2 - y1; const len = Math.sqrt(dx * dx + dy * dy); const f = 1 - 16 / len;
          return <line key={a + b} x1={x1} y1={y1} x2={x1 + dx * f} y2={y1 + dy * f} style={{ stroke: "var(--fg)", strokeWidth: 2 }} markerEnd="url(#n13og)" />;
        })}
        {Object.entries(nodes).map(([k, [x, y]]) => (
          <g key={k}><circle cx={x} cy={y} r="15" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} /><text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{k}</text></g>
        ))}
      </svg>
      <figcaption className="small muted">Figuren er gjenskapt fra nabomatrisen i løsningsforslaget. Kantene er retningsbestemt.</figcaption>
    </figure>
  );
}

// ---------- Klassekart: P, NP, co-NP, NP-hard og NPC ----------
// Skisse av fig. 34.3 i CLRS 4. utg. (tilfelle d: NP ≠ co-NP og P ≠ NP ∩ co-NP, som de fleste regner som mest sannsynlig). Ikke et bevis.
export function N13KlasseFig() {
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
