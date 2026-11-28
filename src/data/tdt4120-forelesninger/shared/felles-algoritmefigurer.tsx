// Migrert fra TDT4120-artifacten (14-felles-algoritmefigurer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { AlgoPlayer } from "./felles-simuleringer-clrs";
import { VB } from "./felles-komponenter";

// ---------- Algoritmefigurer: bevegelige elementer, piler, klammer og fast fargekoding ----------
// Brukes i forelesning 1–3 og i algoritmebanken. Hvert element har en stabil id,
// så det glir fra plass til plass når posisjonen endres (CSS-overganger).
// Fargene betyr det samme i alle algoritmene:
export const CL = {
  blu: "#2563eb",  // deling: piler og bokser som ikke er flettet ennå (læreboka)
  grn: "#16a34a",  // fletting: piler opp til det flettede segmentet

  cur: "#f59e0b",  // aktivt område / området som sorteres
  ptr: "#a855f7",  // peker: i, q, head, midten
  cmp: "#0891b2",  // element vi sammenligner nå (turkis, ikke samme farge som variabelen i)
  mval: "#ca8a04", // m: største tallet så langt
  mov: "#ec4899",  // høyre side / flyttes / større enn
  piv: "#f97316",  // pivot / nøkkel (key) / x
  ok:  "#22c55e",  // ferdig, sortert, funnet
  out: "#14b8a6",  // skrevet nå, på vei til endelig plass
  idle:"#94a3b8",  // ikke aktiv
  bad: "#ef4444"   // fjernes / feil
};
export const LEG_STD = [[CL.cur, "Aktivt område"], [CL.cmp, "Venstre"], [CL.mov, "Høyre / flyttes"], [CL.out, "Skrevet nå"], [CL.ok, "Ferdig"]];

export const colX = (k, n) => (k + 0.5) / n * 100;           // prosent av bredden: senter i kolonne k (0-basert)
export const spanX = (p, r, n) => ({ a: (p - 1) / n * 100 + 0.6, b: r / n * 100 - 0.6 }); // klamme over kolonne p…r (1-basert)

// Spiller med tilstand: start, forrige, spill av, neste, til slutt.
export function useSteps(total) {
  const [i, setI] = React.useState(0);
  const [play, setPlay] = React.useState(false);
  const [speed, setSpeed] = React.useState(1300);
  React.useEffect(() => {
    if (!play) return;
    if (i >= total - 1) { setPlay(false); return; }
    const t = setTimeout(() => setI(x => x + 1), speed);
    return () => clearTimeout(t);
  }, [play, i, total, speed]);
  return {
    i, total, play, setPlay, speed, setSpeed, go: setI,
    next: () => setI(x => Math.min(total - 1, x + 1)),
    prev: () => setI(x => Math.max(0, x - 1)),
    reset: () => { setPlay(false); setI(0); },
    end: () => { setPlay(false); setI(total - 1); }
  };
}

