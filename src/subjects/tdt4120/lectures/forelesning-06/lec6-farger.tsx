// Forelesning 6: én fargestandard for variablene, brukt i pseudokode, variabelpanel, figur, gul boks og tekst.
// Fargene er de delte variablene --v-* (shared/felles-farger.ts). Variabelnavnet bestemmer fargen.
// Tabellen står i docs/standarder/visuell-standard-simulering.md under «Farger» (avsnitt 4).
import { GUL_BOKS } from "../shared/felles-gul-boks";
import type { CSSProperties, ReactNode } from "react";

export const VCOL6 = {
  key: "var(--v-key)", // nøkkel i lageret (lilla)
  f: "var(--v-r)",     // antall måter f(n) i trappeeksemplet (grønn, som verdi-tabeller)
  n: "var(--v-z)",     // stavlengde / antall gjenstander (skiferblå)
  i: "var(--v-i)",     // lengden på første bit, eller gjenstanden vi vurderer (blå)
  j: "var(--v-j)",     // delproblemet vi regner ut nå (oransje)
  p: "var(--v-p)",     // priser p[i] (brun)
  r: "var(--v-r)",     // tabellen r: beste pris for lengde j (grønn)
  s: "var(--v-m)",     // tabellen s: første bit i beste kutt (gul-amber)
  q: "var(--v-q)",     // beste verdi så langt (turkis)
  t: "var(--v-k)",     // hjelpevariabel: verdi for et kandidatvalg («t temp» i lysarkene, fuchsia)
  c: "var(--v-key)",   // LCS-tabellen c: lengde av felles delsekvens (lilla)
  b: "var(--v-ptr)",   // pilene b: hvor verdien kom fra (himmelblå)
  X: "var(--v-A)",     // første tegnfølge (grønnturkis)
  Y: "var(--v-B)",     // andre tegnfølge (indigo)
  K: "var(--v-C)",     // ryggsekk-tabellen K (oliven)
  w: "var(--v-d)",     // vekter w[i] (gul)
  v: "var(--v-L)",     // verdier v[i] (cyan)
  W: "var(--v-z)",     // kapasitet (skiferblå, samme som n)
  x: "var(--v-A)",     // tegnet X[i] som skrives ut (grønnturkis)
  y: "var(--v-B)",     // tegnet Y[j] (indigo)
};

// Fargen til en variabel. Et navn uten egen farge får vanlig tekstfarge.
const farge6 = (navn: string) => (VCOL6 as Record<string, string | undefined>)[navn] ?? "var(--fg)";

// Tekst i en rute som er tonet i samme farge. Den blandes med tekstfargen, så den er lesbar i begge temaer.
export const paaTone = (farge: string) => `color-mix(in srgb, ${farge} 60%, var(--fg))`;

// Indekser vises som piller, verdier som firkanter.
const INDEKS6 = ["i", "j"];

// Gjenstandene i ryggsekktemaet: blå, lilla og grønn i alle figurer og simuleringer. Oransje er aktiv celle eller steg.
export const GJENSTAND6 = [VCOL6.i, VCOL6.key, VCOL6.r];
export const GJENSTAND_MK6 = ["i", "key", "r"]; // nøkler til pilspissene i ArrowDefs

// Pseudokode: samme farge som variabelpanelet.
export const VCODE6 = {
  n: VCOL6.n, i: VCOL6.i, j: VCOL6.j, p: VCOL6.p, r: VCOL6.r, s: VCOL6.s, q: VCOL6.q, t: VCOL6.t,
  c: VCOL6.c, b: VCOL6.b, X: VCOL6.X, Y: VCOL6.Y, K: VCOL6.K, w: VCOL6.w, v: VCOL6.v, W: VCOL6.W, x: VCOL6.x, y: VCOL6.y
};

// Mørkt kodevindu: lysere varianter, slik at fargene er lesbare på mørk bakgrunn i begge moduser.
export const WIN6 = {
  "--v-z": "#cbd5e1", "--v-i": "#7fb0ff", "--v-j": "#ffb07a", "--v-p": "#e0b07a", "--v-r": "#7ee69b",
  "--v-m": "#facc15", "--v-q": "#67e8f9", "--v-k": "#e879f9", "--v-key": "#c4a7ff", "--v-ptr": "#7dd3fc",
  "--v-A": "#5ee0d2", "--v-B": "#a5b4fc", "--v-C": "#a3e635", "--v-d": "#facc15", "--v-L": "#67d4f7"
} as CSSProperties;

// Tallboks med variabelfarge. {{navn:verdi}} er en firkant, {{pnavn:verdi}} er en indeks-pille.
// [[navn:tekst]] er fargede ord (variabelnavn i forklaringer).
const MARK6 = /\{\{(p?)([A-Za-z′]+):([^}]*)\}\}|\[\[([A-Za-z′]+):([^\]]*)\]\]/g;
function box6(pill: boolean, name: string, val: string, idx: number) {
  const col = farge6(name);
  return (
    <span key={"b" + idx} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + col, background: "#ffffff", color: col,
      fontWeight: 600, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}
function lt6(s: string) {
  const out: ReactNode[] = [];
  let last = 0, idx = 0;
  let m: RegExpExecArray | null;
  MARK6.lastIndex = 0;
  while ((m = MARK6.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[2] !== undefined) {
      out.push(box6(m[1] === "p", m[2], m[3], idx++));
    } else {
      out.push(<span key={"c" + idx++} style={{ color: farge6(m[4]), fontWeight: 600 }}>{m[5]}</span>);
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Variabelpanelet: navn og verdi i variabelfarge, og en kort forklaring der variabelen brukes.
export type Var6 = readonly [name: string, value: string | number];
export function VarsPanel6({ vars, desc }: { vars: readonly Var6[]; desc?: Record<string, string | undefined> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = farge6(name);
        const idx = INDEKS6.includes(name);
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: idx ? 30 : 38, height: idx ? 26 : 34, padding: "0 8px",
              borderRadius: idx ? 999 : 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{val}</span>
            {desc?.[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) med formel og tallbokser, og en kort forklaring (txt).
export function YellowBox6({ eq, txt, minH }: { eq: string; txt: string; minH: number }) {
  return (
    <div aria-live="polite" className="lys-flate" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{lt6(eq)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt6(txt)}</div>}
    </div>
  );
}
