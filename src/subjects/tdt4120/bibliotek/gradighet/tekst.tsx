import type { ReactNode } from "react";
import { chip, roleText } from "./farger";

// {{rolle:verdi}} er en firkant, {{pRolle:verdi}} er en indeks (pille), og [[rolle:tekst]] er et ord i rollens farge.
const MARKUP = /\{\{(p?)([A-Za-z][A-Za-z0-9]*):([^}]*)\}\}|\[\[([A-Za-z][A-Za-z0-9]*):([^\]]*)\]\]/g;

function valueChip(key: number, pill: boolean, role: string, value: string) {
  const { border, background, color } = chip(role);
  return (
    <span key={key} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + border, background, color,
      fontWeight: 600, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums",
    }}>{value}</span>
  );
}

/** The text of a step, with its values as chips. `onPage` is for text right on the page, outside the explanation. */
export function stepText(text: string, onPage = false): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(MARKUP)) {
    const [all, pill, role, value, word, wordText] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(role !== undefined
      ? valueChip(match.index, pill === "p", role, value)
      : <span key={match.index} style={{ color: onPage ? roleText(word) : chip(word).color, fontWeight: 600 }}>{wordText}</span>);
    last = match.index + all.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
