// Typer for stegene og figurene i simuleringene. Forelesningsfilene som bruker dem, er ikke typesjekket ennå.
import type { ReactNode } from "react";

// [navn, verdi, klasse, rolle, klasse som går foran VAR_CLS]
export type VarItem = readonly [name: string, value: ReactNode, cls?: string | null, role?: string | null, override?: string | null];
export type LegendItem = readonly [color: string, label: ReactNode];
export type LineNo = string | number;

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

export type CodeLine = { hdr?: boolean; n?: LineNo; ln?: number; t: string; m?: string };
export type NextLine = { n: LineNo; c: string; tag?: string };

// Ett steg i AlgoPlayer. Hver simulering kan ha egne felt i tillegg.
export type AlgoStep = {
  line?: LineNo | LineNo[] | null;
  banner?: string | null;
  cond?: string | null;
  then?: string | null;
  what?: string | null;
  why?: string | null;
  lexp?: string | null;
  vars?: VarItem[];
  counters?: (readonly [name: ReactNode, value: ReactNode, color?: string])[];
  nxt?: NextLine[];
  items?: BoardItem[];
  tItems?: Pick<BoardItem, "v" | "op">[];
  aux?: { vals: ReactNode[]; ptr?: number | null }[] | null;
  arrows?: BoardArrow[];
};
