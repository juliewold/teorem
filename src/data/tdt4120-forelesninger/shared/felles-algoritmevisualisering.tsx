// Migrert fra TDT4120-artifacten (11-felles-algoritmevisualisering.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { Pseudo, StepControls, Vars, rt, useStepper } from "./felles-komponenter";

// ---------- Gjenbrukbar algoritmevisualisering ----------
// En generator (for eksempel insertionSteps) returnerer en liste med steg.
// Hvert steg beskriver tilstanden: slots (elementer per plass, null = ledig plass),
// lift (element som er løftet ut), sorted (antall sorterte plasser fra venstre),
// roles (rolle per element), ptr (i og j), arcs (piler), banner, vars, cond, what, why, simple, cmp og mov.

export const VZ_P = 88;   // avstand mellom plasser
export const VZ_S = 72;   // størrelse på et element
export const VZ_TOP = 84; // y-posisjon for arrayen

export const fmtList = a => "[" + a.join(", ") + "]";

// Fargeforklaringer: vises bare for det som faktisk brukes i den aktuelle algoritmen
export const LEG_INS = [["var(--green)", "Sortert"], ["var(--muted)", "Usortert"], ["var(--orange)", "key"], ["var(--amber)", "Sammenlignes"], ["var(--pink)", "Flyttes"], ["var(--purple)", "i"], ["var(--blue)", "j"], ["var(--muted)", "Ledig plass"]];
export const LEG_MAX = [["var(--green)", "Største hittil (m)"], ["var(--amber)", "Undersøkes nå"], ["var(--blue)", "Allerede undersøkt"], ["var(--muted)", "Ikke undersøkt ennå"], ["var(--purple)", "i"]];

export function VizLegend({ items }) {
  return (
    <div className="legend" aria-label="Forklaring til fargene">
      {items.map((it, k) => (
        <span key={k}><i style={{ background: it[0] }} />{it[1]}</span>
      ))}
    </div>
  );
}

export function VizStage({ st, n, cards, top, lifts }) {
  const TOP = top;
  const W = Math.max(n, 1) * VZ_P;
  const H = TOP + VZ_S + 64;
  const pos = {};
  st.slots.forEach((id, s) => { if (id !== null) pos[id] = { x: s, y: TOP }; });
  if (st.lift) pos[st.lift.id] = { x: st.lift.x, y: st.lift.up ? 6 : TOP };
  const ids = Object.keys(pos).map(Number);
  const roleOf = id => (st.roles && st.roles[id]) ? st.roles[id] : (pos[id].x < st.sorted ? "sorted" : "unsorted");
  const off = (VZ_P - VZ_S) / 2;
  return (
    <div className="vz" style={{ width: W, height: H }} aria-label="Visualisering av tabellen">
      {lifts && st.sorted > 0 && <div className="band band-sorted" style={{ left: 0, width: st.sorted * VZ_P - 10, top: TOP - 12, height: VZ_S + 24 }} />}
      {lifts && st.sorted < n && <div className="band band-unsorted" style={{ left: st.sorted * VZ_P, width: (n - st.sorted) * VZ_P - 10, top: TOP - 12, height: VZ_S + 24 }} />}
      {lifts && st.slots.map((id, s) => id === null
        ? <div key={"g" + s} className="gap" style={{ left: s * VZ_P + off, top: TOP, width: VZ_S, height: VZ_S }}>ledig</div>
        : null)}
      {st.arcs && st.arcs.map((a, k) => {
        const x1 = a.from * VZ_P + VZ_P / 2, x2 = a.to * VZ_P + VZ_P / 2;
        const y = TOP - 8, mid = (x1 + x2) / 2;
        return (
          <svg key={"a" + k} className="arcs" width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}>
            <path d={"M" + x1 + " " + y + " Q " + mid + " " + (y - 30) + " " + x2 + " " + y} fill="none" stroke={a.color} strokeWidth="4" strokeLinecap="round" />
            <circle cx={x2} cy={y} r="6" fill={a.color} />
          </svg>
        );
      })}
      {ids.map(id => {
        const p = pos[id];
        const r = roleOf(id);
        return (
          <div key={id} className={"el r-" + r + (cards ? " card-el" : "")}
            style={{ transform: "translate(" + (p.x * VZ_P + off) + "px, " + p.y + "px)" }}>
            {st.vals[id]}
          </div>
        );
      })}
      {Array.from({ length: n }, (_, s) => (
        <div key={"ix" + s} className="ix" style={{ left: s * VZ_P + off, top: TOP + VZ_S + 6, width: VZ_S }}>{s + 1}</div>
      ))}
      {st.ptr && st.ptr.j >= 1 && (
        <div className="ptr p-j" style={{ left: (st.ptr.j - 1) * VZ_P + off - 8, top: TOP + VZ_S + 30, width: VZ_S + 16 }}>▲ j</div>
      )}
      {st.ptr && st.ptr.i >= 1 && (
        <div className="ptr p-i" style={{ left: (st.ptr.i - 1) * VZ_P + off - 8, top: TOP + VZ_S + 50, width: VZ_S + 16 }}>▲ i</div>
      )}
    </div>
  );
}

