// @ts-nocheck
// Forelesning 10: én fargestandard for variablene. Samme variabel har samme farge i graf, pseudokode, variabelpanel,
// tabeller, kø, matematikk og gul boks. Fargene er egne CSS-variabler (--c10-*), med lys og mørk variant, så de
// følger appens temaknapp. De gamle --v-* tokenene i forelesninger.css er ikke endret, fordi godkjente forelesninger bruker dem.
//
// Regler (gjelder også kommende forelesninger, se docs/standarder/visuell-standard-simulering.md, avsnitt 17):
//  - blå og turkis (cyan/teal) brukes ikke samtidig som variabelfarger
//  - hver variabel har sin egen tonefamilie: blå, fiolett, skifer, oransje, grønn, gull, rosa, brun, turkis
//  - oransje og brun, og gull og brun, ligner hverandre. Brun er mørkest, oransje er klarest.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

// Lys og mørk variant for hver variabel. Verdiene er kontrollert for kontrast mot hvit og mørk bakgrunn.
const C10 = {
  u:   { light: "#2563eb", dark: "#7fb0ff" },   // blå: noden vi behandler
  v:   { light: "#7c3aed", dark: "#c4b5fd" },   // fiolett: den andre noden i kanten
  s:   { light: "#475569", dark: "#cbd5e1" },   // skifer: startnoden
  d:   { light: "#c2410c", dark: "#fb923c" },   // oransje: estimat for avstand (også u.d + w, som er et d-tall). Lys variant har 5,2:1 mot hvit.
  w:   { light: "#4d7c0f", dark: "#bef264" },   // oliven: kantvekt. Skiller seg fra v (fiolett) og d (oransje). Grønn «ja» er mørkere (#166534).
  pi:  { light: "#a16207", dark: "#fde68a" },   // gull: forelder i treet (π). Tre-kanter tegnes i samme farge.
  Q:   { light: "#db2777", dark: "#f9a8d4" },   // rosa: prioritetskøen
  S:   { light: "#78350f", dark: "#c08457" },   // brun: mengden av ferdige noder
  key: { light: "#0f766e", dark: "#5eead4" }    // turkis: key i Prim (bare i Prim-figurene)
};

// Mørke varianter i mørk modus og lyse i lys modus, som CSS-variabler. Settes én gang når modulen lastes.
if (typeof document !== "undefined" && !document.getElementById("c10-farger")) {
  const light = Object.entries(C10).map(([k, c]) => `--c10-${k}: ${c.light};`).join(" ");
  const dark = Object.entries(C10).map(([k, c]) => `--c10-${k}: ${c.dark};`).join(" ");
  const st = document.createElement("style");
  st.id = "c10-farger";
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
  document.head.appendChild(st);
}

export const VCOL10 = {
  u: "var(--c10-u)",
  v: "var(--c10-v)",
  s: "var(--c10-s)",
  d: "var(--c10-d)",
  "π": "var(--c10-pi)",
  Q: "var(--c10-Q)",
  S: "var(--c10-S)",
  w: "var(--c10-w)",
  k: "var(--c10-d)",     // u.d + w er et d-tall, så det får d-fargen
  key: "var(--c10-key)"
};

// Pseudokoden bruker samme farger som variabelpanelet.
export const VCODE10 = { ...VCOL10 };

// Mørkt kodevindu (alltid mørkt): de lyse variantene av samme tokens.
export const WIN10 = {
  "--c10-u": C10.u.dark, "--c10-v": C10.v.dark, "--c10-s": C10.s.dark, "--c10-d": C10.d.dark,
  "--c10-w": C10.w.dark, "--c10-pi": C10.pi.dark, "--c10-Q": C10.Q.dark, "--c10-S": C10.S.dark, "--c10-key": C10.key.dark
};

// Kantfarger. Aktiv kant (den som relakseres nå) er fri for variabelfarge, og er tegnet i tekstfarge med tykk strek.
// Forelderkanter (π) har π-fargen. Negative vekter er røde, og er tydelig forskjellige fra variablene.
export const EDGE10 = { cur: "var(--fg)", tree: "var(--c10-pi)", plain: "#94a3b8", neg: "#dc2626", rej: "#64748b" };

// Tilstand til noden: hvit = ikke nådd (d = ∞), grå = har et estimat, svart = ferdig (Dijkstra og DAG-SP).
export const STATE10 = {
  w: { fill: "var(--surface)", stroke: "var(--fg)", text: "var(--fg)", op: 1 },
  g: { fill: "#94a3b8", stroke: "#475569", text: "var(--fg)", op: 0.42 },
  b: { fill: "#1e293b", stroke: "#0f172a", text: "#ffffff", op: 1 }
};

// Den gule forklaringsboksen har lys bakgrunn i begge moduser. Her brukes mørke varianter, med god kontrast mot #fef3c7.
export const YBOX10 = { u: "#1d4ed8", v: "#6d28d9", s: "#334155", d: "#c2410c", w: "#4d7c0f", "π": "#854d0e", Q: "#be185d", S: "#78350f", key: "#0f766e", ok: "#166534", bad: "#b91c1c", t: "#1c1917" };

// Mellomtoner for matematikk i KaTeX (KaTeX kan ikke bruke CSS-variabler). Lesbare både på lys og mørk bakgrunn.
// Kontrast: hver farge er minst ca. 3:1 mot hvit bakgrunn og mot den mørke bakgrunnen. Grå s og brun S var for svake i mørk modus.
const MATH_COL = { u: "#3b82f6", v: "#8b5cf6", s: "#7a8599", d: "#ea580c", w: "#65a30d", Q: "#ec4899", S: "#b07a4f" };

