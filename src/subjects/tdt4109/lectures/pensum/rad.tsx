import type { ReactNode } from "react";
import { Svar } from "../shared/verdier";

/** En rad med uttrykk, svaret fra tolken og regelen. */
export const rad = (uttrykk: string, regel: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];
