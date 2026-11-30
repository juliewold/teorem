// @ts-nocheck
// Forelesning 5: statiske figurer for trebegreper (E3, E4) og representasjon med pekere.
// Dette er illustrasjoner, ikke simuleringer: ett lite tre går igjen i alle figurene.
import * as React from "react";

const LINE = "#94a3b8";
const C = {
  rot: { bg: "rgba(192, 38, 211, 0.16)", bd: "#c026d3", col: "#a21caf" },
  forelder: { bg: "rgba(146, 64, 14, 0.14)", bd: "#92400e", col: "#78350f" },
  barn: { bg: "rgba(8, 145, 178, 0.16)", bd: "#0891b2", col: "#0e7490" },
  lov: { bg: "rgba(22, 163, 74, 0.18)", bd: "#16a34a", col: "#15803d" },
  intern: { bg: "rgba(37, 99, 235, 0.16)", bd: "#2563eb", col: "#1d4ed8" },
  deltre: { bd: "#2563eb" },
  dybde: { bg: "rgba(234, 88, 12, 0.18)", bd: "#ea580c", col: "#c2410c" },
  hoyde: { bg: "rgba(8, 145, 178, 0.16)", bd: "#0891b2", col: "#0e7490" },
  deltreBg: "rgba(37, 99, 235, 0.08)",
  ptr: { bd: "#0891b2" }
};

// Lite tre: A er roten. B og C er barn av A. D og E er barn av B. F er barn av C.
const NODES = { A: [130, 34], B: [70, 110], C: [190, 110], D: [36, 186], E: [104, 186], F: [190, 186] };
const EDGES = [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"]];

// Ett lite tre, med ulike markeringer. hl: node -> farge. edgeHl: kanter som er uthevet.
function SmallTree({ hl = {}, edgeHl = [], dim = false, labels = {}, w = 260, h = 220 }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: 280, display: "block", margin: "0 auto" }} role="img">
      {EDGES.map(([a, b]) => {
        const on = edgeHl.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
        return <line key={a + b} x1={NODES[a][0]} y1={NODES[a][1] + 22} x2={NODES[b][0]} y2={NODES[b][1] - 22} stroke={on ? "#0891b2" : LINE} strokeWidth={on ? 4 : 2} />;
      })}
      {Object.entries(NODES).map(([k, [x, y]]) => {
        const r = hl[k];
        return (
          <g key={k} opacity={dim && !r ? 0.45 : 1}>
            <circle cx={x} cy={y} r={22} fill={r ? r.bg : "var(--surface)"} stroke={r ? r.bd : LINE} strokeWidth={3} />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="18" fontWeight="800" fill={r ? r.col : "var(--fg)"}>{k}</text>
          </g>
        );
      })}
      {Object.entries(labels).map(([k, t]) => (
        <text key={"l" + k} x={246} y={NODES[k][1] + 6} textAnchor="middle" fontSize="16" fontWeight="900" fill="#c2410c">{t}</text>
      ))}
    </svg>
  );
}

const CARD = { border: "1px solid var(--line)", borderRadius: 12, padding: "10px 10px 12px", background: "var(--surface)", display: "flex", flexDirection: "column", gap: 6 };

function Card({ title, color, children, text }) {
  return (
    <figure style={CARD} aria-label={title} className="trebegrep-kort">
      <figcaption style={{ fontWeight: 900, fontSize: 16, color }}>{title}</figcaption>
      {children}
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45 }}>{text}</p>
    </figure>
  );
}

export function TreeConcepts() {
  const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, margin: "12px 0" };
  return (
    <div style={grid}>
      <Card title="Rot" color={C.rot.col} text="Roten er noden uten forelder. Alle andre noder har nøyaktig én forelder.">
        <SmallTree hl={{ A: C.rot }} dim />
      </Card>
      <Card title="Forelder og barn" color={C.forelder.col} text="B er forelder til D og E. D og E er barn av B.">
        <SmallTree hl={{ B: C.forelder, D: C.barn, E: C.barn }} edgeHl={[["B", "D"], ["B", "E"]]} dim />
      </Card>
      <Card title="Løv" color={C.lov.col} text="Løv er noder uten barn. Et søk i treet stopper der.">
        <SmallTree hl={{ D: C.lov, E: C.lov, F: C.lov }} dim />
      </Card>
      <Card title="Intern node" color={C.intern.col} text="Intern node er alle noder som har minst ett barn. Her er A, B og C.">
        <SmallTree hl={{ A: C.intern, B: C.intern, C: C.intern }} dim />
      </Card>
      <Card title="Deltre" color={C.deltre.bd} text="Deltreet under B er B og alt under B. Her er det B, D og E.">
        <div style={{ position: "relative" }}>
          <SmallTree hl={{}} />
          <svg viewBox="0 0 260 220" width="100%" style={{ position: "absolute", left: 0, top: 0, maxWidth: 280, margin: "0 auto", display: "block" }}>
            <rect x={14} y={84} width={112} height={128} rx={14} fill={C.deltreBg} stroke={C.deltre.bd} strokeWidth={2.5} strokeDasharray="6 4" />
          </svg>
        </div>
      </Card>
      <Card title="Dybde" color={C.dybde.col} text="Dybden er antall kanter fra roten. Tallene til høyre er dybden: A har dybde 0, B og C har dybde 1, og D, E og F har dybde 2.">
        <SmallTree hl={{ F: C.dybde }} labels={{ A: "0", B: "1", D: "2" }} dim />
      </Card>
      <Card title="Høyde" color={C.hoyde.col} text="Høyden er den største dybden i treet. Stien A → B → D har 2 kanter, og det er den lengste, så høyden er 2.">
        <SmallTree hl={{ A: C.hoyde, B: C.hoyde, D: C.hoyde }} edgeHl={[["A", "B"], ["B", "D"]]} dim />
      </Card>
    </div>
  );
}

