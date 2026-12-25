// Tallboksene i figurer, variabelpanel og forklaringer.
// Samme utseende i simuleringen, variabelpanelet, sammenligninger, utregninger og forklaringsbokser.
//
// Rolle (farge) og form skiller mellom to ting:
//   - verdi i arrayet: firkant med tykk ramme (neutral, sorted, key, j)
//   - indeks (i, j, n): pille (avrundet), slik at indeks og verdi ikke forveksles
import type { ComponentProps, CSSProperties } from "react";
import { VALUE_ROLES, type ValueRole } from "./valueRoles";

// size er bredden og høyden i px for verdier. Indeks-piller er litt lavere.
export function ValueBox({ role = "neutral", shape = "square", size = 44, dashed = false, inline = false, style, children, ...rest }: {
  role?: ValueRole;
  shape?: "square" | "index";
  size?: number;
  dashed?: boolean;
  inline?: boolean;
} & Omit<ComponentProps<"span">, "role">) {
  const r = VALUE_ROLES[role];
  const font = Math.round(size * 0.46);
  const border = size >= 80 ? 4 : size >= 36 ? 3 : 2;
  const isIndex = shape === "index";
  const h = isIndex ? Math.round(size * 0.72) : size;
  const w = isIndex ? Math.max(Math.round(size * 0.9), Math.round(h * 1.1)) : size;
  const base: CSSProperties = {
    display: inline ? "inline-flex" : "flex",
    alignItems: "center", justifyContent: "center", boxSizing: "border-box",
    width: w, height: h, minWidth: w,
    borderRadius: isIndex ? 999 : Math.round(size * 0.18),
    border: `${border}px ${dashed ? "dashed" : "solid"} ${dashed ? "var(--muted)" : r.bd}`,
    background: dashed ? "transparent" : r.bg,
    color: dashed ? "var(--muted)" : r.fg,
    fontSize: isIndex ? Math.round(font * 0.9) : font,
    fontWeight: 600, lineHeight: 1, fontVariantNumeric: "tabular-nums",
    transition: "left .45s ease, background .2s, border-color .2s, color .2s",
    verticalAlign: inline ? "middle" : undefined,
    margin: inline ? "0 2px" : undefined
  };
  return <span style={{ ...base, ...style }} {...rest}>{children}</span>;
}
