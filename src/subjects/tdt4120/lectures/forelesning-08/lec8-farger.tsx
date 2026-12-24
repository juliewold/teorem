// Forelesning 8: én rollepalett for hele forelesningen, etter samme prinsipp som forelesning 7 (visuell standard, avsnitt 31–33).
// Hver rolle har én brikke (chip8). Brikken gir tekstfarge, kantfarge og bakgrunn, og brukes likt i figur, pseudokode,
// variabelpanel, tabeller, kø/stakk og gul boks. Brikkene er ugjennomsiktige og like i lys og mørk modus.
// Kantene i grafen bruker de samme rollene for kanttyper (tree, back, fwd, cross) og aktiv kant (cur), slik at forklaringen
// og figuren bruker samme farge.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { rt, mathSplit } from "../../../../components/lesson/teachingText";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import "./lec8.css";
import { mixWhite } from "../shared/felles-farger";

// Rolle -> farge. Variabler, verdier, kanttyper og komponenter har hver sin farge.
// ok er bekreftet sant eller ferdig resultat (grønn), bad er falsk eller tap (rød), dim er inaktiv, t er nøytral (node og tall uten variabel).
export const CHIP8 = {
  u: "#1d4ed8",      // noden vi behandler nå (blå)
  v: "#0e7490",      // nabo vi sjekker (cyan)
  Q: "#4d7c0f",      // køen Q, front til bak (oliven)
  S: "#be185d",      // stakken S, kallstakken (rosa)
  d: "#c2410c",      // d: avstand i BFS, starttid i DFS (oransje)
  f: "#6d28d9",      // f: sluttid i DFS (lilla)
  pi: "#92400e",     // π: forgjenger (brun)
  time: "#a21caf",   // time: klokken i DFS (fuchsia)
  s: "#0f766e",      // s: startnoden (grønnturkis)
  p: "#a16207",      // p: prioritet i H9 (gull)
  list: "#4338ca",   // resultatlisten i topologisk sortering og rekkefølgen i H9 (indigo)
  ok: "#166534",     // sann sammenligning, og endelig resultat (grønn)
  bad: "#b91c1c",    // falsk sammenligning (rød)
  dim: "#64748b",    // inaktiv eller fjernet (grå)
  t: "#1c1917",      // nøytral: node, tall uten variabel (hvit med grå kant)
  tree: "#16a34a",   // trekant: kanten vi går gjennom første gang (grønn)
  back: "#dc2626",   // bakoverkant: sykel (rød, stiplet i grafen)
  fwd: "#8b5cf6",    // forover-kant (fiolett)
  cross: "#a16207",  // kryss-kant (gulbrun)
  cur: "#d97706",    // kanten vi undersøker nå (guloransje, skilles fra rød bakoverkant og falsk)
  k1: "#4338ca", k2: "#4d7c0f", k3: "#0f766e", k4: "#be185d", k5: "#92400e", k6: "#475569" // sterke komponenter (egne farger, ikke brukt til variabler)
} as const;
export type Role8 = keyof typeof CHIP8;
const isRole = (name: string): name is Role8 => name in CHIP8;

// Mørke varianter i kodevinduet (alltid mørkt). Samme rolle, bare lysere.
export const WIN8 = {
  "--w-u": "#93c5fd", "--w-v": "#67e8f9", "--w-Q": "#bef264", "--w-S": "#f9a8d4", "--w-d": "#fdba74",
  "--w-f": "#c4b5fd", "--w-pi": "#e0b07a", "--w-time": "#f0abfc", "--w-s": "#5eead4", "--w-p": "#facc15",
  "--w-list": "#a5b4fc", "--w-ok": "#86efac", "--w-bad": "#fca5a5", "--w-dim": "#94a3b8", "--w-t": "#e5e7eb",
  "--w-tree": "#4ade80", "--w-back": "#f87171", "--w-fwd": "#c4b5fd", "--w-cross": "#facc15", "--w-cur": "#fcd34d",
  "--w-k1": "#a5b4fc", "--w-k2": "#bef264", "--w-k3": "#5eead4", "--w-k4": "#f9a8d4", "--w-k5": "#e0b07a", "--w-k6": "#cbd5e1"
} as CSSProperties;
// Pseudokode: samme rolle, samme farge (lys variant i det mørke vinduet). "π" i kode er samme rolle som pi.
export const VCODE8 = {
  u: "var(--w-u)", v: "var(--w-v)", Q: "var(--w-Q)", S: "var(--w-S)", d: "var(--w-d)", f: "var(--w-f)",
  pi: "var(--w-pi)", "π": "var(--w-pi)", time: "var(--w-time)", s: "var(--w-s)", p: "var(--w-p)", list: "var(--w-list)"
};
// Blanding mot hvitt, så bakgrunnen er ugjennomsiktig og lik i begge moduser.
// Nøytral brikke (rolle t): hvit med grå kant.
const NOYTRAL = { color: "#1c1917", border: "#78716c", background: "#ffffff" };