// Generisk spiller. Layout: venstre side = animasjon, høyre side = pseudokode og variabler,
// under = forklaring og kontroller. Alt er synlig samtidig på bred skjerm.
export function VizAlgo({ makeSteps, codeLines, title, cards, defaultInput, compact, showInvariant, legend, lifts }) {
  const LEG = legend || LEG_INS;
  const [kortMode, setKortMode] = React.useState(false);
  const isCards = !!cards || kortMode;
  const hasLift = lifts === undefined ? true : lifts;
  const TOP = hasLift ? 72 : 36;
  const [input, setInput] = React.useState(defaultInput);
  const [txt, setTxt] = React.useState(defaultInput.join(", "));
  const [err, setErr] = React.useState("");
  const [speedIdx, setSpeedIdx] = React.useState(1);
  const SPEEDS = [1800, 1000, 600, 300];
  const SPEED_NAMES = ["Langsom", "Middels", "Rask", "Turbo"];
  const steps = React.useMemo(() => makeSteps(input), [input, makeSteps]);
  const s = useStepper(steps.length, SPEEDS[speedIdx]);
  const st = steps[s.i];
  const setI0 = s.setI;
  React.useEffect(() => { setI0(0); }, [input]);
  const apply = (arr) => { setInput(arr); setTxt(arr.join(", ")); setErr(""); };
  const onText = () => {
    const parts = txt.split(/[ ,]+/).filter(Boolean).map(Number);
    if (parts.length < 2 || parts.length > 10 || parts.some(x => !Number.isInteger(x) || x < 1 || x > 99)) {
      setErr("Skriv 2 til 10 hele tall mellom 1 og 99, for eksempel 5, 2, 4.");
      return;
    }
    apply(parts);
  };
  const N = defaultInput.length;
  const randomArr = () => {
    const pool = Array.from({ length: 9 }, (_, k) => k + 1);
    const out = [];
    for (let k = 0; k < N; k++) { const r = Math.floor(Math.random() * pool.length); out.push(pool.splice(r, 1)[0]); }
    return out;
  };
  const sortedArr = () => defaultInput.slice().sort((a, b) => a - b);
  const revArr = () => defaultInput.slice().sort((a, b) => b - a);
  const invOk = showInvariant && st.sorted >= 0;
  const showCode = !isCards && codeLines && !compact;
  const explainText = isCards ? (st.simple || st.what) : st.what;
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{title}</b>
        {!compact && (
          <div className="row viz-input">
            <button onClick={() => apply(randomArr())}>Tilfeldig</button>
            <button onClick={() => apply(sortedArr())}>Sortert</button>
            <button onClick={() => apply(revArr())}>Omvendt</button>
            <input type="text" value={txt} onChange={e => setTxt(e.target.value)} aria-label="Tall i tabellen"
              style={{ font: "inherit", padding: "6px 10px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--fg)", width: 170, minHeight: 36 }} />
            <button className="primary" onClick={onText}>Bruk</button>
            {err && <span className="small c-red">{err}</span>}
          </div>
        )}
        {codeLines && !compact && <button className="chip" onClick={() => setKortMode(!kortMode)} style={{ background: "var(--surface)" }}>{kortMode ? "Vis pseudokode" : "Vis spillkort"}</button>}
        <span className="counter">Steg {s.i + 1} av {s.total}</span>
      </div>
      <div className={"viz-main" + (compact ? " viz-main-single" : "")}>
        <div className="viz-left">
          <VizLegend items={LEG} />
          <div className="banner" aria-live="polite">{st.banner ? rt(st.banner) : <span className="muted">&nbsp;</span>}</div>
          <div className="stage-scroll"><VizStage st={st} n={input.length} cards={isCards} top={TOP} lifts={hasLift} /></div>
          <div className="counters">
            <span>Sammenligninger <b className="c-amber">{st.cmp}</b></span>
            <span>Flyttinger <b className="c-pink">{st.mov}</b></span>
          </div>
          {invOk && (
            <div className="inv">Løkkeinvariant nå: <b>A[1..{st.sorted}] er sortert</b> ✓</div>
          )}
        </div>
        {!compact && (
          <div className="viz-right">
            {showCode && (
              <div className="box">
                <h5>Pseudokode</h5>
                <Pseudo lines={codeLines} active={st.line ? [st.line] : []} />
                <div className="small" style={{ marginTop: 4, minHeight: 36 }}>
                  {st.line ? <span><b className="c-amber">Linje {st.line}:</b> {codeLines.find(l => l.n === st.line) ? codeLines.find(l => l.n === st.line).m : ""}</span> : <span className="muted">Ingen linje er aktiv nå.</span>}
                </div>
              </div>
            )}
            <div className="box">
              <h5>Variablene nå</h5>
              <Vars items={st.vars} />
            </div>
            {!showCode && <div className="box"><h5>Hvorfor?</h5><div>{rt(st.why)}</div></div>}
          </div>
        )}
      </div>
      {!compact && (
        <div className="viz-under">
          <div className="box viz-now"><h5>Hva skjer akkurat nå?</h5><div>{rt(explainText)}</div></div>
          {showCode && <div className="box"><h5>Hvorfor?</h5><div>{rt(st.why)}</div></div>}
          {st.cond && <div className="box"><h5>Betingelsen</h5><div>{rt(st.cond)}</div></div>}
        </div>
      )}
      <div className="viz-controls">
        <button onClick={s.reset}>⏮ Start på nytt</button>
        <button onClick={s.prev} disabled={s.i === 0}>◀ Forrige</button>
        {s.playing
          ? <button onClick={s.pause}>⏸ Pause</button>
          : <button className="primary" onClick={s.play}>▶ Start</button>}
        <button onClick={s.next} disabled={s.i >= s.total - 1}>Neste ▶</button>
        <span className="small muted">Fart:</span>
        {SPEED_NAMES.map((nm, k) => (
          <button key={k} className="chip" onClick={() => setSpeedIdx(k)}
            style={{ background: speedIdx === k ? "var(--accent)" : "var(--surface)", color: speedIdx === k ? "#fff" : "var(--fg)" }}>{nm}</button>
        ))}
      </div>
    </div>
  );
}

