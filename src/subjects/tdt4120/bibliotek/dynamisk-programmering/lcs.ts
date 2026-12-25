// Lengste felles delsekvens: tabellene c og b, som LCS-LENGTH fyller og PRINT-LCS leser.
import type { TableStep } from "./steg";

export const EXAMPLE_X = "ABCB", EXAMPLE_Y = "BDCAB";
export type LcsArrow = "↖" | "↑" | "←";

/** c[i][j] is the length of an LCS of the first i characters of X and the first j of Y. b[i][j] says which cell it came from. */
export function lcsTables(X: string, Y: string) {
  const c = Array.from({ length: X.length + 1 }, () => Array<number>(Y.length + 1).fill(0));
  const b = c.map(row => row.map((): LcsArrow | null => null));
  for (let i = 1; i <= X.length; i++) for (let j = 1; j <= Y.length; j++) {
    if (X[i - 1] === Y[j - 1]) { c[i][j] = c[i - 1][j - 1] + 1; b[i][j] = "↖"; }
    else if (c[i - 1][j] >= c[i][j - 1]) { c[i][j] = c[i - 1][j]; b[i][j] = "↑"; }
    else { c[i][j] = c[i][j - 1]; b[i][j] = "←"; }
  }
  return { c, b };
}

/** `printed` is what PRINT-LCS has written so far. LCS-LENGTH does not have it. */
export type LcsStep = TableStep & { printed?: string };

/** What the variables mean, in the simulations. */
export const LCS_VARIABLES = {
  i: "rad: prefiks X[1..i]",
  j: "kolonne: prefiks Y[1..j]",
  c: "lengden av LCS for X[1..i] og Y[1..j]",
  b: "pil: hvilken celle verdien kom fra",
};
