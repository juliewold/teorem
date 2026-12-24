// Rekursjonstrær og masterteoremets tre tilfeller. Alt er tegnet med konkrete tall (n = 8 eller n = 5),
// og fargene er de samme som i formlene: a (antall kall) blå, b (størrelse) rød, f(n) (kostnad) teal,
// vannskillen n^(log_b a) fiolett, og summer per nivå og totalt grønne.
import { Fragment, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { rt } from "../../../../components/lesson/teachingText";
import { TeX } from "../../../../components/lesson/TeX";
import { MK, mc } from "./lec3-splitt-og-hersk-farger";

// Bygger nivåene. split(s) gir størrelsene på barna til et kall av størrelse s. f(s) er kostnaden for et kall.
type Split = (size: number) => number[];
type Cost = (size: number) => number;
type Call = { size: number; parent: number };

function buildLevels(n: number, split: Split, f: Cost) {
  const levels: (Call & { cost: number })[][] = [];
  let cur: Call[] = [{ size: n, parent: -1 }];
  while (cur.length) {
    const lvl = cur.map(node => ({ size: node.size, parent: node.parent, cost: f(node.size) }));
    levels.push(lvl);
    const next: Call[] = [];
    cur.forEach((node, i) => {
      split(node.size).forEach(s => next.push({ size: s, parent: i }));
    });
    cur = next;
  }
  return levels;
}

const BOX = 44;         // størrelsen på en boks
const LH = 104;         // høyde per nivå
const PAD_L = 74;       // plass til nivåetiketten til venstre
const PAD_R = 78;       // plass til summen per nivå til høyre

// Rekursjonstreet med konkrete tall. Under hver boks står kostnaden for ett kall.
// Til høyre står summen per nivå, som stolpe og tall. Under treet står ett nummerert steg per nivå.
// sizeTex og costTex sier hvordan størrelsen og kostnaden til et kall på nivå i ser ut. Standard er halvering (n/b^i).
// Quicksort i verste tilfelle har størrelse n − i, og der må figuren si det.
function RekTreeFig({ n, split, f, aName, sizeTex = "n/b^i", costTex = "f(n/b^i)" }: { n: number; split: Split; f: Cost; aName: string; sizeTex?: string; costTex?: string }) {
  // split og f er rene funksjoner som gir samme resultat for samme n. Forelderen sender dem innlinjert, og ny identitet skal ikke gi ny beregning.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const levels = useMemo(() => buildLevels(n, split, f), [n]);
  const W = 560;
  const innerW = W - PAD_L - PAD_R;
  const H = levels.length * LH + 36;
  const pos = (k: number, i: number) => PAD_L + ((i + 0.5) * innerW) / levels[k].length;
  const sums = levels.map(l => l.reduce((s, x) => s + x.cost, 0));
  const total = sums.reduce((s, x) => s + x, 0);
  const maxSum = Math.max(...sums);
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setS(Math.min(1.2, Math.max(0.45, el.clientWidth / W))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const edges: ReactNode[] = [];
  levels.forEach((lvl, k) => {
    if (k === 0) return;
    lvl.forEach((node, i) => {
      const x1 = pos(k - 1, node.parent), y1 = (k - 1) * LH + 14 + BOX + 16;
      const x2 = pos(k, i), y2 = k * LH + 14;
      const my = (y1 + y2) / 2;
      edges.push(<path key={"e" + k + "-" + i} d={`M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`} fill="none" stroke="var(--muted)" strokeWidth="1.6" />);
    });
  });
  const steps = levels.map((lvl, k) => {
    const size = lvl[0].size, cost = lvl[0].cost, cnt = lvl.length;
    return "Nivå " + k + ": $" + mc("a", String(cnt)) + "$ kall, størrelse $" + mc("b", String(size)) + "$, kostnad $" + mc("f", String(cost)) + "$ hver. Sum $" + mc("tot", String(sums[k])) + "$.";
  });
  return (
    <div ref={ref} style={{ width: "100%", overflow: "hidden" }} aria-label="Rekursjonstre med konkrete tall">
      <div style={{ width: W, height: H * S, position: "relative", margin: "0 auto" }}>
        <div style={{ width: W, height: H, position: "absolute", left: 0, top: 0, transform: `scale(${S})`, transformOrigin: "top left" }}>
          <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>{edges}</svg>
          {levels.map((lvl, k) => (
            <Fragment key={"lv" + k}>
              <div style={{ position: "absolute", left: 0, top: k * LH + 14 + 6, width: PAD_L - 10, textAlign: "right", fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>
                nivå {k}
                <div style={{ fontWeight: 600, fontSize: 12, color: MK.a }}>{lvl.length} kall</div>
              </div>
              {lvl.map((node, i) => {
                const x = pos(k, i);
                return (
                  <Fragment key={"n" + k + "-" + i}>
                    <div style={{ position: "absolute", left: x - BOX / 2, top: k * LH + 14, width: BOX, height: BOX, boxSizing: "border-box", border: "3px solid " + MK.b, borderRadius: 9, background: "var(--surface)", color: MK.b, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 17 }}>{node.size}</div>
                    <div style={{ position: "absolute", left: x - 28, width: 56, top: k * LH + 14 + BOX + 3, textAlign: "center", fontSize: 13, fontWeight: 600, color: MK.f, lineHeight: 1.1 }}>+{node.cost}</div>
                  </Fragment>
                );
              })}
              <div style={{ position: "absolute", left: W - PAD_R + 6, top: k * LH + 14 + 4, width: PAD_R - 8, fontSize: 15, fontWeight: 600, color: MK.tot, lineHeight: 1.1 }}>
                Σ {sums[k]}
                <div style={{ height: 8, marginTop: 4, borderRadius: 4, background: MK.tot, width: Math.max(4, (sums[k] / maxSum) * (PAD_R - 14)), opacity: 0.85 }} />
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 8, fontWeight: 600, color: MK.tot }}>
        {rt("Høyde: " + levels.length + " nivåer. Total: " + sums.join(" + ") + " = " + total + ".")}
      </div>
      <ol className="plain" style={{ marginTop: 6 }}>
        {steps.map((s, k) => <li key={k}>{rt(s)}</li>)}
      </ol>
      <div className="small">{rt("Kall: $" + mc("a", aName) + "$. Størrelse på nivå i: $" + mc("b", sizeTex) + "$. Kostnad per kall: $" + mc("f", costTex) + "$.")}</div>
    </div>
  );
}

// Tre tilfeller i masterteoremet, alle med n = 8. For hvert tilfelle sammenlignes f(n) med vannskillen
// n^(log_b a), og kostnaden per nivå viser hvor arbeidet ligger. Det forklarer hvorfor tilfellet velges.
const CASES: { t: string; head: string; a: number; b: number; fTex: string; f: Cost; split: Split; col: string; ans: string }[] = [
  { t: "Tilfelle 1", head: "bunnen dominerer", a: 4, b: 2, fTex: "n", f: s => s, split: s => (s > 1 ? [s / 2, s / 2, s / 2, s / 2] : []), col: MK.t1, ans: "\\Theta(n^2)" },
  { t: "Tilfelle 2", head: "like mye på hvert nivå", a: 2, b: 2, fTex: "n", f: s => s, split: s => (s > 1 ? [s / 2, s / 2] : []), col: MK.t2, ans: "\\Theta(n\\lg n)" },
  { t: "Tilfelle 3", head: "toppen dominerer", a: 2, b: 2, fTex: "n^2", f: s => s * s, split: s => (s > 1 ? [s / 2, s / 2] : []), col: MK.t3, ans: "\\Theta(n^2)" }
];

export function MtCasesFig() {
  const n = 8;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, margin: "12px 0" }}>
      {CASES.map((cs, idx) => {
        const levels = buildLevels(n, cs.split, cs.f);
        const sums = levels.map(l => l.reduce((s, x) => s + x.cost, 0));
        const maxSum = Math.max(...sums);
        const water = Math.pow(n, Math.log(cs.a) / Math.log(cs.b));
        const fv = cs.f(n);
        const case1 = fv < water, case3 = fv > water;
        return (
          <div key={idx} style={{ flex: "1 1 300px", minWidth: 280, border: "2px solid " + cs.col, borderRadius: 12, padding: 12, background: "var(--surface)", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontWeight: 600, color: cs.col, fontSize: 16 }}>{cs.t}: {cs.head}</div>
            <div style={{ fontSize: 16 }}>
              <TeX s={"T(n) = " + mc("a", String(cs.a)) + "\\,T\\!\\left(\\frac{n}{" + mc("b", String(cs.b)) + "}\\right) + " + mc("f", cs.fTex)} />
            </div>
            <div><b>1.</b> {rt("Vannskillen: $" + mc("c", "n^{\\log_{" + cs.b + "} " + cs.a + "}") + " = " + mc("c", "8^{" + Math.round(Math.log(cs.a) / Math.log(cs.b) * 1000) / 1000 + "}") + " = " + mc("c", String(water)) + "$.")}</div>
            <div><b>2.</b> {rt("Arbeidet utenfor kallene for $n = 8$: $" + mc("f", "f(8)") + " = " + fv + "$.")}</div>
            <div><b>3.</b> {rt(fv + (case1 ? " < " : case3 ? " > " : " = ") + water + ": " + (case1 ? "f(n) er mindre, så bunnen dominerer." : case3 ? "f(n) er større, så toppen dominerer." : "f(n) er lik, så like mye hvert nivå.") + " Svar: $" + mc("tot", cs.ans) + "$.")}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{rt("Kostnad per nivå:")}</div>
            {sums.map((sum, k) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                <div style={{ width: 62, textAlign: "right", fontWeight: 600 }}>nivå {k}</div>
                <div style={{ flex: 1, height: 14, borderRadius: 4, background: "var(--line)", overflow: "hidden" }}>
                  <div style={{ width: (sum / maxSum) * 100 + "%", height: "100%", background: MK.f }} />
                </div>
                <div style={{ width: 40, fontWeight: 600, color: MK.tot }}>{sum}</div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// Tre faste oppsett av rekursjonstreet, brukt i Rekurrenser. De registreres som simuleringer i notatene, og
// hver har sin egen funksjon fordi split og f er funksjoner som ikke kan lagres i notatet.
export function RekurrensTreMinusEn() {
  return <RekTreeFig n={5} split={s => (s > 1 ? [s - 1] : [])} f={() => 1} aName="1" sizeTex="n − i" costTex="1" />;
}
export function RekurrensTreToDeler() {
  return <RekTreeFig n={8} split={s => (s > 1 ? [s / 2, s / 2] : [])} f={s => s} aName="2" />;
}
export function RekurrensTreEnDel() {
  return <RekTreeFig n={8} split={s => (s > 1 ? [s / 2] : [])} f={() => 1} aName="1" />;
}
