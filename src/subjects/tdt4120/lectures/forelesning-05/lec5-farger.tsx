// Forelesning 5: én fargestandard for variablene, brukt i figur, pseudokode, variabelpanel, tabell og gul boks.
// Brikkene (verdibokser og indekspiller) er like overalt: samme tekstfarge, kantfarge, bakgrunn og form. Bare størrelsen kan variere.
// Hver rolle har én brikke (chip5). Fargene er mørke varianter som gir minst 4,5:1 mot lys bakgrunn, og brikkene er
// ugjennomsiktige i både lys og mørk modus. Blå og turkis brukes ikke i samme simulering.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import type { CSSProperties, ReactNode } from "react";
import { mixWhite } from "../shared/felles-farger";
import type { Step5, Var5 } from "./lec5-steg";

// Rolle -> brikkefarge. Variabler har egen farge. «ok» er et ferdig resultat, «bytt» er et element som flyttes,
// «dim» er et fjernet element utenfor heapen, og «t» er et vanlig tall uten variabel.
export const CHIP5: Record<string, `#${string}`> = {
  i: "#1d4ed8",      // plassen vi jobber med (blå)
  l: "#7c3aed",      // venstre barn (fiolett)
  r: "#166534",      // høyre barn (grønn)
  m: "#854d0e",      // det største av i, l og r (gull)
  k: "#86198f",      // nøkkel vi leter etter, eller lagret verdi (fuchsia)
  key: "#6d28d9",    // ny verdi som settes inn (lilla)
  z: "#6d28d9",      // ny node i binært søketre (lilla, samme som key)
  x: "#be185d",      // noden vi står på, eller den nye noden i heapen (rosa)
  y: "#92400e",      // forelderen til x (brun)
  n: "#475569",      // kapasitet (skiferblå)
  max: "#be123c",    // det største elementet som hentes ut (rødrosa)
  "A.size": "#0f766e", // antall plasser i tabellen A (grønnturkis)
  ptr: "#0369a1",    // sti fra roten (himmelblå)
  ok: "#166534",     // ferdig, sortert eller funnet (grønn)
  bytt: "#b43c0a",   // bytte og flytt (oransje)
  dim: "#64748b"     // fjernet element utenfor heapen (grå, stiplet)
};
// Variabler som er indekser vises som piller, og verdier som firkanter.
const INDEKS: Record<string, boolean> = { i: true, l: true, r: true, m: true };

// Mørke varianter for kodevinduet (alltid mørkt). Samme farge som brikken, bare lysere.
export const WIN5 = {
  "--w-i": "#93c5fd", "--w-l": "#c4b5fd", "--w-r": "#86efac", "--w-m": "#facc15", "--w-k": "#f0abfc",
  "--w-key": "#c4a7ff", "--w-z": "#c4a7ff", "--w-x": "#f9a8d4", "--w-y": "#d6a06a", "--w-n": "#cbd5e1",
  "--w-max": "#fda4af", "--w-A": "#5eead4", "--w-ptr": "#7dd3fc", "--w-bytt": "#fdba74", "--w-ok": "#86efac"
} as CSSProperties;
// Pseudokoden: samme variabel, samme farge (lys variant i det mørke vinduet).
export const VCODE = {
  i: "var(--w-i)", l: "var(--w-l)", r: "var(--w-r)", m: "var(--w-m)", k: "var(--w-k)", key: "var(--w-key)",
  z: "var(--w-z)", x: "var(--w-x)", y: "var(--w-y)", n: "var(--w-n)", max: "var(--w-max)", A: "var(--w-A)"
};

// Brikkefarger som strenger (for SVG-kanter og tekst).
export const VCOL = CHIP5;

// Nøytral brikke (rollen «t», et tall uten variabel): hvit med grå kant, så den ser lik ut i begge moduser.
const NOYTRAL = { color: "#1c1917", border: "#78716c", background: "#ffffff" };

// Blanding mot hvitt, så bakgrunnen er ugjennomsiktig.
// Stil for en brikke med rollen name.
export function chip5(name: string) {
  const c = CHIP5[name];
  if (!c) return NOYTRAL;
  return { color: c, border: c, background: mixWhite(c, 0.14) };
}

// Indekser i heapen: i, l, r, m og y. Prioriteten gjelder når flere variabler peker på samme plass.
const IDX_PRIO = ["m", "l", "r", "i", "y"];