// Liten, statisk figur: viser en tilstand uten animasjon. Brukes der en animasjon er forklart tidligere.
// Skalerer en figur med faste mål ned til tilgjengelig bredde, men ikke under minScale.
// Er figuren fortsatt for bred, får den horisontal scrolling i stedet for å bli kuttet.
export function FitScale({ children, minScale = 0.7 }) {
  const outer = React.useRef(null);
  const inner = React.useRef(null);
  const [fit, setFit] = React.useState({ s: 1, h: null, scroll: false });
  React.useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return undefined;
    const measure = () => {
      const avail = o.clientWidth;
      const natural = i.offsetWidth;
      const s = natural > avail && avail > 0 ? Math.max(minScale, avail / natural) : 1;
      const next = { s, h: Math.ceil(i.offsetHeight * s), scroll: natural * s > avail + 1 };
      setFit(prev => (prev.s === next.s && prev.h === next.h && prev.scroll === next.scroll ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [minScale]);
  return (
    <div ref={outer} className="fit-scale" style={{ width: "100%", height: fit.h ?? undefined, overflowX: fit.scroll ? "auto" : "visible" }}>
      <div ref={inner} style={{ width: "max-content", transform: "scale(" + fit.s + ")", transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

export function StaticArr({ values, sortedTo, ptr, roles, caption }) {
  const st = { slots: values.map((_, k) => k), lift: null, sorted: sortedTo || 0, roles: roles || {}, ptr: ptr || { i: null, j: null }, arcs: [], vals: values, banner: null };
  return (
    <figure style={{ margin: "8px 0", overflowX: "auto" }}>
      <FitScale><VizStage st={st} n={values.length} top={40} lifts={true} /></FitScale>
      {caption && <figcaption className="small muted">{caption}</figcaption>}
    </figure>
  );
}

// ---------- Generator: Insertion-Sort ----------
// Pseudokoden følger forelesningsslidene (forelesning 1): i er den ytre løkken, j er den indre.
export const INS_CODE = [
  { n: 1, t: "for i = 2 to n", m: "Ytre løkke: i går fra 2 til n. i er plassen vi jobber med nå." },
  { n: 2, t: "key = A[i]", m: "Løft tallet på plass i ut og lagre det i key. Plassen blir ledig." },
  { n: 3, t: "j = i - 1", m: "Indre løkke: j starter på det siste tallet i den sorterte delen." },
  { n: 4, t: "while j > 0 and A[j] > key", m: "Sjekk: er j > 0, OG er A[j] større enn key? Bare da fortsetter løkken." },
  { n: 5, t: "A[j + 1] = A[j]", m: "Flytt A[j] ett hakk til høyre, inn i det ledige rommet." },
  { n: 6, t: "j = j - 1", m: "Gå ett hakk til venstre og sjekk neste tall." },
  { n: 7, t: "A[j + 1] = key", m: "Sett key inn i det ledige rommet." }
];

export function insertionSteps(values) {
  const n = values.length;
  const vals = values.slice();
  const slots = values.map((_, k) => k); // id = opprinnelig plass, verdi = vals[id]
  let lift = null, sorted = 1, cmp = 0, mov = 0;
  const steps = [];
  const V = id => vals[id];
  const snap = (o) => {
    steps.push(Object.assign({
      slots: slots.slice(), lift: lift ? Object.assign({}, lift) : null, sorted, roles: {},
      ptr: { i: null, j: null }, arcs: [], banner: null, vars: [], line: null, cond: "",
      what: "", why: "", simple: "", cmp, mov, vals
    }, o));
  };
  // Variabler i riktig rekkefølge: j, key, i
  const vv = (j, keyId, i) => [["j", j, "v-j"], ["key", keyId === null ? null : V(keyId), "v-key"], ["i", i, "v-i"]];
  snap({
    what: `Vi starter med tallene ${vals.map(v => `{{unsorted:${v}}}`).join(" ")}. Det første tallet {{sorted:${V(0)}}} regner vi som sortert, fordi ett tall alltid er sortert.`,
    simple: `Du har en bunke med kort. Det første kortet, {{sorted:${V(0)}}}, legger du på bordet. Det regner vi som sortert.`,
    why: "Nå skal vi ta de andre tallene ett om gangen og sette dem inn på riktig plass blant de sorterte.",
    vars: vv(null, null, null)
  });
  for (let j = 2; j <= n; j++) {
    const jj = j - 1;
    sorted = j - 1;
    const k0 = slots[jj];
    snap({
      line: 1, ptr: { j, i: null }, roles: { [k0]: "unsorted" }, vars: vv(j, null, null),
      what: `For-løkken: [[blue:j]] = {{j:${j}}}. Nå skal vi sette inn {{unsorted:${V(k0)}}} på plass ${j}.`,
      simple: `Ta neste kort fra bunken: {{unsorted:${V(k0)}}}.`,
      why: `For-løkken går gjennom plassene 2 til ${n}. Tallene til venstre for [[blue:j]] er allerede sortert.`
    });
    const key = slots[jj];
    lift = { id: key, x: jj, up: true };
    slots[jj] = null;
    snap({
      line: 2, ptr: { j, i: null }, roles: { [key]: "key" }, vars: vv(j, key, null),
      what: `[[orange:key]] = {{key:${V(key)}}}. Vi løfter {{key:${V(key)}}} ut av plass ${j}. Plassen blir ledig.`,
      simple: `Løft kortet {{key:${V(key)}}} opp. Det er kortet vi skal plassere.`,
      why: "key lagres først, fordi plassen kan bli skrevet over når de andre tallene flyttes."
    });
    let i = j - 1;
    snap({
      line: 4, ptr: { j, i }, roles: { [key]: "key" }, vars: vv(j, key, i),
      what: `[[purple:i]] = [[blue:j]] − 1 = {{i:${i}}}. [[purple:i]] peker på {{sorted:${V(slots[i - 1])}}}, det siste tallet i den sorterte delen.`,
      simple: `Sammenlign med kortet helt til høyre i hånden, {{sorted:${V(slots[i - 1])}}}.`,
      why: "Vi sammenligner med de sorterte tallene fra høyre mot venstre, til vi finner riktig plass."
    });
    for (;;) {
      if (i > 0) {
        const aid = slots[i - 1];
        const a = V(aid);
        const big = a > V(key);
        cmp++;
        snap({
          line: 5, ptr: { j, i }, roles: { [key]: "key", [aid]: "cmp" }, vars: vv(j, key, i),
          banner: big
            ? `{{cmp:${a}}} > {{key:${V(key)}}}  →  Flytt {{moved:${a}}} mot høyre`
            : `{{cmp:${a}}} > {{key:${V(key)}}}?  →  Nei, stopp`,
          cond: `[[purple:i]] > 0 er {{i:${i}}} > 0, som er sant. Og A[${i}] > [[orange:key]]: {{cmp:${a}}} > {{key:${V(key)}}} er ${big ? "sant" : "usant"}.`,
          what: big
            ? `{{cmp:${a}}} er større enn {{key:${V(key)}}}, så {{moved:${a}}} må flyttes mot høyre.`
            : `{{cmp:${a}}} er ikke større enn {{key:${V(key)}}}. Da står {{key:${V(key)}}} riktig.`,
          why: big
            ? `Alle tall som er større enn {{key:${V(key)}}}, skal ligge til høyre for {{key:${V(key)}}}.`
            : `Tallene til venstre er mindre enn {{cmp:${a}}}, og derfor også mindre enn {{key:${V(key)}}}. Da kan vi stoppe.`,
          simple: big
            ? `{{cmp:${a}}} er større enn {{key:${V(key)}}}. {{moved:${a}}} må flytte seg til høyre.`
            : `{{cmp:${a}}} er mindre enn {{key:${V(key)}}}. Kortet {{key:${V(key)}}} passer rett her.`
        });
        if (!big) break;
        slots[i] = aid;
        slots[i - 1] = null;
        mov++;
        snap({
          line: 6, ptr: { j, i }, roles: { [key]: "key", [aid]: "moved" },
          arcs: [{ from: i - 1, to: i, color: "var(--pink)", label: "" }], vars: vv(j, key, i),
          banner: `Flytt {{moved:${a}}} fra plass ${i} til plass ${i + 1}`,
          what: `{{moved:${a}}} flyttes én plass til høyre, fra plass ${i} til plass ${i + 1}. Det ledige rommet flyttes til plass ${i}.`,
          why: `Vi lager plass til {{key:${V(key)}}} ved å skyve {{moved:${a}}} ett hakk til høyre.`,
          simple: `{{moved:${a}}} skyves ett hakk til høyre, for å lage plass til {{key:${V(key)}}}.`
        });
        i = i - 1;
        snap({
          line: 7, ptr: { j, i }, roles: { [key]: "key" }, vars: vv(j, key, i),
          what: `[[purple:i]] = [[purple:i]] − 1 = {{i:${i}}}. Vi går ett steg til venstre og sjekker neste tall.`,
          why: "Vi må sjekke alle sorterte tall til venstre, til vi finner et som ikke er større enn key.",
          simple: "Gå ett kort til venstre i hånden."
        });
      } else {
        snap({
          line: 5, ptr: { j, i }, roles: { [key]: "key" }, vars: vv(j, key, i),
          banner: "{{i:0}} > 0 er usant  →  Stopp",
          cond: `[[purple:i]] > 0 er {{i:0}} > 0, som er usant. Vi er helt til venstre, og løkken stopper.`,
          what: "Vi er kommet til starten av tabellen, så det finnes ikke flere tall å sammenligne med.",
          why: `Når [[purple:i]] = 0, finnes det ikke noe tall til venstre. {{key:${V(key)}}} er da det minste så langt, og står riktig.`,
          simple: `Ingen flere kort til venstre. Kortet {{key:${V(key)}}} går helt til venstre.`
        });
        break;
      }
    }
    const dest = i;
    lift = { id: key, x: dest, up: false };
    snap({
      line: 8, ptr: { j, i: null }, roles: { [key]: "key" }, vars: vv(j, key, dest),
      what: `Nå setter vi {{key:${V(key)}}} inn på plass ${dest + 1}, der det ledige rommet er.`,
      simple: `Sett kortet {{key:${V(key)}}} ned på den ledige plassen.`,
      why: `Alle tallene til venstre er nå mindre enn {{key:${V(key)}}}, og alle til høyre er større.`
    });
    slots[dest] = key;
    lift = null;
    sorted = j;
    snap({
      line: 8, ptr: { j: null, i: null }, roles: {}, vars: vv(null, key, dest),
      what: `A[${dest + 1}] = [[orange:key]] = {{sorted:${V(key)}}}. Nå er plass 1 til ${j} sortert.`,
      simple: `Kortet {{sorted:${V(key)}}} ligger nå på riktig plass. Den sorterte delen er ett kort lenger.`,
      why: `Neste runde starter med [[blue:j]] = ${j + 1}, og den sorterte delen vokser med ett element.`
    });
  }
  snap({
    sorted: n, ptr: { i: null, j: null }, roles: {}, vars: vv(null, null, null),
    what: "Ferdig. Alle tallene er sortert.",
    simple: "Alle kortene er på riktig plass.",
    why: "For-løkken er ferdig, så alle plassene er gått gjennom."
  });
  return steps;
}

// ---------- Generator: finn største tall ----------
export const FIND_CODE = [
  { n: 1, t: "m = A[1]", m: "Anta at første tall er størst så langt." },
  { n: 2, t: "for i = 2 to A.length", m: "Gå gjennom resten av tallene, ett om gangen." },
  { n: 3, t: "if A[i] > m", m: "Er det nye tallet større enn det største vi har sett?" },
  { n: 4, t: "m = A[i]", m: "Ja: husk det nye største tallet." },
  { n: 5, t: "return m", m: "Når alle er sjekket, er m det største tallet." }
];
export function findMaxSteps(values) {
  const n = values.length;
  const vals = values.slice();
  const slots = values.map((_, k) => k);
  let mId = 0, cmp = 0, cur = null, seenUpTo = 0;
  const steps = [];
  // Roller: største hittil, undersøkes nå, allerede undersøkt, ikke undersøkt ennå
  const rolesNow = () => {
    const r = {};
    for (let k = 0; k < n; k++) r[k] = k === cur ? "cmp" : (k < seenUpTo ? "seen" : "unseen");
    r[mId] = "max";
    return r;
  };
  const snap = (o) => steps.push(Object.assign({
    slots: slots.slice(), lift: null, sorted: 0, roles: rolesNow(), ptr: { i: null, j: null }, arcs: [],
    banner: null, vars: [["m", vals[mId], "v-m"], ["i", cur === null ? null : cur + 1, "v-i"]],
    line: null, cond: "", what: "", why: "", simple: "", cmp, mov: 0, vals
  }, o));
  seenUpTo = 1;
  snap({ line: 1, what: `m = A[1] = {{max:${vals[0]}}}. Vi antar at første tall er størst så langt.`, why: "Vi trenger et startpunkt. Det første tallet er et lovlig startpunkt.", simple: `Det største så langt er {{max:${vals[0]}}}.` });
  for (let i = 2; i <= n; i++) {
    cur = i - 1;
    snap({ line: 2, ptr: { i, j: null }, what: `[[purple:i]] = {{i:${i}}}. Vi skal sjekke {{cmp:${vals[cur]}}} på plass ${i}.`, why: "For-løkken går gjennom alle plassene etter den første.", simple: `Neste tall er {{cmp:${vals[cur]}}}.` });
    const a = vals[cur], m = vals[mId];
    cmp++;
    const big = a > m;
    snap({
      line: 3, ptr: { i, j: null },
      banner: `{{cmp:${a}}} > {{max:${m}}}?  →  ${big ? "Ja, ny største" : "Nei"}`,
      cond: `A[${i}] > [[green:m]]: {{cmp:${a}}} > {{max:${m}}} er ${big ? "sant" : "usant"}.`,
      what: big ? `{{cmp:${a}}} er større enn {{max:${m}}}, så {{cmp:${a}}} blir ny største.` : `{{cmp:${a}}} er ikke større enn {{max:${m}}}. [[green:m]] beholder verdien {{max:${m}}}.`,
      why: big ? "Ingen av de tidligere tallene er større, så dette tallet er nå det største." : `{{max:${m}}} er fortsatt størst, så det er ingen grunn til å endre [[green:m]].`,
      simple: big ? `{{cmp:${a}}} er størst så langt!` : `{{cmp:${a}}} er mindre enn {{max:${m}}}.`
    });
    if (big) {
      mId = cur;
      snap({ line: 4, ptr: { i, j: null }, what: `[[green:m]] = A[${i}] = {{max:${a}}}. [[green:m]] oppdateres til det nye største tallet.`, why: "m skal alltid være det største tallet vi har sett.", simple: `Nå er {{max:${a}}} det største.` });
    }
    seenUpTo = i;
    cur = null;
  }
  cur = null;
  seenUpTo = n;
  snap({ line: 5, ptr: { i: null, j: null }, banner: `Største tall: {{max:${vals[mId]}}}`, what: `return [[green:m]]. Svaret er {{max:${vals[mId]}}}.`, why: "Alle tallene er sjekket, så m er det største.", simple: `Det største tallet er {{max:${vals[mId]}}}.` });
  return steps;
}

// ---------- Nøstede løkker: steg for steg ----------
export function NestedLoopViz() {
  const [n, setN] = React.useState(3);
  const steps = React.useMemo(() => {
    const out = []; let cnt = 0; const done = new Set();
    for (let i = 1; i <= n; i++) {
      out.push({ line: 1, i, j: null, cnt, done: new Set(done), msg: `Ytre løkke: i = ${i}. Den indre løkken skal nå kjøre ${n} ganger.` });
      for (let j = 1; j <= n; j++) {
        cnt++;
        out.push({ line: 3, i, j, cnt, done: new Set(done), msg: `Indre løkke: j = ${j}. m = m + 1 gjøres, og m blir ${cnt}.` });
        done.add(i + "-" + j);
      }
    }
    out.push({ line: 5, i: null, j: null, cnt, done: new Set(done), msg: `Ferdig. m har økt ${cnt} ganger = n · n = ${n} · ${n}.` });
    return out;
  }, [n]);
  const s = useStepper(steps.length, 900);
  const st = steps[s.i];
  const LINES = [{ n: 1, t: "for i = 1 to n" }, { n: 2, t: "  for j = 1 to n" }, { n: 3, t: "    m = m + 1" }, { n: 4, t: "" }, { n: 5, t: "// ferdig" }];
  return (
    <div className="viz-wrap">
      <div className="viz-title"><b>Nøstede løkker: én rute per gang</b></div>
      <div className="slider"><label htmlFor="nlv">n = <b className="c-teal">{n}</b></label>
        <input id="nlv" type="range" min="2" max="6" value={n} onChange={e => setN(Number(e.target.value))} /></div>
      <div className="grid2">
        <div>
          <div className="grid-cells" style={{ gridTemplateColumns: "repeat(" + n + ", 56px)", gap: 6 }}>
            {Array.from({ length: n * n }, (_, k) => {
              const i = Math.floor(k / n) + 1, j = (k % n) + 1;
              const isCur = st.i === i && st.j === j;
              const isDone = st.done.has(i + "-" + j);
              const bg = isCur ? "var(--amber)" : isDone ? "var(--blue-soft)" : "var(--surface)";
              return <div key={k} style={{ width: 56, height: 56, borderRadius: 12, border: "2px solid " + (isCur ? "var(--amber)" : "var(--line)"), background: bg, display: "grid", placeItems: "center", fontWeight: 800, color: isCur ? "#000" : "var(--fg)" }}>
                {isDone || isCur ? (i - 1) * n + j : ""}
              </div>;
            })}
          </div>
          <p className="small muted">Rad = verdien av <span className="c-purple">i</span>, kolonne = verdien av <span className="c-blue">j</span>. Tallet i ruten er hvilken gang m øker.</p>
        </div>
        <div>
          <Pseudo lines={LINES} active={[st.line]} />
          <Vars items={[["i", st.i, "v-i"], ["j", st.j, "v-j"], ["m", st.cnt, "v-m"]]} />
        </div>
      </div>
      <div className="msg">{st.msg}</div>
      <StepControls s={s} />
    </div>
  );
}

