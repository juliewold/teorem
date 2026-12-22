import { texToHtml } from "../common/MathText/texToHtml";

// Vanlig tekst med Θ(…), lg n, n/2, n² gjøres om til LaTeX etter at temaet er vist.
// Simuleringer, pseudokode, eksamen og knapper hoppes over.
const MATH_SKIP = "pre, code, input, select, textarea, svg, mjx-container, .tex, .tex-block, .pseudo, [data-sim], [aria-live], [role=status]";
const MATH_RE = /(Θ|Ω|O)\(([^()]*)\)|(lg|log₂) ([a-z])\b|(\d+|n)\/(\d+|n)\b|(n)([²³])/g;
function innerTex(s: string): string {
  return s.replace(/·/g, "\\cdot ").replace(/−/g, "-").replace(/≤/g, "\\le ").replace(/≥/g, "\\ge ")
    .replace(/⌊/g, "\\lfloor ").replace(/⌋/g, "\\rfloor ").replace(/\blg\s/g, "\\lg ")
    .replace(/([a-zA-Z0-9])²/g, "$1^2").replace(/([a-zA-Z0-9])³/g, "$1^3");
}
function mathTexOf(m: RegExpExecArray): string {
  if (m[1]) return "\\" + ({ "Θ": "Theta", "Ω": "Omega" }[m[1]] ?? "mathcal{O}") + "(" + innerTex(m[2]) + ")";
  if (m[3]) return (m[3] === "log₂" ? "\\log_2 " : "\\lg ") + m[4];
  if (m[5]) return "\\frac{" + m[5] + "}{" + m[6] + "}";
  return m[7] + "^{" + (m[8] === "²" ? "2" : "3") + "}";
}
export function mathifyRoot(root: HTMLElement | null) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = []; let n: Node | null;
  while ((n = walker.nextNode())) {
    if (!/[ΘΩO]\(|lg |log₂|\/|²|³/.test(n.nodeValue ?? "")) continue;
    if (n.parentElement && !n.parentElement.closest("[data-title]") && n.parentElement.closest(MATH_SKIP)) continue;
    nodes.push(n as Text);
  }
  nodes.forEach(node => {
    const text = node.data;
    const re = new RegExp(MATH_RE.source, "g");
    const frag = document.createDocumentFragment();
    let last = 0, m: RegExpExecArray | null, any = false;
    while ((m = re.exec(text))) {
      any = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const sp = document.createElement("span"); sp.className = "tex";
      sp.innerHTML = texToHtml(mathTexOf(m));
      frag.appendChild(sp);
      last = re.lastIndex;
    }
    if (!any) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.replaceWith(frag);
  });
}
