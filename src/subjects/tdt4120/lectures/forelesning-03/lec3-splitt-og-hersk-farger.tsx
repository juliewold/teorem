// Farger og matematikk-hjelpere for rekurrenser og masterteoremet. Egen fil for å unngå importsyklus.
// Fargene følger lysark 204 (forelesning 3): a blå, b rød, f(n) teal. Vannskillen n^(log_b a) er fiolett.
// Samme farge brukes i figurer, formler og utregninger. Hver rolle har en CSS-variabel og verdien i lys modus:
// --v-* følger temaet selv, og --theme-* er bare satt i mørk modus (broen i forelesninger.css og tokens.css).
import { formulaColour } from "../../../../components/common/MathText/texToHtml";

const ROLLE3 = {
  a: ["--v-i", "#2563eb"],           // antall kall (a)
  b: ["--theme-v-bad", "#dc2626"],   // størrelsen på delinstansen (b)
  f: ["--theme-v-A", "#0f766e"],     // arbeid utenfor kallene, f(n)
  c: ["--v-key", "#7c3aed"],         // vannskillen n^(log_b a) og eksponenten c
  d: ["--theme-v-m", "#a16207"],     // eksponenten d i f(n) = n^d
  k: ["--v-p", "#92400e"],           // eksponenten k i lg-leddet
  e: ["--theme-muted", "#64748b"],   // epsilon
  g: ["--v-q", "#0e7490"],           // gamma (regularitet)
  tot: ["--green", "#15803d"],       // summer per nivå og totalt
  t1: ["--v-q", "#0e7490"],          // tilfelle 1: bunnen dominerer
  t2: ["--amber", "#b45309"],        // tilfelle 2: like mye på hvert nivå
  t3: ["--v-R", "#be123c"]           // tilfelle 3: toppen dominerer
} satisfies Record<string, [variable: `--${string}`, light: `#${string}`]>;
type Role = keyof typeof ROLLE3;
// Farger for tekst, kanter og søyler.
export const MK = Object.fromEntries(Object.entries(ROLLE3).map(([k, [v, lys]]) => [k, `var(${v}, ${lys})`])) as Record<Role, string>;
// Farger i formler.
export const mc = (key: Role, s: string) => "\\textcolor{" + formulaColour(ROLLE3[key][0], ROLLE3[key][1]) + "}{" + s + "}";
const of = (role: Role) => (s: string) => mc(role, s);
export const Ta = of("a"), Tb = of("b"), Tf = of("f"), Tc = of("c"), Td = of("d"), Tk = of("k"), Te = of("e"), Tg = of("g");
