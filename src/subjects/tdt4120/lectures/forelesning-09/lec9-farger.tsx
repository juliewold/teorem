// Forelesning 9: én rollepalett (CHIP9), brukt i figur, pseudokode, variabelpanel, tabell, kø og gul boks.
// Brikkene er mørk tekst og mørk kant på hvit bakgrunn. De er like i lys og mørk modus (avsnitt 31–32).
// Kodevinduet bruker lysere varianter (WIN9), fordi det alltid er mørkt. Komponentfarger, kanttilstander og
// variabelfarger er tre ulike sett, og forklares i legenden under figuren.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import type { CSSProperties, ReactNode } from "react";

// Variabler og roller. Samme rolle har samme farge overalt.
export const CHIP9 = {
  u: "#1d4ed8",    // noden vi behandler (blå)
  v: "#0e7490",    // nabo eller den andre enden av kanten (cyan)
  A: "#0f766e",    // A: kantsettet (grønnturkis)
  S: "#4338ca",    // S: snittet, mengden av noder på én side (indigo)
  Q: "#3f6212",    // Q: prioritetskøen (mørk oliven)
  key: "#6d28d9",  // key: lettest kjente kant til treet (fiolett)
  pi: "#9a3412",   // π: forelder i treet (rust)
  w: "#854d0e",    // w: vekt på en kant (mørk gull)
  r: "#15803d",    // r: startnoden i Prim (grønn)
  x: "#881337",    // x: første argument i Union og Find-Set (mørk rose)
  y: "#a21caf",    // y: andre argument i Union (fuchsia)
  rank: "#be185d", // rank: øvre grense for høyden (pink)
  p: "#0369a1",    // x.p: peker til forelder (himmelblå)
  fs: "#c2410c",   // Find-Set-resultat (oransje)
  ok: "#166534",   // sann sammenligning og endelig resultat (grønn)
  bad: "#b91c1c",  // falsk sammenligning (rød)
  dim: "#64748b",  // inaktiv (grå)
  t: "#1c1917"     // nøytral tekst, også nodenavn
};
/** Navn på en variabel eller rolle i variabelpanelet, tabellene og teksten. */
export const VCOL9: Record<string, string | undefined> = {
  u: CHIP9.u, v: CHIP9.v, key: CHIP9.key, pi: CHIP9.pi, Q: CHIP9.Q, A: CHIP9.A, S: CHIP9.S, w: CHIP9.w, wA: CHIP9.w,
  r: CHIP9.r, x: CHIP9.x, y: CHIP9.y, rank: CHIP9.rank, p: CHIP9.p, "x.p": CHIP9.p, fs: CHIP9.fs,
  ok: CHIP9.ok, bad: CHIP9.bad
};

// Variabelfarger i pseudokoden og i det mørke kodevinduet: de lyse tokenene fra forelesninger.css (var(--v-*)).
export const VCODE9 = {
  u: "var(--v-i)", v: "var(--v-L)", key: "var(--v-key)", pi: "var(--v-p)", "π": "var(--v-p)", Q: "var(--v-C)",
  A: "var(--v-A)", w: "var(--v-m)", wA: "var(--v-m)", r: "var(--v-r)", x: "var(--v-R)", y: "var(--v-y)",
  rank: "var(--v-n)", p: "var(--v-ptr)", "x.p": "var(--v-ptr)", S: "var(--v-B)", fs: "var(--v-d)", "≠": "var(--fg)"
};

// Mørkt kodevindu: lysere varianter av de samme tokenene, lesbare i begge moduser.
export const WIN9 = {
  "--v-i": "#7fb0ff", "--v-L": "#67d4f7", "--v-key": "#c4a7ff", "--v-p": "#e0b07a", "--v-C": "#a3e635",
  "--v-A": "#5ee0d2", "--v-m": "#facc15", "--v-r": "#7ee69b", "--v-R": "#ff9fb8", "--v-y": "#bef264",
  "--v-n": "#ff8dc2", "--v-ptr": "#7dd3fc", "--v-d": "#fbbf24", "--v-B": "#a5b4fc"
} as CSSProperties;

// Variabelfarger som tokens (--v-*). De er lyse i mørk modus, og brukes til ringer og streker på figurens bakgrunn.
// Brikker og tekst med fyll bruker CHIP9 (mørke farger med lys tint), slik at de er lesbare i begge moduser.
export const VT9 = {
  u: "var(--v-i)", v: "var(--v-L)", A: "var(--v-A)", S: "var(--v-B)", Q: "var(--v-C)", key: "var(--v-key)",
  pi: "var(--v-p)", w: "var(--v-m)", wA: "var(--v-m)", r: "var(--v-r)", x: "var(--v-R)", y: "var(--v-y)",
  rank: "var(--v-n)", p: "var(--v-ptr)", "x.p": "var(--v-ptr)", fs: "var(--v-d)"
};

