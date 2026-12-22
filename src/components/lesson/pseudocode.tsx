// Fargelegging av pseudokode i lærebokstil. Klassene (v-*, pk, pcom) ligger i components/lecture/forelesninger.css.
import { Fragment, type ReactNode } from "react";
import { medNotasjon } from "./notation";

/** Lokal palett: variabelnavn til CSS-klasse. */
export type PseudoPalette = Record<string, string>;

const PSEUDO_COL: PseudoPalette = { p: "v-p", r: "v-r", q: "v-q", x: "v-x", L: "v-L", R: "v-Rt", j: "v-j", i: "v-i", key: "v-key", A: "v-A", n: "v-n", m: "v-m", k: "v-k", u: "v-i", v: "v-n", Q: "v-j", s: "v-A", d: "v-d", f: "v-k", time: "v-m", w: "v-w", S: "v-m", C: "v-C", B: "v-B", l: "v-L", largest: "v-m", y: "v-y", z: "v-z", root: "v-ptr" };

// Fargelegger variabler (samme farger som forklaringene), nøkkelord i fet skrift og kommentarer i grått.
// Pekere og tellere i datastrukturene (S.top, head, tail, prev, next, T.size, T.num) får egne farger.
const PSEUDO_KW: Record<string, number> = { for: 1, to: 1, while: 1, and: 1, if: 1, else: 1, return: 1, error: 1 };
const PSEUDO_TOK: PseudoPalette = { "S.top": "v-ptr", "Q.head": "v-ptr", "Q.tail": "v-ptr", "L.head": "v-ptr", "x.prev": "v-ptr", "x.next": "v-ptr",
  "head": "v-ptr", "tail": "v-ptr", "prev": "v-ptr", "next": "v-ptr", "top": "v-ptr",
  "T.size": "v-m", "T.num": "v-m", "Q.length": "v-m", "x.key": "",
  "π": "v-pi", "TRUE": "pk", "FALSE": "pk", "NIL": "pk", "allocate": "pk", "free": "pk", "insert": "pk", "with": "pk" };
const PSEUDO_TOK_RE = new RegExp("(?:\\b(" + Object.keys(PSEUDO_TOK).concat(["for", "to", "while", "and", "if", "else", "return", "error", "key", "A", "i", "j", "n", "m", "k", "u", "v", "Q", "s", "d", "f", "time", "w", "S", "p", "q", "r", "x", "L", "R", "C", "B", "l", "largest", "y", "z", "root"])
  .sort((x, y) => y.length - x.length).map(t => t.replace(/[.]/g, "\\.")).join("|") + ")\\b|(π))", "g");
export function colorPseudo(text: string, pal?: PseudoPalette): ReactNode {
  // Linjer med senket eller hevet skrift deles først, så merkene ikke vises som tegn.
  return medNotasjon(text, (tekst, key) => <Fragment key={key}>{colorPseudoBit(tekst, pal)}</Fragment>);
}
function colorPseudoBit(text: string, pal?: PseudoPalette): ReactNode {
  if (pal) return colorPseudoPal(text, pal);
  const ci = text.indexOf("//");
  const code = ci >= 0 ? text.slice(0, ci) : text;
  const com = ci >= 0 ? text.slice(ci) : "";
  const out: ReactNode[] = [];
  let last = 0, idx = 0, m: RegExpExecArray | null;
  PSEUDO_TOK_RE.lastIndex = 0;
  while ((m = PSEUDO_TOK_RE.exec(code))) {
    const t = m[1] || m[2];
    if (m.index > last) out.push(<span key={"t" + idx++}>{code.slice(last, m.index)}</span>);
    let cls: string | undefined;
    if (Object.prototype.hasOwnProperty.call(PSEUDO_TOK, t)) cls = PSEUDO_TOK[t];
    else if (PSEUDO_COL[t]) cls = PSEUDO_COL[t];
    else if (PSEUDO_KW[t]) cls = "pk";
    out.push(cls ? <span key={"t" + idx++} className={cls}>{t}</span> : <span key={"t" + idx++}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < code.length) out.push(<span key={"t" + idx}>{code.slice(last)}</span>);
  if (com) out.push(<span key="com" className="pcom">{com}</span>);
  return out;
}

// Valgfri, lokal palett (opt-in). pal: { navn: CSS-klasse }. Nøkkelord vises i fet skrift som ellers.
function colorPseudoPal(text: string, pal: PseudoPalette): ReactNode {
  const esc = (k: string) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const names = Object.keys(pal).sort((a, b) => b.length - a.length);
  const all = names.concat(["for", "to", "downto", "while", "and", "or", "if", "else", "return"]);
  const re = new RegExp("(?<![A-Za-zÆØÅæøå0-9])(" + all.map(esc).join("|") + ")(?![A-Za-zÆØÅæøå0-9])", "g");
  const out: ReactNode[] = [];
  let last = 0, idx = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<span key={"t" + idx++}>{text.slice(last, m.index)}</span>);
    const t = m[1];
    out.push(<span key={"t" + idx++} className={Object.prototype.hasOwnProperty.call(pal, t) ? pal[t] : "pk"}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(<span key={"t" + idx}>{text.slice(last)}</span>);
  return out;
}
