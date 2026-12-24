// Typer for stegene og figurene i simuleringene. Forelesningsfilene som bruker dem, er ikke typesjekket ennå.
import type { ReactNode } from "react";
import type { CodeLine, LineNo, NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

export type { CodeLine, LineNo, NextLine };

export type LegendItem = readonly [color: string, label: ReactNode];

export type BoardItem = {
  id: string;
  v: ReactNode;
  x: number;               // prosent av bredden
  y: number;               // px
  c?: string;
  bg?: string;
  vc?: string;
  tc?: string;
  tag?: ReactNode;
  idx?: ReactNode;
  op?: number | null;
  z?: number;
  sz?: number;
  fs?: number;
  wide?: boolean;
  dashed?: boolean;
  glow?: string | null;
};
export type BoardArrow = {
  x1: number; y1: number; x2: number; y2: number;
  dx1?: number; dx2?: number;
  c?: string;
  plain?: boolean;
  dash?: boolean;
};
export type BoardBracket = { a: number; b: number; y: number; c: string; t?: ReactNode };
export type BoardRing = { ids: string[]; c: string };
export type BoardGroup = { a: number; b: number; y1: number; y2: number; c: string };

