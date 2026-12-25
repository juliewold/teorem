import type { ReactNode } from "react";
import { variableColour } from "./farger";

// {{navn:verdi}} er en firkant, {{pnavn:verdi}} er en indeks (pille), og [[navn:tekst]] er et ord i variabelfargen.
const MARKUP = /\{\{(p?)([A-Za-z′]+):([^}]*)\}\}|\[\[([A-Za-z′]+):([^\]]*)\]\]/g;

function valueChip(key: number, pill: boolean, name: string, value: string) {
  const colour = variableColour(name);
  return (
    <span key={key} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + colour, background: "#ffffff", color: colour,
      fontWeight: 600, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums",
    }}>{value}</span>
  );
}

/** The text of a step, with its values as chips in the colours of the variables. */
export function stepText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(MARKUP)) {
    const [all, pill, name, value, word, wordText] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(name !== undefined
      ? valueChip(match.index, pill === "p", name, value)
      : <span key={match.index} style={{ color: variableColour(word), fontWeight: 600 }}>{wordText}</span>);
    last = match.index + all.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
