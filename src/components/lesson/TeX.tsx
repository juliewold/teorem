import { useMemo } from "react";
import { texToHtml } from "../common/MathText/texToHtml";

// Tar også imot MathJax sin \textcolor[rgb]{r,g,b} med verdier fra 0 til 1. KaTeX trenger en hex-farge.
function teachingTexToHtml(tex: string, display?: boolean): string {
  return texToHtml(tex.replace(/\\textcolor\[rgb\]\{([\d.]+),([\d.]+),([\d.]+)\}/g, (_m, r: string, g: string, b: string) =>
    "\\textcolor{#" + [r, g, b].map(v => Math.round(parseFloat(v) * 255).toString(16).padStart(2, "0")).join("") + "}"), display);
}
export function TeX({ s, block }: { s: string; block?: boolean }) {
  const html = useMemo(() => teachingTexToHtml(s, block), [s, block]);
  return <span className={block ? "tex-block" : "tex"} dangerouslySetInnerHTML={{ __html: html }} />;
}
