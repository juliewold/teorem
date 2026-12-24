// Forelesning 12: én fargestandard og én visuell standard for rollene (visuell standard, avsnitt 17, 38 og 39).
// Hver rolle har ÉN farge (c), og den brukes overalt: figur, kanter, pilhoder, variabelpanel, pseudokode, gul boks og KaTeX.
// Verdier, tall og variabler er ren farget tekst, uten bokser. Noder er sirkler (rollenoder har tint, nøytrale noder
// følger temaet). Mørk side bruker de lysere variantene (dark) der bakgrunnen er mørk. Gul boks er alltid lys.
// Blå brukes ikke i denne forelesningen. Turkis er bare kilden s. Oransje er bare forøkende sti (o).
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { medNotasjon } from "../../../../components/lesson/notation";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { formulaColour } from "../../../../components/common/MathText/texToHtml";

// Én kilde for rollefargene. c: tekst, kant, strek og pilhode (samme i lys og mørk modus).
// bg: brikkens lyse bakgrunn (lik i begge moduser). dark: tematilpasset variant for formler og ren tekst på mørk side.
export const ROLLE12 = {
  s:    { c: "#0f766e", bg: "#ccfbf1", dark: "#5eead4" },  // turkis: kilden s
  t:    { c: "#be185d", bg: "#fce7f3", dark: "#f9a8d4" },  // rosa: sluket t
  c:    { c: "#526277", bg: "#e2e8f0", dark: "#cbd5e1" },  // skifer: kapasitet c
  f:    { c: "#7c3aed", bg: "#ede9fe", dark: "#c4b5fd" },  // fiolett: flyt f og matchede kanter
  cf:   { c: "#15803d", bg: "#dcfce7", dark: "#86efac" },  // grønn: restkapasitet c_f
  D:    { c: "#a21caf", bg: "#fae8ff", dark: "#e879f9" },  // fuchsia: flaskehals c_f(p), c(S, T), mengden S
  d:    { c: "#4d7c0f", bg: "#ecfccb", dark: "#bef264" },  // lime: avstand d i BFS
  Q:    { c: "#92400e", bg: "#f5ebe0", dark: "#d6a06a" },  // brun: køen Q
  back: { c: "#b91c1c", bg: "#fee2e2", dark: "#f87171" },  // rød, stiplet: bakoverkant ↩
  o:    { c: "#c2410c", bg: "#ffedd5", dark: "#fb923c" },  // oransje: forøkende sti p
  edge: { c: "#64748b", bg: "#f1f5f9", dark: "#94a3b8" }   // grå: inaktiv kant (ingen variabel)
} as const;
export type Rolle12 = keyof typeof ROLLE12;
export const erRolle12 = (k: string): k is Rolle12 => k in ROLLE12;

