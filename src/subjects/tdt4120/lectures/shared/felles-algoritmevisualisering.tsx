// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import type { LegendItem, VarItem } from "./felles-typer";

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
export const LEG_INS: LegendItem[] = [["var(--green)", "Sortert"], ["var(--muted)", "Usortert"], ["var(--orange)", "key"], ["var(--amber)", "Sammenlignes"], ["var(--pink)", "Flyttes"], ["var(--purple)", "i"], ["var(--blue)", "j"], ["var(--muted)", "Ledig plass"]];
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

// ---------- Generator: Insertion-Sort ----------
// Pseudokoden følger forelesningsslidene (forelesning 1): i er den ytre løkken, j er den indre.
type InsertionStep = StageState & {
  roles: Roles;
  ptr: Pointers;
  vals: number[];
  banner: string | null;
  vars: VarItem[];
  line: number | null;
  cond: string;
  what: string;
  why: string;
  simple: string;
  cmp: number;
  wt: number;
  mov: number;
};
export function insertionSteps(values: number[]): InsertionStep[] {
  const n = values.length;
  const vals = values.slice();
  const slots: (number | null)[] = values.map((_, k) => k); // id = opprinnelig plass, verdi = vals[id]
  let lift: Lift | null = null, sorted = 1, cmp = 0, wt = 0, mov = 0;
  const steps: InsertionStep[] = [];
  const V = (id: number) => vals[id];
  const snap = (o: Partial<InsertionStep>) => {
    steps.push(Object.assign({
      slots: slots.slice(), lift: lift ? Object.assign({}, lift) : null, sorted, roles: {},
      ptr: { i: null, j: null }, arcs: [], banner: null, vars: [], line: null, cond: "",
      what: "", why: "", simple: "", cmp, wt, mov, vals
    }, o));
  };
  // Variabler i riktig rekkefølge: j, key, i
  const vv = (j: number | null, keyId: number | null, i: number | null): VarItem[] => [["j", j, "v-j"], ["key", keyId === null ? null : V(keyId), "v-key"], ["i", i, "v-i"]];
  snap({
    what: `Vi starter med tallene ${vals.map(v => `{{unsorted:${v}}}`).join(" ")}. Det første tallet {{sorted:${V(0)}}} regner vi som sortert, fordi ett tall alltid er sortert.`,
    simple: `Du har en bunke med kort. Det første kortet, {{sorted:${V(0)}}}, legger du på bordet. Det regner vi som sortert.`,
    why: "Nå skal vi ta de andre tallene ett om gangen og sette dem inn på riktig plass blant de sorterte.",
    vars: vv(null, null, null)
  });
  for (let j = 2; j <= n; j++) {
    const jj = j - 1;
    sorted = j - 1;
    const k0 = slots[jj] as number; // plassen er bare ledig (null) mens et element er løftet ut
    snap({
      line: 1, ptr: { j, i: null }, roles: { [k0]: "unsorted" }, vars: vv(j, null, null),
      what: `For-løkken: [[blue:j]] = {{j:${j}}}. Nå skal vi sette inn {{unsorted:${V(k0)}}} på plass ${j}.`,
      simple: `Ta neste kort fra bunken: {{unsorted:${V(k0)}}}.`,
      why: `For-løkken går gjennom plassene 2 til ${n}. Tallene til venstre for [[blue:j]] er allerede sortert.`
    });
    const key = slots[jj] as number;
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
      what: `[[purple:i]] = [[blue:j]] − 1 = {{i:${i}}}. [[purple:i]] peker på {{sorted:${V(slots[i - 1] as number)}}}, det siste tallet i den sorterte delen.`,
      simple: `Sammenlign med kortet helt til høyre i hånden, {{sorted:${V(slots[i - 1] as number)}}}.`,
      why: "Vi sammenligner med de sorterte tallene fra høyre mot venstre, til vi finner riktig plass."
    });
    for (;;) {
      wt++; // hver gjennomgang evaluerer while-testen i linje 4 én gang
      if (i > 0) {
        const aid = slots[i - 1] as number;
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
