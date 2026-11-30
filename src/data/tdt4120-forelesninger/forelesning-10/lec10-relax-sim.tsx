// @ts-nocheck
// Forelesning 10: RELAX. Første simulering i forelesningen, og den viktigste å forstå før Bellman-Ford og Dijkstra.
// Hvert steg viser sammenligningen v.d > u.d + w(u,v). Det er to eksempler der ingenting endres: den andre
// gangen kanten s → b relakseres, og kanten a → c.
import * as React from "react";
import { Sim10, G10, dd, wt } from "./lec10-felles";
import { VCOL10, lt10 } from "./lec10-farger";
import { GRAPH_R, RELAX_ORDER, traceRelax } from "./lec10-algoritmer";

// Pseudokode for RELAX (lysark 84–86). Linje 1 er sammenligningen, linje 2 og 3 er oppdateringen.
export const RELAX_CODE = [
  { hdr: true, t: "Relax(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" }
];

// Sammenligningen i tre bokser: gammel d[v], ny mulig verdi d[u] + w, og domen. Fargene er variablenes tokens:
// d er oransje, w er grønn, u er blå og v er fiolett. Ingen andre farger.
function Compare({ u, v, du, w, sum, dv, updated }) {
  const box = (tittel, innhold, farge) => (
    <div style={{ border: "2px solid " + farge, borderRadius: 10, padding: "6px 10px", background: "var(--surface)", textAlign: "center", flex: "1 1 200px" }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--muted)" }}>{tittel}</div>
      <div style={{ fontSize: 19, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{innhold}</div>
    </div>
  );
  const dCol = VCOL10.d, wCol = VCOL10.w;
  const ny = (
    <span>
      <span style={{ color: dCol }}>{dd(du)}</span>
      <span style={{ color: "var(--fg)" }}> + </span>
      <span style={{ color: wCol }}>{wt(w)}</span>
      <span style={{ color: "var(--fg)" }}> = </span>
      <span style={{ color: dCol }}>{dd(sum)}</span>
    </span>
  );
  const dom = updated
    ? <span><span style={{ color: dCol }}>{dd(sum)}</span> &lt; <span style={{ color: dCol }}>{dd(dv)}</span>: oppdater</span>
    : <span><span style={{ color: dCol }}>{dd(sum)}</span> ≥ <span style={{ color: dCol }}>{dd(dv)}</span>: ingen endring</span>;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
      {box("gammel " + v + ".d", <span style={{ color: dCol }}>{dd(dv)}</span>, dCol)}
      {box("ny mulig " + v + ".d = " + u + ".d + w", ny, dCol)}
      {box("sammenligning", dom, "var(--fg)")}
    </div>
  );
}

function relaxSteps() {
  const F = traceRelax(GRAPH_R, RELAX_ORDER, "s");
  return F.map((f, k) => {
    if (!f.u) {
      return {
        phase: "Start", line: [], vars: [["s.d", 0], ["a.d", "∞"], ["b.d", "∞"], ["c.d", "∞"]],
        banner: "Start: s.d = 0, alle andre d = ∞", what: "Ingen node har forelder ennå, så alle π er tomme. Nå relakseres kantene i rekkefølge.",
        f, why: "∞ betyr at vi ikke har funnet noen vei til noden ennå. Da er enhver vei kortere."
      };
    }
    const { u, v, w, du, dv, sum, updated } = f;
    const first = k === 1;
    const eqLine = `${v}.d = ${dd(dv)} > ${u}.d + w(${u},${v}) = ${dd(du)} + ${wt(w)} = ${dd(sum)}?  ${updated ? "Ja" : "Nei"}`;
    return {
      phase: "Relaksering av (" + u + ", " + v + ")",
      line: updated ? [1, 2, 3] : [1],
      vars: [["u", u], ["v", v], [u + ".d", dd(du)], [v + ".d", updated ? dd(dv) + " → " + dd(sum) : dd(dv)], ["w(u,v)", wt(w)]],
      banner: eqLine,
      what: updated
        ? `Ja: den nye veien til ${v} er kortere. ${v}.d blir ${dd(sum)}, og ${v}.π blir ${u}.`
        : `Nei: ${v} har allerede en vei på ${dd(dv)}, og ${dd(sum)} er ikke kortere. Ingenting endres.`,
      why: first ? "Første gang en node får et estimat, er ∞ alltid større enn den nye veien." : (!updated && k === 4 ? "Å sjekke en kant som ikke hjelper, tar tid, men skader ikke. Det er derfor vi kan relaksere alle kantene uten å vite hvilke som er riktige." : null),
      f,
      cmp: { u, v, du, w, sum, dv, updated }
    };
  });
}

// Figuren: nodene, kanten som relakseres (tekstfarge, tykk), π-kantene (gull), og ringene for u (blå) og v (fiolett).
function relaxFigure(st) {
  const f = st.f;
  const nodes = GRAPH_R.V.map(n => {
    const d = f.d[n], pi = f.pi[n];
    return { id: n, x: GRAPH_R.pos[n][0], y: GRAPH_R.pos[n][1], st: d === Infinity ? "w" : "g", d, pi: pi, ringU: f.u === n, ringV: f.v === n };
  });
  const edges = GRAPH_R.E.map(([a, b, w]) => {
    const kind = f.u === a && f.v === b ? "cur" : f.pi[b] === a ? "tree" : "plain";
    return { u: a, v: b, w, kind };
  });
  return <G10 nodes={nodes} edges={edges} W={340} H={270} uid="relax10" />;
}

export function SimRelax() {
  const steps = React.useMemo(relaxSteps, []);
  return (
    <Sim10
      title="RELAX: én kant om gangen"
      macTitle="RELAX"
      steps={steps}
      code={RELAX_CODE}
      figure={(st) => relaxFigure(st)}
      extra={(st) => st.cmp ? <Compare {...st.cmp} /> : null}
      minYellow={120}
    />
  );
}
