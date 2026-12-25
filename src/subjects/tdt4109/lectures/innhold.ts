import type { ComponentType, JSX } from "react";
import { OversiktF10 } from "./forelesning-10/oversikt";
import { TEMAER_F10 } from "./forelesning-10/temaer";
import { OversiktF11 } from "./forelesning-11/oversikt";
import { TEMAER_F11 } from "./forelesning-11/temaer";
import { OversiktF12 } from "./forelesning-12/oversikt";
import { TEMAER_F12 } from "./forelesning-12/temaer";

// Innholdet i hver ferdige forelesning. Temaene vises i denne rekkefølgen.
export type Tema = { id: number; label: string; title: string; C: () => JSX.Element };
export type LectureContent = { themes: Tema[]; Oversikt: ComponentType };

export const CONTENT: Record<string, LectureContent> = {
  f10: { themes: TEMAER_F10, Oversikt: OversiktF10 },
  f11: { themes: TEMAER_F11, Oversikt: OversiktF11 },
  f12: { themes: TEMAER_F12, Oversikt: OversiktF12 },
};