// Variablene skrives på nytt hver gang modulen kjøres (også ved hot reload). --c12-* brukes til ren fagtekst,
// der lys og mørk side har ulike varianter. Brikker og figurer bruker c direkte.
function writeC12Vars() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c12-farger");
  if (!st) { st = document.createElement("style"); st.id = "c12-farger"; document.head.appendChild(st); }
  const light = Object.entries(ROLLE12).map(([k, r]) => `--c12-${k}: ${r.c};`).join(" ");
  const dark = Object.entries(ROLLE12).map(([k, r]) => `--c12-${k}: ${r.dark};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
}
writeC12Vars();

// Rollefargen (samme hex i alle moduser) for SVG, brikker, pseudokode og gul boks.
export const VCOL12: Record<Rolle12, string> = Object.fromEntries(Object.entries(ROLLE12).map(([k, r]) => [k, r.c])) as Record<Rolle12, string>;

// ---------- Visuell representasjon ----------
// Verdier, tall og variabler er ren farget tekst (rollefargen), uten bokser og uten hvit kontur.
// Brikker (sirkler) brukes bare for noder, fordi formen hjelper med å se hvilke noder som er med.
// Farge på lys eller mørk side: CSS-variabelen --c12-k (lys = c, mørk = dark). Brukes der bakgrunnen følger temaet.
export function pageCol(k: Rolle12) {
  return "var(--c12-" + k + ")";
}
// Node i gul boks: sirkel. s og t har rollens tint og kant, og andre noder er mørke, for boksen er lys i begge moduser.
const NODE_D = 26;
function nodeStyle(k: "s" | "t" | null): CSSProperties {
  const base: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: NODE_D, height: NODE_D, borderRadius: "50%", boxSizing: "border-box", fontWeight: 600, fontSize: 14, verticalAlign: "middle", lineHeight: 1 };
  const r = k && ROLLE12[k];
  if (r) return { ...base, color: r.c, background: r.bg, border: "2px solid " + r.c };
  return { ...base, color: "#1c1917", background: "transparent", border: "2px solid #1c1917" };
}
// Variabelpanel og gul forklaringsboks. Navn og verdi er ren farget tekst.
// vars: [[navn (tekst), verdi (tekst), farge-nøkkel]]
export type Var12 = readonly [name: string, value: string | number, role: Rolle12];
export function VarsPanel12({ vars }: { vars: readonly Var12[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => (
        <span key={k} style={{ display: "inline-flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: pageCol(key) }}>{medNotasjon(name)}</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: pageCol(key), fontVariantNumeric: "tabular-nums" }}>{val}</span>
        </span>
      ))}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Begge kan være JSX.
// final: siste steg. «Ferdig!» står først i overskriften. Grønt er ikke brukt, fordi grønn er restkapasitet (cf).
export function YellowBox12({ eq, txt, minH = 96, final = false }: { eq: ReactNode; txt: ReactNode; minH?: number; final?: boolean }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{final && <span style={{ color: "#1c1917", fontWeight: 600, marginRight: 8 }}>✓ Ferdig!</span>}{eq}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{txt}</div>}
    </div>
  );
}

// ---------- Formler ----------
// Rollefargene i formler er de samme --c12-* som ellers i forelesningen, så formlene følger temaet.
const MATH12 = Object.fromEntries((["s", "t", "c", "f", "cf", "D"] as const).map(k => [k, formulaColour(`--c12-${k}`, ROLLE12[k].c)]));

/** En formel med rollefarger, uten dollartegn. c_f er restkapasiteten, og S har samme farge som snittet. */
export function colourFormula12(latex: string) {
  return latex.replace(/c_f|(?<![\\A-Za-z0-9_{])[fcstS](?![A-Za-z])/g, (symbol) => {
    const role = symbol === "c_f" ? "cf" : symbol === "S" ? "D" : symbol;
    return "\\color{" + MATH12[role] + "}{" + symbol + "}";
  });
}
/** Fagtekst der formlene mellom dollartegn får rollefarger. Teksten sendes videre til de felles komponentene. */
export function colourMath12(text: string) {
  return text.replace(/\$([^$]+)\$/g, (_, latex: string) => "$" + colourFormula12(latex) + "$");
}

// ---------- Gul boks: markup ----------
// Markup i gul boks, overskrift og forklaring: {k:tekst}, der k er en rolle.
//   {f:2}, {c:5}, {D:1}: verdi, som firkant (samme som i variabelpanelet).
//   {s:s}, {t:t}: rollenode, som sirkel (samme som i figuren).
//   {nd:a}: nøytral node, som hvit sirkel med mørk kant (samme som i figuren).
//   {f:flyt}: ord og uttrykk, bare rollefargen som tekst.
export function vt(s: string) {
  const parts = s.split(/\{(\w+):([^}]*)\}/);
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (i % 3 === 0) { if (parts[i]) out.push(<Fragment key={"p" + i}>{medNotasjon(parts[i])}</Fragment>); }
    else if (i % 3 === 1) {
      const k = parts[i], txt = parts[i + 1], key = "v" + i;
      if (k === "nd") { out.push(<span key={key} style={nodeStyle(null)}>{txt}</span>); continue; }
      if ((k === "s" || k === "t") && txt === k) { out.push(<span key={key} style={nodeStyle(k)}>{txt}</span>); continue; }
      out.push(<span key={key} style={{ color: erRolle12(k) ? ROLLE12[k].c : undefined, fontWeight: 600 }}>{txt}</span>);
    }
  }
  return out;
}
