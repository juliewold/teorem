// @ts-nocheck
// Forelesning 2b: reduksjonen INDEPENDENT-SET → CLIQUE via komplementgrafen.
// Layout og markering følger Insertion-Sort (forelesning-01/lec1-insertion-sim.tsx):
// figur til venstre, knapper, variabler og gul forklaringsboks til høyre. Ingen legende.
// Samme graf og k som i øving 2b, spørsmål 9. Farger:
//   lilla = mengden S vi prøver (INDEPENDENT-SET-kandidat),
//   oransje = ikke brukt i denne figuren,
//   grønn = klikk i G′ (svaret ja fra CLIQUE),
//   stiplet svart = par uten kant i G.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { SimBare } from "../shared/felles-simuleringer-clrs";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

export const RED_N = 5;
// Nabomatrise for G. Det er 7 kanter.
export const RED_G = [[0, 1, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 0, 0, 1], [0, 1, 0, 0, 1], [0, 1, 1, 1, 0]];
// Plassering av nodene. Samme nodeplassering brukes i G og G′, så bare kantene endres.
export const RED_POS = [[120, 60], [280, 40], [340, 160], [230, 250], [60, 180]];
export const RED_K = 2;

export function redEdges(M) {
  const out = [];
  for (let u = 0; u < RED_N; u++) for (let v = u + 1; v < RED_N; v++) if (M[u][v] === 1) out.push([u, v]);
  return out;
}
// Komplementgrafen: kant der G mangler kant, og ingen kant der G har kant. Diagonalen er 0.
export const RED_COMP = RED_G.map((row, u) => row.map((x, v) => (u === v ? 0 : 1 - x)));
export const RED_EDGES_G = redEdges(RED_G);   // [[0,1],[0,2],[1,2],[1,3],[1,4],[2,4],[3,4]]
export const RED_EDGES_C = redEdges(RED_COMP); // [[0,3],[0,4],[2,3]]

const SC = 0.8;          // skala på figuren
function P(v, ox) {
  return [ox + (RED_POS[v][0] + 20 - 60) * SC + 16, (RED_POS[v][1] + 20 - 40) * SC + 26];
}

// Ett steg per endring. S er mengden vi prøver. dash viser parene uten kant i G.
// showC viser G′. edgeG og edgeC er kanten som markeres (lilla i G, grønn i G′).
export const RED_STEPS = [
  { S: [], eq: "Gitt: en graf G og k = 2.", txt: "Spørsmål: finnes det 2 noder der ingen har kant mellom seg? Dette er INDEPENDENT-SET." },
  { S: [0, 3], eq: "Prøv S = {0, 3}.", txt: "Det er ingen kant mellom 0 og 3. Derfor er S en uavhengig mengde." , edgeG: null },
  { S: [0, 3], dash: true, eq: "Stiplet linje: ingen kant i G.", txt: "Vi har tegnet alle par uten kant. Det er tre: 0–3, 0–4 og 2–3." },
  { S: [0, 3], dash: true, showC: true, arrow: true, eq: "Lag G′: bytt kant og ikke-kant.", txt: "Nodene og k = 2 beholdes. Der G har kant, har G′ ingen. Der G mangler kant, har G′ kant.", counters: [["Kanter i G:", 7], ["Kanter i G′:", 3]] },
  { S: [0, 3], dash: true, showC: true, arrow: true, edgeC: [0, 3], cl: true, eq: "S er en klikk i G′.", txt: "0 og 3 har kant i G′. Dermed er S en klikk, og det er et ja på CLIQUE-spørsmålet." },
  { S: [0, 1], dash: true, showC: true, arrow: true, edgeG: [0, 1], eq: "Prøv S = {0, 1}.", txt: "I G har 0 og 1 kant, så S er ikke uavhengig. I G′ mangler kanten, så S er ikke en klikk. Begge gir samme svar." },
  { S: [0, 3], showC: true, arrow: true, edgeC: [0, 3], cl: true, eq: "Svar: ja.", txt: "CLIQUE-løseren svarer ja på (G′, 2). Da er svaret også ja for INDEPENDENT-SET i G.", counters: [["Svar fra CLIQUE:", "ja", "var(--green)"]] },
];

const RED_CSS = ".redfig{display:flex;align-items:center;justify-content:center;gap:4px;margin:0 auto}" +
  ".redfig svg{width:100%;max-width:250px;height:auto;display:block}" +
  ".redfig .redarrow{font-size:24px;color:var(--fg);line-height:1;flex:0 0 auto}" +
  "@media (max-width:600px){.redfig{flex-direction:column;max-width:250px}.redfig .redarrow{transform:rotate(90deg)}}";

