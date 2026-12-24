// @ts-nocheck
// Felles layout for forelesning 3, etter Insertion-Sort i forelesning 1 (godkjent referanse).
// Standard: venstre kolonne er illustrasjonen, høyre kolonne har knapper, pseudokode, variabelpanel, gul forklaringsboks og tellere.
// explUnder: den gule forklaringsboksen ligger under illustrasjonen i venstre kolonne (brukes for Merge-Sort).
// Elementboksene er 40 × 40 px i figuren og 26 × 26 px i den gule boksen, med samme farge og ramme.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// Elementboksene: svart er standard. Oransje og grønn brukes bare når elementet aktivt behandles eller er ferdig.
export const BOX_BLACK = "var(--fg)";
export const BOX_ORANGE = "#ea580c";
export const BOX_ORANGE_BG = "#ffedd5";
export const BOX_GREEN = "#16a34a";
export const BOX_GREEN_BG = "#dcfce7";

// Variabler: farget tekst uten boks. Fargene følger rollen og er de samme i hele simuleringen.
export const VAR3 = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)",
  k: "var(--v-k)", key: "var(--v-key)", v: "var(--v-B)", x: "var(--v-n)", n: "var(--v-n)",
  A: "var(--v-A)", L: "var(--v-L)", R: "var(--v-R)", m: "var(--v-m)", nx: "var(--v-n)",
  cur: "var(--v-p)", ptr: "var(--v-q)", mov: "var(--v-R)"
};

// Markup i forklaringer:
//   [[b:12]]  svart elementboks (som i figuren)
//   [[o:12]]  oransje elementboks: elementet som behandles nå
//   [[g:12]]  grønn elementboks: ferdig, funnet eller skrevet
//   [[p:p]]   farget variabeltekst (roller: p, q, r, i, j, k, key, v, x, n, A, L, R, m, nx)
//   $...$     matematikk
const BOXKIND = { b: "", sq: "", o: " sqo", cmp: " sqo", g: " sqg", out: " sqg", sorted: " sqg", found: " sqg", ok: " sqg", nx: " sqx", bi: " sqi", oj: " sqj" };
const CSS_OF_BOX = { sqo: { borderColor: BOX_ORANGE, background: BOX_ORANGE_BG, color: BOX_ORANGE }, sqg: { borderColor: BOX_GREEN, background: BOX_GREEN_BG, color: BOX_GREEN }, sqx: { borderColor: "#4f46e5", background: "#e0e7ff", color: "#4f46e5" }, sqi: { borderColor: VAR3.i, background: "#bfdbfe", color: "#1e40af" }, sqj: { borderColor: VAR3.j, background: "#fed7aa", color: "#c2410c" } };
export function rich3(s) {
  if (typeof s !== "string") return s;
  const toks = s.split(/(\[\[\w+:[^\]]*\]\]|\{\{\w+:[^}]*\}\})/);
  return toks.map((t, i) => {
    if (!t) return null;
    const m = t.match(/^\[\[(\w+):([^\]]*)\]\]$/) || t.match(/^\{\{(\w+):([^}]*)\}\}$/);
    if (!m) return <React.Fragment key={i}>{rt(t)}</React.Fragment>;
    const role = m[1], val = m[2];
    if (role in BOXKIND) {
      const cls = BOXKIND[role];
      const st = cls ? CSS_OF_BOX[cls.trim()] : null;
      return <span key={i} className={"sqel" + cls} style={st || undefined}>{val}</span>;
    }
    if (VAR3[role]) return <span key={i} style={{ color: VAR3[role], fontWeight: 600 }}>{rt(val)}</span>;
    if (t.startsWith("{{")) return <React.Fragment key={i}>{val}</React.Fragment>;
    return <React.Fragment key={i}>{rt(val)}</React.Fragment>;
  });
}

// Markup for en del av teksten: c("p", 1) gir farget tekst med variabelens farge. Brukes i alle forklaringer.
export const c = (role, s) => "[[" + role + ":" + s + "]]";

