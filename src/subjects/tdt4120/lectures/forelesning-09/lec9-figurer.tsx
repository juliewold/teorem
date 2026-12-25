// Forelesning 9: figurene som bare denne forelesningen bruker. Grafene og skogen tegnes som i simuleringene.
import { EXAMPLE_NODES, withTree, type Pair } from "../../bibliotek/spenntraer/eksempelgraf";
import { MARK_COLOURS, type EdgeKind } from "../../bibliotek/spenntraer/farger";
import { WeightedGraphFigure, type GraphEdge } from "../../bibliotek/spenntraer/GrafFigur";
import { ForestFigure } from "../../bibliotek/spenntraer/SkogFigur";
import { stepText } from "../../bibliotek/spenntraer/tekst";

// Rang og stikomprimering.
export function DSKomprimering() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <ForestFigure p={{ A: "B", B: "D", C: "D", D: "D", E: "E" }} rank={{ A: 0, B: 1, C: 0, D: 2, E: 0 }} path={["A", "B", "D"]} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Før Find-Set(A): stien A → B → D")}</div>
      </div>
      <div>
        <ForestFigure p={{ A: "D", B: "D", C: "D", D: "D", E: "E" }} rank={{ A: 0, B: 1, C: 0, D: 2, E: 0 }} changed={["A"]} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Etter: A.p = D. Rangene er uendret")}</div>
      </div>
    </div>
  );
}

// Kruskal og Prim på samme graf, med rekkefølgen av valgte kanter
// Kruskal og Prim velger samme fire kanter i ulik rekkefølge. Tallet ved kanten er valgrekkefølgen.
export function SammenlignFig() {
  // Etiketten er valgrekkefølge · vekt. ✗ betyr at kanten ble hoppet over. Kanter uten rekkefølge viser bare vekten.
  const KR: [u: string, v: string, text: string][] = [["A", "B", "1 · 2"], ["B", "C", "2 · 3"], ["C", "D", "3 · 4"], ["B", "D", "✗ · 5"], ["A", "C", "✗ · 6"], ["D", "E", "4 · 7"], ["C", "E", "✗ · 8"]];
  const PR: typeof KR = [["A", "B", "1 · 2"], ["B", "C", "2 · 3"], ["C", "D", "3 · 4"], ["D", "E", "4 · 7"], ["A", "C", "6"], ["B", "D", "5"], ["C", "E", "8"]];
  const kant = (list: typeof KR) => list.map(([u, v, t]): GraphEdge => ({ u, v, w: t, kind: t.includes("✗") ? "rej" : t.includes("·") ? "tree" : "plain" }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={kant(KR)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("MST-Kruskal: tallet er rekkefølge · vekt. ✗ betyr hoppet over, fordi den lager en sykel.")}</div>
      </div>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES.map(n => (n.id === "A" ? { ...n, ring: MARK_COLOURS.r } : n))} edges={kant(PR)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("MST-Prim fra A: tallet er rekkefølge · vekt. Kanter uten tall er ikke valgt. A er startnoden.")}</div>
      </div>
    </div>
  );
}

// korteste-vei-tre og minimalt spenntre på samme graf
// Korteste-vei-treet fra A har kantene AB, BC, BD og CE (avstand til E er 13). Det minimale spenntreet har AB, BC, CD og DE (vekt 16).
export function KortVsMinFig() {
  const SPT: Pair[] = [["A", "B"], ["B", "C"], ["B", "D"], ["C", "E"]];
  const MST: Pair[] = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"]];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={withTree(SPT)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Korteste-vei-tre fra A. Total vekt 18, men avstanden fra A til E er 13.")}</div>
      </div>
      <div>
        <WeightedGraphFigure nodes={EXAMPLE_NODES} edges={withTree(MST)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Minimalt spenntre. Total vekt 16. Avstanden fra A til E langs treet er også 16.")}</div>
      </div>
    </div>
  );
}

// bytteargumentet på et lite eksempel
// A = {AB}, og snittet er {A, B} mot {C, D}. Lettest over snittet er BC (3), som ikke er i treet.
// Sykelen A–B–C–D–A har AD (6) som tyngste kant utenfor A som krysser snittet. Bytter vi AD mot BC, blir treet lettere.
export function BytteFig() {
  const nodes = [{ id: "A", x: 45, y: 40 }, { id: "B", x: 235, y: 40 }, { id: "C", x: 235, y: 190 }, { id: "D", x: 45, y: 190 }];
  const for1: [u: string, v: string, w: number, kind: EdgeKind][] = [["A", "B", 2, "tree"], ["B", "C", 3, "cur"], ["C", "D", 4, "tree"], ["A", "D", 6, "rej"]];
  const for2: typeof for1 = [["A", "B", 2, "tree"], ["B", "C", 3, "tree"], ["C", "D", 4, "tree"], ["A", "D", 6, "plain"]];
  const mk = (list: typeof for1) => list.map(([u, v, w, kind]) => ({ u, v, w, kind }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <WeightedGraphFigure nodes={nodes} edges={mk(for1)} W={340} H={250} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Før: BC (gul) legges til og lager sykelen A–B–C–D–A. AD (rød) er den tyngste kanten på sykelen utenfor A, og den skal fjernes. Treet har vekt 12.")}</div>
      </div>
      <div>
        <WeightedGraphFigure nodes={nodes} edges={mk(for2)} W={340} H={250} />
        <div className="small muted" style={{ textAlign: "center" }}>{stepText("Etter: AD er fjernet, og BC er med. Treet har vekt 2 + 3 + 4 = 9, som er lettere.")}</div>
      </div>
    </div>
  );
}
