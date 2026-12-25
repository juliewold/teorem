import type { CSSProperties, ReactNode } from "react";
import { ROLE_COLOURS, type Role } from "./farger";

/** A value (square) or an index (pill). `wide` lets it grow with its content, for example a path. */
export function Box({ role = "dim", size = 40, shape = "square", dashed = false, inline = false, wide = false, style, children }: {
  role?: Role; size?: number; shape?: "square" | "index"; dashed?: boolean; inline?: boolean; wide?: boolean; style?: CSSProperties; children: ReactNode;
}) {
  const r = ROLE_COLOURS[role];
  const isIndex = shape === "index";
  const h = isIndex ? Math.round(size * 0.72) : size;
  const w = wide ? "auto" : isIndex ? Math.max(Math.round(size * 0.9), Math.round(h * 1.1)) : size;
  const font = Math.round(size * 0.46);
  const border = size >= 80 ? 4 : size >= 36 ? 3 : 2;
  return (
    <span style={{
      display: inline ? "inline-flex" : "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      width: w, height: h, minWidth: w, padding: wide ? "0 8px" : 0,
      borderRadius: isIndex ? 999 : Math.round(size * 0.18),
      border: `${border}px ${dashed ? "dashed" : "solid"} ${dashed ? "var(--muted)" : r.c}`,
      background: dashed ? "transparent" : r.bg,
      color: dashed ? "var(--muted)" : r.c,
      fontSize: isIndex ? Math.round(font * 0.9) : font,
      fontWeight: 600, lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
      verticalAlign: inline ? "middle" : undefined, margin: inline ? "0 2px" : undefined,
      ...style
    }}>{children}</span>
  );
}