// Variabelpanelet med forklaringer: hver variabel har fast plass, med navn, verdi og kort forklaring.
// Forklaringen vises også når variabelen ikke har en aktiv verdi (–), så panelet ikke endrer høyde.
function VarHelp({ items, st, extra, rowH = 52 }) {
  const valOf = name => { const v = (st.vars || []).find(x => x[0] === name); return v ? v[1] : null; };
  return (
    <div style={{ marginTop: 8, padding: "6px 8px", border: "1px solid var(--line)", borderRadius: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: rowH + "px", columnGap: 12, rowGap: 2, alignContent: "start" }}>
      {items.map(([name, text, col, kind]) => {
        const v = extra && extra[name] !== undefined ? extra[name] : valOf(name);
        return (
          <div key={name} style={{ minWidth: 0, overflow: "hidden" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: col, whiteSpace: "nowrap" }}>{kind === "none" ? name : name + " = " + (v === null || v === undefined ? "–" : v)}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.15 }}>{text}</div>
          </div>
        );
      })}
    </div>
  );
}

// Variabelpanelet: navn og verdi i farge, uten bokser.
function VarPanel({ vars, inline }) {
  if (!vars || !vars.length) return null;
  if (inline) {
    return (
      <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10, display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
        {vars.map(([name, val, col], k) => <span key={k} style={{ fontSize: 16, fontWeight: 600, color: col }}>{name} = {val === null || val === undefined ? "–" : val}</span>)}
      </div>
    );
  }
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {vars.map(([name, val, col], k) => (
        <div key={k} style={{ fontSize: 16, fontWeight: 600, color: col }}>{name} = {val === null || val === undefined ? "–" : val}</div>
      ))}
    </div>
  );
}

const MIN_EXPL = 134;   // den gule boksen har fast minimumshøyde, så den ikke hopper mellom stegene

// Den gule forklaringsboksen. Høyden er fast (explH), så boksen ikke flytter seg mellom stegene.
function ExplBox({ st, explH }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, ...GUL_BOKS, minHeight: explH, boxSizing: "border-box" }} aria-live="polite">
      {st.eq && <div style={{ fontSize: 17, fontWeight: 600 }}>{rich3(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{rich3(st.txt)}</div>}
      {st.cond && <div className="small" style={{ marginTop: 2, fontWeight: 600 }}>Svar: {rich3(st.cond)}</div>}
    </div>
  );
}

// Felles simuleringsramme. Hvert steg har: line (aktiv pseudokodelinje), nxt, eq (overskrift i den gule boksen),
// txt (forklaring), cond (svar på et ja/nei-spørsmål), vars ([navn, verdi, farge]) og counters ([navn, verdi]).
// explUnder = true gir layouten der den gule boksen ligger under illustrasjonen (venstre kolonne), og
// høyre kolonne har knapper, hele pseudokoden, variabelpanelet og tellere.
export function SimFrame({ steps, codeLines, renderFigure, explH = MIN_EXPL, codeH, inlineVars = false, pseudoMaxH, varHelp, varExtra, explUnder = false }) {
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line != null && st.line !== "" ? [String(st.line)] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  const counters = st.counters && st.counters.length > 0 ? (
    <div className="counters" style={{ marginTop: 2, fontSize: 13 }}>
      {st.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 10 }}>{name} <b>{val}</b></span>)}
    </div>
  ) : null;
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <ReservertHoyde steg={steps} st={st} vis={s => <>{renderFigure(s, steps.indexOf(s))}{explUnder && <ExplBox st={s} explH={explH} />}</>} />
        </div>
        <div style={{ flex: "0 1 380px", minWidth: 300 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
            <span className="counter" style={{ marginLeft: "auto" }}>Steg {cur + 1}/{steps.length}</span>
          </div>
          <div style={{ marginTop: 8 }}>
            <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => <CodePanel lines={codeLines} active={a} next={s.nxt} maxH={pseudoMaxH} dense={explUnder} />} />
          </div>
          <ReservertHoyde steg={steps} st={st} vis={s => varHelp ? <VarHelp items={varHelp} st={s} extra={varExtra ? varExtra(s) : null} rowH={explUnder ? 50 : 52} /> : <VarPanel vars={s.vars} inline={inlineVars} />} />
          {!explUnder && <ReservertHoyde steg={steps} st={st} vis={s => <ExplBox st={s} explH={explH} />} />}
          {counters}
        </div>
      </div>
    </section>
  );
}