// Tegneflate: elementer (absolutt posisjonert, i px), piler, klammer og rader.
export function AlgoBoard({ h, items, arrows, brackets, rows, rings, minW, groups }) {
  const ref = React.useRef(null);
  const [W, setW] = React.useState(600);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const upd = () => setW(Math.max(260, Math.round(el.clientWidth)));
    upd();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const X = p => (7 + p * 0.86) * W / 100;   // margen i hver side, så ytterste elementer ikke klippes   // 4 % margen i hver side, så ytterste elementer ikke klippes
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
    <div ref={ref} style={{ position: "relative", width: "100%", minWidth: minW ?? 560, height: h, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface)", overflow: "auto", marginBottom: 10 }}>
      <svg width={W} height={h} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
        <defs>
          {Object.values(CL).map(c => (
            <marker key={c} id={"ah" + c.slice(1)} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={c} />
            </marker>
          ))}
        </defs>
        {(rows || []).map((r, k) => <line key={"r" + k} x1="0" x2={W} y1={r.y} y2={r.y} stroke="var(--line)" strokeDasharray="4 6" />)}
        {(groups || []).map((g, k) => (
          <rect key={"g" + k} x={X(g.a) - 33} y={g.y1} width={X(g.b) - X(g.a) + 66} height={g.y2 - g.y1} rx="14" fill="none" stroke={g.c} strokeWidth="3" />
        ))}
        {(brackets || []).map((b, k) => (
          <g key={"b" + k}>
            <path d={`M${X(b.a)},${b.y + 7} L${X(b.a)},${b.y} L${X(b.b)},${b.y} L${X(b.b)},${b.y + 7}`} fill="none" stroke={b.c} strokeWidth="3" />
            <text x={(X(b.a) + X(b.b)) / 2} y={b.y - 6} textAnchor="middle" fontSize="13" fontWeight="800" fill={b.c}>{b.t}</text>
          </g>
        ))}
        {(arrows || []).map((a, k) => {
          const col = a.c || CL.out;
          return (
            <line key={"a" + k} x1={X(a.x1) + (a.dx1 || 0)} y1={a.y1} x2={X(a.x2) + (a.dx2 || 0)} y2={a.y2} stroke={col}
              strokeWidth={a.plain ? 2 : 3} strokeDasharray={a.dash ? "7 5" : undefined}
              markerEnd={a.plain ? undefined : `url(#ah${col.slice(1)})`} />
          );
        })}
      </svg>
      {(rings || []).map((rg, k) => {
        const its = (items || []).filter(it => rg.ids.includes(it.id));
        if (!its.length) return null;
        const sz = its[0].sz || 50;
        const xs = its.map(it => X(it.x)), ys = its.map(it => it.y);
        const l = Math.min(...xs) - sz / 2 - 8, r = Math.max(...xs) + sz / 2 + 8;
        const t = Math.min(...ys) - 8, b = Math.max(...ys) + sz + 8;
        return <div key={"ring" + k} style={{ position: "absolute", left: l, top: t, width: r - l, height: b - t, border: `2px dashed ${rg.c}`, borderRadius: 14, boxSizing: "border-box", pointerEvents: "none", zIndex: 0, transition: "all .6s ease" }} />;
      })}
      {(items || []).map(it => (
        <div key={it.id} style={{ position: "absolute", left: X(it.x), top: it.y, transform: "translateX(-50%)", opacity: it.op == null ? 1 : it.op, transition: "left .7s ease, top .7s ease, opacity .6s ease", zIndex: it.z || 1, textAlign: "center" }}>
          {it.idx !== undefined && <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700, height: 16, lineHeight: "16px" }}>{it.idx}</div>}
          <div style={{ minWidth: it.sz || 50, width: it.wide ? "auto" : (it.sz || 50), padding: it.wide ? "0 6px" : 0, height: it.sz || 50, boxSizing: "border-box", borderRadius: 12, border: `3px ${it.dashed ? "dashed" : "solid"} ${it.c || CL.idle}`, background: it.bg || "var(--surface)", color: it.vc || "var(--fg)", fontWeight: 800, fontSize: it.fs || 19, lineHeight: ((it.sz || 50) - 6) + "px", boxShadow: it.glow ? `0 0 0 5px color-mix(in srgb, ${it.glow} 27%, transparent)` : "none", transition: "border-color .4s, box-shadow .4s, background .4s" }}>{it.v}</div>
          {it.tag && <div style={{ fontSize: 13, fontWeight: 800, color: it.tc || it.c || "var(--fg)", marginTop: 4, whiteSpace: "nowrap" }}>{it.tag}</div>}
        </div>
      ))}
    </div>
    </div>
  );
  
}

// ---------- Rekursjonstre (for rekurrenser i forelesning 3) ----------
// tree: { rows: [{boxes:[{t,c}], cost, cc}], texts: [{what, why}] }
export function SimTree({ tree, title }) {
  const steps = tree.texts.map((t, k) => ({ upto: k + 1, banner: (tree.banners && tree.banners[k]) || ("Steg " + (k + 1)), what: t.what, why: t.why }));
  const rowsN = tree.rows.length;
  return (
    <AlgoPlayer fit title={title} steps={steps}
      intro={tree.intro} start={tree.start} varNotes={tree.varNotes}
      legend={[[CL.cur, "Kall på dette nivået"], [CL.mov, "Bunnen"], [CL.idle, "Ikke nådd ennå"]]}
      render={st => {
        const items = [];
        const edges = [];
        tree.rows.forEach((row, r) => {
          const reached = r < st.upto;
          row.boxes.forEach((b, k) => {
            items.push({ id: "r" + r + "b" + k, v: b.t, x: colX(k, row.boxes.length), y: 14 + r * 60, c: reached ? b.c : CL.idle, op: reached ? 1 : 0.3, fs: 14, tag: k === 0 && reached ? row.cost : null, tc: row.cc || CL.cur });
          });
        });
        return <AlgoBoard h={rowsN * 60 + 60} items={items} arrows={edges} />;
      }} />
  );
}

