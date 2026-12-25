import type { ReactNode } from "react";
import { formulaColour } from "../../../../components/common/MathText/texToHtml";
import { rt } from "../../../../components/lesson/teachingText";
import { SHADES } from "./farger";

const colourOf = (variable: keyof typeof SHADES) => formulaColour(`--c10-${variable}`, SHADES[variable].light as `#${string}`);

/** Teaching text where the variables in the formulas have the same colours as in the graph, the code and the panels. */
export function pathText(text: string): ReactNode {
  return rt(text.replace(/\$([^$]+)\$/g, (_, formula: string) => `$${formula.replace(/\\pi(?![A-Za-z])|(?<![\\A-Za-z])[uvdwQSs](?![A-Za-z])/g,
    name => `\\textcolor{${colourOf(name === "\\pi" ? "pi" : name as keyof typeof SHADES)}}{${name}}`)}$`));
}
