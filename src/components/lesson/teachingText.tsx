import { Fragment, type ReactNode } from "react";
import { medNotasjon } from "./notation";
import { TeX } from "./TeX";
import { VB } from "./ValueBox";

// Rik tekst. [[farge:tekst]] gir farget tekst. {{rolle:verdi}} gir en verdiboks.
// Eksempel: {{cmp:5}} > {{key:4}} → Flytt {{moved:5}} mot høyre
// Matematikk: $...$ i tekst blir LaTeX (KaTeX). TeX brukes der formelen står direkte i JSX.

// Formler (mellom $-tegn) blir LaTeX, også inni fargede ord [[farge:...]].
export function mathSplit(s: string, key: string): ReactNode[] {
  const parts = s.split(/\$([^$]+)\$/); const out: ReactNode[] = [];
  parts.forEach((p, i) => {
    if (i % 2 === 1) out.push(<TeX key={key + "m" + i} s={p} />);
    else if (p) out.push(<Fragment key={key + "t" + i}>{medNotasjon(p)}</Fragment>);
  });
  return out;
}
// [[farge:tekst]] der teksten selv kan ha hakeparenteser, som i [[green:D = [0 3; 1 0]]].
const INNI = "((?:[^\\[\\]]|\\[(?:[^\\[\\]]|\\[[^\\[\\]]*\\])*\\])+)";
function fargeord(navn: string, grupper: boolean): string {
  return grupper ? "\\[\\[(" + navn + "):" + INNI + "\\]\\]" : "\\[\\[" + navn + ":" + INNI.replace(/^\(/, "(?:") + "\\]\\]";
}
export function rt(s: ReactNode): ReactNode {
  if (typeof s !== "string") return s;
  if (s.indexOf("$") < 0 && s.indexOf("[[") < 0) return rtPlain(s);
  const toks = s.split(new RegExp("(" + fargeord("\\w+", false) + ")"));
  const out: ReactNode[] = [];
  toks.forEach((t, i) => {
    if (!t) return;
    const cm = t.match(new RegExp("^" + fargeord("\\w+", true) + "$"));
    if (cm) { out.push(<span key={"c" + i} className={"c-" + cm[1]}>{mathSplit(cm[2], "c" + i)}</span>); return; }
    const parts = t.split(/\$([^$]+)\$/);
    parts.forEach((p, j) => {
      if (j % 2 === 1) out.push(<TeX key={"m" + i + "_" + j} s={p} />);
      else if (p) out.push(<Fragment key={"t" + i + "_" + j}>{rtPlain(p)}</Fragment>);
    });
  });
  return out;
}
function rtPlain(s: string): ReactNode {
  const out: ReactNode[] = []; const re = new RegExp(fargeord("\\w+", true) + "|\\{\\{(\\w+):([^}]+)\\}\\}", "g"); let last = 0; let m: RegExpExecArray | null; let k = 0;
  // Tekst uten senket eller hevet skrift legges inn som ren streng, slik som før.
  const leggTil = (tekst: string) => { const del = medNotasjon(tekst); out.push(typeof del === "string" ? del : <Fragment key={"p" + k++}>{del}</Fragment>); };
  while ((m = re.exec(s))) {
    if (m.index > last) leggTil(s.slice(last, m.index));
    if (m[1]) out.push(<span key={"r" + k++} className={"c-" + m[1]}>{medNotasjon(m[2])}</span>);
    else out.push(<VB key={"r" + k++} role={m[3]}>{m[4]}</VB>);
    last = re.lastIndex;
  }
  if (last < s.length) leggTil(s.slice(last));
  return out;
}
