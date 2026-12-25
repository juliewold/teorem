// Læringsmålene for TDT4109. Emnet har ingen nummerert målliste, så Teorem har formulert målene ut fra pensumnotatbøkene,
// øvingsforelesningen og øvingene for 2026. `kilder` viser hvor målet kommer fra, og `temaer` hvor det undervises.
// Kodene (H-1, I-4 …) er navnene på pensumnotatbøkene. ØF er øvingsforelesning.
import { LAERINGSMAL_F1 } from "./forelesning-01/laeringsmal.ts";
import { LAERINGSMAL_F2 } from "./forelesning-02/laeringsmal.ts";
import { LAERINGSMAL_F3 } from "./forelesning-03/laeringsmal.ts";
import { LAERINGSMAL_F4 } from "./forelesning-04/laeringsmal.ts";
import { LAERINGSMAL_F5 } from "./forelesning-05/laeringsmal.ts";
import { LAERINGSMAL_F6 } from "./forelesning-06/laeringsmal.ts";
import { LAERINGSMAL_F7 } from "./forelesning-07/laeringsmal.ts";
import { LAERINGSMAL_F8 } from "./forelesning-08/laeringsmal.ts";
import { LAERINGSMAL_F9 } from "./forelesning-09/laeringsmal.ts";
import { LAERINGSMAL_F10 } from "./forelesning-10/laeringsmal.ts";
import { LAERINGSMAL_F11 } from "./forelesning-11/laeringsmal.ts";
import { LAERINGSMAL_F12 } from "./forelesning-12/laeringsmal.ts";

export type Laeringsmal = {
  kode: string;
  tekst: string;
  temaer: number[];
  kilder: string[];
  kunnskap: "maa" | "slaa" | "grunn";
  merknad?: string;
};

export const LAERINGSMAL: Record<string, Laeringsmal[]> = {
  f1: LAERINGSMAL_F1,
  f2: LAERINGSMAL_F2,
  f3: LAERINGSMAL_F3,
  f4: LAERINGSMAL_F4,
  f5: LAERINGSMAL_F5,
  f6: LAERINGSMAL_F6,
  f7: LAERINGSMAL_F7,
  f8: LAERINGSMAL_F8,
  f9: LAERINGSMAL_F9,
  f10: LAERINGSMAL_F10,
  f11: LAERINGSMAL_F11,
  f12: LAERINGSMAL_F12,
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
