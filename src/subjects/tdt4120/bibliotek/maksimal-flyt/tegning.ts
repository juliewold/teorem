// Hva som skal stå på nodene og kantene i figurene.
import type { FlowRole } from "./farger";
import { edgeKey, type Flow, type Network, type ResidualEdge } from "./flyt";

export type Point = readonly [x: number, y: number];
export type Layout = Record<string, Point>;
/** A part of a label, in the colour of its role. Without a role it has the text colour. */
export type Token = { t: string; c?: FlowRole };
export type EdgeKind = "flow" | "active" | "cut" | "cf" | "back" | "match";
/** An edge in the figure, with its label and kind. */
export type NetItem = { from: string; to: string; tokens?: Token[]; kind?: EdgeKind; dash?: string };
type NodeLook = { fill?: string; ring?: string; label?: Token[] };
export type NodeLooks = Record<string, NodeLook>;

/** The band above the nodes, so the title never touches a node or a label. */
export const TOP = 26;
/** One panel. */
export const PANEL = { width: 340, height: 220 + TOP };
/** The space between two panels. */
export const GAP = 16;

export const FLOW_TITLE: Token[] = [{ t: "Flytnett: " }, { t: "flyt", c: "f" }, { t: "/" }, { t: "kapasitet", c: "c" }];

/** Every edge shows flow/capacity. The edges in `active` have the colour of the path. */
export function flowItems({ edges }: Network, flow: Flow, active: readonly string[] = []): NetItem[] {
  return edges.map(([from, to, c]) => {
    const key = edgeKey(from, to);
    return { from, to, tokens: [{ t: String(flow[key]), c: "f" }, { t: "/" }, { t: String(c), c: "c" }], kind: active.includes(key) ? "active" : "flow" };
  });
}

/** The edges across the cut are black. */
export const markCut = (items: readonly NetItem[], crosses: (from: string, to: string) => boolean): NetItem[] =>
  items.map(item => (crosses(item.from, item.to) ? { ...item, kind: "cut" } : item));
/** The nodes in S are grey. */
export const markNodes = (S: Iterable<string>): NodeLooks => Object.fromEntries([...S].map(node => [node, { fill: "var(--line)" }]));

/** Backward edges are dashed. The path has its own colour, and the number of its bottleneck stands out. */
export function residualItems(edges: readonly ResidualEdge[], path: readonly ResidualEdge[] = [], bottleneck?: number): NetItem[] {
  return edges.map(({ from, to, capacity, back }) => {
    const active = path.some(edge => edge.from === from && edge.to === to);
    const role = back ? "back" : "cf";
    return {
      from, to, kind: active ? "active" : role, dash: back ? "6 4" : undefined,
      tokens: [{ t: (back ? "↩" : "") + capacity, c: active && capacity === bottleneck ? "D" : role }],
    };
  });
}
