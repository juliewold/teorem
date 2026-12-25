import type { Role } from "./farger";

/** A variable in the panel. An index is a pill, and `wide` lets the box grow with its content, for example a path. */
export type Variable = { n: string; role: Role; v: string | number | null; idx?: boolean; wide?: boolean };

/** One step. `line` is the code line it belongs to, `eq` the calculation, `txt` what happens, and `q` a question with the answer `cond` («Ja» or «Nei»). */
export type NpStep = { line?: string | string[]; eq?: string; txt?: string; vars?: Variable[]; q?: string; cond?: string; final?: boolean };
