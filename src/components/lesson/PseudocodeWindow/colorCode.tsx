import { Fragment, type ReactNode } from "react";
import { medNotasjon } from "../notation";

/** Variable name to colour. */
export type CodeColors = Record<string, string>;

/** The variable colours in teaching text and figures. The code window gives them light values. */
const VARIABLE_COLORS: CodeColors = {
  i: "var(--blue)",
  j: "var(--orange)",
  key: "var(--purple)",
  A: "var(--teal)",
  sum: "var(--amber)",
  n: "var(--pink)",
  m: "var(--amber)",
  x: "var(--green)",
};

const KEYWORDS = new Set(["for", "to", "while", "and", "if", "else", "return", "do", "then", "or", "not"]);

function colorWords(text: string, colors: CodeColors): ReactNode[] {
  return (text.match(/[A-Za-z_]+|\s+|[^A-Za-z_\s]/g) ?? []).map((part, index) => {
    if (KEYWORDS.has(part)) return <span key={index} style={{ fontWeight: 600, color: "var(--fg)" }}>{part}</span>;
    return <span key={index} style={colors[part] ? { color: colors[part], fontWeight: 600 } : undefined}>{part}</span>;
  });
}

/** Colours the variables in a line of pseudocode and emphasises keywords. Text in quotes stays plain. */
export function colorCode(text: string, colors: CodeColors = VARIABLE_COLORS): ReactNode {
  return text.split(/("[^"]*")/).map((part, index) => /^".*"$/.test(part)
    ? <span key={index}>{part}</span>
    : <Fragment key={index}>{medNotasjon(part,
      (bit, key) => <Fragment key={key}>{colorWords(bit, colors)}</Fragment>,
      (symbol, whole) => {
        const color = colors[whole] ?? colors[symbol];
        return color ? { color, fontWeight: 600 } : undefined;
      })}</Fragment>);
}
