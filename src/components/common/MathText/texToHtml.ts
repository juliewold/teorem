import katex from "katex";
import "katex/dist/katex.min.css";

/** The one place that turns LaTeX into HTML. Invalid LaTeX is shown in red instead of throwing. */
export function texToHtml(tex: string, display = false): string {
  return katex.renderToString(tex, { throwOnError: false, displayMode: display });
}