// Rollefarge for tekst direkte på siden. Lys modus bruker CHIP9. Mørk modus bruker tokenet fra VT9, gjennom broen
// --theme-v-* i forelesninger.css. I den gule boksen (lys-flate) er broen slått av, så der brukes alltid CHIP9.
const BRO9: Record<string, string | undefined> = {
  u: "i", v: "L", A: "A", S: "B", Q: "C", key: "key", pi: "p", w: "m", wA: "m", r: "r", x: "R", y: "y", rank: "n",
  p: "ptr", "x.p": "ptr", fs: "d", ok: "ok", bad: "bad"
};
const tekst9 = (key: string) => (BRO9[key] ? `var(--theme-v-${BRO9[key]}, ${VCOL9[key]})` : `var(--theme-text, ${CHIP9.t})`);

// Lys tint av en rollefarge: 14 % hvit, som i forelesning 5 (CHIP5). Brikken er lys i begge moduser.
export function tint9(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const m = (c: number) => Math.round(c + (255 - c) * 0.86);
  return `rgb(${m(n >> 16 & 255)}, ${m(n >> 8 & 255)}, ${m(n & 255)})`;
}

// Komponentfarger: én mørk farge per mengde med minst to noder. Ensomme noder er uten farge.
// Fargene er ikke variabel- eller kantfarger. Mengden vises med brikkens farge, og forklares i steget.
export const COMP9 = [{ c: "#6d28d9" }, { c: "#9a3412" }, { c: "#334155" }];

