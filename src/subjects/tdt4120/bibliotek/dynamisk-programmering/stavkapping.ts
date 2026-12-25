// Stavkapping: prisene i eksemplet, svaret, og kalltreet til den rekursive løsningen.

/** `prices[i]` is the price of a piece of length i. `prices[0]` is 0. */
export type Prices = readonly number[];
export const EXAMPLE_PRICES: Prices = [0, 1, 5, 8, 9];

/** The best price r[j] for every length, and the first piece s[j] in a best way to cut it. The first of equal choices is kept. */
export function solveRod(prices: Prices) {
  const r = [0], s = [0];
  for (let j = 1; j < prices.length; j++) {
    r[j] = -Infinity;
    for (let i = 1; i <= j; i++) {
      const t = prices[i] + r[j - i];
      if (t > r[j]) { r[j] = t; s[j] = i; }
    }
  }
  return { r, s };
}
/** The pieces of a rod of length n, when s is known. */
export function piecesOf(s: readonly number[], n: number) {
  const pieces: number[] = [];
  for (let left = n; left > 0; left -= s[left]) pieces.push(s[left]);
  return pieces;
}

/** The rod in a step. i is the first piece, t is the price of the cut, and rest is the price of what is left. */
export type RodCut = { n: number; i: number | null; t?: number; rest?: number };

/** The call CUT-ROD(p, n). The calls it makes are in `kids`, for i = 1 to n. */
export type Call = { id: number; n: number; depth: number; parent: number | null; kids: readonly number[] };
/** Every call CUT-ROD(p, n) leads to when nothing is stored, in the order they are made. */
export function callTree(n: number): readonly Call[] {
  const calls: Call[] = [];
  const call = (length: number, depth: number, parent: number | null) => {
    const id = calls.length, kids: number[] = [];
    calls.push({ id, n: length, depth, parent, kids });
    for (let i = 1; i <= length; i++) kids.push(call(length - i, depth + 1, id));
    return id;
  };
  call(n, 0, null);
  return calls;
}

/** What the variables mean, in the simulations. */
export const ROD_VARIABLES = {
  n: "staven vi har igjen (cm)",
  i: "lengden på den første biten vi kutter av",
  t: "pris for kuttet: p[i] + pris for resten",
  q: "beste pris så langt",
  r: "r[j]: beste pris for en stav på j cm",
  s: "s[j]: første bit i beste kutt",
  j: "lengden vi regner ut nå",
};
