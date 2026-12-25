import type { ReactNode } from "react";
import { chip } from "./brikkefarger";

/** `role` gives the colours of the chip. Without it, the colours are given one by one. */
type Place = { x: number; y: number; w?: number; h?: number; text: ReactNode; role?: string; col?: string; bg?: string; fs?: number; opacity?: number };
/** A value in a figure. */
export function ValueChip({ x, y, w = 56, h = 56, role, col, bg, bd, text, fs, dashed = false, opacity = 1 }: Place & { bd?: string; dashed?: boolean }) {
  const fsz = fs || Math.round(Math.min(w, h) * 0.42);
  const ch = role ? chip(role) : null;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center",
      borderRadius: 8, border: `3px ${dashed ? "dashed" : "solid"} ${ch ? ch.border : bd || "var(--fg)"}`,
      background: ch ? ch.background : bg || "var(--surface)", color: ch ? ch.color : col || "var(--fg)", fontWeight: 600,
      fontSize: fsz, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}

/** An index in a figure. */
export function IndexChip({ x, y, w = 34, h = 26, role, col, text, bg, opacity = 1, fs = 14 }: Place) {
  const ch = role ? chip(role) : null;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999,
      border: `2px solid ${ch ? ch.border : col || "var(--fg)"}`, background: ch ? ch.background : bg || "var(--surface)", color: ch ? ch.color : col || "var(--fg)",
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
