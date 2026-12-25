import type { ReactNode } from "react";
import type { ChipLook } from "./farger";

const MARK = /\{\{(p?)([A-Za-z]+):([^}]*)\}\}|\[\[([A-Za-z]+):([^\]]*)\]\]/g;

type Options = {
  chip: (role: string) => ChipLook;
  /** The colour of a variable name in the text. */
  nameColour: (name: string) => string;
  /** What to do with the text between the marks. The key is different for each part. */
  plain?: (text: string, key: string) => ReactNode[];
};

/** Text with chips as in the figure: {{K:value}} is a value and {{pK:value}} an index in the colour of role K, and [[K:text]] is a variable name. */
export function chipText(text: string, { chip, nameColour, plain = part => [part] }: Options): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const mark of text.matchAll(MARK)) {
    const [whole, pill, role, value, name, label] = mark, at = mark.index;
    if (at > last) out.push(...plain(text.slice(last, at), `t${at}`));
    if (name) {
      out.push(<span key={at} style={{ color: nameColour(name), fontWeight: 600 }}>{label}</span>);
    } else {
      const look = chip(role);
      out.push(
        <span key={at} style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
          minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
          borderRadius: pill ? 999 : 6, border: "2px solid " + look.border, background: look.background, color: look.color,
          fontWeight: 600, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
        }}>{value}</span>
      );
    }
    last = at + whole.length;
  }
  if (last < text.length) out.push(...plain(text.slice(last), `t${text.length}`));
  return out;
}
