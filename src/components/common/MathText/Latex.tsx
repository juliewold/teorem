import { useMemo } from "react";
import { texToHtml } from "./texToHtml";

/** One formula written as plain LaTeX, without $. Use MathText for text that contains formulas. */
export function Latex({ latex, display = true }: { latex: string; display?: boolean }) {
  const html = useMemo(() => texToHtml(latex, display), [latex, display]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
