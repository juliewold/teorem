// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import * as React from "react";
import { Pseudo, Vars, rt, useStepper } from "./felles-komponenter";
import { VizLegend } from "./felles-algoritmevisualisering";
import { ReservertHoyde } from "./felles-stabil-hoyde";
import { SimPlayLabel } from "../../../components/lecture/LectureContent/LectureContent";

// ---------- Gjenbrukbar spiller for datastrukturer (samme oppsett som algoritmevisualiseringene) ----------
// steps: liste med tilstander. render(st) tegner stadiet. st har: what, why, cond, banner, vars, line, counters.
export function DsPlayer({ steps, render, title, legend, codeLines }) {
  const s = useStepper(steps.length, 1100);
  const st = steps[s.i];
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{title}</b>
        <span className="counter">Steg {s.i + 1}/{s.total}</span>
      </div>
      {legend && <VizLegend items={legend} />}
      <div className="viz-main">
        <div className="viz-left">
          <ReservertHoyde steg={steps} st={st} vis={s => <div className="banner" aria-live="polite">{s.banner ? rt(s.banner) : <span className="muted">&nbsp;</span>}</div>} />
          <ReservertHoyde steg={steps} st={st} vis={s => <div className="stage-scroll">{render(s)}</div>} />
          {st.counters && (
            <div className="counters">
              {st.counters.map((c, k) => <span key={k}>{c[0]} <b style={{ color: c[2] || "var(--fg)" }}>{c[1]}</b></span>)}
            </div>
          )}
        </div>
        <div className="viz-right">
          {codeLines && (
            <div className="box">
              <h5>Pseudokode</h5>
              <Pseudo lines={codeLines} active={st.line ? [st.line] : []} />
              <ReservertHoyde steg={steps} st={st} vis={s => <div className="small" style={{ marginTop: 4, minHeight: 34 }}>
                {s.line && codeLines.find(l => l.n === s.line) ? <span><b className="c-amber">Linje {s.line}:</b> {rt(codeLines.find(l => l.n === s.line).m)}</span> : <span className="muted">Ingen linje er aktiv nå.</span>}
              </div>} />
            </div>
          )}
          <ReservertHoyde steg={steps} st={st} vis={s => <div className="box"><h5>Variablene nå</h5><Vars items={s.vars || []} /></div>} />
        </div>
      </div>
      <div className="viz-under">
        <ReservertHoyde steg={steps} st={st} vis={s => <div className="box viz-now"><h5>Hva skjer akkurat nå?</h5><div>{rt(s.what)}</div></div>} />
        <ReservertHoyde steg={steps} st={st} vis={s => <div className="box"><h5>Hvorfor?</h5><div>{rt(s.why)}</div></div>} />
        <ReservertHoyde steg={steps} st={st} vis={s => s.cond ? <div className="box"><h5>Betingelsen</h5><div>{rt(s.cond)}</div></div> : null} />
      </div>
      <div className="viz-controls">
        <button onClick={s.reset}>⏮ Start på nytt</button>
        <button onClick={s.prev} disabled={s.i === 0}>◀ Forrige</button>
        <button className={s.playing ? undefined : "primary"} onClick={s.playing ? s.pause : s.play}>
          <SimPlayLabel playing={s.playing} play="▶ Start" />
        </button>
        <button onClick={s.next} disabled={s.i >= s.total - 1}>Neste ▶</button>
      </div>
    </div>
  );
}

// ---------- Stakk (LIFO) ----------
