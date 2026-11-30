// @ts-nocheck
// Forelesning 7: én fargestandard for variablene, brukt i pseudokode, variabelpanel, figur, gul boks og tekst.
// Fargene er de delte variablene --v-* (shared/felles-farger.ts). Variabelnavnet bestemmer fargen, også på tvers av simuleringene.
// Samme variabel har samme farge i hele forelesningen. Tabellen i docs/visuell-standard-simulering.md er utvidet for F7.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";

export const VCOL7 = {
  A: "var(--v-A)",     // valgte aktiviteter (grønnturkis)
  k: "var(--v-k)",     // siste valgte aktivitet (fuchsia)
  m: "var(--v-m)",     // aktiviteten vi vurderer nå (gul-amber)
  s: "var(--v-L)",     // starttid s[m] (cyan)
  f: "var(--v-B)",     // sluttid f[k] / f (indigo)
  i: "var(--v-i)",     // nummer på sammenslåingen (blå)
  n: "var(--v-z)",     // antall tegn (skiferblå)
  Q: "var(--v-C)",     // prioritetskø Q (oliven)
  x: "var(--v-R)",     // første tre i køen, venstre barn (rose)
  y: "var(--v-y)",     // andre tre i køen, høyre barn (lime)
  z: "var(--v-n)",     // ny node z (rosa)
  freq: "var(--v-p)",  // frekvens (brun)
  v: "var(--v-L)",     // verdi v[i] (cyan)
  w: "var(--v-d)",     // vekt w[i] (gul)
  W: "var(--v-z)",     // kapasitet (skiferblå)
  rest: "var(--v-q)",  // gjenværende kapasitet (turkis)
  c: "var(--v-key)",   // beste verdi så langt (lilla)
  C: "var(--v-d)",     // bitstrengen C (gul, samme som C[i]). Tegnmengden C i Huffman står bare i koden
  T: "var(--v-ptr)",   // kodetreet T (himmelblå)
  bits: "var(--v-d)",  // bitstrengen C[i] (gul)
  "C[i]": "var(--v-d)", // biten vi leser nå (gul, samme som bitstrengen)
  tegn: "var(--v-r)",  // tegn som er skrevet ut (grønn, samme som ch)
  brøk: "var(--v-q)",  // brøkdelen av en gjenstand som tas (turkis, samme som rest)
  verdi: "var(--v-r)", // samlet verdi i ryggsekken (grønn)
  ch: "var(--v-r)",    // tegnet som skrives ut (grønn)
};

// Pseudokode: samme farge som variabelpanelet.
export const VCODE7 = {
  A: VCOL7.A, k: VCOL7.k, m: VCOL7.m, s: VCOL7.s, f: VCOL7.f, i: VCOL7.i, n: VCOL7.n, Q: VCOL7.Q,
  x: VCOL7.x, y: VCOL7.y, z: VCOL7.z, freq: VCOL7.freq, v: VCOL7.v, w: VCOL7.w, W: VCOL7.W, rest: VCOL7.rest,
  c: VCOL7.c, C: VCOL7.C, T: VCOL7.T, bits: VCOL7.bits, ch: VCOL7.ch, "T.root": VCOL7.T,
};

// Mørkt kodevindu: lysere varianter, slik at fargene er lesbare på mørk bakgrunn i begge moduser.
export const WIN7 = {
  "--v-A": "#5ee0d2", "--v-k": "#e879f9", "--v-m": "#facc15", "--v-L": "#67d4f7", "--v-B": "#a5b4fc",
  "--v-i": "#7fb0ff", "--v-z": "#cbd5e1", "--v-C": "#a3e635", "--v-R": "#ff9fb8", "--v-y": "#bef264",
  "--v-n": "#ff8dc2", "--v-p": "#e0b07a", "--v-d": "#fbbf24", "--v-q": "#67e8f9", "--v-key": "#c4a7ff",
  "--v-ptr": "#7dd3fc", "--v-r": "#7ee69b"
};

// Tallboks i tekst: [[vNAVN:tekst]] gir fargede ord i variabelens farge.
const MARK7 = /\[\[v([A-Za-z]+):([^\]]*)\]\]|\[\[([A-Za-z]+):([^\]]*)\]\]/g;
export function lt7(s) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, idx = 0;
  MARK7.lastIndex = 0;
  while ((m = MARK7.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const key = m[1] !== undefined ? m[1] : m[3];
    const text = m[1] !== undefined ? m[2] : m[4];
    const col = VCOL7[key] || "var(--fg)";
    out.push(<span key={"c" + idx++} style={{ color: col, fontWeight: 800 }}>{text}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Variabelpanelet: navn og verdi i variabelfarge, og en kort forklaring der variabelen brukes.
export function VarsPanel7({ vars, desc }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL7[name] || "var(--fg)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
            {desc && desc[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) med formel og tallbokser, og en kort forklaring (txt).
export function YellowBox7({ eq, txt, minH = 96, extra = null }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{lt7(eq)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt7(txt)}</div>}
      {extra}
    </div>
  );
}
