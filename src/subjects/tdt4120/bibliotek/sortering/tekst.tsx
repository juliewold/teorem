import type { ReactNode } from "react";
import { COLOUR, FILL, ON_YELLOW } from "./farger";

/** How a value box looks. The text has the colour of the border when nothing else is given. */
export type ValueLook = { border: string; fill: string; text?: string };
type Options = {
  values: Record<string, ValueLook>;
  fills?: Record<string, string>;
  /** Smaller index pills. */
  compact?: boolean;
};

const box = { display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 2px", fontWeight: 600, verticalAlign: "middle", boxSizing: "border-box" } as const;

/**
 * Text in the yellow box, with the same boxes as in the figure. [[p:text]] is the variable p in its colour,
 * [[ip:3]] is an index in the colour of p, and any other key is a value that looks like `values` says.
 */
export function markedText(text: string, { values, fills = FILL, compact = false }: Options): ReactNode {
  const parts = text.split(/(\[\[[a-zA-Z]+:[^\]]*\]\])/g).map((part, index) => {
    const mark = part.match(/^\[\[([a-zA-Z]+):([^\]]*)\]\]$/);
    if (!mark) return part;
    const [, key, content] = mark;
    if (COLOUR[key]) return <span key={index} style={{ color: COLOUR[key], fontWeight: 600 }}>{content}</span>;
    const name = key.slice(1);
    if (key.startsWith("i") && COLOUR[name]) {
      const size = compact ? { minWidth: 26, height: 22 } : { minWidth: 28, height: 24 };
      return <span key={index} style={{ ...box, ...size, padding: "0 8px", borderRadius: 999, border: `2px solid ${COLOUR[name]}`, background: fills[name] ?? "transparent", color: COLOUR[name], fontSize: 14 }}>{content}</span>;
    }
    const { border, fill, text: colour = border } = values[key];
    return <span key={index} style={{ ...box, minWidth: 28, height: 28, padding: "0 6px", borderRadius: 6, border: `2px solid ${border}`, background: fill, color: colour, fontSize: 15 }}>{content}</span>;
  });
  return <span style={ON_YELLOW}>{parts}</span>;
}
