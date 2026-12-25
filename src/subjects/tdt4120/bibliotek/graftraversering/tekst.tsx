// Tekst med rollefarger: i simuleringene (stepText) og på siden (pageText).
import { Fragment, type ReactNode } from "react";
import { mathSplit, rt } from "../../../../components/lesson/teachingText";
import { chip, roleOf, textColour } from "./farger";

// Verdi som firkant ({{rolle:verdi}}). Samme form og farge som i figur, tabell, variabelpanel og gul boks.
function box(name: string, val: string, key: string) {
  const ch = chip(name);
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
const AUTO = new RegExp(LB + "(u\\.d|v\\.d|d\\[[^\\]]+\\]|u\\.f|v\\.f|f\\[[^\\]]+\\]|u\\.π|v\\.π|π\\[[^\\]]+\\]|time|u|v|Q|S|s)" + RB, "g");
function auto(s: string, prefix: string, paper: boolean) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  AUTO.lastIndex = 0;
  while ((m = AUTO.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const role = roleOf(m[0]);
    out.push(<span key={prefix + "a" + k++} data-chip={role} style={{ color: paper ? textColour(role) : chip(role).color, fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Markup i simuleringene: {{rolle:verdi}} er en firkant, [[rolle:tekst]] er farget tekst (sann = ok, falsk = bad).
const MARK = /\{\{(\w+):([^}]*)\}\}|\[\[(\w+):([^\]]*)\]\]/g;
export function stepText(s: string, paper = false) {
  const out: ReactNode[] = [];
  let last = 0, idx = 0;
  let m: RegExpExecArray | null;
  MARK.lastIndex = 0;
  while ((m = MARK.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx, paper));
    if (m[1] !== undefined) {
      out.push(box(m[1], m[2], "b" + idx));
    } else {
      out.push(<span key={"c" + idx} data-chip={m[3]} style={{ color: paper ? textColour(m[3]) : chip(m[3]).color, fontWeight: 600 }}>{m[4]}</span>);
    }
    idx++;
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx, paper));
  return out;
}

// Rik tekst på sidens bakgrunn (forklaringer i fordypninger, og teksten rundt simuleringene).
// [[rolle:tekst]] får rollens farge, med formler (\$...\$) inni. Resten er vanlig rt-tekst.
export function pageText(s: string) {
  const toks = s.split(/(\[\[\w+:[^\]]+\]\])/);
  const out: ReactNode[] = [];
  toks.forEach((t, i) => {
    if (!t) return;
    const cm = t.match(/^\[\[(\w+):([^\]]+)\]\]$/);
    if (cm) {
      out.push(<span key={"c" + i} data-chip={cm[1]} style={{ color: textColour(cm[1]), fontWeight: 600 }}>{mathSplit(cm[2], "c" + i)}</span>);
      return;
    }
    out.push(<Fragment key={"t" + i}>{rt(t)}</Fragment>);
  });
  return out;
}
