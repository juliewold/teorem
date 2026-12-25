import type { ComponentType, JSX } from "react";
import { OversiktF6 } from "./forelesning-06/oversikt";
import { TEMAER_F6 } from "./forelesning-06/temaer";
import { OversiktF7 } from "./forelesning-07/oversikt";
import { TEMAER_F7 } from "./forelesning-07/temaer";
import { OversiktF8 } from "./forelesning-08/oversikt";
import { TEMAER_F8 } from "./forelesning-08/temaer";
import { OversiktF9 } from "./forelesning-09/oversikt";
import { TEMAER_F9 } from "./forelesning-09/temaer";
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
  f6: { themes: TEMAER_F6, Oversikt: OversiktF6 },
  f7: { themes: TEMAER_F7, Oversikt: OversiktF7 },
  f8: { themes: TEMAER_F8, Oversikt: OversiktF8 },
  f9: { themes: TEMAER_F9, Oversikt: OversiktF9 },
  f10: { themes: TEMAER_F10, Oversikt: OversiktF10 },
  f11: { themes: TEMAER_F11, Oversikt: OversiktF11 },
  f12: { themes: TEMAER_F12, Oversikt: OversiktF12 },
};