// ---------- Nøstede løkker: hver celle er én kjøring av m = m + 1 ----------
export const NL_N = 3;
export function nestedRun(n) {
  const out = [];
  const cells = {};
  let m = 0;
  const ROWY = i => 14 + (i - 1) * 46;
  const snap = (o, cur) => {
    const items = [];
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
      const key = i + "," + j;
      const done = cells[key];
      const isCur = cur && cur[0] === i && cur[1] === j;
      items.push({ id: "c" + key, v: done ? done : "", x: colX(j - 1, n), y: ROWY(i), c: isCur ? CL.cur : done ? CL.ok : CL.idle, glow: isCur ? CL.cur : null, op: (cur && cur[0] === i) || done || !cur ? 1 : 0.45, tag: isCur ? "i=" + i + ", j=" + j : null, tc: CL.cur });
    }
    out.push(Object.assign({ items, grid: { cur: cur, done: Object.assign({}, cells), m: m }, arrows: [], brackets: [], vars: [], counters: [], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ line: null, banner: `Nøstede løkker med n = [[pink:${n}]]`, what: "Hver rute i tabellen er én kjøring av linjen m = m + 1. Ruta (i, j) telles når den ytre løkken står på i og den indre på j.", why: "Den indre løkken kjøres på nytt for hver verdi av i, så det blir produkt: n · n." }, null);
  for (let i = 1; i <= n; i++) {
    snap({ line: 1, banner: `Ytre løkke: i = [[blue:${i}]]`, what: `Den indre løkken skal nå kjøre [[pink:${n}]] ganger, fordi j går fra 1 til [[pink:${n}]].`, why: "Hver verdi av i gir én hel rad med ruter." }, [i, 0]);
    for (let j = 1; j <= n; j++) {
      snap({ line: 2, banner: `Indre løkke: j = [[orange:${j}]]`, what: `Vi er på rad [[blue:${i}]], kolonne [[orange:${j}]].`, why: "j går gjennom alle kolonnene, én for hver kjøring." }, [i, j]);
      m++; cells[i + "," + j] = m;
      snap({ line: 3, banner: `m = [[mcol:${m}]]`, what: `Ruta ([[blue:${i}]], [[orange:${j}]]) telles: m øker til [[mcol:${m}]].`, why: "Når alle n² rutene er talt, er m = n²." }, [i, j]);
    }
  }
  snap({ line: null, banner: `Ferdig: m = [[mcol:${m}]] = n²`, what: `Alle [[pink:${n}]] · [[pink:${n}]] rutene er talt. m er [[mcol:${m}]].`, why: "Derfor er kjøretiden Θ(n²) for to nøstede løkker som hver går til n." }, null);
  return out;
}
export const NL_STEPS = nestedRun(NL_N);
// Rutenettet: rader er i, kolonner er j. Hver rute viser m-verdien når den er talt.
export function NestedGrid({ g }) {
  const n = NL_N;
  const cur = g.cur, done = g.done;
  // Indekser er farget tekst uten boks. Aktiv rute er oransje (som et aktivt element i innsettingssimuleringen).
  // Talte ruter er svarte. Ikke talte ruter er stiplede og grå. Ingen grønn farge.
  return (
    <div>
      <table className="tab" style={{ fontSize: 15, margin: "4px 0" }}>
        <thead><tr><th></th>{Array.from({ length: n }, (_, c) => <th key={c} className="c-orange">{c + 1}</th>)}</tr></thead>
        <tbody>{Array.from({ length: n }, (_, r) => {
          const i = r + 1;
          return (
            <tr key={r}><th className="c-blue">{i}</th>{Array.from({ length: n }, (_, c) => {
              const j = c + 1, key = i + "," + j;
              const isCur = !!cur && cur[0] === i && cur[1] === j;
              const v = done[key];
              const style = isCur
                ? { border: "3px solid var(--v-j)", background: "var(--orange-soft)", color: "var(--v-j)" }
                : v ? { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" }
                : { border: "2px dashed var(--muted)", background: "transparent", color: "var(--muted)" };
              return (
                <td key={c} style={{ textAlign: "center" }}>
                  <span style={{ display: "inline-block", minWidth: 40, padding: "4px 6px", borderRadius: 8, boxSizing: "border-box", fontWeight: 800, ...style }}>
                    {v ? v : "·"}
                  </span>
                </td>
              );
            })}</tr>
          );
        })}</tbody>
      </table>
      <div style={{ marginTop: 6 }}>
        <span className="c-blue" style={{ fontWeight: 800 }}>i = {cur ? cur[0] : 0}</span>{" "}
        <span className="c-orange" style={{ fontWeight: 800 }}>j = {cur ? cur[1] : 0}</span>{" "}
        <span className="c-mcol" style={{ fontWeight: 800 }}>m = {g.m}</span>
      </div>
    </div>
  );
}
export function SimNested() {
  return (
    <AlgoPlayer title={`Nøstede løkker: n = ${NL_N}, m telles i hver rute`} steps={NL_STEPS} intro={"Den indre løkken kjøres én gang for hver runde i den ytre. Hver rute er én kjøring av m = m + 1."}
      why={"Å telle operasjoner i nøstede løkker er grunnen til at vi får produkter som n · n, og dermed Θ(n²). Det er en av de vanligste kjøretidsanalysene i eksamen."}
      varNotes={[["i", "radnummeret i den ytre løkken"], ["j", "kolonnenummeret i den indre løkken"], ["m", "antall ruter talt så langt"]]}
      render={st => <NestedGrid g={st.grid} />} />
  );
}

