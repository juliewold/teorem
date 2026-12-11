// Felles tegnehjelpere for TDT4160-figurer. Brukes av tdt4160Figures.tsx, tdt4160FiguresLogikk.tsx og tdt4160FiguresMinne.tsx.
// Fargene er Algdat-rollene fra shared/farger, slik at figurene følger lys og mørk modus.
import type { CSSProperties, ReactNode } from "react";

import "../../../data/tdt4160-forelesninger/shared/farger";
import type { Rolle } from "../../../data/tdt4160-forelesninger/shared/farger";

export type Stil = { fill: string; stroke: string; text: string };

// eslint-disable-next-line react-refresh/only-export-components -- delte stil-hjelpere for figurfilene
export const stil = (rolle: Rolle): Stil => ({
  fill: `var(--f3-${rolle}-bg)`,
  stroke: `var(--f3-${rolle}-c)`,
  text: `var(--f3-${rolle}-tekst)`,
});

// eslint-disable-next-line react-refresh/only-export-components -- delt nøytral stil for figurfilene
export const NOYTRAL: Stil = {
  fill: "var(--app-surface, #ffffff)",
  stroke: "var(--app-border, #d8cfe4)",
  text: "var(--app-text, #29252f)",
};

export const AKSENT = "var(--app-accent, #7c3aed)";
export const DEMPET = "var(--app-muted, #8a8394)";

export function Rute({ x, y, w, h, s = NOYTRAL, ramme = false, children }: {
  x: number; y: number; w: number; h: number; s?: Stil; ramme?: boolean; children?: ReactNode;
}) {
  return (
    <g style={{ "--tekst": s.text } as CSSProperties}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={s.fill} stroke={ramme ? AKSENT : s.stroke} strokeWidth={ramme ? 3 : 1.5} />
      {children}
    </g>
  );
}

export function Tekst({ x, y, children, anker = "middle", størrelse = 13, fet = false, farge }: {
  x: number; y: number; children: ReactNode; anker?: "start" | "middle" | "end"; størrelse?: number; fet?: boolean; farge?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anker} className="lf-text" fontSize={størrelse} fontWeight={fet ? 700 : 400} style={{ fill: farge ?? "var(--tekst, var(--app-text, #29252f))" }}>
      {children}
    </text>
  );
}

export function Linje({ d, aktiv = false, pil = true }: { d: string; aktiv?: boolean; pil?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={aktiv ? AKSENT : DEMPET}
      strokeWidth={aktiv ? 3 : 1.6}
      markerEnd={pil ? "url(#lf-arrow)" : undefined}
    />
  );
}

/** Rektangel med tekst midt i. Brukes for registre, minneceller og blokker. */
export function Boks({ x, y, w, h, label, sub, s = NOYTRAL, ramme = false }: {
  x: number; y: number; w: number; h: number; label: string; sub?: string; s?: Stil; ramme?: boolean;
}) {
  return (
    <Rute x={x} y={y} w={w} h={h} s={s} ramme={ramme}>
      <Tekst x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 5} fet>{label}</Tekst>
      {sub && <Tekst x={x + w / 2} y={y + h / 2 + 14} størrelse={11}>{sub}</Tekst>}
    </Rute>
  );
}

/** Sirkel for tilstander i tilstandsdiagram. */
export function Tilstand({ cx, cy, label, sub, ramme = false, s = NOYTRAL }: {
  cx: number; cy: number; label: string; sub?: string; ramme?: boolean; s?: Stil;
}) {
  return (
    <g style={{ "--tekst": s.text } as CSSProperties}>
      <circle cx={cx} cy={cy} r={34} fill={s.fill} stroke={ramme ? AKSENT : s.stroke} strokeWidth={ramme ? 3 : 1.5} />
      <Tekst x={cx} y={sub ? cy - 2 : cy + 5} fet>{label}</Tekst>
      {sub && <Tekst x={cx} y={cy + 13} størrelse={11}>{sub}</Tekst>}
    </g>
  );
}

/** Pil mellom to sirkler (Tilstand). Pila starter og slutter ved kanten av sirklene. Forskyv skiller parallelle piler. */
export function Kant({ x1, y1, x2, y2, forskyv = 0, label, aktiv = false, r = 36 }: {
  x1: number; y1: number; x2: number; y2: number; forskyv?: number; label?: string; aktiv?: boolean; r?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const sx = x1 + ux * r + nx * forskyv;
  const sy = y1 + uy * r + ny * forskyv;
  const ex = x2 - ux * r + nx * forskyv;
  const ey = y2 - uy * r + ny * forskyv;
  // Etiketten legges på samme side av pila som forskyvningen, slik at to motsatte piler får hver sin etikett.
  const side = forskyv < 0 ? -14 : 14;
  const mx = (sx + ex) / 2 + nx * side;
  const my = (sy + ey) / 2 + ny * side;
  return (
    <g>
      <Linje d={`M${sx} ${sy} L${ex} ${ey}`} aktiv={aktiv} />
      {label && <Tekst x={mx} y={my} størrelse={11}>{label}</Tekst>}
    </g>
  );
}
