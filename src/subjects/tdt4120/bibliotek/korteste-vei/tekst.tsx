import type { ReactNode } from "react";
import { PATH_COLORS } from "./farger";
import type { Relaxation } from "./relax";

// Tekst i gul boks og forklaringer (avsnitt 33 og 36):
//  - [[nøkkel:tekst]] farger teksten med variabelens farge. Nøkkel er u, v, d, w, π, Q, S, key, ok (sann/ja) eller bad (falsk/nei).
//  - {{t:navn}} er et nodenavn: nøytral hvit brikke med grå kant. Nodenavn farges aldri som variabel.
//  - {{nøkkel:tekst}} er en variabelbrikke (samme form som verdibokser i figuren).
//  - Enkeltbokstaver u, v, d, w, π, Q og S i ren tekst farges automatisk. Bokstaver inne i ord farges aldri.
const VARIABLE = /(?<![\p{L}\p{N}_])(u|v|d|w|π|Q|S)(?![\p{L}\p{N}_])/gu;
const MARKUP = /\[\[([^:\]]+):([^\]]*)\]\]|\{\{([^:}]+):([^}]*)\}\}/gu;
type Palette = Record<string, string>;
const colorOf = (k: string, pal: Palette) => pal[k] || (k === "pi" ? pal["π"] : undefined) || "var(--fg)";
function plainText(s: string, pal: Palette, pfx: string) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  VARIABLE.lastIndex = 0;
  while ((m = VARIABLE.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<span key={pfx + "a" + k++} style={{ color: colorOf(m[1], pal), fontWeight: 600 }}>{m[1]}</span>);
    last = m.index + m[1].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
export function markedText(s: string, pal: Palette = PATH_COLORS): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  MARKUP.lastIndex = 0;
  while ((m = MARKUP.exec(s))) {
    if (m.index > last) out.push(...plainText(s.slice(last, m.index), pal, "p" + k));
    if (m[1] !== undefined) {
      out.push(<span key={"c" + k} style={{ color: colorOf(m[1], pal), fontWeight: 600 }}>{m[2]}</span>);
    } else if (m[3] === "t") {
      out.push(<span key={"c" + k} data-chip="t" style={{ display: "inline-block", padding: "0 5px", margin: "0 2px", borderRadius: 6, border: "1px solid #78716c", background: "#ffffff", color: "#1c1917", fontWeight: 600 }}>{m[4]}</span>);
    } else {
      const col = colorOf(m[3], pal);
      out.push(<span key={"c" + k} data-chip={m[3]} style={{ display: "inline-block", padding: "0 5px", margin: "0 2px", borderRadius: 6, border: "2px solid " + col, background: "#ffffff", color: col, fontWeight: 600 }}>{m[4]}</span>);
    }
    k++;
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...plainText(s.slice(last), pal, "e"));
  return out;
}

/** A number as it is written in figures and text, with a real minus sign and ∞. */
export const showNumber = (value: number | null | undefined) =>
  value === null || value === undefined || value === Infinity ? "∞" : value < 0 ? `−${-value}` : String(value);

// Hjelpere som bygger markup for tekst og gul boks. Verdier, vekter og nodenavn får alltid rollefarge eller nøytral brikke.
export const nodeName = (node: string) => `{{t:${node}}}`;
export const dValue = (value: number) => `[[d:${showNumber(value)}]]`;
export const wValue = (weight: number) => `[[w:${showNumber(weight)}]]`;
export const dOf = (node: string) => `${nodeName(node)}[[d:.d]]`;
export const piOf = (node: string) => `${nodeName(node)}[[π:.π]]`;
export const yes = (text: string) => `[[ok:${text}]]`;
export const no = (text: string) => `[[bad:${text}]]`;

/** The comparison in line 1 of Relax, with its answer. */
export const relaxComparison = ({ v, w, du, dv, sum, updated }: Relaxation) =>
  `${dOf(v)} = ${dValue(dv)} > ${dValue(du)} + ${wValue(w)} = ${dValue(sum)}?  ${updated ? yes("Ja") : no("Nei")}`;

/** Why v.d changed, or why it stayed the same. */
export function explainRelax({ u, v, w, du, dv, sum, updated }: Relaxation, source = "s") {
  const via = `${nodeName(u)}: ${dValue(du)} + ${wValue(w)} = ${dValue(sum)}`;
  if (du === Infinity) return `${nodeName(u)} har ingen kjent vei fra ${nodeName(source)} ennå (${dOf(u)} = ∞), så kanten kan ikke gi ${nodeName(v)} en kortere vei.`;
  if (updated) return `Den nye veien via ${via}, og det er mindre enn ${dOf(v)} = ${dValue(dv)}. Derfor blir ${dOf(v)} = ${dValue(sum)}, og ${piOf(v)} peker på ${nodeName(u)}.`;
  return `Den nye veien via ${via}, og det er ikke mindre enn ${dOf(v)} = ${dValue(dv)}. Derfor beholder ${nodeName(v)} verdien sin, og ${piOf(v)} endres ikke.`;
}

/** The variables of a call to Relax, as the panel shows them. */
export const relaxVariables = ({ u, v, w, du, dv, sum, updated }: Relaxation): [name: string, value: string][] => [
  ["u", u], ["v", v], ["w(u,v)", showNumber(w)], [`${u}.d`, showNumber(du)],
  [`${v}.d`, updated ? `${showNumber(dv)} → ${showNumber(sum)}` : showNumber(dv)],
];

/** The distance to every node but the source. */
export const distanceList = (d: Record<string, number>, source = "s") =>
  Object.keys(d).filter(node => node !== source).map(node => `${nodeName(node)} = ${dValue(d[node])}`).join(", ");
