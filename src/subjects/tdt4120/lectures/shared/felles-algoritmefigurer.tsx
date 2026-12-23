// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { AlgoPlayer } from "./felles-simuleringer-clrs";

// ---------- Algoritmefigurer: bevegelige elementer, piler, klammer og fast fargekoding ----------
// Brukes i forelesning 1–3 og i algoritmebanken. Hvert element har en stabil id,
// så det glir fra plass til plass når posisjonen endres (CSS-overganger).
// Fargene betyr det samme i alle algoritmene:
// CL ligger i felles-farger.ts (importfri fil), for å unngå importsyklus. Re-eksporteres her for eldre importører.
import { CL } from "./felles-farger";
import type { AlgoStep, BoardItem, LegendItem, VarItem } from "./felles-typer";
export { CL };
export const LEG_STD: LegendItem[] = [[CL.cur, "Aktivt område"], [CL.cmp, "Venstre"], [CL.mov, "Høyre / flyttes"], [CL.out, "Skrevet nå"], [CL.ok, "Ferdig"]];

import { colX, spanX, useSteps, AlgoBoard } from "./felles-algoritmeboard";
export { colX, spanX, useSteps, AlgoBoard };

// ---------- Rekursjonstre (for rekurrenser i forelesning 3) ----------
// tree: { rows: [{boxes:[{t,c}], cost, cc}], texts: [{what, why}] }
type RecursionTree = {
  rows: { boxes: { t: React.ReactNode; c: string }[]; cost?: React.ReactNode; cc?: string }[];
  texts: { what: string; why?: string }[];
  banners?: string[];
  intro?: string;
  start?: React.ReactNode;
  varNotes?: [string, string][];
};
export function SimTree({ tree, title }: { tree: RecursionTree; title: string }) {
  const steps = tree.texts.map((t, k) => ({ upto: k + 1, banner: (tree.banners && tree.banners[k]) || ("Steg " + (k + 1)), what: t.what, why: t.why }));
  const rowsN = tree.rows.length;
  return (
    <AlgoPlayer fit title={title} steps={steps}
      intro={tree.intro} start={tree.start} varNotes={tree.varNotes}
      legend={[[CL.cur, "Kall på dette nivået"], [CL.mov, "Bunnen"], [CL.idle, "Ikke nådd ennå"]]}
      render={st => {
        const items: BoardItem[] = [];
        tree.rows.forEach((row, r) => {
          const reached = r < st.upto;
          row.boxes.forEach((b, k) => {
            items.push({ id: "r" + r + "b" + k, v: b.t, x: colX(k, row.boxes.length), y: 14 + r * 60, c: reached ? b.c : CL.idle, op: reached ? 1 : 0.3, fs: 14, tag: k === 0 && reached ? row.cost : null, tc: row.cc || CL.cur });
          });
        });
        return <AlgoBoard h={rowsN * 60 + 60} items={items} arrows={[]} />;
      }} />
  );
}

// ---------- Nøstede løkker: hver celle er én kjøring av m = m + 1 ----------
export const NL_N = 3;
type Cell = [i: number, j: number] | null;
type GridState = { cur: Cell; done: Record<string, number>; m: number };
type NestedStep = AlgoStep & { items: BoardItem[]; grid: GridState; vars: VarItem[] };
export function nestedRun(n: number): NestedStep[] {
  const out: NestedStep[] = [];
  const cells: Record<string, number> = {};
  let m = 0;
  const ROWY = (i: number) => 14 + (i - 1) * 46;
  const snap = (o: AlgoStep, cur: Cell) => {
    const items: BoardItem[] = [];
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
export function NestedGrid({ g }: { g: GridState }) {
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
                  <span style={{ display: "inline-block", minWidth: 40, padding: "4px 6px", borderRadius: 8, boxSizing: "border-box", fontWeight: 600, ...style }}>
                    {v ? v : "·"}
                  </span>
                </td>
              );
            })}</tr>
          );
        })}</tbody>
      </table>
      <div style={{ marginTop: 6 }}>
        <span className="c-blue" style={{ fontWeight: 600 }}>i = {cur ? cur[0] : 0}</span>{" "}
        <span className="c-orange" style={{ fontWeight: 600 }}>j = {cur ? cur[1] : 0}</span>{" "}
        <span className="c-mcol" style={{ fontWeight: 600 }}>m = {g.m}</span>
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

