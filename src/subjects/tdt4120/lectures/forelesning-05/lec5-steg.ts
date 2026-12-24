// Et steg i simuleringene i forelesning 5: aktive linjer i pseudokoden, teksten i den gule boksen, variablene og figuren.
import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** Rollen gir fargen når den ikke følger av navnet. isIndex sier om verdien er en plass (pille) eller en verdi (firkant). */
export type Var5 = readonly [name: string, value: string | number | null, role?: string, isIndex?: boolean];
export type Step5<F> = {
  line: string | readonly string[] | null;
  nxt: readonly NextLine[];
  eq: string;
  txt: string;
  cond: string;
  vars: readonly Var5[];
  counters: readonly (readonly [name: string, value: number])[];
  final?: boolean;
  fig: F;
};
export type StepInput<F> = Pick<Step5<F>, "fig"> & Partial<Step5<F>>;

/** Det som ikke er oppgitt i steget, er tomt. */
export const step5 = <F>(o: StepInput<F>): Step5<F> => ({ line: null, nxt: [], eq: "", txt: "", cond: "", vars: [], counters: [], ...o });
