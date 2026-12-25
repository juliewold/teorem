import { Fragment } from "react";
import { medNotasjon } from "../../../../components/lesson/notation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { SHADES, type FlowRole } from "./farger";

const KEYWORDS = new Set(["if", "else", "for", "to", "return", "while", "each", "in", "then", "or", "and", "do", "with"]);
// p er den forøkende stien. c_f(p) er flaskehalsen, og c_f(u, v) er restkapasiteten. G_f er ikke flyt.
const ROLE_OF: Record<string, FlowRole | undefined> = { s: "s", t: "t", c: "c", f: "f", p: "o", c_f: "cf", d: "d", D: "D", Q: "Q" };
// Kodevinduet er alltid mørkt, så rollene bruker den mørke varianten.
const styleOf = (role: FlowRole | undefined) => role && { color: SHADES[role].dark, fontWeight: 600 };
const symbolStyle = (symbol: string, whole = symbol) => styleOf(ROLE_OF[whole] ?? ROLE_OF[symbol]);

function colourLine(line: string) {
  const words = (text: string, key: string | number) => (
    <Fragment key={key}>{(text.match(/[A-Za-z]+|\s+|[^A-Za-z\s]/g) || []).map((part, n) => (
      <span key={n} style={KEYWORDS.has(part) ? { fontWeight: 600, color: "#e2e8f0" } : symbolStyle(part)}>{part}</span>
    ))}</Fragment>
  );
  return line.split(/(c_f\(p\))/).map((part, n) => (part === "c_f(p)"
    ? <span key={n} style={styleOf("D")}>{medNotasjon(part)}</span>
    : <Fragment key={n}>{medNotasjon(part, words, symbolStyle)}</Fragment>));
}

export function FlowCode(props: { lines: readonly CodeLine[]; title?: string; active?: string[]; fontSize?: number }) {
  return <PseudocodeWindow {...props} colorLine={colourLine} />;
}
