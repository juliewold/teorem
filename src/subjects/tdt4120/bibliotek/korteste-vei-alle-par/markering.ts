// Hvor grafen, matrisene og markeringene i dem skal stå.
import { MATRIX_COLORS } from "./farger";
import type { Edge, Indices } from "./matriser";

/** The size of the drawings in the simulations: the graph, with the matrices below. */
export const FIGURE = { width: 560, height: 506 };

export type Point = readonly [x: number, y: number];
export type Layout = Record<string, Point>;
/** Bøyningen til en buet kant, med nøkkelen «fra-til». */
export type Curved = Record<string, number>;
export type LabelOptions = Record<string, { side?: number; t?: number; dx?: number; dy?: number }>;
type Role = readonly [name: string, colour: string];
export type Roles = Record<string, Role[]>;
export type Arc = { from: string | number; to: string | number; color: string; bend?: number; marker?: string; label?: string; lx?: number; ly?: number };
/** Fargene til en rad eller kolonne: én ring for hver rolle indeksen har. */
export type IndexRoles = Record<number, string[]>;

// Bøyning for en relevant vei som ikke er en kant (for eksempel i → k). Velger den minste bøyningen der buen ikke går
// gjennom andre noder.
function routeBend(P: Layout, u: number, v: number, labels: readonly Point[] = [], minBend = 0) {
  const R = 18;
  const a = P[u], b = P[v];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L;
  const sx = a[0] + ux * (R + 9), sy = a[1] + uy * (R + 9), ex = b[0] - ux * (R + 9), ey = b[1] - uy * (R + 9);
  const nx = -uy, ny = ux;
  let best = { bend: 0, margin: -Infinity };
  // Kandidatene prøves fra minst til størst bøyning. Den første som ikke treffer noe, velges.
  // Finnes ingen slik bue, velges den med størst avstand til det den nærmest treffer.
  const cands = [0];
  for (let m = 10; m <= 300; m += 10) cands.push(m, -m);
  for (const bend of cands) {
    if (Math.abs(bend) < minBend) continue;
    const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
    let margin = Infinity;
    for (let t = 0.08; t <= 0.92; t += 0.02) {
      const x = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex;
      const y = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey;
      // Buen skal være innenfor figuren (560 × 270), og ikke gå over tall eller noder.
      margin = Math.min(margin, x - 10, 550 - x, y - 10, 260 - y);
      for (const [lx, ly] of labels) margin = Math.min(margin, Math.hypot(x - lx, y - ly) - 18);
      for (const k of Object.keys(P)) {
        if (k === String(u) || k === String(v)) continue;
        margin = Math.min(margin, Math.hypot(x - P[k][0], y - P[k][1]) - (R + 10));
        margin = Math.min(margin, Math.hypot(x - P[k][0], y - (P[k][1] - 35)) - 34);
      }
    }
    if (margin >= 0) return bend;
    if (margin > best.margin) best = { bend, margin };
  }
  return best.bend;
}

// Posisjonene til vektetikettene, slik NumberedGraph setter dem. Brukes for å unngå at buer går over tallene.
function labelPoints(P: Layout, pairs: readonly (readonly [number, number, number?])[], labelOpts: LabelOptions = {}, curved: Curved = {}) {
  const R = 18;
  const out: Point[] = [];
  for (const [u, v] of pairs) {
    const a = P[u], b = P[v];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const key = u + "-" + v;
    const o = labelOpts[key] || {};
    if (curved[key] !== undefined) {
      const nx = -uy, ny = ux, bend = curved[key];
      const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
      const sx = a[0] + ux * (R + 9), sy = a[1] + uy * (R + 9), ex = b[0] - ux * (R + 9), ey = b[1] - uy * (R + 9);
      out.push([0.25 * sx + 0.5 * cx + 0.25 * ex + (o.dx || 0), 0.25 * sy + 0.5 * cy + 0.25 * ey + (o.dy || 0)]);
    } else {
      const x1 = a[0] + ux * (R + 9), y1 = a[1] + uy * (R + 9), x2 = b[0] - ux * (R + 9), y2 = b[1] - uy * (R + 9);
      const t = o.t ?? 0.5, side = o.side ?? 1, off = 15 * side;
      out.push([x1 + (x2 - x1) * t - uy * off, y1 + (y2 - y1) * t + ux * off]);
    }
  }
  return out;
}

/** A graph, where its nodes are drawn, and how its edges and labels avoid each other. The drawing is 560 × 270. */
export type NumberedExample = { n: number; edges: readonly (readonly [from: number, to: number, weight?: number])[]; layout: Layout; curved: Curved; labels?: LabelOptions };

/** An edge that is drawn in another colour keeps its curve. The normal turns around with the direction. */
export function bendOf(curved: Curved, u: number, v: number) {
  if (curved[`${u}-${v}`] !== undefined) return curved[`${u}-${v}`];
  if (curved[`${v}-${u}`] !== undefined) return -curved[`${v}-${u}`];
  return 0;
}

/** The curve of a way that is not always an edge. It keeps away from the edge in the other direction, and from nodes and labels. */
function wayBend({ layout, edges, curved, labels }: NumberedExample, u: number, v: number) {
  const isEdge = (from: number, to: number) => edges.some(([a, b]) => a === from && b === to);
  if (isEdge(u, v)) return bendOf(curved, u, v);
  const points = labelPoints(layout, edges, labels, curved);
  if (!isEdge(v, u)) return routeBend(layout, u, v, points);
  return curved[`${v}-${u}`] !== undefined ? bendOf(curved, u, v) : routeBend(layout, u, v, points, 40);
}

export const ROLES = { i: ["i", MATRIX_COLORS.i], j: ["j", MATRIX_COLORS.j], k: ["k", MATRIX_COLORS.k] } as const;

/** The marks when the way from i to j is compared with the way through k: rings on the nodes and the indices, and the ways that exist. */
export function comparisonMarks(example: NumberedExample, { i, j, k }: Indices, exists: (from: number, to: number) => boolean, role: "d" | "t") {
  const roles: Roles = {};
  for (const [node, ring] of [[i, ROLES.i], [j, ROLES.j], [k, ROLES.k]] as const) (roles[node] ??= []).push(ring);
  const rowRole: IndexRoles = {}, colRole: IndexRoles = {};
  (rowRole[i] ??= []).push(MATRIX_COLORS.i);
  (rowRole[k] ??= []).push(MATRIX_COLORS.k);
  (colRole[k] ??= []).push(MATRIX_COLORS.k);
  (colRole[j] ??= []).push(MATRIX_COLORS.j);
  const arcs = ([[i, k], [k, j], [i, j]] as Edge[]).filter(([from, to]) => from !== to && exists(from, to))
    .map(([from, to]): Arc => ({ from, to, color: MATRIX_COLORS[role], bend: wayBend(example, from, to), marker: role }));
  return { roles, arcs, cells: { cur: { i, j }, used: [[i, k], [k, j]] as Edge[], rowRole, colRole } };
}
