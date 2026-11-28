// Migrert fra TDT4120-artifacten (13-felles-datastruktur-spiller.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { Pseudo, Vars, rt, useStepper } from "./felles-komponenter";
import { VizLegend } from "./felles-algoritmevisualisering";

// ---------- Gjenbrukbar spiller for datastrukturer (samme oppsett som algoritmevisualiseringene) ----------
// steps: liste med tilstander. render(st) tegner stadiet. st har: what, why, cond, banner, vars, line, counters.
export function DsPlayer({ steps, render, title, legend, codeLines }) {
  const s = useStepper(steps.length, 1100);
  const st = steps[s.i];
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{title}</b>
        <span className="counter">Steg {s.i + 1} av {s.total}</span>
      </div>
      {legend && <VizLegend items={legend} />}
      <div className="viz-main">
        <div className="viz-left">
          <div className="banner" aria-live="polite">{st.banner ? rt(st.banner) : <span className="muted">&nbsp;</span>}</div>
          <div className="stage-scroll">{render(st)}</div>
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
              <div className="small" style={{ marginTop: 4, minHeight: 34 }}>
                {st.line && codeLines.find(l => l.n === st.line) ? <span><b className="c-amber">Linje {st.line}:</b> {rt(codeLines.find(l => l.n === st.line).m)}</span> : <span className="muted">Ingen linje er aktiv nå.</span>}
              </div>
            </div>
          )}
          <div className="box"><h5>Variablene nå</h5><Vars items={st.vars || []} /></div>
        </div>
      </div>
      <div className="viz-under">
        <div className="box viz-now"><h5>Hva skjer akkurat nå?</h5><div>{rt(st.what)}</div></div>
        <div className="box"><h5>Hvorfor?</h5><div>{rt(st.why)}</div></div>
        {st.cond && <div className="box"><h5>Betingelsen</h5><div>{rt(st.cond)}</div></div>}
      </div>
      <div className="viz-controls">
        <button onClick={s.reset}>⏮ Start på nytt</button>
        <button onClick={s.prev} disabled={s.i === 0}>◀ Forrige</button>
        {s.playing ? <button onClick={s.pause}>⏸ Pause</button> : <button className="primary" onClick={s.play}>▶ Start</button>}
        <button onClick={s.next} disabled={s.i >= s.total - 1}>Neste ▶</button>
      </div>
    </div>
  );
}

// ---------- Stakk (LIFO) ----------
