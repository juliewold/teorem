// Forelesning 13: én fargestandard for rollene (visuell standard, avsnitt 31, 32, 33 og 38).
// Hver rolle har ÉN farge (c). Den brukes i figur, variabelpanel, pseudokode, gul boks og tekst.
// Brikker (verdier og indekser) er lyse i begge moduser, med rollens tekst og kant. SVG-tekst bruker --c13-*,
// som er lysere i mørk modus. Grønn betyr ja, sann og ferdig. Rød betyr nei, falsk og feil.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { rt } from "../shared/felles-komponenter";

export const ROLLE13 = {
  lo:   { c: "#0e7490", bg: "#cffafe", dark: "#67e8f9" },  // cyan: nedre grense lo
  hi:   { c: "#955b06", bg: "#fef9c3", dark: "#fde047" },  // gul-brun: øvre grense hi
  k:    { c: "#a21caf", bg: "#fae8ff", dark: "#e879f9" },  // fuchsia: terskelen k
  p:    { c: "#c2410c", bg: "#ffedd5", dark: "#fb923c" },  // oransje: sti p og sertifikatet
  q:    { c: "#4338ca", bg: "#e0e7ff", dark: "#a5b4fc" },  // indigo: kandidatsti q
  u:    { c: "#0f766e", bg: "#ccfbf1", dark: "#5eead4" },  // turkis: startnoden u
  v:    { c: "#be185d", bg: "#fce7f3", dark: "#f9a8d4" },  // rosa: målnoden v
  up:   { c: "#4d7c0f", bg: "#ecfccb", dark: "#bef264" },  // lime: den nye noden u'
  n:    { c: "#526277", bg: "#e2e8f0", dark: "#cbd5e1" },  // skifer: antall noder n
  i:    { c: "#1d4ed8", bg: "#dbeafe", dark: "#93c5fd" },  // blå: indeks i
  A:    { c: "#be185d", bg: "#fce7f3", dark: "#f9a8d4" },  // rosa: problemet A (kisten)
  B:    { c: "#955b06", bg: "#fef9c3", dark: "#fde047" },  // gul-brun: problemet B (kisten)
  m1:   { c: "#2563eb", bg: "#dbeafe", dark: "#93c5fd" },  // matching: venstre hjørne 1
  m2:   { c: "#d97706", bg: "#fef3c7", dark: "#fcd34d" },  // matching: venstre hjørne 2
  m3:   { c: "#7c3aed", bg: "#ede9fe", dark: "#c4b5fd" },  // matching: venstre hjørne 3
  m4:   { c: "#0d9488", bg: "#ccfbf1", dark: "#5eead4" },  // matching: venstre hjørne 4
  m5:   { c: "#db2777", bg: "#fce7f3", dark: "#f9a8d4" },  // matching: venstre hjørne 5
  m6:   { c: "#65a30d", bg: "#ecfccb", dark: "#bef264" },  // matching: venstre hjørne 6
  f:    { c: "#b45309", bg: "#fff1c7", dark: "#fbbf24" },  // brun: reduksjonsfunksjonen f (samme farge som pilene)
  ok:   { c: "#15803d", bg: "#dcfce7", dark: "#86efac" },  // grønn: ja, sann og ferdig
  bad:  { c: "#b91c1c", bg: "#fee2e2", dark: "#f87171" },  // rød: nei, falsk og feil
  dim:  { c: "#64748b", bg: "#f1f5f9", dark: "#94a3b8" }   // grå: inaktiv eller ikke med ennå
};

export type Rolle13 = keyof typeof ROLLE13;
const erRolle = (k: string): k is Rolle13 => k in ROLLE13;

