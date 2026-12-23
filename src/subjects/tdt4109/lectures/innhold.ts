import type { ComponentType, JSX } from "react";
import { OversiktF1 } from "./forelesning-01/oversikt";
import { TEMAER_F1 } from "./forelesning-01/temaer";
import { OversiktF2 } from "./forelesning-02/oversikt";
import { TEMAER_F2 } from "./forelesning-02/temaer";
import { OversiktF3 } from "./forelesning-03/oversikt";
import { TEMAER_F3 } from "./forelesning-03/temaer";
import { OversiktF4 } from "./forelesning-04/oversikt";
import { TEMAER_F4 } from "./forelesning-04/temaer";
import { OversiktF5 } from "./forelesning-05/oversikt";
import { TEMAER_F5 } from "./forelesning-05/temaer";
import { OversiktF6 } from "./forelesning-06/oversikt";
import { TEMAER_F6 } from "./forelesning-06/temaer";

// Innholdet i hver ferdige forelesning. Temaene vises i denne rekkefølgen.
export type Tema = { id: number; label: string; title: string; C: () => JSX.Element };
export type LectureContent = { themes: Tema[]; Oversikt: ComponentType };

export const CONTENT: Record<string, LectureContent> = {
  f1: { themes: TEMAER_F1, Oversikt: OversiktF1 },
  f2: { themes: TEMAER_F2, Oversikt: OversiktF2 },
  f3: { themes: TEMAER_F3, Oversikt: OversiktF3 },
  f4: { themes: TEMAER_F4, Oversikt: OversiktF4 },
  f5: { themes: TEMAER_F5, Oversikt: OversiktF5 },
  f6: { themes: TEMAER_F6, Oversikt: OversiktF6 },
};
