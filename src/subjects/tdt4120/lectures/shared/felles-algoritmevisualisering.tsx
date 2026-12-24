// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import type { LegendItem } from "./felles-typer";

// ---------- Gjenbrukbar algoritmevisualisering ----------
// En generator (for eksempel insertionSteps) returnerer en liste med steg.
// Hvert steg beskriver tilstanden: slots (elementer per plass, null = ledig plass),
// lift (element som er løftet ut), sorted (antall sorterte plasser fra venstre),
// roles (rolle per element), ptr (i og j), arcs (piler), banner, vars, cond, what, why, simple, cmp (sammenligninger A[i] > key), wt (while-tester) og mov.

export const VZ_P = 88;   // avstand mellom plasser
export const VZ_S = 72;   // størrelse på et element
export const VZ_TOP = 84; // y-posisjon for arrayen

export const fmtList = (a: readonly unknown[]) => "[" + a.join(", ") + "]";

// Fargeforklaringer: vises bare for det som faktisk brukes i den aktuelle algoritmen
export const LEG_MAX: LegendItem[] = [["var(--green)", "Største hittil (m)"], ["var(--amber)", "Undersøkes nå"], ["var(--blue)", "Allerede undersøkt"], ["var(--muted)", "Ikke undersøkt ennå"], ["var(--purple)", "i"]];

export function VizLegend({ items }: { items: readonly LegendItem[] }) {
  return (
    <div className="legend" aria-label="Forklaring til fargene">
      {items.map((it, k) => (
        <span key={k}><i style={{ background: it[0] }} />{it[1]}</span>
      ))}
    </div>
  );
}

// Rollene styrer fargen (r-sorted, r-key og så videre). Nøkkelen er id-en til elementet.
type Roles = Record<number, string>;
type Pointers = { i: number | null; j: number | null };
type Lift = { id: number; x: number; up: boolean };
type StageState = {
  slots: (number | null)[];
  lift: Lift | null;
  sorted: number;
  roles?: Roles;
  ptr?: Pointers;
  arcs?: { from: number; to: number; color: string; label?: string }[];
  vals: React.ReactNode[];
};
export function VizStage({ st, n, cards, top, lifts }: { st: StageState; n: number; cards?: boolean; top: number; lifts?: boolean }) {
  const TOP = top;
  const W = Math.max(n, 1) * VZ_P;
  const H = TOP + VZ_S + 64;
  const pos: Record<number, { x: number; y: number }> = {};
  st.slots.forEach((id, s) => { if (id !== null) pos[id] = { x: s, y: TOP }; });
  if (st.lift) pos[st.lift.id] = { x: st.lift.x, y: st.lift.up ? 6 : TOP };
  const ids = Object.keys(pos).map(Number);
  const roleOf = (id: number) => (st.roles && st.roles[id]) ? st.roles[id] : (pos[id].x < st.sorted ? "sorted" : "unsorted");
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
      {st.ptr && st.ptr.j !== null && st.ptr.j >= 1 && (
        <div className="ptr p-j" style={{ left: (st.ptr.j - 1) * VZ_P + off - 8, top: TOP + VZ_S + 30, width: VZ_S + 16 }}>▲ j</div>
      )}
      {st.ptr && st.ptr.i !== null && st.ptr.i >= 1 && (
        <div className="ptr p-i" style={{ left: (st.ptr.i - 1) * VZ_P + off - 8, top: TOP + VZ_S + 50, width: VZ_S + 16 }}>▲ i</div>
      )}
    </div>
  );
}

// Generisk spiller. Layout: venstre side = animasjon, høyre side = pseudokode og variabler,
// under = forklaring og kontroller. Alt er synlig samtidig på bred skjerm.
export function FitScale({ children, minScale = 0.7 }: { children: React.ReactNode; minScale?: number }) {
  const outer = React.useRef<HTMLDivElement>(null);
  const inner = React.useRef<HTMLDivElement>(null);
  const [fit, setFit] = React.useState<{ s: number; h: number | null; scroll: boolean }>({ s: 1, h: null, scroll: false });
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

export function StaticArr({ values, sortedTo, ptr, roles, caption }: {
  values: React.ReactNode[];
  sortedTo?: number;
  ptr?: Pointers;
  roles?: Roles;
  caption?: React.ReactNode;
}) {
  const st = { slots: values.map((_, k) => k), lift: null, sorted: sortedTo || 0, roles: roles || {}, ptr: ptr || { i: null, j: null }, arcs: [], vals: values, banner: null };
  return (
    <figure style={{ margin: "8px 0", overflowX: "auto" }}>
      <FitScale><VizStage st={st} n={values.length} top={40} lifts={true} /></FitScale>
      {caption && <figcaption className="small muted">{caption}</figcaption>}
    </figure>
  );
}
