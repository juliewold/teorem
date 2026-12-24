// @ts-nocheck
// Forelesning 10: variabelfargene i matematikk (KaTeX). De andre fargene ligger i bibliotek/korteste-vei/farger.ts.
import { rt } from "../shared/felles-komponenter";

// Mellomtoner for matematikk i KaTeX (KaTeX kan ikke bruke CSS-variabler). Lesbare både på lys og mørk bakgrunn.
// Kontrast: hver farge er minst ca. 3:1 mot hvit bakgrunn og mot den mørke bakgrunnen. Grå s og brun S var for svake i mørk modus.
const MATH_COL = { u: "#3b82f6", v: "#8b5cf6", s: "#7a8599", d: "#ea580c", w: "#65a30d", Q: "#ec4899", S: "#b07a4f" };

// Variabler i matematikk (KaTeX) får samme farge som i grafen, panelet og den gule boksen. Gjelder bare
// enkeltbokstaver i $...$, ikke funksjonsnavn som \min og \lg. π får egen farge.
export function colourMath(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\$([^$]+)\$/g, (m, inner) => {
    let x = inner.replace(/\\pi(?![A-Za-z])/g, "\\color{#a16207}{\\pi}");
    x = x.replace(/(?<![\\A-Za-z])(u|v|d|w|Q|S|s)(?![A-Za-z])/g, (c) => "\\color{" + MATH_COL[c] + "}{" + c + "}");
    return "$" + x + "$";
  });
}
export function rtc(t) {
  return rt(colourMath(t));
}