// Post med navn i toppen og pekerfelt under. Radene regnes fra toppen: rad 0 er navnet.
function Post({ x, y, w, name, col, fields }) {
  const RH = 22;
  return (
    <g>
      <rect x={x} y={y} width={w} height={RH * (fields.length + 1) + 8} rx={8} fill="var(--surface)" stroke={col} strokeWidth={2.5} />
      <text x={x + 8} y={y + 4 + 16} fontSize="13" fontWeight="900" fill={col}>{name}</text>
      {fields.map(([lab, val, hi], j) => (
        <g key={j}>
          <line x1={x} y1={y + 4 + RH * (j + 1)} x2={x + w} y2={y + 4 + RH * (j + 1)} stroke="var(--line)" />
          <text x={x + 8} y={y + 4 + RH * (j + 1) + 15} fontSize="12" fill="var(--muted)">{lab}</text>
          <text x={x + w - 8} y={y + 4 + RH * (j + 1) + 15} fontSize="13" fontWeight="800" textAnchor="end" fill={hi ? col : "var(--fg)"}>{val}</text>
        </g>
      ))}
    </g>
  );
}
// Midtpunkt på et pekerfelt (radnummer j, der 0 er navnet).
const feltY = (y, j) => y + 4 + 22 * j + 11;

export function PointerRepresentation() {
  const RC = { 5: "#c026d3", 3: "#0891b2", 8: "#db2777" };
  const ry = 170, rx = 290;
  return (
    <svg viewBox="0 0 540 440" width="100%" style={{ maxWidth: 640, display: "block", margin: "0 auto" }} role="img">
      <defs>
        <marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0891b2" /></marker>
      </defs>
      {/* Det tegnede treet */}
      <text x={10} y={18} fontSize="13" fontWeight="800" fill="var(--muted)">Tegnet tre</text>
      <line x1={120} y1={60} x2={60} y2={112} stroke={LINE} strokeWidth={2} />
      <line x1={120} y1={60} x2={180} y2={112} stroke={LINE} strokeWidth={2} />
      <circle cx={120} cy={42} r={22} fill="rgba(192, 38, 211, 0.16)" stroke={RC[5]} strokeWidth={3} />
      <text x={120} y={49} textAnchor="middle" fontSize="18" fontWeight="800" fill={RC[5]}>5</text>
      <circle cx={60} cy={122} r={22} fill="rgba(8, 145, 178, 0.16)" stroke={RC[3]} strokeWidth={3} />
      <text x={60} y={129} textAnchor="middle" fontSize="18" fontWeight="800" fill={RC[3]}>3</text>
      <circle cx={180} cy={122} r={22} fill="rgba(219, 39, 119, 0.16)" stroke={RC[8]} strokeWidth={3} />
      <text x={180} y={129} textAnchor="middle" fontSize="18" fontWeight="800" fill={RC[8]}>8</text>
      {/* Postene i minnet */}
      <text x={rx} y={150} fontSize="13" fontWeight="800" fill="var(--muted)">Nodene i minnet</text>
      <Post x={rx} y={ry} w={124} name="node 5" col={RC[5]} fields={[["nøkkel", 5], ["forelder", "NIL"], ["venstre", 3, true], ["høyre", 8, true]]} />
      <Post x={200} y={310} w={100} name="node 3" col={RC[3]} fields={[["nøkkel", 3], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
      <Post x={380} y={310} w={100} name="node 8" col={RC[8]} fields={[["nøkkel", 8], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
      {/* Pekerne: fargematchende piler fra feltet til noden det peker på */}
      <path d={`M ${rx} ${feltY(ry, 3)} C 262 236, 250 268, 250 306`} fill="none" stroke={RC[3]} strokeWidth={2.5} markerEnd="url(#pa)" />
      <path d={`M ${rx + 124} ${feltY(ry, 4)} C 446 240, 430 270, 430 306`} fill="none" stroke={RC[8]} strokeWidth={2.5} markerEnd="url(#pa)" />
      <text x={10} y={436} fontSize="13" fill="var(--fg)">«venstre» peker på node 3. NIL betyr at pekeren ikke peker på noe.</text>
    </svg>
  );
}

// Første barn og neste søsken (E3, kun lysark): en node kan ha et vilkårlig antall barn med to pekere.
export function FirstChildNextSibling() {
  const RC = { A: "#c026d3", B: "#0891b2", C: "#db2777", D: "#16a34a" };
  const W = 124, RH = 22, Y = 196;
  const xs = { A: 10, B: 142, C: 274, D: 406 };
  const rec = (k, fields) => {
    const x = xs[k];
    return (
      <g key={k}>
        <rect x={x} y={Y} width={W} height={RH * 4 + 8} rx={8} fill="var(--surface)" stroke={RC[k]} strokeWidth={2.5} />
        <text x={x + 8} y={Y + 4 + 15} fontSize="13" fontWeight="900" fill={RC[k]}>node {k}</text>
        {fields.map(([lab, val, hi], j) => (
          <g key={j}>
            <line x1={x} y1={Y + 4 + RH * (j + 1)} x2={x + W} y2={Y + 4 + RH * (j + 1)} stroke="var(--line)" />
            <text x={x + 8} y={Y + 4 + RH * (j + 1) + 15} fontSize="11" fill="var(--muted)">{lab}</text>
            <text x={x + W - 8} y={Y + 4 + RH * (j + 1) + 15} fontSize="13" fontWeight="800" textAnchor="end" fill={hi ? RC[k] : "var(--fg)"}>{val}</text>
          </g>
        ))}
      </g>
    );
  };
  const rowY = (j) => Y + 4 + RH * (j + 1) + 11;
  return (
    <svg viewBox="0 0 540 306" width="100%" style={{ maxWidth: 640, display: "block", margin: "0 auto" }} role="img">
      <defs>
        <marker id="fc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0891b2" /></marker>
      </defs>
      {/* Det tegnede treet: A har tre barn */}
      <line x1={270} y1={58} x2={190} y2={96} stroke={LINE} strokeWidth={2} />
      <line x1={270} y1={58} x2={270} y2={96} stroke={LINE} strokeWidth={2} />
      <line x1={270} y1={58} x2={350} y2={96} stroke={LINE} strokeWidth={2} />
      <circle cx={270} cy={40} r={20} fill="rgba(192, 38, 211, 0.16)" stroke={RC.A} strokeWidth={3} /><text x={270} y={47} textAnchor="middle" fontSize="17" fontWeight="800" fill={RC.A}>A</text>
      <circle cx={190} cy={114} r={20} fill="rgba(8, 145, 178, 0.16)" stroke={RC.B} strokeWidth={3} /><text x={190} y={121} textAnchor="middle" fontSize="17" fontWeight="800" fill={RC.B}>B</text>
      <circle cx={270} cy={114} r={20} fill="rgba(219, 39, 119, 0.16)" stroke={RC.C} strokeWidth={3} /><text x={270} y={121} textAnchor="middle" fontSize="17" fontWeight="800" fill={RC.C}>C</text>
      <circle cx={350} cy={114} r={20} fill="rgba(22, 163, 74, 0.18)" stroke={RC.D} strokeWidth={3} /><text x={350} y={121} textAnchor="middle" fontSize="17" fontWeight="800" fill={RC.D}>D</text>
      <text x={10} y={170} fontSize="13" fontWeight="800" fill="var(--muted)">Nodene i minnet</text>
      {rec("A", [["nøkkel", "A"], ["første barn", "B", true], ["neste søsken", "NIL"]])}
      {rec("B", [["nøkkel", "B"], ["første barn", "NIL"], ["neste søsken", "C", true]])}
      {rec("C", [["nøkkel", "C"], ["første barn", "NIL"], ["neste søsken", "D", true]])}
      {rec("D", [["nøkkel", "D"], ["første barn", "NIL"], ["neste søsken", "NIL"]])}
      {/* Piler: «første barn» fra A til B, og «neste søsken» fra B til C og fra C til D */}
      <path d={`M ${xs.A + W} ${rowY(1)} C ${xs.A + W + 30} ${Y - 40}, ${xs.B + W / 2} ${Y - 40}, ${xs.B + W / 2} ${Y - 2}`} fill="none" stroke={RC.B} strokeWidth={2.5} markerEnd="url(#fc)" />
      <path d={`M ${xs.B + W} ${rowY(2)} C ${xs.B + W + 10} ${Y - 30}, ${xs.C + W / 2} ${Y - 30}, ${xs.C + W / 2} ${Y - 2}`} fill="none" stroke={RC.C} strokeWidth={2.5} markerEnd="url(#fc)" />
      <path d={`M ${xs.C + W} ${rowY(2)} C ${xs.C + W + 10} ${Y - 30}, ${xs.D + W / 2} ${Y - 30}, ${xs.D + W / 2} ${Y - 2}`} fill="none" stroke={RC.D} strokeWidth={2.5} markerEnd="url(#fc)" />
      <text x={10} y={300} fontSize="13" fill="var(--fg)">Hver node har to pekere, uansett hvor mange barn den har.</text>
    </svg>
  );
}
