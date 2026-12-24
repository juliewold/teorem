// @ts-nocheck
// Forelesning 2a: simuleringer for stakk, kø, lenket liste, hashtabell og tabelldobling.
// Layout og markering følger Insertion-Sort (forelesning-01/lec1-insertion-sim.tsx):
// illustrasjon til venstre, knapper, pseudokode, variabelpanel og gul forklaringsboks til høyre.
// Pseudokoden er identisk med lysarkene (forelesn02a_kort.pdf): stakk s. 28–55, kø s. 68–95,
// lister s. 110–173, hashtabell s. 233–235 og tabelldobling s. 273–282 (trykte sidetall).
// Farger: x og nøkler er lilla, elementer som flyttes eller tas ut er oransje, pekere er himmelblå,
// størrelser er gule. Variabelfargene er de samme som i pseudokoden (PSEUDO_TOK og PSEUDO_COL).
import { useContext } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";
import { CodePanel, SimBare } from "../shared/felles-simuleringer-clrs";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

const C = { ptr: "var(--v-ptr)", key: "var(--v-key)", k: "var(--v-k)", m: "var(--v-m)", A: "var(--v-A)" };
const BOX = 40;

// ---------- Felles byggeklosser ----------

// Elementboks: svart standard, lilla når elementet behandles, oransje når det flyttes eller tas ut.
// «empty» er en stiplet grå rute. «idx» er en indeks (tall i grått, ingen verdi).
function Box({ x, y, v, kind }) {
  const base = { position: "absolute", left: x, top: y, width: BOX, height: BOX, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 18 };
  if (kind === "idx") return <div style={{ ...base, border: "2px solid var(--muted)", color: "var(--muted)", fontSize: 14 }}>{v}</div>;
  if (kind === "empty" || v === null || v === undefined) return <div style={{ ...base, border: "2px dashed var(--muted)" }} />;
  const look = kind === "key" ? { border: "2px solid var(--v-key)", background: "var(--purple-soft)", color: "var(--v-key)" }
    : kind === "out" ? { border: "2px solid var(--v-j)", background: "var(--orange-soft)", color: "var(--v-j)" }
    : { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" };
  return <div style={{ ...base, ...look }}>{v}</div>;
}

// Stiplet ramme rundt en indeks eller peker, 48 × 48 px, sentrert på elementboksen.
function Frame({ x, y, color }) {
  return <div style={{ position: "absolute", left: x - 4, top: y - 4, width: BOX + 8, height: BOX + 8, boxSizing: "border-box", border: `2px dashed ${color}`, borderRadius: 10, pointerEvents: "none" }} />;
}

// Variabelmarkering: farget tekst uten boks.
function Tag({ x, y, color, children }) {
  return <div style={{ position: "absolute", left: x, top: y, fontSize: 13, fontWeight: 600, color, lineHeight: 1, whiteSpace: "nowrap" }}>{children}</div>;
}

// Piler og pekere. Stiplet linje brukes for bakoverpekere (prev).
function Arrows({ w, h, id, items }) {
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} aria-hidden="true">
      <defs>
        <marker id={id} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--fg)" />
        </marker>
      </defs>
      {items.map((a, k) => (
        <path key={k} d={a.d} fill="none" stroke="var(--fg)" strokeWidth="2.5" strokeDasharray={a.dash ? "5 4" : undefined} markerEnd={a.noHead ? undefined : `url(#${id})`} />
      ))}
    </svg>
  );
}

// Rik tekst i den gule boksen. [[sq:..]], [[sqkey:..]] og [[sqo:..]] er små kopier (26 × 26 px) av elementboksene.
// Andre markeringer går til rt(): [[vptr:S.top]], [[vkey:x]], [[vk:k]], [[vm:T.size]].
function rich(s) {
  if (typeof s !== "string") return s;
  const parts = s.split(/(\[\[(?:sqkey|sqo|sq):[^\]]+\]\])/);
  return parts.map((p, i) => {
    const m = p.match(/^\[\[(sqkey|sqo|sq):([^\]]+)\]\]$/);
    if (m) return <span key={i} className={"sqel" + (m[1] === "sqkey" ? " sqkey" : m[1] === "sqo" ? " sqo" : "")}>{m[2]}</span>;
    return <React.Fragment key={i}>{rt(p)}</React.Fragment>;
  });
}

// Variabelpanelet: navn og verdi i variabelens farge, uten bokser. Samme navn og rekkefølge i alle steg.
function VarsPanel({ items }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {items.map((it, k) => (
        <div key={k} style={{ fontSize: 16, fontWeight: 600, color: it[2] }}>{it[0]} = {it[1] === null || it[1] === undefined ? "–" : String(it[1])}</div>
      ))}
    </div>
  );
}

