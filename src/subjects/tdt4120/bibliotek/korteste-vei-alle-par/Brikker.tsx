import type { ReactNode } from "react";
import { mixWhite } from "../visninger/farger";
import { EXPLANATION_COLORS, MATRIX_COLORS, NO_COLOR, showNumber, YES_COLOR } from "./farger";

// Brikker (visuell standard, avsnitt 31). Samme utseende i variabelpanel, figur og gul boks, og i begge temaer:
// ugjennomsiktig tint av rollefargen, med rollefargen som kant og tekst. Verdier er firkanter, indekser er piller.
const NEUTRAL = { color: "#1c1917", border: "#78716c", background: "#ffffff" };
function chipColors(role: string) {
  const color = EXPLANATION_COLORS[role];
  return color ? { color, border: color, background: mixWhite(color, 0.06) } : NEUTRAL;
}

function Chip({ role, name, minWidth, height, padding, borderRadius, children }: {
  role: string; name: string; minWidth: number; height: number; padding: string; borderRadius: number; children: ReactNode;
}) {
  const { color, border, background } = chipColors(role);
  return (
    <span data-chip={name} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth, height, padding, margin: "0 1px", borderRadius, lineHeight: 1,
      border: "2px solid " + border, color, background,
      fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", verticalAlign: "middle", whiteSpace: "nowrap"
    }}>{children}</span>
  );
}

/** A value. Without a role the chip is neutral. */
function ValueChip({ role = "", minWidth = 30, children }: { role?: string; minWidth?: number; children: ReactNode }) {
  return <Chip role={role} name={role || "t"} minWidth={minWidth} height={26} padding="0 6px" borderRadius={7}>{children}</Chip>;
}
/** One of the indices i, j and k. */
export function IndexChip({ role, children }: { role: "i" | "j" | "k"; children: ReactNode }) {
  return <Chip role={role} name={role} minWidth={26} height={24} padding="0 7px" borderRadius={999}>{children}</Chip>;
}
export const NodeChip = ({ children }: { children: ReactNode }) => <ValueChip minWidth={22}>{children}</ValueChip>;
/** A cell of a matrix. Negative numbers are red. */
export function CellValue({ role, value }: { role: string; value: number | null | undefined }) {
  return <ValueChip role={typeof value === "number" && value < 0 ? "neg" : role}>{showNumber(value)}</ValueChip>;
}

export const Yes = () => <b style={{ color: YES_COLOR }}>ja</b>;
export const No = () => <b style={{ color: NO_COLOR }}>nei</b>;
/** The name of a variable in the yellow box. */
export function Name({ role, children }: { role: string; children: ReactNode }) {
  return <span style={{ color: EXPLANATION_COLORS[role], fontWeight: 600 }}>{children}</span>;
}

type Subscript = readonly [role: string, value: number];
/** d, π or t with an index, where each part of the index has the colour of its role. `colors` is EXPLANATION_COLORS in the yellow box. */
export function Indexed({ role, base = role, index, colors = MATRIX_COLORS }: { role: string; base?: string; index: readonly Subscript[]; colors?: Record<string, string> }) {
  return (
    <span style={{ color: colors[role], fontWeight: 600 }}>
      {base}<sub style={{ fontSize: "0.72em", lineHeight: 0 }}>{index.map(([part, value], n) => <span key={n} style={{ color: colors[part] }}>{value}</span>)}</sub>
    </span>
  );
}

/** The name, the value and the role. Without a role the value is neutral. */
export type MatrixVariable = readonly [name: ReactNode, value: string, role?: string];

export function MatrixVariables({ vars }: { vars: readonly MatrixVariable[] }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, value, role = ""], n) => (
        <span key={n} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: MATRIX_COLORS[role] || "var(--fg)" }}>{name}</span>
          {role === "i" || role === "j" || role === "k"
            ? <IndexChip role={role}>{value}</IndexChip>
            : <ValueChip role={role && value.startsWith("−") ? "neg" : role} minWidth={38}>{value}</ValueChip>}
        </span>
      ))}
    </div>
  );
}
