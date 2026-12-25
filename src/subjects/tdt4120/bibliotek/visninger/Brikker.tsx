import type { ReactNode } from "react";
import type { ChipLook } from "./farger";

type Place = { x: number; y: number; w?: number; h?: number; text: ReactNode; look: ChipLook; fs?: number; opacity?: number };
/** A value in a figure. A node in a tree is round. */
export function ValueChip({ x, y, w = 56, h = 56, look, text, fs, dashed = false, round = false, opacity = 1 }: Place & { dashed?: boolean; round?: boolean }) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center",
      borderRadius: round ? "50%" : 8, border: `3px ${dashed ? "dashed" : "solid"} ${look.border}`,
      background: look.background, color: look.color, fontWeight: 600,
      fontSize: fs || Math.round(Math.min(w, h) * 0.42), fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}

/** An index or the name of a pointer in a figure. */
export function IndexChip({ x, y, w = 34, h = 26, look, text, opacity = 1, fs = 14 }: Place) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999,
      border: `2px solid ${look.border}`, background: look.background, color: look.color,
      fontWeight: 600, fontSize: fs, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease"
    }}>{text}</div>
  );
}

/** Text in a figure, centred on x or starting there. */
export function Label({ x, y, text, col, fs = 13, w, align = "center" }: { x: number; y: number; text: ReactNode; col?: string; fs?: number; w?: number; align?: "center" | "left" }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w || 120, transform: align === "center" ? "translateX(-50%)" : undefined, textAlign: "center", color: col || "var(--muted)", fontSize: fs, fontWeight: 600, whiteSpace: "nowrap" }}>{text}</div>
  );
}

/** `nameColour` is the colour of the name on the page, which follows the theme. The chip is light in both themes. */
export type PanelVariable = { name: string; value: ReactNode; nameColour: string; look: ChipLook; isIndex: boolean; meaning?: string };
/** The variables in a step. Indices are pills and values are boxes, as in the figure. */
export function ChipPanel({ variables }: { variables: readonly PanelVariable[] }) {
  if (!variables.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {variables.map(({ name, value, nameColour, look, isIndex, meaning }, k) => (
        <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: nameColour }}>{name}</span>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
            minWidth: isIndex ? 30 : 38, height: isIndex ? 26 : 34, padding: "0 8px",
            borderRadius: isIndex ? 999 : 8, border: "2px solid " + look.border, color: look.color,
            background: look.background, fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums"
          }}>{value}</span>
          {meaning && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{meaning}</span>}
        </span>
      ))}
    </div>
  );
}