// Tekst i gul boks og forklaringer (avsnitt 33 og 36):
//  - [[nøkkel:tekst]] farger teksten med variabelens farge. Nøkkel er u, v, d, w, π, Q, S, key, ok (sann/ja) eller bad (falsk/nei).
//  - {{t:navn}} er et nodenavn: nøytral hvit brikke med grå kant. Nodenavn farges aldri som variabel.
//  - {{nøkkel:tekst}} er en variabelbrikke (samme form som verdibokser i figuren).
//  - Enkeltbokstaver u, v, d, w, π, Q og S i ren tekst farges automatisk. Bokstaver inne i ord farges aldri.
const RE10 = /(?<![\p{L}\p{N}_])(u|v|d|w|π|Q|S)(?![\p{L}\p{N}_])/gu;
const MARK10 = /\[\[([^:\]]+):([^\]]*)\]\]|\{\{([^:}]+):([^}]*)\}\}/gu;
const colOf10 = (k, pal) => pal[k] || (k === "pi" ? pal["π"] : undefined) || "var(--fg)";
function autoPlain10(s, pal, pfx) {
  const out = [];
  let last = 0, m, k = 0;
  RE10.lastIndex = 0;
  while ((m = RE10.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<span key={pfx + "a" + k++} style={{ color: colOf10(m[1], pal), fontWeight: 600 }}>{m[1]}</span>);
    last = m.index + m[1].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
export function lt10(s, pal = VCOL10) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, k = 0;
  MARK10.lastIndex = 0;
  while ((m = MARK10.exec(s))) {
    if (m.index > last) out.push(...autoPlain10(s.slice(last, m.index), pal, "p" + k));
    if (m[1] !== undefined) {
      out.push(<span key={"c" + k} style={{ color: colOf10(m[1], pal), fontWeight: 600 }}>{m[2]}</span>);
    } else if (m[3] === "t") {
      out.push(<span key={"c" + k} data-chip="t" style={{ display: "inline-block", padding: "0 5px", margin: "0 2px", borderRadius: 6, border: "1px solid #78716c", background: "#ffffff", color: "#1c1917", fontWeight: 600 }}>{m[4]}</span>);
    } else {
      const col = colOf10(m[3], pal);
      out.push(<span key={"c" + k} data-chip={m[3]} style={{ display: "inline-block", padding: "0 5px", margin: "0 2px", borderRadius: 6, border: "2px solid " + col, background: "#ffffff", color: col, fontWeight: 600 }}>{m[4]}</span>);
    }
    k++;
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...autoPlain10(s.slice(last), pal, "e"));
  return out;
}

// Hjelpere som bygger markup for tekst og gul boks. Verdier, vekter og nodenavn får alltid rollefarge eller nøytral brikke.
const fmt10 = v => (v === null || v === undefined || v === Infinity ? "∞" : v < 0 ? "−" + (-v) : String(v));
export const nd10 = n => "{{t:" + n + "}}";                       // nodenavn (nøytral brikke)
export const dK10 = v => "[[d:" + fmt10(v) + "]]";                  // d-verdi
export const wK10 = w => "[[w:" + fmt10(w) + "]]";                  // kantvekt
export const vd10 = n => nd10(n) + "[[d:.d]]";                      // n.d
export const vpi10 = n => nd10(n) + "[[π:.π]]";                     // n.π
export const ok10 = t => "[[ok:" + t + "]]";                        // sann, ja, bekreftet
export const bad10 = t => "[[bad:" + t + "]]";                      // falsk, nei, tap

// Hvilken variabel et navn i variabelpanelet tilhører. «u.d» og «v.d» er d, «v.π» er π, «w(u,v)» er w.
export function varKey(name) {
  const dot = name.match(/\.([dπ])$/);
  if (dot) return dot[1];
  if (name.startsWith("d[")) return "d";
  if (name.startsWith("w(")) return "w";
  if (name.startsWith("π[")) return "π";
  return name;
}

// Variabelpanelet: navn og verdi i variabelens farge. Forklaringen står i den gule boksen.
export function VarsPanel10({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL10[varKey(name)] || "var(--fg)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Farger fra YBOX10 for kontrast.
// final: siste steg. Overskriften starter med «Ferdig!» i grønt (avsnitt 31).
export function YellowBox10({ eq, txt, minH = 96, extra = null, final = false }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{final && <span style={{ color: YBOX10.ok, fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{lt10(eq, YBOX10)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt10(txt, YBOX10)}</div>}
      {extra}
    </div>
  );
}

// Variabler i matematikk (KaTeX) får samme farge som i grafen, panelet og den gule boksen. Gjelder bare
// enkeltbokstaver i $...$, ikke funksjonsnavn som \min og \lg. π får egen farge.
export function colourMath(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\$([^$]+)\$/g, (m, inner) => {
    let x = inner.replace(/\\pi(?![A-Za-z])/g, "\\color{#a16207}{\\pi}");
    x = x.replace(/(?<![\\A-Za-z])(u|v|d|w|Q|S|s)(?![A-Za-z])/g, (c) => "\\color{" + MATH_COL[c] + "}{" + c + "}");
    return "$" + x + "$";
  });
}
export function rtc(t) {
  return rt(colourMath(t));
}
