import { Fragment, type CSSProperties, type ReactNode } from "react";
import { medNotasjon } from "../../../../components/lesson/notation";
import { isFlowRole, SHADES } from "./farger";
import type { ResidualEdge } from "./flyt";

// Node i gul boks: sirkel. s og t har rollens tint og kant, og andre noder er mørke, for boksen er lys i begge moduser.
function nodeStyle(role: "s" | "t" | null): CSSProperties {
  const { light, tint } = role ? SHADES[role] : { light: "#1c1917", tint: "transparent" };
  return {
    display: "inline-flex", alignItems: "center", justifyContent: "center", width: 26, height: 26, borderRadius: "50%", boxSizing: "border-box",
    fontWeight: 600, fontSize: 14, verticalAlign: "middle", lineHeight: 1, color: light, background: tint, border: "2px solid " + light,
  };
}

/**
 * Tekst i gul boks med markup {rolle:tekst}:
 *  - {f:2} og {f:flyt}: verdier og ord i rollefargen.
 *  - {s:s} og {t:t}: kilden og sluket, som sirkler (samme som i figuren).
 *  - {nd:a}: en nøytral node, som sirkel med mørk kant.
 */
export function flowText(text: string): ReactNode[] {
  const parts = text.split(/\{(\w+):([^}]*)\}/);
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) out.push(<Fragment key={i}>{medNotasjon(parts[i])}</Fragment>);
    const role = parts[i + 1], content = parts[i + 2];
    if (role === undefined) break;
    const isNode = role === "nd" || ((role === "s" || role === "t") && content === role);
    out.push(<span key={i + 1} style={isNode ? nodeStyle(role === "nd" ? null : role) : { color: isFlowRole(role) ? SHADES[role].light : undefined, fontWeight: 600 }}>{content}</span>);
  }
  return out;
}

// Markup for nodene, kantene og restkapasitetene (framover er grønn, bakover er rød).
export const nodeText = (node: string) => (node === "s" || node === "t" ? `{${node}:${node}}` : `{nd:${node}}`);
export const nodesText = (nodes: readonly string[]) => nodes.map(nodeText).join(", ");
export const edgeText = ({ from, to }: Pick<ResidualEdge, "from" | "to">) => `${nodeText(from)} → ${nodeText(to)}`;
export const capacityText = ({ back, capacity }: ResidualEdge) => `{${back ? "back" : "cf"}:${capacity}}`;
