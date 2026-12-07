// @ts-nocheck
// Forelesning 7: én rollepalett for hele forelesningen, etter samme prinsipp som forelesning 5 (visuell standard, avsnitt 31–32).
// Hver rolle har én brikke (chip7). Brikken gir tekstfarge, kantfarge og bakgrunn, og brukes likt i figur, pseudokode,
// variabelpanel og gul boks. Brikkene er ugjennomsiktige og like i lys og mørk modus.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";

// Rolle -> farge. Variabler har egen farge. Gjenstander og flasker i fraksjonell ryggsekk og drink heter g1, g2, g3.
// ok er ferdig resultat (grønt), dim er inaktivt eller fjernet, og t er et vanlig tall uten variabel (nøytral).
export const CHIP7 = {
  i: "#1d4ed8",     // nummer på sammenslåingen, og indeks i decode (blå)
  m: "#a16207",     // aktiviteten vi vurderer nå (gull)
  k: "#86198f",     // siste valgte aktivitet (fuchsia)
  A: "#0f766e",     // mengden av valgte aktiviteter (grønnturkis)
  s: "#92400e",     // starttiden s[m] (brun)
  f: "#6d28d9",     // sluttiden f[k] (lilla)
  n: "#0e7490",     // antall tegn (cyan)
  Q: "#475569",     // prioritetskøen Q (skiferblå)
  x: "#be185d",     // venstre barn i Huffman, og noden vi står på i decode (rosa)
  y: "#4d7c0f",     // høyre barn i Huffman (lime)
  z: "#c2410c",     // ny node z, og frekvensen z.freq (oransje)
  C: "#0369a1",     // biten C[i] i bitstrengen (himmelblå)
  tegn: "#4338ca",  // tegnet som skrives ut (indigo)
  W: "#475569",     // kapasiteten W i glasset (skiferblå)
  rest: "#475569",  // ledig plass i sekken (skiferblå)
  verdi: "#9f1239", // samlet verdi så langt (rødrosa)
  g1: "#0f766e",    // gjenstand eller flaske 1 (grønnturkis)
  g2: "#a16207",    // gjenstand eller flaske 2 (gull)
  g3: "#6d28d9",    // gjenstand eller flaske 3 (lilla)
  ok: "#166534",    // ferdig og endelig resultat (grønn)
  dim: "#64748b",   // inaktiv eller fjernet (grå, stiplet)
  bad: "#b91c1c"    // falsk sammenligning eller tap (rødt)
};
// Indekser vises som piller, og verdier som firkanter.
export const INDEKS7 = { i: true, m: true, k: true };

// Mørke varianter i kodevinduet (alltid mørkt). Samme rolle, bare lysere.
export const WIN7 = {
  "--w-i": "#93c5fd", "--w-m": "#facc15", "--w-k": "#f0abfc", "--w-A": "#5eead4", "--w-s": "#e0b07a",
  "--w-f": "#c4b5fd", "--w-n": "#67e8f9", "--w-Q": "#cbd5e1", "--w-x": "#f9a8d4", "--w-y": "#bef264",
  "--w-z": "#fdba74", "--w-C": "#7dd3fc", "--w-tegn": "#a5b4fc", "--w-W": "#cbd5e1", "--w-rest": "#cbd5e1",
  "--w-verdi": "#fda4af", "--w-g1": "#5eead4", "--w-g2": "#facc15", "--w-g3": "#c4b5fd", "--w-ok": "#86efac"
};
// Pseudokoden: samme variabel, samme farge (lys variant i det mørke vinduet).
export const VCODE7 = {
  i: "var(--w-i)", m: "var(--w-m)", k: "var(--w-k)", A: "var(--w-A)", s: "var(--w-s)", f: "var(--w-f)",
  n: "var(--w-n)", Q: "var(--w-Q)", x: "var(--w-x)", y: "var(--w-y)", z: "var(--w-z)", C: "var(--w-C)",
  tegn: "var(--w-tegn)", W: "var(--w-W)", rest: "var(--w-rest)", verdi: "var(--w-verdi)"
};

