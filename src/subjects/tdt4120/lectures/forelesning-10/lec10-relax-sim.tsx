// @ts-nocheck
// Forelesning 10: RELAX. Første simulering i forelesningen, og den viktigste å forstå før Bellman-Ford og Dijkstra.
// Hvert steg viser sammenligningen v.d > u.d + w(u,v). Det er to eksempler der ingenting endres: den andre
// gangen kanten s → b relakseres, og kanten a → c.
import * as React from "react";
import { PATH_COLORS } from "../../bibliotek/korteste-vei/farger";
import { ShortestPathFigure } from "../../bibliotek/korteste-vei/GrafFigur";
import { dOf, dValue, nodeName, piOf, relaxComparison, showNumber } from "../../bibliotek/korteste-vei/tekst";
import { Sim10 } from "./lec10-felles";
import { GRAPH_R, RELAX_ORDER, traceRelax } from "./lec10-algoritmer";

// Pseudokode for RELAX (lysark 84–86). Linje 1 er sammenligningen, linje 2 og 3 er oppdateringen.
export const RELAX_CODE = [
  { hdr: true, t: "Relax(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" }
];

// Sammenligningen i tre bokser: gammel d[v], ny mulig verdi d[u] + w, og domen. Fargene er variablenes tokens:
// d er oransje, w er fuchsia, u er blå og v er fiolett. Sann er grønn, og falsk er rød.
function Compare({ u, v, du, w, sum, dv, updated }) {
  const box = (tittel, innhold, farge) => (
    <div style={{ border: "2px solid " + farge, borderRadius: 10, padding: "6px 10px", background: "var(--surface)", textAlign: "center", flex: "1 1 200px" }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{tittel}</div>
      <div style={{ fontSize: 19, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{innhold}</div>
    </div>
  );
  const dCol = PATH_COLORS.d, wCol = PATH_COLORS.w;
  const ny = (
    <span>
      <span style={{ color: dCol }}>{showNumber(du)}</span>
      <span style={{ color: "var(--fg)" }}> + </span>
      <span style={{ color: wCol }}>{showNumber(w)}</span>
      <span style={{ color: "var(--fg)" }}> = </span>
      <span style={{ color: dCol }}>{showNumber(sum)}</span>
    </span>
  );
  const sann = updated ? "#166534" : "#b91c1c";
  const dom = updated
    ? <span><span style={{ color: dCol }}>{showNumber(dv)}</span> &gt; <span style={{ color: dCol }}>{showNumber(sum)}</span>: <span style={{ color: sann }}>sann, oppdater</span></span>
    : <span><span style={{ color: dCol }}>{showNumber(dv)}</span> &gt; <span style={{ color: dCol }}>{showNumber(sum)}</span>: <span style={{ color: sann }}>falsk, ingen endring</span></span>;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
      {box("gammel " + v + ".d", <span style={{ color: dCol }}>{showNumber(dv)}</span>, dCol)}
      {box("ny mulig " + v + ".d = " + u + ".d + w", ny, dCol)}
      {box("sammenligning", dom, sann)}
    </div>
  );
}

function relaxSteps() {
  const F = traceRelax(GRAPH_R, RELAX_ORDER, "s");
  return F.map((f, k) => {
    if (!f.u) {
      return {
        phase: "Start", line: [], vars: [["s.d", 0], ["a.d", "∞"], ["b.d", "∞"], ["c.d", "∞"]],
        banner: `Start: ${dOf("s")} = ${dValue(0)}, alle andre ${dValue(Infinity)}`, what: "Ingen node har forelder ennå, så alle [[π:π]] er tomme. Nå relakseres kantene i rekkefølge.",
        f, why: "∞ betyr at vi ikke har funnet noen vei til noden ennå. Da er enhver vei kortere."
      };
    }
    const { u, v, w, du, dv, sum, updated } = f;
    const last = k === F.length - 1;
    const first = k === 1;
    const eq = relaxComparison(f);
    return {
      phase: "Relaksering av (" + u + ", " + v + ")",
      line: updated ? [1, 2, 3] : [1],
      vars: [["u", u], ["v", v], [u + ".d", showNumber(du)], [v + ".d", updated ? showNumber(dv) + " → " + showNumber(sum) : showNumber(dv)], ["w(u,v)", showNumber(w)]],
      banner: last ? `Endelige avstander: ${dOf("a")} = ${dValue(4)}, ${dOf("b")} = ${dValue(6)}, ${dOf("c")} = ${dValue(9)}` : eq,
      what: last
        ? `Hver node har nå sin korteste avstand fra ${nodeName("s")}. [[π:π]]-pilene viser korteste-vei-treet: ${nodeName("s")} → ${nodeName("a")} → ${nodeName("b")} → ${nodeName("c")}, og ${nodeName("c")} nås via ${nodeName("b")}.`
        : updated
          ? `Ja: den nye veien til ${nodeName(v)} er kortere. ${dOf(v)} blir ${dValue(sum)}, og ${piOf(v)} blir ${nodeName(u)}.`
          : `Nei: ${nodeName(v)} har allerede en vei på ${dValue(dv)}, og ${dValue(sum)} er ikke kortere. Ingenting endres.`,
      why: first ? "Første gang en node får et estimat, er ∞ alltid større enn den nye veien." : (!updated && k === 4 ? "Å sjekke en kant som ikke hjelper, tar tid, men skader ikke. Det er derfor vi kan relaksere alle kantene uten å vite hvilke som er riktige." : null),
      f,
      cmp: { u, v, du, w, sum, dv, updated },
      final: last
    };
  });
}

// Figuren: nodene, kanten som relakseres (tekstfarge, tykk), π-kantene (gull), og ringene for u (blå) og v (fiolett).
function relaxFigure(st) {
  const f = st.f;
  return <ShortestPathFigure graph={GRAPH_R} {...f} />;
}

export function SimRelax() {
  const steps = React.useMemo(relaxSteps, []);
  return (
    <Sim10
      title="RELAX: én kant om gangen"
      macTitle="RELAX"
      steps={steps}
      code={RELAX_CODE}
      nodeIds={GRAPH_R.V}
      figure={(st) => relaxFigure(st)}
      extra={(st) => st.cmp ? <Compare {...st.cmp} /> : null}
      minYellow={120}
    />
  );
}