// Rollebrikke i figuren (node eller etikett): lys tint, rollens kant og tekst. Samme som verdibokser i forelesning 5.
type PillProps = { x: number; y: number; anchor?: "start" | "middle" | "end"; text: string | number; col: string; fs?: number };
export function Pill9({ x, y, anchor = "middle", text, col, fs = 13 }: PillProps) {
  const w = String(text).length * fs * 0.64 + 10, h = fs + 7;
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return (
    <g>
      <rect x={left} y={y - h / 2} width={w} height={h} rx={h / 2} fill={tint9(col)} stroke={col} strokeWidth="1.5" />
      <text x={left + w / 2} y={y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="600" style={{ fill: col }}>{text}</text>
    </g>
  );
}

// Kantfarger: valgt (grønn), vurderes (gul), forkastet (rød stiplet), mulig neste (cyan stiplet), ikke sett (grå).
export const EDGE9 = { tree: "#16a34a", cur: "#facc15", rej: "#dc2626", cand: "#0891b2", plain: "#94a3b8" };

// Auto-farging av variabler i ren tekst. Nodenavnene A–E er IKKE variabler, og farges derfor aldri automatisk.
// Kantsettet A skrives som [[A:A]], og nodene skrives som vanlig tekst.
const LB = "(?<![A-Za-zÆØÅæøåπ])", RB = "(?![A-Za-zÆØÅæøåπ])";
const AUTO9 = new RegExp("\\.p" + RB + "|" + LB + "(x\\.p|key|rank|w\\(A\\)|π|S|Q|u|v|x|y|r|w)" + RB, "g");
const MARK9 = /\[\[([A-Za-zπ()]+):([^\]]*)\]\]/g;
const keyOf = (t: string) => (t === ".p" ? "x.p" : t === "π" ? "pi" : t === "w(A)" ? "wA" : t === "Find-Set(u)" ? "u" : t === "Find-Set(v)" ? "v" : t.startsWith("w(") ? "w" : t.startsWith("key(") ? "key" : t);
// Nodenavn (A–E og G) er nøytrale hvite brikker med grå kant. Tall får rollen fra konteksten (avsnitt 33):
// rang, key og vekt farges med sin variabel. Andre tall er nøytrale. Konteksten er teksten rundt tallet.
const NODE9 = /(?<![A-Za-zÆØÅæøåπ])[A-EG](?![A-Za-zÆØÅæøåπ])|\d+(?:[.,]\d+)?/g;
function numRole(before: string, after: string) {
  const b = before.slice(-40), bl = b.toLowerCase(), a = after.toLowerCase();
  const sincePeriod = bl.slice(bl.lastIndexOf(".") + 1);
  if (/rang/.test(sincePeriod)) return "rank";
  if (/key/.test(bl.slice(-14))) return "key";
  if (/vekt/.test(bl.slice(-12)) || /^\s*<\s*key/.test(a)) return "w";
  if (/\+\s*$/.test(bl) || /^\s*\+/.test(a)) return "w";
  if (/=\s*$/.test(bl) && /\+/.test(bl.slice(-22))) return "w";
  return "t";
}
function plain(s: string, prefix: string, full: string, off: number) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  NODE9.lastIndex = 0;
  while ((m = NODE9.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (/\d/.test(m[0])) {
      const at = off + m.index;
      const role = numRole(full.slice(0, at), full.slice(at + m[0].length, at + m[0].length + 14));
      out.push(<span key={prefix + "n" + k++} style={{ color: tekst9(role), fontWeight: 600 }}>{m[0]}</span>);
    } else out.push(<span key={prefix + "n" + k++} data-chip="t" style={{ display: "inline-block", minWidth: 20, textAlign: "center", padding: "0 4px", margin: "0 2px", borderRadius: 6, border: "1px solid #78716c", background: "#ffffff", color: CHIP9.t, fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function auto(s: string, prefix: string, full: string, off: number) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  AUTO9.lastIndex = 0;
  while ((m = AUTO9.exec(s))) {
    if (m.index > last) out.push(...plain(s.slice(last, m.index), prefix + "p" + k, full, off + last));
    const key = keyOf(m[0]);
    out.push(<span key={prefix + "a" + k++} style={{ color: tekst9(key), fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...plain(s.slice(last), prefix + "e", full, off + last));
  return out;
}
// Tekst med [[nøkkel:tekst]] (eksplisitt) og automatisk farging av variabler.
export function lt9(s: string) {
  const out: ReactNode[] = [];
  let last = 0, idx = 0;
  let m: RegExpExecArray | null;
  MARK9.lastIndex = 0;
  while ((m = MARK9.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx, s, last));
    const key = keyOf(m[1]);
    out.push(<span key={"c" + idx++} style={{ color: tekst9(key), fontWeight: 600 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx, s, last));
  return out;
}

// Brikke: hvit, med mørk kant og tekst i rollens farge. Samme form i figur, variabelpanel, tabell, kø og gul boks.
function chip9(col: string) {
  return { background: "#ffffff", border: "2px solid " + col, color: col };
}

// Variabelpanelet: navn og verdi i brikker. Forklaringen står i den gule boksen.
export type Var9 = readonly [name: string, value: string | number];
export function VarsPanel9({ vars }: { vars: readonly Var9[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 10px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL9[keyOf(name)] || CHIP9.t;
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6, ...chip9(col), borderRadius: 10, padding: "2px 8px", minHeight: 30, boxSizing: "border-box" }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{name}</span>
            <span style={{ fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", color: col }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Fargene følger variablene.
// final: siste steg. Overskriften starter med «Ferdig!» i grønt (avsnitt 31).
export function YellowBox9({ eq, txt, minH = 96, extra, final = false }: { eq: string; txt: string; minH?: number; extra?: ReactNode; final?: boolean }) {
  return (
    <div aria-live="polite" className="lys-flate" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: CHIP9.t }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{final && <span style={{ color: CHIP9.ok, fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{lt9(eq)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt9(txt)}</div>}
      {extra}
    </div>
  );
}

// Nodeverdier med én rad per node, som i forelesning 8.
type Column9 = { label: string; key: string; get: (id: string) => ReactNode; hot?: (id: string) => boolean };
export function TabellBox9({ ids, rows }: { ids: readonly string[]; rows: readonly Column9[] }) {
  return <table aria-label="Nodeverdier" style={{ margin: "6px auto", borderSpacing: 4, textAlign: "center", fontSize: 14 }}>
    <thead><tr><th scope="col">Node</th>{rows.map(r => <th key={r.label} scope="col">{r.label}</th>)}</tr></thead>
    <tbody>{ids.map(v => <tr key={v}>
      <th scope="row"><span style={{ ...chip9(CHIP9.t), display: "block", padding: "2px 6px", background: "#ffffff", borderRadius: 999 }}>{v}</span></th>
      {rows.map(r => {
        const hot = r.hot?.(v);
        return <td key={r.label}><span style={{ ...chip9(VCOL9[r.key] || CHIP9.t), display: "block", padding: "2px 6px", minWidth: 26, borderRadius: 8, fontWeight: 600, fontVariantNumeric: "tabular-nums", background: hot ? "#fef3c7" : "#ffffff", outline: hot ? "2px solid #f59e0b" : "none" }}>{r.get(v)}</span></td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// Rekke av brikker, for prioritetskøen Q.
export function Rekke9({ tittel, items, color, tom }: { tittel: string; items: readonly string[]; color: string; tom: string }) {
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
        <span style={{ background: "#ffffff", border: "2px solid " + color, color, borderRadius: 999, padding: "1px 10px" }}>{tittel}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 38 }}>
        {items.length ? items.map((x, i) => (
          <span key={i} style={{ ...chip9(color), borderRadius: 999, padding: "3px 10px", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{tom}</span>}
      </div>
    </div>
  );
}
