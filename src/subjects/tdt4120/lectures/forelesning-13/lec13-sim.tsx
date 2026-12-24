// Forelesning 13: felles oppsett for simuleringene, etter Insertion-Sort (forelesning 1, visuell standard avsnitt 2 og 33).
// Venstre kolonne: figuren. Høyre kolonne, ovenfra og ned: knapper, variabelpanel, ja/nei-markering og gul boks.
// Alle simuleringer bruker samme komponent, slik at knapper, høyder og plassering er like.
import type { ReactNode } from "react";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { ROLLE13, VarsPanel13, YellowBox13, JaNei13, pageCol, type Rolle13, type Var13 } from "./lec13-farger";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// Steg:
//   line: kodelinjen steget hører til (eller flere), eq: én linje med beregning, txt: én linje med hva som skjer,
//   vars: variabelpanelet, q og cond: ja/nei-spørsmål («Ja» eller «Nei»), final: siste steg («Ferdig!»), render-felt etter behov.
export type Steg13 = { line?: string | string[]; eq?: string; txt?: string; vars?: Var13[]; q?: string; cond?: string; final?: boolean };

export function Sim13<S extends Steg13>({ title, steps, render, minExpl = 120 }: { title: string; steps: readonly S[]; render: (step: S) => ReactNode; minExpl?: number }) {
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  const harVars = steps.some(s => s.vars);
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="counter">Steg {cur + 1}/{steps.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch", marginTop: 6 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "8px 0" }}>
          <div style={{ width: "100%" }}>{render(st)}</div>
        </div>
        <div style={{ flex: "0 1 340px", minWidth: "min(100%, 280px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {harVars && <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel13 items={s.vars || []} />} />}
          <ReservertHoyde steg={steps} st={st} vis={s => (
            <div>
              {s.q && s.cond && <JaNei13 q={s.q} ans={s.cond} />}
              <YellowBox13 eq={s.eq} txt={s.txt} final={!!s.final} minH={minExpl} />
            </div>
          )} />
        </div>
      </div>
    </section>
  );
}

// ---------- Graf med roller ----------
// Kanter: base (grå), cert (orange sti), ok (grønn, sjekket), cur (blå, sjekkes nå), bad (rød, feil), add (lime, ny), cycle (grønn sykel).
const KANT: Record<string, { stroke: string; w: number; dash?: string; op: number }> = {
  base:  { stroke: "var(--muted)", w: 1.5, dash: undefined, op: 0.8 },
  cert:  { stroke: pageCol("p"), w: 3, dash: undefined, op: 1 },
  ok:    { stroke: pageCol("ok"), w: 3.5, dash: undefined, op: 1 },
  cur:   { stroke: pageCol("i"), w: 4, dash: undefined, op: 1 },
  bad:   { stroke: pageCol("bad"), w: 3.5, dash: "6 4", op: 1 },
  add:   { stroke: pageCol("up"), w: 2.5, dash: "5 4", op: 1 },
  cycle: { stroke: pageCol("ok"), w: 4, dash: undefined, op: 1 }
};

// nodes: {navn: [x, y]}. edges: [a, b, stil]. nodeRole: {navn: rolle}. Nodene er sirkler, og rollenoder har rollens tint.
export type Noder13 = Record<string, [number, number]>;
export type Kant13 = [a: string | number, b: string | number, stil: string];
export function Graf13({ nodes, edges, nodeRole = {}, aria = "" }: { nodes: Noder13; edges: readonly Kant13[]; nodeRole?: Partial<Record<string, Rolle13>>; aria?: string }) {
  return (
    <svg viewBox="0 0 360 250" width="100%" style={{ display: "block", maxWidth: 520, margin: "0 auto" }} role="img" aria-label={aria}>
      {edges.map(([a, b, s], k) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];
        const st = KANT[s];
        // En feil kant (ikke i G) buer utenom nodene, så den ikke ser ut som en kant som går gjennom en node.
        if (s === "bad") {
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const len = Math.hypot(x2 - x1, y2 - y1) || 1;
          const cx = mx - ((y2 - y1) / len) * 44, cy = my + ((x2 - x1) / len) * 44;
          return <path key={k} d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" style={{ stroke: st.stroke, strokeWidth: st.w, strokeDasharray: st.dash, strokeLinecap: "round" }} />;
        }
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: st.stroke, strokeWidth: st.w, strokeDasharray: st.dash, opacity: st.op, strokeLinecap: "round" }} />;
      })}
      {Object.keys(nodes).map(n => {
        const [x, y] = nodes[n];
        const r = nodeRole[n];
        return (
          <g key={n}>
            <circle cx={x} cy={y} r={14} style={{ fill: r ? ROLLE13[r].bg : "var(--surface)", stroke: r ? pageCol(r) : "var(--fg)", strokeWidth: 2 }} />
            <text x={x} y={y + 5} textAnchor="middle" style={{ fill: r ? ROLLE13[r].c : "var(--fg)", fontSize: 14, fontWeight: 600 }}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Tallinje for binærsøk ----------
// Verdiene 0 til 20 ligger på en tallinje. lo, hi og k har hver sin rolle og sitt tegn, og ja/nei vises ved k.
export function TallLinje13({ lo, hi, k, p, svar, ferdig = false, aria = "" }: { lo: number; hi: number; k: number | null; p: number | null; svar: string | null; ferdig?: boolean; aria?: string }) {
  const X = (v: number) => 40 + v * 14;
  const yAks = 104;
  return (
    <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 520, margin: "0 auto" }} role="img" aria-label={aria}>
      {/* Tittel med verdiene i sine farger */}
      <text x="180" y="22" textAnchor="middle" style={{ fontSize: 15, fontWeight: 600 }}>
        <tspan style={{ fill: pageCol("lo") }}>{"lo = " + lo}</tspan>
        <tspan style={{ fill: "var(--fg)" }}>{"   "}</tspan>
        <tspan style={{ fill: pageCol("hi") }}>{"hi = " + hi}</tspan>
        {k !== null && <tspan style={{ fill: "var(--fg)" }}>{"   "}</tspan>}
        {k !== null && <tspan style={{ fill: pageCol("k") }}>{"k = " + k}</tspan>}
      </text>
      {/* Verdiområdet mellom lo og hi */}
      <rect x={X(lo)} y={yAks - 8} width={X(hi) - X(lo)} height="16" rx="6" style={{ fill: "var(--muted)", opacity: 0.25 }} />
      <line x1={X(0)} y1={yAks} x2={X(20)} y2={yAks} style={{ stroke: "var(--muted)", strokeWidth: 1.5 }} />
      {[0, 5, 10, 15, 20].map(v => (
        <text key={v} x={X(v)} y={yAks + 18} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{v}</text>
      ))}
      {/* k: stiplet linje og ja/nei-merke */}
      {k !== null && <line x1={X(k)} y1={62} x2={X(k)} y2={yAks} style={{ stroke: pageCol("k"), strokeWidth: 2, strokeDasharray: "5 4" }} />}
      {k !== null && <text x={X(k)} y={56} textAnchor="middle" style={{ fill: pageCol("k"), fontSize: 14, fontWeight: 600 }}>{"k"}</text>}
      {svar && k !== null && (
        <g>
          <rect x={X(k) + 8} y={38} width={44} height={20} rx={8} style={{ fill: svar === "Ja" ? ROLLE13.ok.c : ROLLE13.bad.c }} />
          <text x={X(k) + 30} y={52} textAnchor="middle" style={{ fill: "#fff", fontSize: 13, fontWeight: 600 }}>{svar}</text>
        </g>
      )}
      {/* lo og hi: markører under aksen. Er de like, står bare én etikett. */}
      {lo === hi ? (
        <g>
          <circle cx={X(lo)} cy={yAks} r={7} style={{ fill: pageCol("hi") }} />
          <text x={X(lo)} y={yAks - 14} textAnchor="middle" style={{ fill: pageCol("lo"), fontSize: 13, fontWeight: 600 }}>{"lo = hi"}</text>
        </g>
      ) : (
        <g>
          <circle cx={X(lo)} cy={yAks} r={6} style={{ fill: pageCol("lo") }} />
          <circle cx={X(hi)} cy={yAks} r={6} style={{ fill: pageCol("hi") }} />
          <text x={X(lo)} y={yAks - 14} textAnchor="middle" style={{ fill: pageCol("lo"), fontSize: 13, fontWeight: 600 }}>lo</text>
          <text x={X(hi)} y={yAks - 14} textAnchor="middle" style={{ fill: pageCol("hi"), fontSize: 13, fontWeight: 600 }}>hi</text>
        </g>
      )}
      {/* p: vekten til stien vi har funnet, orange, under aksen */}
      {p !== null && (
        <g>
          <circle cx={X(p)} cy={150} r={5} style={{ fill: pageCol("p") }} />
          <text x={X(p)} y={170} textAnchor="middle" style={{ fill: pageCol("p"), fontSize: 13, fontWeight: 600 }}>{"p = " + p}</text>
        </g>
      )}
      {ferdig && <text x="180" y="190" textAnchor="middle" style={{ fill: pageCol("ok"), fontSize: 14, fontWeight: 600 }}>{"Korteste vekt er " + lo}</text>}
    </svg>
  );
}