// Blanding mot hvitt, så bakgrunnen er ugjennomsiktig og lik i begge moduser.
export function mixWhite(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const ch = s => Math.round(((n >> s) & 255) * a + 255 * (1 - a));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}
// Væske og fyllfarge i figurer: rollens farge blandet mot hvitt, mørk tekst oppå. Ugjennomsiktig i begge moduser.
export function liq7(name) {
  return CHIP7[name] ? mixWhite(CHIP7[name], 0.5) : "#e5e7eb";
}
export const TEKST_MORK = "#1c1917";

// Nøytral brikke (rolle t): hvit med grå kant.
const NOYTRAL = { color: "#1c1917", border: "#78716c", background: "#ffffff" };

// Stilen til en brikke med rollen name. Brukes direkte i inline style, så samme rolle gir samme stil overalt.
export function chip7(name) {
  const c = CHIP7[name];
  if (!c) return NOYTRAL;
  return { color: c, border: c, background: mixWhite(c, 0.14) };
}

// Tekstfarge for ord direkte på sidens bakgrunn. Bruker CSS-variablene i lec7.css, som er lysere i mørk modus.
export function txt7(name) {
  return CHIP7[name] ? `var(--t7-${name})` : "var(--fg)";
}

// Tallboks: {{rolle:verdi}} er en verdi (firkant), {{pRolle:verdi}} er en indeks (pille).
function box(pill, name, val, idx) {
  const ch = chip7(name);
  return (
    <span key={"b" + idx} data-chip={name} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + ch.border, background: ch.background, color: ch.color,
      fontWeight: 800, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}

// Tekst med markup: [[rolle:tekst]] er variabelnavn i rollens farge, {{rolle:verdi}} og {{pRolle:verdi}} er brikker.
const MARK7 = /\{\{(p?)([A-Za-z][A-Za-z0-9]*):([^}]*)\}\}|\[\[([A-Za-z][A-Za-z0-9]*):([^\]]*)\]\]/g;
export function lt(s, paper = false) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, idx = 0;
  MARK7.lastIndex = 0;
  while ((m = MARK7.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[2] !== undefined) {
      out.push(box(m[1] === "p", m[2], m[3], idx++));
    } else {
      out.push(<span key={"c" + idx++} data-chip={m[4]} style={{ color: paper ? txt7(m[4]) : chip7(m[4]).color, fontWeight: 800 }}>{m[5]}</span>);
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Variabelpanelet: navn og verdi med brikkens farge og form. Fjerde felt sier om verdien er en indeks (pille).
export function VarsPanel7({ vars, desc }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, role, isIdx], k) => {
        const ch = chip7(role || name);
        const idx = isIdx !== undefined ? isIdx : INDEKS7[name];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: txt7(role || name) }}>{name}</span>
            <span data-chip={role || name} style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: idx ? 30 : 38, height: idx ? 26 : 34, padding: "0 8px",
              borderRadius: idx ? 999 : 8, border: "2px solid " + ch.border, color: ch.color,
              background: ch.background, fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
            {desc && desc[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: banner (én formel- eller overskriftslinje), what (én kort forklaring) og cond (svaret).
// Siste steg (final) starter med «Ferdig!» i grønt.
// variant "mork" (tema 3 og 4) bruker --gul7-*-variablene i lec7.css, og fargede ord bruker CSS-variablene. Resten er den delte boksen.
export function YellowBox7({ st, minH = 96, variant = null }) {
  // I mørk variant bruker fargede ord CSS-variablene (lysere i mørk modus), så de er lesbare på den mørke boksen.
  const mork = variant === "mork";
  const stil = mork
    ? { background: "var(--gul7-bg)", border: "1px solid var(--gul7-border)", color: "var(--gul7-text)" }
    : { ...GUL_BOKS, color: "#1c1917" };
  return (
    <div aria-live="polite" className={mork ? "gul7-mork" : undefined} style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...stil, minHeight: minH, boxSizing: "border-box" }}>
      {st.banner && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{st.final && <span style={{ color: mork ? "var(--t7-ok)" : "#166534", fontWeight: 900, marginRight: 8 }}>Ferdig!</span>}{lt(st.banner, mork)}</div>}
      {st.what && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt(st.what, mork)}</div>}
      {st.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 800 }}>{lt(st.cond, mork)}</div>}
    </div>
  );
}
