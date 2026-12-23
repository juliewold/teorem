import type { ComponentType, JSX } from "react";
import { OversiktF1 } from "./forelesning-01/oversikt";
import { TEMAER_F1 } from "./forelesning-01/temaer";

// Innholdet i hver ferdige forelesning. Temaene vises i denne rekkefølgen.
export type Tema = { id: number; label: string; title: string; C: () => JSX.Element };
export type LectureContent = { themes: Tema[]; Oversikt: ComponentType };

export const CONTENT: Record<string, LectureContent> = {
  f1: { themes: TEMAER_F1, Oversikt: OversiktF1 },
};
