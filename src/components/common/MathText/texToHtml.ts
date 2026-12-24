import katex from "katex";
import "katex/dist/katex.min.css";

// KaTeX only accepts hex values and colour names of letters. A theme colour is therefore registered under such a name,
// and the name is replaced with the CSS variable in the finished HTML. Only registered names are replaced.
const themeColours: string[] = [];
const NAME = "temafarge";

/** A colour for \color and \textcolor that follows the theme: a CSS variable, with a hex value where the variable is not set. */
export function formulaColour(variable: `--${string}`, fallback: `#${string}`): string {
  const css = `var(${variable}, ${fallback})`;
  let index = themeColours.indexOf(css);
  if (index < 0) index = themeColours.push(css) - 1;
  return NAME + String(index).replace(/\d/g, digit => "abcdefghij"[Number(digit)]);
}

function insertThemeColours(html: string): string {
  return html.replace(new RegExp(`color:${NAME}([a-j]+)`, "g"), (match, letters: string) => {
    const css = themeColours[Number(letters.replace(/./g, letter => String("abcdefghij".indexOf(letter))))];
    return css ? `color:${css}` : match;
  });
}

/** The one place that turns LaTeX into HTML. Invalid LaTeX is shown in red instead of throwing. */
export function texToHtml(tex: string, display = false): string {
  return insertThemeColours(katex.renderToString(tex, { throwOnError: false, displayMode: display }));
}
