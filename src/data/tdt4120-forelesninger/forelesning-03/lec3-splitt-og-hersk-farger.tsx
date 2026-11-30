// @ts-nocheck
// Farger og matematikk-hjelpere for rekurrenser og masterteoremet. Egen fil for å unngå importsyklus.
// Fargene følger lysark 204 (forelesning 3): a blå, b rød, f(n) teal. Vannskillen n^(log_b a) er fiolett.
// Samme farge brukes i figurer, formler og utregninger.
export const MK = {
  a: "#2563eb",   // antall kall (a)
  b: "#dc2626",   // størrelsen på delinstansen (b)
  f: "#0d9488",   // arbeid utenfor kallene, f(n)
  c: "#7c3aed",   // vannskillen n^(log_b a) og eksponenten c
  d: "#ca8a04",   // eksponenten d i f(n) = n^d
  k: "#92400e",   // eksponenten k i lg-leddet
  e: "#64748b",   // epsilon
  g: "#0e7490",   // gamma (regularitet)
  tot: "#16a34a", // summer per nivå og totalt
  t1: "#0891b2",  // tilfelle 1: bunnen dominerer
  t2: "#d97706",  // tilfelle 2: like mye på hvert nivå
  t3: "#e11d48"   // tilfelle 3: toppen dominerer
};
// MathJax-farge i RGB (0 til 1), slik at \textcolor[rgb]{...} virker
export const mcRgb = hex => [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(",");
export const mc = (key, s) => "\\textcolor[rgb]{" + mcRgb(MK[key]) + "}{" + s + "}";
export const Ta = s => mc("a", s), Tb = s => mc("b", s), Tf = s => mc("f", s), Tc = s => mc("c", s);
export const Td = s => mc("d", s), Tk = s => mc("k", s), Te = s => mc("e", s), Tg = s => mc("g", s);