// CSS-variablene --c13-* brukes i SVG og tekst på siden. Lys side bruker c, mørk side bruker dark.
function writeC13Vars() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c13-farger");
  if (!st) { st = document.createElement("style"); st.id = "c13-farger"; document.head.appendChild(st); }
  const light = Object.entries(ROLLE13).map(([k, r]) => `--c13-${k}: ${r.c};`).join(" ");
  const dark = Object.entries(ROLLE13).map(([k, r]) => `--c13-${k}: ${r.dark};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
}
writeC13Vars();

// Rollefarge på siden: lys eller mørk variant etter temaet.
export function pageCol(k: Rolle13) {
  return "var(--c13-" + k + ")";
}

// Verdi eller indeks som brikke: firkant (verdi) eller pille (indeks). Samme form og farge i figur, variabelpanel og gul boks.
// wide: brikken vokser med innholdet (for eksempel en sti).
export function Box13({ role = "dim", size = 40, shape = "square", dashed = false, inline = false, wide = false, style, children }: {
  role?: Rolle13; size?: number; shape?: "square" | "index"; dashed?: boolean; inline?: boolean; wide?: boolean; style?: CSSProperties; children: ReactNode;
}) {
  const r = ROLLE13[role];
  const isIndex = shape === "index";
  const h = isIndex ? Math.round(size * 0.72) : size;
  const w = wide ? "auto" : isIndex ? Math.max(Math.round(size * 0.9), Math.round(h * 1.1)) : size;
  const font = Math.round(size * 0.46);
  const border = size >= 80 ? 4 : size >= 36 ? 3 : 2;
  return (
    <span style={{
      display: inline ? "inline-flex" : "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      width: w, height: h, minWidth: w, padding: wide ? "0 8px" : 0,
      borderRadius: isIndex ? 999 : Math.round(size * 0.18),
      border: `${border}px ${dashed ? "dashed" : "solid"} ${dashed ? "var(--muted)" : r.c}`,
      background: dashed ? "transparent" : r.bg,
      color: dashed ? "var(--muted)" : r.c,
      fontSize: isIndex ? Math.round(font * 0.9) : font,
      fontWeight: 600, lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
      verticalAlign: inline ? "middle" : undefined, margin: inline ? "0 2px" : undefined,
      ...style
    }}>{children}</span>
  );
}

// Variabelpanelet: navn i rollefarge, og verdien i en brikke med samme farge.
// items: [{ n: "lo", role: "lo", v: 0, idx: false, wide: false }]
export type Var13 = { n: string; role: Rolle13; v: string | number | null; idx?: boolean; wide?: boolean };
export function VarsPanel13({ items }: { items: readonly Var13[] }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignItems: "center", minHeight: 44, boxSizing: "border-box" }}>
      {items.map((it, k) => (
        <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 16, color: pageCol(it.role) }}>{it.n}</span>
          <Box13 role={it.role} shape={it.idx ? "index" : "square"} size={it.idx ? 30 : 34} wide={it.wide}>
            {it.v === null ? "–" : it.v}
          </Box13>
        </span>
      ))}
    </div>
  );
}

// Markup i gul boks og andre forklaringer:
//   [[rolle:tekst]] er ren farget tekst. {{rolle:verdi}} er en brikke. Alt annet går gjennom rt (matte og fet tekst).
export function rich13(text: string): ReactNode {
  const parts = text.split(/(\[\[[a-zA-Z0-9]+:[^\]]+\]\]|\{\{[a-zA-Z0-9]+:[^}]+\}\})/);
  return parts.map((p, i) => {
    let m = p.match(/^\[\[([a-zA-Z0-9]+):([^\]]+)\]\]$/);
    if (m && erRolle(m[1])) return <span key={i} style={{ color: ROLLE13[m[1]].c, fontWeight: 600 }}>{rt(m[2])}</span>;
    m = p.match(/^\{\{([a-zA-Z0-9]+):([^}]+)\}\}$/);
    if (m && erRolle(m[1])) return <Box13 key={i} role={m[1]} size={26} inline>{m[2]}</Box13>;
    return <Fragment key={i}>{rt(p)}</Fragment>;
  });
}

// Ja/nei-markering: grønn for ja (sann), rød for nei (falsk). Spørsmålet står til venstre.
export function JaNei13({ q, ans }: { q: string; ans: string }) {
  const ja = ans === "Ja";
  const col = ja ? ROLLE13.ok.c : ROLLE13.bad.c;
  const bg = ja ? ROLLE13.ok.bg : ROLLE13.bad.bg;
  return (
    <div role="status" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "6px 10px", borderRadius: 10, border: "2px solid " + col, background: bg, marginBottom: 6, boxSizing: "border-box" }}>
      <span style={{ fontWeight: 600, fontSize: 15, color: "#1c1917" }}>{rich13(q)}</span>
      <span style={{ padding: "3px 14px", borderRadius: 999, background: col, color: "#fff", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}>{ja ? "Ja, sant" : "Nei, falsk"}</span>
    </div>
  );
}

// Den gule forklaringsboksen: eq er én linje med beregning eller sammenligning, txt er én linje med hva som skjer.
// final: siste steg. «Ferdig!» står først, i grønt.
export function YellowBox13({ eq, txt, final = false, minH = 110 }: { eq?: string; txt?: string; final?: boolean; minH?: number }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box" }}>
      {eq && (
        <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>
          {final && <span style={{ color: ROLLE13.ok.c, fontWeight: 600, marginRight: 8 }}>✓ Ferdig!</span>}
          {rich13(final ? eq.replace(/^Ferdig!\s*/, "") : eq)}
        </div>
      )}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{rich13(txt)}</div>}
    </div>
  );
}
