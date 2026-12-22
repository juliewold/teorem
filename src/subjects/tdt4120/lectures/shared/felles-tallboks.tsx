// Felles tallbokser for alle forelesninger. Ny fil.
// Samme utseende i simuleringen, variabelpanelet, sammenligninger, utregninger og forklaringsbokser.
//
// Rolle (farge) og form skiller mellom to ting:
//   - verdi i arrayet: firkant med tykk ramme (neutral, sorted, key, j)
//   - indeks (i, j, n): pille (avrundet), slik at indeks og verdi ikke forveksles
import * as React from "react";

// Fargene følger forelesningens variabelfarger. --blue, --orange, --purple og --green er justert for mørk modus.
export const TB_ROLE: Record<string, { fg: string; bg: string; bd: string }> = {
  key: { fg: "var(--purple)", bg: "var(--purple-soft)", bd: "var(--purple)" },   // key
  i: { fg: "var(--blue)", bg: "var(--blue-soft)", bd: "var(--blue)" },           // i (indeks)
  j: { fg: "var(--orange)", bg: "var(--orange-soft)", bd: "var(--orange)" },     // j (indeks), og elementet som sammenlignes
  sorted: { fg: "var(--green)", bg: "var(--green-soft)", bd: "var(--green)" },  // ferdigsortert del
  neutral: { fg: "var(--fg)", bg: "var(--surface)", bd: "var(--fg)" },           // element som ikke er relevant nå
  muted: { fg: "var(--muted)", bg: "transparent", bd: "var(--line)" }            // ikke-markert, eller en tom plass
};

// size er bredden og høyden i px for verdier. Indeks-piller er litt lavere.
export function ValueBox({ role = "neutral", shape = "square", size = 44, dashed = false, inline = false, style, children, ...rest }: {
  role?: string;
  shape?: "square" | "index";
  size?: number;
  dashed?: boolean;
  inline?: boolean;
} & React.ComponentProps<"span">) {
  const r = TB_ROLE[role] || TB_ROLE.neutral;
  const font = Math.round(size * 0.46);
  const border = size >= 80 ? 4 : size >= 36 ? 3 : 2;
  const isIndex = shape === "index";
  const h = isIndex ? Math.round(size * 0.72) : size;
  const w = isIndex ? Math.max(Math.round(size * 0.9), Math.round(h * 1.1)) : size;
  const base: React.CSSProperties = {
    display: inline ? "inline-flex" : "flex",
    alignItems: "center", justifyContent: "center", boxSizing: "border-box",
    width: w, height: h, minWidth: w,
    borderRadius: isIndex ? 999 : Math.round(size * 0.18),
    border: `${border}px ${dashed ? "dashed" : "solid"} ${dashed ? "var(--muted)" : r.bd}`,
    background: dashed ? "transparent" : r.bg,
    color: dashed ? "var(--muted)" : r.fg,
    fontSize: isIndex ? Math.round(font * 0.9) : font,
    fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums",
    transition: "left .45s ease, background .2s, border-color .2s, color .2s",
    verticalAlign: inline ? "middle" : undefined,
    margin: inline ? "0 2px" : undefined
  };
  return <span style={{ ...base, ...style }} {...rest}>{children}</span>;
}

// Tallet i indeks-form, med en kort etikett foran (for eksempel «i» eller «j»).
export function IndexLabel({ role = "i", label, value, size = 30 }: { role?: string; label: React.ReactNode; value: React.ReactNode; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, verticalAlign: "middle" }}>
      <span style={{ fontWeight: 800, color: TB_ROLE[role].fg, fontSize: Math.round(size * 0.5) }}>{label}</span>
      <ValueBox role={role} shape="index" size={size}>{value}</ValueBox>
    </span>
  );
}