// To paneler: G til venstre og G′ til høyre. Under 600 px står de under hverandre, og pilen peker ned.
// Nodene står på samme plass i begge paneler, så det er bare kantene som endres.
function RedFigur({ st }) {
  const W = 272, H = 236;
  const inS = v => st.S && st.S.indexOf(v) >= 0;
  const cl = !!st.cl;
  const nodeStyle = (v, inC) => {
    if (inC && cl && inS(v)) return { stroke: "var(--green)", text: "var(--green)", w: 4 };
    if (inS(v)) return { stroke: "var(--v-key)", text: "var(--v-key)", w: 4 };
    return { stroke: "var(--fg)", text: "var(--fg)", w: 2.5 };
  };
  const hit = (pair, list) => list && pair && ((pair[0] === list[0] && pair[1] === list[1]) || (pair[0] === list[1] && pair[1] === list[0]));
  const line = (u, v, color, w, dash) => {
    const [x1, y1] = P(u, 0);
    const [x2, y2] = P(v, 0);
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
  };
  const Node = ({ v, inC }) => {
    const [x, y] = P(v, 0);
    const s = nodeStyle(v, inC);
    return (
      <g>
        <circle cx={x} cy={y} r="16" fill="var(--surface)" stroke={s.stroke} strokeWidth={s.w} />
        <text x={x} y={y + 5} textAnchor="middle" style={{ fill: s.text, fontWeight: 600, fontSize: 15 }}>{v}</text>
      </g>
    );
  };
  return (
    <div className="redfig">
      <style>{RED_CSS}</style>
      <svg viewBox={"-4 0 " + (W + 8) + " " + H} role="img" aria-label="Graf G. Stiplede linjer er par uten kant.">
        <text x="2" y="14" style={{ fill: "var(--fg)", fontWeight: 600, fontSize: 15 }}>G</text>
        {RED_EDGES_G.map(([u, v], k) => {
          const hot = hit([u, v], st.edgeG);
          return <g key={"g" + k}>{line(u, v, hot ? "var(--v-key)" : "var(--fg)", hot ? 5 : 2.5)}</g>;
        })}
        {st.dash && RED_EDGES_C.map(([u, v], k) => <g key={"d" + k}>{line(u, v, "var(--fg)", 1.8, "5 4")}</g>)}
        {RED_POS.map((_, v) => <Node key={"n" + v} v={v} inC={false} />)}
      </svg>
      <span className="redarrow" aria-hidden="true" style={{ visibility: st.arrow ? "visible" : "hidden" }}>→</span>
      <svg viewBox={"-4 0 " + (W + 8) + " " + H} role="img" aria-label="Graf G′, komplementet av G">
        <text x="2" y="14" style={{ fill: "var(--fg)", fontWeight: 600, fontSize: 15 }}>G′</text>
        {!st.showC && <rect x="4" y="22" width={W - 8} height={H - 30} rx="10" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="6 5" />}
        {st.showC && RED_EDGES_C.map(([u, v], k) => {
          const hot = hit([u, v], st.edgeC);
          return <g key={"c" + k}>{line(u, v, hot ? "var(--green)" : "var(--fg)", hot ? 5 : 2.5)}</g>;
        })}
        {st.showC && RED_POS.map((_, v) => <Node key={"m" + v} v={v} inC={true} />)}
      </svg>
    </div>
  );
}

export function SimReduction() {
  const bare = React.useContext(SimBare);
  const S = useSteps(RED_STEPS.length);
  const cur = Math.min(S.i, RED_STEPS.length - 1);
  const st = RED_STEPS[cur];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  const setTxt = st.S && st.S.length ? "{" + st.S.join(", ") + "}" : "–";
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>Reduksjon: INDEPENDENT-SET → CLIQUE</b>
        <span className="counter">Steg {cur + 1}/{RED_STEPS.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        {/* Venstre kolonne: kun figuren, helt øverst */}
        <div style={{ flex: "1 1 480px", minWidth: 0 }}>
          <ReservertHoyde steg={RED_STEPS} st={st} vis={x => <RedFigur st={x} />} />
        </div>
        {/* Høyre kolonne, ovenfra og ned: knapper, variabler, gul forklaringsboks, tellere */}
        <div style={{ flex: "0 1 340px", minWidth: 280 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= RED_STEPS.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <ReservertHoyde steg={RED_STEPS} st={st} vis={x => (
            <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10, fontSize: 15 }}>
              <div><b style={{ color: "var(--v-k)" }}>k</b> = <b>{RED_K}</b></div>
              <div><b style={{ color: "var(--v-key)" }}>S</b> = <b>{x.S && x.S.length ? "{" + x.S.join(", ") + "}" : "–"}</b></div>
            </div>
          )} />
          <ReservertHoyde steg={RED_STEPS} st={st} vis={x => (
            <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, ...GUL_BOKS, minHeight: 104, boxSizing: "border-box" }} aria-live="polite">
            <div style={{ fontSize: 17, fontWeight: 600 }}>{x.eq}</div>
            {!bare && x.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{x.txt}</div>}
            </div>
          )} />
          <ReservertHoyde steg={RED_STEPS} st={st} vis={x => (
            <div className="counters" style={{ marginTop: 6, fontSize: 13, minHeight: 20 }}>
              {(x.counters || []).map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b style={{ color: c[2] || "var(--fg)" }}>{c[1]}</b></span>)}
            </div>
          )} />
        </div>
      </div>
    </section>
  );
}