// Stilen til en brikke med rollen name. Brukes direkte i inline style, så samme rolle gir samme stil overalt.
export function chip8(name: string) {
  if (!isRole(name) || name === "t") return NOYTRAL;
  const c = CHIP8[name];
  return { color: c, border: c, background: mixWhite(c, 0.06) };
}

// Tekstfarge for ord direkte på sidens bakgrunn. Bruker CSS-variablene i lec8.css, som er lysere i mørk modus.
export function txt8(name: string) {
  return isRole(name) && name !== "t" ? `var(--t8-${name})` : "var(--fg)";
}

// Verdi som firkant ({{rolle:verdi}}). Samme form og farge som i figur, tabell, variabelpanel og gul boks.
function box8(name: string, val: string, key: string) {
  const ch = chip8(name);
  return (
    <span key={key} data-chip={name} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: 30, height: 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: 6, border: "2px solid " + ch.border, background: ch.background, color: ch.color,
      fontWeight: 600, fontSize: 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}

// Variabler i ren tekst får sin rolle automatisk: u, v, Q, S, s, time, d[X], f[X], π[X] og u.d / v.d / u.f / v.f / u.π / v.π.
// Ord som inneholder bokstaven (for eksempel «vært» eller «på»), får aldri farge.
const LB = "(?<![A-Za-zÆØÅæøåπ])", RB = "(?![A-Za-zÆØÅæøåπ])";
const AUTO8 = new RegExp(LB + "(u\\.d|v\\.d|d\\[[^\\]]+\\]|u\\.f|v\\.f|f\\[[^\\]]+\\]|u\\.π|v\\.π|π\\[[^\\]]+\\]|time|u|v|Q|S|s)" + RB, "g");
function autoRole(t: string) {
  if (/^(u\.d|v\.d|d\[)/.test(t)) return "d";
  if (/^(u\.f|v\.f|f\[)/.test(t)) return "f";
  if (/^(u\.π|v\.π|π\[)/.test(t)) return "pi";
  return t;
}
function auto(s: string, prefix: string, paper: boolean) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  AUTO8.lastIndex = 0;
  while ((m = AUTO8.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const role = autoRole(m[0]);
    out.push(<span key={prefix + "a" + k++} data-chip={role} style={{ color: paper ? txt8(role) : chip8(role).color, fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Markup i simuleringene: {{rolle:verdi}} er en firkant, [[rolle:tekst]] er farget tekst (sann = ok, falsk = bad).
const MARK8 = /\{\{(\w+):([^}]*)\}\}|\[\[(\w+):([^\]]*)\]\]/g;
export function lt8(s: string, paper = false) {
  const out: ReactNode[] = [];
  let last = 0, idx = 0;
  let m: RegExpExecArray | null;
  MARK8.lastIndex = 0;
  while ((m = MARK8.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx, paper));
    if (m[1] !== undefined) {
      out.push(box8(m[1], m[2], "b" + idx));
    } else {
      out.push(<span key={"c" + idx} data-chip={m[3]} style={{ color: paper ? txt8(m[3]) : chip8(m[3]).color, fontWeight: 600 }}>{m[4]}</span>);
    }
    idx++;
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx, paper));
  return out;
}

// Rik tekst på sidens bakgrunn (forklaringer i fordypninger, og teksten rundt simuleringene).
// [[rolle:tekst]] får rollens farge, med formler (\$...\$) inni. Resten er vanlig rt-tekst.
export function rt8(s: string) {
  const toks = s.split(/(\[\[\w+:[^\]]+\]\])/);
  const out: ReactNode[] = [];
  toks.forEach((t, i) => {
    if (!t) return;
    const cm = t.match(/^\[\[(\w+):([^\]]+)\]\]$/);
    if (cm) {
      out.push(<span key={"c" + i} data-chip={cm[1]} style={{ color: txt8(cm[1]), fontWeight: 600 }}>{mathSplit(cm[2], "c" + i)}</span>);
      return;
    }
    out.push(<Fragment key={"t" + i}>{rt(t)}</Fragment>);
  });
  return out;
}

// Variabelpanelet: navn i rollens farge, og verdi som brikke. Ingen forklaringstekst her; den står i gul boks.
// Rollen følger av navnet.
export type Var8 = readonly [name: string, value: string | number];
export function VarsPanel8({ vars }: { vars: readonly Var8[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const r = autoRole(name);
        const ch = chip8(r);
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: txt8(r) }}>{name}</span>
            <span data-chip={r} style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + ch.border, color: ch.color, background: ch.background,
              fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: banner (overskrift med beregning), what (én kort forklaring).
// final: siste steg, som starter med «Ferdig!» i grønt.
export function YellowBox8({ st, minH = 96 }: { st: { banner: string; what: string; final?: boolean }; minH?: number }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {st.banner && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{st.final && <span style={{ color: "#166534", fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{lt8(st.banner)}</div>}
      {st.what && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt8(st.what)}</div>}
    </div>
  );
}

// Nabomatrisen: verdiene er nøytrale firkanter, og rader og kolonner er noder.
export function TabellBoks({ ids, rows }: { ids: readonly string[]; rows: readonly { label: string; get: (id: string) => ReactNode }[] }) {
  const cols = `auto repeat(${ids.length}, minmax(36px, 1fr))`;
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols, gap: 5, alignItems: "center", margin: "6px 0", maxWidth: "100%", overflowX: "auto" }}>
      <span />
      {ids.map(v => <span key={"h" + v} style={{ textAlign: "center", fontWeight: 600, fontSize: 14, borderRadius: 999, border: "1px solid #78716c", padding: "1px 6px", background: "#ffffff", color: "#1c1917" }}>{v}</span>)}
      {rows.map((r, k) => (
        <Fragment key={"r" + k}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)", paddingRight: 4 }}>{r.label}</span>
          {ids.map(v => {
            const ch = chip8("t");
            return (
              <span key={r.label + v} data-chip="t" style={{ border: "2px solid " + ch.border, borderRadius: 8, minHeight: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", color: ch.color, background: ch.background, fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums" }}>{r.get(v)}</span>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}

type Column = { label: string; role: Role8; get: (id: string) => ReactNode };
export function NodeVerdier({ ids, columns }: { ids: readonly string[]; columns: readonly Column[] }) {
  return (
    <table className="lec8-node-values" aria-label="Nodeverdier">
      <thead>
        <tr>
          <th scope="col">Node</th>
          {columns.map(column => <th key={column.label} scope="col" style={{ color: txt8(column.role) }}>{column.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {ids.map(id => <tr key={id}>
          <th scope="row"><span>{id}</span></th>
          {columns.map(column => {
            const color = chip8(column.role);
            return <td key={column.label}><span data-chip={column.role} style={{
              borderColor: color.border, color: color.color, background: color.background,
            }}>{column.get(id)}</span></td>;
          })}
        </tr>)}
      </tbody>
    </table>
  );
}

// Kø eller stakk som rekke av firkanter i rollens farge. Front og bak (eller bunn og topp) er merket med tekst.
type RekkeProps = { tittel: string; items: readonly string[]; role: Role8; tom: string; venstre?: string; hoyre?: string };
export function Rekke8({ tittel, items, role, tom, venstre, hoyre }: RekkeProps) {
  const ch = chip8(role);
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: txt8(role) }}>{tittel}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 42 }}>
        {venstre && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{venstre}</span>}
        {items.length ? items.map((x, i) => (
          <span key={i} data-chip={role} style={{ border: "2px solid " + ch.border, borderRadius: 8, padding: "4px 10px", fontWeight: 600, fontSize: 16, color: ch.color, background: ch.background, minWidth: 36, textAlign: "center" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{tom}</span>}
        {hoyre && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{hoyre}</span>}
      </div>
    </div>
  );
}