/** Tilstanden i tabellen: rollen til enkelte plasser (fill), hvor variablene peker (at), og hvor det sorterte området starter. */
export type CellState = { fill?: Record<number, string>; at?: Record<string, number>; sorted?: number | null; size?: number };

// Rollen til en plass i figuren, i et steg.
// Tilstand (bytt, ok) først, deretter ferdig sortert område, fjernede elementer, verdi-variabel, og til slutt indeks.
// En plass utenfor heapen uten variabel er «dim» (stiplet grå). Har den en variabel, beholder den variabelens farge.
export function cellRole(p: number, c: CellState = {}) {
  const st = c.fill?.[p];
  if (st) return st;
  if (c.sorted !== null && c.sorted !== undefined && p >= c.sorted) return "ok";
  const names = Object.entries(c.at ?? {}).filter(([, at]) => at === p).map(([name]) => name);
  const verdi = names.filter(n => !IDX_PRIO.includes(n));
  if (verdi.length) return verdi[0];
  const idx = IDX_PRIO.filter(n => names.includes(n));
  if (idx.length) return idx[0];
  return c.size !== undefined && p > c.size ? "dim" : "t";
}
// Rollen til indeksen under en plass. Den følger tilstanden, og ellers den indeksvariabelen som peker dit.
export function pillRole(p: number, c: CellState = {}) {
  const st = c.fill?.[p];
  if (st) return st;
  if (c.sorted !== null && c.sorted !== undefined && p >= c.sorted) return "ok";
  const names = Object.entries(c.at ?? {}).filter(([, at]) => at === p).map(([name]) => name);
  const idx = IDX_PRIO.filter(n => names.includes(n));
  if (idx.length) return idx[0];
  return c.size !== undefined && p > c.size ? "dim" : "t";
}

// Tallboks med variabelfarge: {{navn:verdi}} er en verdi (firkant), {{pnavn:verdi}} er en indeks (pille).
function box(pill: boolean, name: string, val: string, idx: number) {
  const ch = chip5(name);
  return (
    <span key={"b" + idx} data-chip={name} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + ch.border, background: ch.background, color: ch.color,
      fontWeight: 600, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}

// Tekst med markup. [[navn:tekst]] er variabelnavn i variabelfarge, {{navn:verdi}} er brikker.
const MARK = /\{\{(p?)([A-Za-z]+):([^}]*)\}\}|\[\[([A-Za-z]+):([^\]]*)\]\]/g;
function lt(s: string) {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  MARK.lastIndex = 0;
  while ((m = MARK.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[2] !== undefined) {
      out.push(box(m[1] === "p" && m[2] !== "p", m[2], m[3], idx++));
    } else {
      out.push(<span key={"c" + idx++} data-chip={m[4]} style={{ color: chip5(m[4]).color, fontWeight: 600 }}>{m[5]}</span>);
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Navnet i variabelpanelet står rett på kortet, uten brikke. I mørk modus byttes fargen til den lyse varianten
// (--l5-* i forelesninger.css). Brikkene og den gule boksen har lys bakgrunn i begge moduser og bruker CHIP5.
function navnFarge(name: string) {
  return CHIP5[name] ? `var(--l5-${name === "A.size" ? "A" : name}, ${CHIP5[name]})` : "var(--fg)";
}

// Variabelpanelet: navn og verdi med brikkens farge og form. Rolle (tredje felt) overstyrer navnet, for eksempel «ok» for resultat.
// Fjerde felt (true/false) sier om verdien er en indeks (pille) eller en verdi (firkant).
export function VarsPanel5({ vars, desc }: { vars: readonly Var5[]; desc: Record<string, string> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, role, isIdx], k) => {
        const ch = chip5(role || name);
        const idx = isIdx ?? INDEKS[name];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: navnFarge(role || name) }}>{name}</span>
            <span data-chip={role || name} style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: idx ? 30 : 38, height: idx ? 26 : 34, padding: "0 8px",
              borderRadius: idx ? 999 : 8, border: "2px solid " + ch.border, color: ch.color,
              background: ch.background, fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{val ?? "–"}</span>
            {desc[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: «Ferdig!» i siste steg, én formel-linje (eq), én tekst-linje (txt), og et svar (cond).
export function YellowBox5({ st, minH }: { st: Pick<Step5<unknown>, "eq" | "txt" | "cond" | "final">; minH: number }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {st.eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{st.final && <span style={{ color: "#166534", fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{lt(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt(st.txt)}</div>}
      {st.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 600 }}>Svar: {st.cond}</div>}
    </div>
  );
}
