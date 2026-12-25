// Tekst med rollefarger, for forklaringene i simuleringene og tekstene under figurene.
import type { ReactNode } from "react";
import { ROLE_COLOURS, roleOf, textColour } from "./farger";

// Auto-farging av variabler i ren tekst. Nodenavnene A–E er IKKE variabler, og farges derfor aldri automatisk.
// Kantsettet A skrives som [[A:A]], og nodene skrives som vanlig tekst.
const LB = "(?<![A-Za-zÆØÅæøåπ])", RB = "(?![A-Za-zÆØÅæøåπ])";
const AUTO = new RegExp("\\.p" + RB + "|" + LB + "(x\\.p|key|rank|w\\(A\\)|π|S|Q|u|v|x|y|r|w)" + RB, "g");
const MARK = /\[\[([A-Za-zπ()]+):([^\]]*)\]\]/g;
// Nodenavn (A–E og G) er nøytrale hvite brikker med grå kant. Tall får rollen fra konteksten (avsnitt 33):
// rang, key og vekt farges med sin variabel. Andre tall er nøytrale. Konteksten er teksten rundt tallet.
const NODE = /(?<![A-Za-zÆØÅæøåπ])[A-EG](?![A-Za-zÆØÅæøåπ])|\d+(?:[.,]\d+)?/g;
function numRole(before: string, after: string) {
  const b = before.slice(-40), bl = b.toLowerCase(), a = after.toLowerCase();
  const sincePeriod = bl.slice(bl.lastIndexOf(".") + 1);
  if (/rang/.test(sincePeriod)) return "rank";
  if (/key/.test(bl.slice(-14))) return "key";
  if (/vekt/.test(bl.slice(-12)) || /^\s*<\s*key/.test(a)) return "w";
  if (/\+\s*$/.test(bl) || /^\s*\+/.test(a)) return "w";
  if (/=\s*$/.test(bl) && /\+/.test(bl.slice(-22))) return "w";
  return "t";
}
function plain(s: string, prefix: string, full: string, off: number) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  NODE.lastIndex = 0;
  while ((m = NODE.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (/\d/.test(m[0])) {
      const at = off + m.index;
      const role = numRole(full.slice(0, at), full.slice(at + m[0].length, at + m[0].length + 14));
      out.push(<span key={prefix + "n" + k++} style={{ color: textColour(role), fontWeight: 600 }}>{m[0]}</span>);
    } else out.push(<span key={prefix + "n" + k++} data-chip="t" style={{ display: "inline-block", minWidth: 20, textAlign: "center", padding: "0 4px", margin: "0 2px", borderRadius: 6, border: "1px solid #78716c", background: "#ffffff", color: ROLE_COLOURS.t, fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function auto(s: string, prefix: string, full: string, off: number) {
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  let m: RegExpExecArray | null;
  AUTO.lastIndex = 0;
  while ((m = AUTO.exec(s))) {
    if (m.index > last) out.push(...plain(s.slice(last, m.index), prefix + "p" + k, full, off + last));
    const key = roleOf(m[0]);
    out.push(<span key={prefix + "a" + k++} style={{ color: textColour(key), fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...plain(s.slice(last), prefix + "e", full, off + last));
  return out;
}
// Tekst med [[nøkkel:tekst]] (eksplisitt) og automatisk farging av variabler.
export function stepText(s: string) {
  const out: ReactNode[] = [];
  let last = 0, idx = 0;
  let m: RegExpExecArray | null;
  MARK.lastIndex = 0;
  while ((m = MARK.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx, s, last));
    const key = roleOf(m[1]);
    out.push(<span key={"c" + idx++} style={{ color: textColour(key), fontWeight: 600 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx, s, last));
  return out;
}