// Spilleren: samme struktur som Insertion-Sort. Figuren har fast høyde og ligger til venstre.
function DsPlayer({ title, steps, code, figH, figW, figure, minExpl, uid }) {
  const bare = React.useContext(SimBare);
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  const codeH = code.length * 26 + 60;
  return (
    <section data-sim="1" data-uid={uid} style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="counter">Steg {cur + 1}/{steps.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        {/* Venstre kolonne: kun illustrasjonen, helt øverst. Fast høyde, så knappene ikke hopper. */}
        <div style={{ flex: "1 1 320px", minWidth: 0, overflowX: "auto" }}>
          <div style={{ width: figW, height: figH, position: "relative", maxWidth: "100%" }}>{figure(st)}</div>
        </div>
        {/* Høyre kolonne, ovenfra og ned: knapper, pseudokode, variabelpanel, gul forklaringsboks, tellere */}
        <div style={{ flex: "0 1 340px", minWidth: "min(100%, 280px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {showCode && (
            <div className="lec2a-code" style={{ marginTop: 8, height: codeH }}>
              <CodePanel lines={code} active={active} next={st.nxt} maxH={codeH} />
            </div>
          )}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel items={s.vars} />} />
          {showExplanation && (
            <ReservertHoyde steg={steps} st={st} vis={s => (
              <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, ...GUL_BOKS, minHeight: minExpl, boxSizing: "border-box" }} aria-live="polite">
                <div style={{ fontSize: 17, fontWeight: 600 }}>{rich(s.eq)}</div>
                {!bare && s.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{rich(s.txt)}</div>}
                {s.cond && <div className="small" style={{ marginTop: 2, fontWeight: 600 }}>Svar: {s.cond}</div>}
              </div>
            )} />
          )}
          <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
            {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b>{c[1]}</b></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- 1. Stakk (lysark 28–55) ----------
export const ST_SIZE = 4;
export const ST_CODE_V = [
  { hdr: true, t: "STACK-EMPTY(S)" },
  { n: "SE1", ln: 1, t: "if S.top == 0" },
  { n: "SE2", ln: 2, t: "  return TRUE" },
  { n: "SE3", ln: 3, t: "else return FALSE" },
  { hdr: true, t: "PUSH(S, x)" },
  { n: "PU1", ln: 1, t: "if S.top == S.size" },
  { n: "PU2", ln: 2, t: "  error \"overflow\"" },
  { n: "PU3", ln: 3, t: "else S.top = S.top + 1" },
  { n: "PU4", ln: 4, t: "  S[S.top] = x" },
  { hdr: true, t: "POP(S)" },
  { n: "PO1", ln: 1, t: "if STACK-EMPTY(S)" },
  { n: "PO2", ln: 2, t: "  error \"underflow\"" },
  { n: "PO3", ln: 3, t: "else S.top = S.top − 1" },
  { n: "PO4", ln: 4, t: "  return S[S.top + 1]" }
];

const SF = { X: 44, W: 300, H: 292 };
const slotY = s => 58 + (ST_SIZE - s) * 52; // s = 1 (bunn) … 4 (topp)

function StackFig({ st }) {
  const cx = SF.X + 20;
  const shown = s => {
    if (st.over[s]) return { v: st.slots[s], kind: st.over[s] };
    if (s <= st.top && st.slots[s] !== null) return { v: st.slots[s], kind: "plain" };
    return { v: null, kind: "empty" };
  };
  const arrows = [];
  if (st.arrow === "down") arrows.push({ d: `M ${cx} 46 L ${cx} ${slotY(st.top) - 6}` });
  if (st.arrow === "up") arrows.push({ d: `M ${cx} ${slotY(st.arrowFrom) - 6} L ${cx} 46` });
  const xPresent = st.xv !== null && st.xv !== undefined;
  return (
    <>
      {[1, 2, 3, 4].map(s => (
        <div key={s} style={{ position: "absolute", left: 0, top: slotY(s) + 12, width: 28, textAlign: "right", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{s}</div>
      ))}
      {xPresent && <Box x={SF.X} y={0} v={st.xv} kind={st.xk || "key"} />}
      {xPresent && <Tag x={SF.X + BOX + 10} y={12} color={C.key}>x</Tag>}
      {[1, 2, 3, 4].map(s => {
        const sh = shown(s);
        return <Box key={s} x={SF.X} y={slotY(s)} v={sh.v} kind={sh.kind} />;
      })}
      {st.top > 0 && <Frame x={SF.X} y={slotY(st.top)} color={C.ptr} />}
      <Tag x={SF.X + BOX + 10} y={st.top > 0 ? slotY(st.top) + 12 : slotY(1) + BOX + 8} color={C.ptr}>top</Tag>
      <Arrows w={SF.W} h={SF.H} id="st-arr" items={arrows} />
    </>
  );
}

function stackRun() {
  const out = [];
  const slots = [null, null, null, null, null];
  let top = 0, ops = 0;
  const snap = o => {
    const s = {
      slots: slots.slice(), top, xv: null, xk: null, over: {}, arrow: null, arrowFrom: null,
      line: null, eq: "", txt: "", cond: null, nxt: null, ...o
    };
    s.vars = [["S.top", top, C.ptr], ["S.size", ST_SIZE, C.m], ["x", s.xv, C.key]];
    s.counters = [["Operasjoner", ops]];
    out.push(s);
  };
  const push = x => {
    ops++;
    const full = top === ST_SIZE;
    snap({ line: "PU1", xv: x, eq: `S.top == S.size? [[vptr:${top}]] == [[vm:${ST_SIZE}]]?`, cond: full ? "Ja" : "Nei",
      nxt: full ? [{ n: "PU2", c: "ja", tag: "sant → overflow" }] : [{ n: "PU3", c: "nei", tag: "usant → legg inn" }],
      txt: full ? "Stakken er full, så det er ingen ledig plass til [[vkey:x]]." : "Det er ledig plass til [[vkey:x]]." });
    if (full) {
      snap({ line: "PU2", xv: x, eq: 'error "overflow"', txt: "PUSH stopper. Ingenting legges inn, og S.top er fortsatt [[vptr:4]]." });
      return;
    }
    top += 1;
    snap({ line: "PU3", xv: x, eq: `S.top = S.top + 1 = [[vptr:${top}]]`, txt: `Toppen flyttes opp til plass ${top}. Plassen er tom ennå.` });
    slots[top] = x;
    snap({ line: "PU4", xv: x, xk: "key", over: { [top]: "key" }, arrow: "down", eq: "S[S.top] = [[vkey:x]]", txt: `[[sqkey:${x}]] skrives inn på plass ${top}.` });
    snap({ line: "PU4", eq: `Ferdig: S.top = ${top}`, txt: "Bare toppen endres. Elementene under står fortsatt på plass, så PUSH tar konstant tid." });
  };
  const pop = () => {
    ops++;
    snap({ line: "PO1", eq: "if STACK-EMPTY(S)", txt: "POP sjekker først om stakken er tom, med STACK-EMPTY." });
    snap({ line: "SE1", eq: `S.top == 0? [[vptr:${top}]] == 0?`, cond: top === 0 ? "Ja" : "Nei",
      nxt: [{ n: "SE3", c: "nei", tag: "usant → return FALSE" }], txt: "Stakken har elementer, så den er ikke tom." });
    snap({ line: "SE3", eq: "else return FALSE", txt: "STACK-EMPTY svarer FALSE, så POP fortsetter." });
    const old = top;
    const v = slots[old];
    top -= 1;
    snap({ line: "PO3", xv: null, over: { [old]: "out" }, eq: `S.top = S.top − 1 = [[vptr:${top}]]`, txt: `[[sqo:${v}]] står ikke lenger i stakken. Verdien slettes ikke, bare S.top endres.` });
    snap({ line: "PO4", xv: v, xk: "out", arrow: "up", arrowFrom: old, eq: `return S[S.top + 1] = [[sqo:${v}]]`, txt: `[[sqo:${v}]] returneres. Det er elementet som ble tatt ut.` });
    slots[old] = null;
  };
  snap({ line: null, eq: "S.top = 0", txt: `Stakken er tom og har plass til ${ST_SIZE} elementer.` });
  push(4); push(9); push(2); pop(); push(6); push(1); push(7); pop();
  return out;
}
export const ST_STEPS_V = stackRun();
export function SimStackV() {
  return <DsPlayer uid="stakk" title="Stakk: PUSH og POP (LIFO)" steps={ST_STEPS_V} code={ST_CODE_V} figW={SF.W} figH={SF.H} minExpl={96}
    figure={st => <StackFig st={st} />} />;
}

// ---------- 2. Sirkulær kø (lysark 68–95) ----------
const QN = 4;
const QROWS = 8;
export const QU_CODE_V = [
  { hdr: true, t: "ENQUEUE(Q, x)" },
  { n: "EN1", ln: 1, t: "Q[Q.tail] = x" },
  { n: "EN2", ln: 2, t: "if Q.tail == Q.size" },
  { n: "EN3", ln: 3, t: "  Q.tail = 1" },
  { n: "EN4", ln: 4, t: "else Q.tail = Q.tail + 1" },
  { hdr: true, t: "DEQUEUE(Q)" },
  { n: "DE1", ln: 1, t: "x = Q[Q.head]" },
  { n: "DE2", ln: 2, t: "if Q.head == Q.size" },
  { n: "DE3", ln: 3, t: "  Q.head = 1" },
  { n: "DE4", ln: 4, t: "else Q.head = Q.head + 1" },
  { n: "DE5", ln: 5, t: "return x" }
];
const QF = { X0: 40, PX: 56, RY0: 26, RH: 62, W: 330 };
const qX = i => QF.X0 + i * QF.PX;
const qY = r => QF.RY0 + r * QF.RH;

function QueueFig({ st }) {
  const rowCells = r => st.rows[r] || [null, null, null, null];
  return (
    <>
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{ position: "absolute", left: qX(i), top: 0, width: BOX, textAlign: "center", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{i + 1}</div>
      ))}
      {Array.from({ length: QROWS }, (_, r) => {
        if (r > st.row) return null;
        const cells = rowCells(r);
        const on = r === st.row;
        return (
          <div key={r} style={{ position: "absolute", left: 0, top: 0, opacity: on ? 1 : 0.42 }}>
            {cells.map((v, i) => {
              const kind = on && st.over[i] ? st.over[i] : (v === null ? "empty" : "plain");
              return <Box key={i} x={qX(i)} y={qY(r)} v={v} kind={kind} />;
            })}
            {on && <Frame x={qX(st.head - 1)} y={qY(r)} color={C.ptr} />}
            {on && st.tail !== st.head && <Frame x={qX(st.tail - 1)} y={qY(r)} color={C.ptr} />}
            {on && (st.head === st.tail
              ? <Tag x={qX(st.head - 1) - 6} y={qY(r) + 46} color={C.ptr}>head/tail</Tag>
              : <>
                  <Tag x={qX(st.head - 1)} y={qY(r) + 46} color={C.ptr}>head</Tag>
                  <Tag x={qX(st.tail - 1)} y={qY(r) + 46} color={C.ptr}>tail</Tag>
                </>)}
          </div>
        );
      })}
      {st.ret !== undefined && st.ret !== null && <Box x={qX(QN) + 12} y={qY(st.row)} v={st.ret} kind="out" />}
    </>
  );
}

function queueRun() {
  const out = [];
  let cells = [null, null, null, null];
  let head = 1, tail = 1, ops = 0;
  const rows = [cells.slice()];
  let row = 0;
  const snap = o => {
    const s = { rows: rows.map(r => r.slice()), row, head, tail, over: {}, ret: undefined, xv: null, line: null, eq: "", txt: "", cond: null, nxt: null, ...o };
    s.vars = [["head", head, C.ptr], ["tail", tail, C.ptr], ["x", s.xv, C.key], ["Q.size", QN, C.m]];
    s.counters = [["Elementer i køen", cells.filter(v => v !== null).length], ["Operasjoner", ops]];
    out.push(s);
  };
  const enq = x => {
    ops++;
    const slot = tail - 1;
    cells = cells.slice(); cells[slot] = x;
    rows.push(cells.slice()); row = rows.length - 1;
    snap({ line: "EN1", xv: x, over: { [slot]: "key" }, eq: "Q[Q.tail] = [[vkey:x]]", txt: `[[sqkey:${x}]] settes inn på plass ${tail}, bakerst i køen.` });
    const wrap = tail === QN;
    snap({ line: "EN2", xv: x, eq: "if Q.tail == Q.size", cond: wrap ? "Ja" : "Nei",
      nxt: wrap ? [{ n: "EN3", c: "ja", tag: "sant → hopp til plass 1" }] : [{ n: "EN4", c: "nei", tag: "usant → flytt tail" }],
      txt: wrap ? "Tail står på siste plass, så den hopper tilbake til plass 1." : "Tail står ikke på siste plass." });
    if (wrap) {
      tail = 1;
      snap({ line: "EN3", xv: x, eq: "Q.tail = 1", txt: "Køen er sirkulær: etter siste plass kommer plass 1 igjen." });
    } else {
      tail += 1;
      snap({ line: "EN4", xv: x, eq: `Q.tail = Q.tail + 1 = [[vptr:${tail}]]`, txt: `Tail flyttes ett hakk til høyre, til plass ${tail}.` });
    }
  };
  const deq = () => {
    ops++;
    const slot = head - 1;
    const v = cells[slot];
    snap({ line: "DE1", xv: v, over: { [slot]: "out" }, eq: "x = Q[Q.head] = [[sqo:" + v + "]]", txt: `Head peker på [[sqo:${v}]], som er først i køen. Det er den som tas ut.` });
    const wrap = head === QN;
    snap({ line: "DE2", xv: v, eq: "if Q.head == Q.size", cond: wrap ? "Ja" : "Nei",
      nxt: wrap ? [{ n: "DE3", c: "ja", tag: "sant → hopp til plass 1" }] : [{ n: "DE4", c: "nei", tag: "usant → flytt head" }],
      txt: wrap ? "Head står på siste plass, så den hopper tilbake til plass 1." : "Head står ikke på siste plass." });
    cells = cells.slice(); cells[slot] = null;
    if (wrap) {
      head = 1;
      rows.push(cells.slice()); row = rows.length - 1;
      snap({ line: "DE3", xv: v, eq: "Q.head = 1", txt: `Plassen til [[sqo:${v}]] er nå ledig.` });
    } else {
      head += 1;
      rows.push(cells.slice()); row = rows.length - 1;
      snap({ line: "DE4", xv: v, eq: `Q.head = Q.head + 1 = [[vptr:${head}]]`, txt: `Plassen til [[sqo:${v}]] er nå ledig.` });
    }
    snap({ line: "DE5", xv: v, ret: v, eq: "return x", txt: `[[sqo:${v}]] returneres og er ute av køen.` });
  };
  snap({ line: null, eq: "head = tail = 1", txt: "Køen har fire plasser, og alle er tomme. Vi bruker tabellen sirkulært." });
  enq(3); enq(5); deq(); enq(7); enq(9); deq(); enq(11);
  return out;
}
export const QU_STEPS_V = queueRun();
export function SimQueueV() {
  return <DsPlayer uid="kø" title="Sirkulær kø: ENQUEUE og DEQUEUE" steps={QU_STEPS_V} code={QU_CODE_V} figW={QF.W} figH={QF.RY0 + QROWS * QF.RH + 18} minExpl={96}
    figure={st => <QueueFig st={st} />} />;
}

// ---------- 3. Dobbeltlenket liste (lysark 110–173) ----------
// To simuleringer: innsetting (LIST-PREPEND og LIST-INSERT), og søk og sletting (LIST-SEARCH og LIST-DELETE).
// Søket i sletting viser at vi har en peker til x etter søket. Da er sletting O(1).
export const LI_INS_CODE_V = [
  { hdr: true, t: "LIST-PREPEND(L, x)" },
  { n: "LP1", ln: 1, t: "x.next = L.head" },
  { n: "LP2", ln: 2, t: "x.prev = NIL" },
  { n: "LP3", ln: 3, t: "if L.head ≠ NIL" },
  { n: "LP4", ln: 4, t: "  L.head.prev = x" },
  { n: "LP5", ln: 5, t: "L.head = x" },
  { hdr: true, t: "LIST-INSERT(x, y)" },
  { n: "LI1", ln: 1, t: "x.next = y.next" },
  { n: "LI2", ln: 2, t: "x.prev = y" },
  { n: "LI3", ln: 3, t: "if y.next ≠ NIL" },
  { n: "LI4", ln: 4, t: "  y.next.prev = x" },
  { n: "LI5", ln: 5, t: "y.next = x" }
];
export const LI_SD_CODE_V = [
  { hdr: true, t: "LIST-SEARCH(L, k)" },
  { n: "LS1", ln: 1, t: "x = L.head" },
  { n: "LS2", ln: 2, t: "while x ≠ NIL and x.key ≠ k" },
  { n: "LS3", ln: 3, t: "  x = x.next" },
  { n: "LS4", ln: 4, t: "return x" },
  { hdr: true, t: "LIST-DELETE(L, x)" },
  { n: "LD1", ln: 1, t: "if x.prev ≠ NIL" },
  { n: "LD2", ln: 2, t: "  x.prev.next = x.next" },
  { n: "LD3", ln: 3, t: "else L.head = x.next" },
  { n: "LD4", ln: 4, t: "if x.next ≠ NIL" },
  { n: "LD5", ln: 5, t: "  x.next.prev = x.prev" }
];
export const LI_CODE_V = LI_SD_CODE_V;
const LF = { LX: 66, PX: 64, RY0: 30, RH: 104, W: 330 };
const lX = k => LF.LX + k * LF.PX;

// Figuren viser alle listene fra start til nå, øverst til nederst. Den aktive raden er den siste.
// Hode-merket står over noden head peker på. x-merket står over x. Når x ikke er i listen ennå, står den til høyre.
function ListFig({ st }) {
  return (
    <>
      {st.rows.map((keys, r) => {
        if (r > st.row) return null;
        const on = r === st.row;
        const top = LF.RY0 + r * LF.RH;
        const by = top + 36; // y for boksens øverste kant
        const items = [];
        for (let k = 0; k < keys.length - 1; k++) {
          items.push({ d: `M ${lX(k) + BOX + 1} ${by + 10} L ${lX(k + 1) - 2} ${by + 10}` });
          if (!(on && st.prevSkip && k === 0)) items.push({ d: `M ${lX(k + 1) - 2} ${by + 30} L ${lX(k) + BOX + 1} ${by + 30}`, dash: true });
        }
        if (on) st.bridges.forEach(b => {
          const x1 = lX(b.from) + BOX / 2, x2 = lX(b.to) + BOX / 2;
          if (b.dir === "up") items.push({ d: `M ${x1} ${by - 4} Q ${(x1 + x2) / 2} ${by - 44} ${x2} ${by - 4}` });
          else items.push({ d: `M ${x1} ${by + 44} Q ${(x1 + x2) / 2} ${by + 84} ${x2} ${by + 44}` });
        });
        const hasX = on && st.xIdx >= 0 && st.xIdx < keys.length;
        const extraX = on && st.extra !== undefined ? keys.length : -1;
        return (
          <div key={r} style={{ position: "absolute", left: 0, top: 0, opacity: on ? 1 : 0.42 }}>
            {keys.map((v, k) => {
              const kind = on && st.kinds[k] ? st.kinds[k] : "plain";
              return <Box key={k} x={lX(k)} y={by} v={v} kind={kind} />;
            })}
            {extraX >= 0 && <Box x={lX(extraX)} y={by} v={st.extra} kind="key" />}
            {extraX >= 0 && <Tag x={lX(extraX) + 4} y={by + 46} color={C.key}>x</Tag>}
            {on && st.out !== undefined && <Box x={lX(keys.length)} y={by} v={st.out} kind="out" />}
            {hasX && <Frame x={lX(st.xIdx)} y={by} color={C.key} />}
            {hasX && <Tag x={lX(st.xIdx) + 4} y={by + 46} color={C.key}>x</Tag>}
            {on && st.yIdx >= 0 && st.yIdx < keys.length && <Frame x={lX(st.yIdx)} y={by} color={C.ptr} />}
            {on && st.yIdx >= 0 && st.yIdx < keys.length && <Tag x={lX(st.yIdx) + 4} y={by + 46} color={C.ptr}>y</Tag>}
            {on && keys.length === 0 && <Tag x={lX(0) + 6} y={by + 12} color="var(--muted)">NIL</Tag>}
            {on && st.head >= 0 && st.head < keys.length && <Tag x={lX(st.head)} y={by - 22} color={C.ptr}>head</Tag>}
            <Arrows w={LF.W} h={LF.RY0 + 6 * LF.RH} id={"li-arr-" + r} items={items} />
          </div>
        );
      })}
    </>
  );
}

// Innsetting: L får 7, 4 og 9 først. Så settes 16 inn etter 4 med LIST-INSERT.
function listInsRun() {
  const out = [];
  let cur = [];
  const rows = [[]];
  const snap = o => {
    const s = {
      rows: rows.map(r => r.slice()), row: rows.length - 1, kinds: {}, xIdx: -1, yIdx: -1, head: cur.length ? 0 : -1,
      prevSkip: false, bridges: [], out: undefined, extra: undefined, xv: null, line: null, eq: "", txt: "", cond: null, nxt: null, ...o
    };
    const actRow = s.rows[s.row];
    const headKey = s.head >= 0 && s.head < actRow.length ? actRow[s.head] : "NIL";
    const xKey = s.xv !== null ? s.xv : (s.xIdx >= 0 && s.xIdx < actRow.length ? actRow[s.xIdx] : null);
    s.vars = [["L.head", headKey, C.ptr], ["x", xKey, C.key], ["y", s.yv === undefined ? null : s.yv, C.ptr]];
    s.counters = [["Noder", cur.length + (s.extra !== undefined ? 1 : 0)], ["Pekere endret", s.ptrs || 0]];
    out.push(s);
  };
  const prepend = x => {
    const old = cur.slice();
    cur = [x, ...old];
    rows.push(cur.slice());
    snap({ line: "LP1", kinds: { 0: "key" }, head: old.length ? 1 : -1, prevSkip: true, xv: x, eq: "x.next = L.head",
      txt: old.length ? `[[vkey:x]] = ${x} peker på den gamle første noden, ${old[0]}.` : `[[vkey:x]] = ${x}. Listen er tom, så x.next er NIL.` });
    snap({ line: "LP2", kinds: { 0: "key" }, head: old.length ? 1 : -1, prevSkip: true, xv: x, eq: "x.prev = NIL", txt: `${x} er første node, så den har ingen forgjenger.` });
    snap({ line: "LP3", kinds: { 0: "key" }, head: old.length ? 1 : -1, prevSkip: true, xv: x, eq: "if L.head ≠ NIL", cond: old.length ? "Ja" : "Nei",
      nxt: old.length ? [{ n: "LP4", c: "ja", tag: "sant → oppdater gammel første" }] : [{ n: "LP5", c: "nei", tag: "usant → L.head = x" }],
      txt: old.length ? `Listen har en gammel første node, ${old[0]}.` : "Det finnes ingen gammel første node å oppdatere." });
    if (old.length) snap({ line: "LP4", kinds: { 0: "key" }, head: 1, prevSkip: false, xv: x, eq: "L.head.prev = x", txt: `Den gamle første noden, ${old[0]}, får ${x} som forgjenger.` });
    snap({ line: "LP5", kinds: { 0: "key" }, head: 0, prevSkip: false, xv: x, eq: "L.head = x", txt: `L.head peker nå på ${x}, som er den nye første noden.` });
  };
  // x er ikke i listen ennå. Den står til høyre, og pilene viser pekerne som settes.
  const insertAfter = (y, x) => {
    const p = cur.indexOf(y);
    const n = cur.length;
    const nextKey = p + 1 < n ? cur[p + 1] : null;
    const base = { head: 0, xIdx: -1, yIdx: p, extra: x, xv: x, yv: y, kinds: {} };
    snap({ ...base, line: "LI1", bridges: nextKey !== null ? [{ from: n, to: p + 1, dir: "down" }] : [],
      eq: "x.next = y.next", txt: nextKey !== null ? `${x}.next får ${nextKey}, som var etter ${y}. Pekeren er ny, og ${y} endres ikke ennå.` : `${x}.next får NIL, fordi ${y} er siste node.` });
    snap({ ...base, line: "LI2", bridges: [{ from: n, to: p, dir: "up" }], ptrs: 1,
      eq: "x.prev = y", txt: `${x} peker bakover på ${y}.` });
    snap({ ...base, line: "LI3", cond: nextKey !== null ? "Ja" : "Nei", ptrs: 2,
      nxt: nextKey !== null ? [{ n: "LI4", c: "ja", tag: "sant → oppdater etterfølger" }] : [{ n: "LI5", c: "nei", tag: "usant → y.next = x" }],
      eq: "if y.next ≠ NIL", txt: nextKey !== null ? `${y} har en etterfølger, ${nextKey}.` : `${y} er siste node. Det finnes ingen etterfølger å oppdatere.` });
    if (nextKey !== null) snap({ ...base, line: "LI4", bridges: [{ from: p + 1, to: n, dir: "up" }], ptrs: 3,
      eq: "y.next.prev = x", txt: `${nextKey} får ${x} som forgjenger.` });
    cur = [...cur.slice(0, p + 1), x, ...cur.slice(p + 1)];
    rows.push(cur.slice());
    snap({ line: "LI5", head: 0, kinds: { [p + 1]: "key" }, yIdx: p, yv: `${y}`, xIdx: p + 1, xv: x, ptrs: 4,
      eq: `${y}.next = ${x}`, txt: `${y} peker nå på ${x}, og ${x} er mellom ${y} og ${nextKey !== null ? nextKey : "NIL"}. Fire pekere er endret.` });
  };
  snap({ line: null, head: -1, eq: "L.head = NIL", txt: "Listen er tom. NIL betyr at det ikke finnes noen node." });
  prepend(7); prepend(4); prepend(9);
  insertAfter(4, 16);
  return out;
}
export const LI_INS_STEPS_V = listInsRun();
export function SimListInsV() {
  const maxRows = Math.max(...LI_INS_STEPS_V.map(s => s.rows.length));
  return <DsPlayer uid="liste-ins" title="Dobbeltlenket liste: LIST-PREPEND og LIST-INSERT" steps={LI_INS_STEPS_V} code={LI_INS_CODE_V} figW={LF.W} figH={LF.RY0 + maxRows * LF.RH + 10} minExpl={110}
    figure={st => <ListFig st={st} />} />;
}

// Søk og sletting: start med listen fra innsettingen. Vi søker etter 16, og sletter noden vi fant.
function listSdRun() {
  const out = [];
  let cur = [9, 4, 16, 7];
  let cmp = 0;
  const rows = [cur.slice()];
  const snap = o => {
    const s = {
      rows: rows.map(r => r.slice()), row: rows.length - 1, kinds: {}, xIdx: -1, yIdx: -1, head: cur.length ? 0 : -1,
      prevSkip: false, bridges: [], out: undefined, extra: undefined, xv: null, kv: null, line: null, eq: "", txt: "", cond: null, nxt: null, ...o
    };
    const actRow = s.rows[s.row];
    const xKey = s.xv !== null ? s.xv : (s.xIdx >= 0 && s.xIdx < actRow.length ? actRow[s.xIdx] : null);
    const headKey = s.head >= 0 && s.head < actRow.length ? actRow[s.head] : "NIL";
    s.vars = [["L.head", headKey, C.ptr], ["x", xKey, C.key], ["k", s.kv, C.k]];
    s.counters = [["Noder", actRow.length], ["Sammenligninger", cmp]];
    out.push(s);
  };
  const search = k => {
    snap({ line: "LS1", kv: k, head: 0, xIdx: 0, eq: "x = L.head", txt: `Vi leter etter ${k}. Vi starter på den første noden, ${cur[0]}.` });
    for (let p = 0; p < cur.length; p++) {
      const key = cur[p];
      cmp++;
      const cont = key !== k;
      snap({ line: "LS2", kv: k, head: 0, xIdx: p, kinds: { [p]: cont ? "cmp" : "key" }, cond: cont ? "Ja" : "Nei",
        nxt: cont ? [{ n: "LS3", c: "ja", tag: "sant → gå til neste" }] : [{ n: "LS4", c: "nei", tag: "usant → return x" }],
        eq: "while x ≠ NIL and x.key ≠ k", txt: cont ? `${key} er ikke ${k}. Vi går videre til neste node.` : `${key} er ${k}. Vi har funnet nøkkelen.` });
      if (!cont) {
        snap({ line: "LS4", kv: k, head: 0, xIdx: p, kinds: { [p]: "key" }, eq: "return x", txt: `Vi returnerer noden ${key}. Det tok ${p + 1} sammenligninger. Nå har vi en peker til x.` });
        return p;
      }
      snap({ line: "LS3", kv: k, head: 0, xIdx: p + 1 < cur.length ? p + 1 : -1, eq: "x = x.next", txt: "Pekeren følger neste-pekeren til neste node." });
    }
    snap({ line: "LS4", kv: k, head: 0, xIdx: -1, eq: "return NIL", txt: "Vi er forbi slutten av listen, og fant ikke nøkkelen." });
    return -1;
  };
  const del = p => {
    const x = cur[p];
    const prev = p > 0 ? cur[p - 1] : null;
    const next = p < cur.length - 1 ? cur[p + 1] : null;
    snap({ line: "LD1", kv: x, head: 0, xIdx: p, kinds: { [p]: "out" }, cond: prev !== null ? "Ja" : "Nei",
      nxt: prev !== null ? [{ n: "LD2", c: "ja", tag: "sant → forbi x" }] : [{ n: "LD3", c: "nei", tag: "usant → head forbi x" }],
      eq: "if x.prev ≠ NIL", txt: prev !== null ? `Vi har x, og ${x} har en forgjenger, ${prev}. Vi trenger ingen søk for å finne den.` : `${x} er først i listen.` });
    if (prev !== null) {
      snap({ line: "LD2", kv: x, head: 0, xIdx: p, kinds: { [p]: "out" }, bridges: next !== null ? [{ from: p - 1, to: p + 1, dir: "up" }] : [],
        eq: "x.prev.next = x.next", txt: next !== null ? `${prev} peker forbi ${x}, direkte til ${next}.` : `${prev} peker ikke lenger på ${x}.` });
    } else {
      snap({ line: "LD3", kv: x, head: 0, xIdx: p, kinds: { [p]: "out" }, eq: "L.head = x.next", txt: `Head flyttes forbi ${x}, til ${next !== null ? next : "NIL"}.` });
    }
    snap({ line: "LD4", kv: x, head: 0, xIdx: p, kinds: { [p]: "out" }, bridges: prev !== null && next !== null ? [{ from: p - 1, to: p + 1, dir: "up" }] : [], cond: next !== null ? "Ja" : "Nei",
      nxt: next !== null ? [{ n: "LD5", c: "ja", tag: "sant → tilbake til forgjenger" }] : [], eq: "if x.next ≠ NIL", txt: next !== null ? `${x} har en etterfølger, ${next}.` : `${x} er siste node, så det finnes ingen etterfølger.` });
    if (next !== null) {
      snap({ line: "LD5", kv: x, head: 0, xIdx: p, kinds: { [p]: "out" }, bridges: [...(prev !== null ? [{ from: p - 1, to: p + 1, dir: "up" }] : []), { from: p + 1, to: p - 1, dir: "down" }],
        eq: "x.next.prev = x.prev", txt: `${next} peker tilbake på ${prev !== null ? prev : "NIL"}. ${x} er ute av listen.` });
    }
    cur = cur.filter((_, i) => i !== p);
    rows.push(cur.slice());
    snap({ line: "LD5", kv: x, head: cur.length ? 0 : -1, out: x, eq: `${x} er fjernet`, txt: `Ingen noder peker på ${x} lenger. Det er bare pekerne som er endret.` });
  };
  snap({ line: null, head: 0, eq: "L = ⟨9, 4, 16, 7⟩", txt: "Listen fra forrige simulering. Vi søker etter 16 og sletter noden vi fant." });
  const p = search(16);
  if (p >= 0) del(p);
  return out;
}
export const LI_SD_STEPS_V = listSdRun();
export function SimListV() {
  const maxRows = Math.max(...LI_SD_STEPS_V.map(s => s.rows.length));
  return <DsPlayer uid="liste" title="Dobbeltlenket liste: LIST-SEARCH og LIST-DELETE" steps={LI_SD_STEPS_V} code={LI_SD_CODE_V} figW={LF.W} figH={LF.RY0 + maxRows * LF.RH + 10} minExpl={110}
    figure={st => <ListFig st={st} />} />;
}

// ---------- 4. Hashtabell med kjeding (lysark 233–235) ----------
export const HA_CODE_V = [
  { hdr: true, t: "CHAINED-HASH-SEARCH(T, k)" },
  { n: "S1", t: "return LIST-SEARCH(T[h(k)], k)" },
  { hdr: true, t: "CHAINED-HASH-INSERT(T, x)" },
  { n: "I1", t: "LIST-PREPEND(T[h(x.key)], x)" },
  { hdr: true, t: "CHAINED-HASH-DELETE(T, x)" },
  { t: "LIST-DELETE(T[h(x.key)], x)" }
];
const HM = 5;
const HF = { CX: 66, PX: 60, RY0: 24, RH: 60, W: 300 };
const hBy = b => HF.RY0 + b * HF.RH;

function HashFig({ st }) {
  const H = HF.RY0 + HM * HF.RH;
  const items = [];
  for (let b = 0; b < HM; b++) {
    const y = hBy(b) + 20;
    const ch = st.chains[b];
    if (ch.length) items.push({ d: `M 44 ${y} L ${HF.CX - 3} ${y}` });
    for (let p = 0; p < ch.length - 1; p++) items.push({ d: `M ${HF.CX + p * HF.PX + BOX + 1} ${y} L ${HF.CX + (p + 1) * HF.PX - 3} ${y}` });
  }
  return (
    <>
      {Array.from({ length: HM }, (_, b) => {
        const y = hBy(b);
        const ch = st.chains[b];
        return (
          <React.Fragment key={b}>
            <Box x={0} y={y} v={b} kind="idx" />
            {st.act === b && <Frame x={0} y={y} color={C.ptr} />}
            {ch.map((v, p) => {
              const mk = st.mark && st.mark.b === b && st.mark.p === p ? st.mark.kind : "plain";
              return <Box key={p} x={HF.CX + p * HF.PX} y={y} v={v} kind={mk} />;
            })}
            {st.frame && st.frame.b === b && <Frame x={HF.CX + st.frame.p * HF.PX} y={y} color={C.key} />}
            {st.frame && st.frame.b === b && <Tag x={HF.CX + st.frame.p * HF.PX + 14} y={y - 16} color={C.key}>x</Tag>}
          </React.Fragment>
        );
      })}
      <Arrows w={HF.W} h={H} id="ha-arr" items={items} />
    </>
  );
}

function hashRun() {
  const out = [];
  const chains = [[], [], [], [], []];
  let cmp = 0, coll = 0;
  const snap = o => {
    const s = { chains: chains.map(c => c.slice()), act: null, mark: null, frame: null, kv: null, hb: null, xv: null, line: null, eq: "", txt: "", cond: null, nxt: null, ...o };
    s.vars = [["k", s.kv, C.k], ["h(k)", s.hb, C.ptr], ["x", s.xv, C.key]];
    s.counters = [["Nøkler", chains.reduce((a, c) => a + c.length, 0)], ["Kollisjoner", coll], ["Sammenligninger", cmp]];
    out.push(s);
  };
  const ins = k => {
    const b = k % HM;
    const had = chains[b].length > 0;
    snap({ line: "I1", kv: k, hb: b, act: b, xv: k, eq: `h(k) = k mod ${HM} = [[vptr:${b}]]`,
      txt: `${k} mod ${HM} = ${b}, så ${k} hører til bøtte ${b}.` + (had ? ` Bøtte ${b} har allerede ${chains[b][0]}, så dette er en kollisjon.` : "") });
    if (had) coll += 1;
    chains[b].unshift(k);
    snap({ line: "I1", kv: k, hb: b, act: b, xv: k, mark: { b, p: 0, kind: "key" }, eq: `LIST-PREPEND(T[${b}], x)`, txt: `[[sqkey:${k}]] settes først i kjeden. De eldre nodene flyttes ett hakk ned.` });
    snap({ line: "I1", kv: null, hb: b, act: b, eq: "Ferdig", txt: `${k} er lagt inn i bøtte ${b}.` });
  };
  const search = k => {
    const b = k % HM;
    const ch = chains[b];
    snap({ line: "S1", kv: k, hb: b, act: b, eq: `LIST-SEARCH(T[${b}], ${k})`, txt: `Vi går til bøtte ${b} og søker i kjeden der.` });
    for (let p = 0; p < ch.length; p++) {
      cmp++;
      const cont = ch[p] !== k;
      snap({ line: "S1", kv: k, hb: b, act: b, frame: { b, p }, mark: { b, p, kind: cont ? "cmp" : "key" }, cond: cont ? "Ja" : "Nei",
        nxt: [], eq: "x.key ≠ k?",
        txt: cont ? `${ch[p]} er ikke ${k}. Vi går videre i kjeden.` : `${ch[p]} er ${k}. Vi har funnet nøkkelen.` });
      if (!cont) return;
    }
    snap({ line: "S1", kv: k, hb: b, act: b, eq: "return NIL", txt: `${k} finnes ikke i kjeden.` });
  };
  snap({ line: null, eq: `Hashtabell med ${HM} bøtter`, txt: `Hver bøtte T[i] peker på en kjede. h(k) = k mod ${HM} velger bøtte.` });
  [12, 22, 3, 9].forEach(ins);
  search(12);
  return out;
}
export const HA_STEPS_V = hashRun();
export function SimHashV() {
  return <DsPlayer uid="hash" title={`Hashtabell med kjeding: m = ${HM}, h(k) = k mod ${HM}`} steps={HA_STEPS_V} code={HA_CODE_V} figW={HF.W} figH={HF.RY0 + HM * HF.RH} minExpl={110}
    figure={st => <HashFig st={st} />} />;
}

// ---------- Direkte adressering (lysark 113–117): statisk figur ----------
// Nøkkelen er indeksen. Nøklene 2, 3, 5 og 8 er satt inn, og de andre plassene er tomme.
export function DirectFig() {
  const used = { 2: 2, 3: 3, 5: 5, 8: 8 };
  return (
    <div className="viz-wrap" aria-label="Direkte adressering: T[k] er plass k">
      <div className="small"><b>Tabell T med én plass per mulig nøkkel 0–9</b></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {Array.from({ length: 10 }, (_, k) => (
          <div key={k} style={{ textAlign: "center", width: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{k}</div>
            <div style={{ width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 18,
              border: used[k] !== undefined ? "2px solid var(--fg)" : "2px dashed var(--muted)", background: used[k] !== undefined ? "var(--surface)" : "transparent", color: "var(--fg)" }}>{used[k] !== undefined ? used[k] : ""}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- 5. Tabelldobling (lysark 273–282) ----------
export const DY_CODE_V = [
  { hdr: true, t: "TABLE-INSERT(T, x)" },
  { n: "TI1", ln: 1, t: "if T.size == 0" },
  { n: "TI2", ln: 2, t: "  alloc T.table[1 : 1]" },
  { n: "TI3", ln: 3, t: "  T.size = 1" },
  { n: "TI4", ln: 4, t: "if T.num == T.size" },
  { n: "TI5", ln: 5, t: "  alloc A[1 : 2 · T.size]" },
  { n: "TI6", ln: 6, t: "  copy T.table into A" },
  { n: "TI7", ln: 7, t: "  free T.table" },
  { n: "TI8", ln: 8, t: "  T.table = A" },
  { n: "TI9", ln: 9, t: "  T.size = 2 · T.size" },
  { n: "TI10", ln: 10, t: "insert x into T.table" },
  { n: "TI11", ln: 11, t: "T.num = T.num + 1" }
];
// Seks elementer per linje, så figuren får plass på 375 px uten vannrett rulling.
const DF = { CX: 56, PX: 44, PER: 6, AY: 0, BY: 150, W: 322, H: 290 };
const dX = i => DF.CX + (i % DF.PER) * DF.PX;
const dY = (base, i) => base + Math.floor(i / DF.PER) * DF.PX;

function DynFig({ st }) {
  const items = [];
  if (st.copyArrows && st.A && st.B) {
    st.B.forEach((_, i) => {
      if (i < st.A.length && st.A[i] !== null) items.push({ d: `M ${dX(i) + 20} ${dY(DF.AY, i) + 42} L ${dX(i) + 20} ${dY(DF.BY, i) - 5}` });
    });
  }
  return (
    <>
      {st.A && <Tag x={0} y={DF.AY + 12} color={C.ptr}>T.table</Tag>}
      {st.A && st.A.map((v, i) => <Box key={"a" + i} x={dX(i)} y={dY(DF.AY, i)} v={v} kind={st.Akind[i] || (v === null ? "empty" : "plain")} />)}
      {st.B && <Tag x={0} y={DF.BY + 12} color={C.A}>A</Tag>}
      {st.B && st.B.map((v, i) => <Box key={"b" + i} x={dX(i)} y={dY(DF.BY, i)} v={v} kind={st.Bkind[i] || (v === null ? "empty" : "plain")} />)}
      <Arrows w={DF.W} h={DF.H} id="dy-arr" items={items} />
    </>
  );
}

function dynRun() {
  const out = [];
  let size = 0, num = 0, copies = 0, A = null, B = null, ops = 0, curCost = 0;
  const snap = o => {
    const s = { A: A ? A.slice() : null, B: B ? B.slice() : null, Akind: {}, Bkind: {}, copyArrows: false, xv: null, line: null, eq: "", txt: "", cond: null, nxt: null, ...o };
    s.vars = [["T.size", size, C.m], ["T.num", num, C.m], ["x", s.xv, C.key]];
    s.counters = [["Kostnad denne innsettingen", curCost], ["Kopieringer totalt", copies]];
    out.push(s);
  };
  const insert = x => {
    ops++;
    curCost = 1;
    snap({ line: "TI1", xv: x, cond: size === 0 ? "Ja" : "Nei",
      nxt: size === 0 ? [{ n: "TI2", c: "ja", tag: "sant → lag tabell med 1 plass" }] : [{ n: "TI4", c: "nei", tag: "usant → sjekk om full" }],
      eq: "if T.size == 0", txt: size === 0 ? "Tabellen har ingen plass ennå." : "Tabellen har allerede plass." });
    if (size === 0) {
      A = [null];
      snap({ line: "TI2", xv: x, eq: "alloc T.table[1 : 1]", txt: "Vi lager en tabell med én plass." });
      size = 1;
      snap({ line: "TI3", xv: x, eq: "T.size = 1", txt: "Størrelsen er nå 1." });
    }
    const full = num === size;
    snap({ line: "TI4", xv: x, cond: full ? "Ja" : "Nei",
      nxt: full ? [{ n: "TI5", c: "ja", tag: "sant → ny tabell dobbelt så stor" }] : [{ n: "TI10", c: "nei", tag: "usant → sett inn x" }],
      eq: "if T.num == T.size", txt: full ? `Tabellen er full: ${num} av ${size} plasser er brukt.` : `Det er ledig plass: ${num} av ${size} plasser er brukt.` });
    if (full) {
      const ns = 2 * size;
      B = Array(ns).fill(null);
      snap({ line: "TI5", xv: x, eq: "alloc A[1 : 2 · T.size]", txt: `Ny tabell med ${ns} plasser. Den gamle står fortsatt.` });
      const bk = {};
      for (let i = 0; i < num; i++) { B[i] = A[i]; bk[i] = "out"; }
      copies += num;
      curCost += num;
      snap({ line: "TI6", xv: x, eq: "copy T.table into A", txt: `${num} ${num === 1 ? "element kopieres" : "elementer kopieres"}. Dette er den dyre delen.`, Bkind: bk, copyArrows: true });
      A = null;
      snap({ line: "TI7", xv: x, eq: "free T.table", txt: "Den gamle tabellen er ikke i bruk lenger.", Bkind: bk });
      A = B.slice(); B = null;
      snap({ line: "TI8", xv: x, eq: "T.table = A", txt: "T.table peker nå på den nye, større tabellen." });
      size = ns;
      snap({ line: "TI9", xv: x, eq: `T.size = 2 · T.size = ${size}`, txt: `Størrelsen er nå ${size}.` });
    }
    A[num] = x;
    snap({ line: "TI10", xv: x, Akind: { [num]: "key" }, eq: "insert x into T.table", txt: `[[sqkey:${x}]] settes inn på plass ${num + 1}.` });
    num += 1;
    snap({ line: "TI11", xv: x, eq: "T.num = T.num + 1", txt: `Det er nå ${num} ${num === 1 ? "element" : "elementer"} i tabellen.` });
  };
  snap({ line: null, eq: "T.size = 0, T.num = 0", txt: "Vi setter inn ett element om gangen. Når tabellen er full, lages en dobbel så stor." });
  [10, 20, 30, 40, 50, 60, 70, 80, 90].forEach(insert);
  return out;
}
export const DY_STEPS_V = dynRun();
export function SimDynV() {
  return <DsPlayer uid="dobling" title="Tabelldobling: 9 innsettinger" steps={DY_STEPS_V} code={DY_CODE_V} figW={DF.W} figH={DF.H} minExpl={110}
    figure={st => <DynFig st={st} />} />;
}
