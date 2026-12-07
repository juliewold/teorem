// @ts-nocheck: Fjernes når modulen er typesatt.
// Rik tekst og formler (VB, TeX, rt). Flyttet hit fra felles-komponenter.tsx for å bryte importsykluser:
// felles-asymptotisk-figur bruker rt, og felles-komponenter bruker AsymFig. Denne filen importerer ingenting fra shared.
import * as React from "react";
import katex from "katex";

// Senket og hevet skrift skrevet utenfor $...$, som w_i, G_f, d(k)_ij og G^T. Brukes av tekst og pseudokode.
const NOTASJON = /(?<![A-Za-zÆØÅæøå_])([A-Za-zπΠ])(?:\((k|k−1|\d)\))?_(ij|ik|kj|ii|\d{1,2}|[a-z])(?![A-Za-z0-9_])|(?<![A-Za-zÆØÅæøå])([dDπΠ])\((k|k−1|\d)\)|(?<![A-Za-z])([GA])\^T(?![A-Za-z])/g;
// vis(tekst) tegner vanlige biter. stil(symbol, helt) farger et symbol med indeksen sin, så kodefargene beholdes.
export function medNotasjon(s, vis = (tekst, _key) => tekst, stil = null) {
  const re = new RegExp(NOTASJON.source, "g");
  const out = []; let last = 0, k = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(vis(s.slice(last, m.index), "n" + k++));
    const senket = m[3], hevet = m[2] || m[5];
    const symbol = m[1] || m[4] || m[6];
    out.push(<span key={"n" + k++} style={stil ? stil(symbol, m[0]) : undefined}>{stil ? symbol : vis(symbol, "b")}{hevet ? <sup>({hevet})</sup> : m[6] ? <sup>T</sup> : null}{senket ? <sub>{senket}</sub> : null}</span>);
    last = re.lastIndex;
  }
  if (!out.length) return vis(s, "n");
  if (last < s.length) out.push(vis(s.slice(last), "n" + k++));
  return out;
}

export const VB_ROLE_BY_CLS = { "v-p": "p", "v-r": "r", "v-q": "q", "v-x": "key", "v-L": "L", "v-Rt": "Rt", "v-j": "j", "v-i": "i", "v-key": "key", "v-m": "max", "v-k": "k", "v-ptr": "ptr", "v-n": "n", "v-A": "plain", "v-d": "d", "v-C": "C", "v-B": "B", "v-w": "plain", "v-y": "y", "v-z": "z" };
// Ett felles fargesystem: variabelnavnet bestemmer fargen. Alle simuleringer bruker VARC (farger) og VAR_CLS (klasser).
// Fargene er definert én gang i CSS (--v-*, i p1-head.html). Endre dem der.
export function VB(props) {
  // A[indeks] i en boks: A får turkis farge som i kodepanelet, indeksen beholder rollens farge.
  const ch = props.children;
  const m = typeof ch === "string" && ch.match(/^A(\[.+\])$/);
  const content = m ? <><span className="c-teal">A</span>{m[1]}</> : typeof ch === "string" ? medNotasjon(ch) : ch;
  return <span className={"vb r-" + (props.role || "plain")}>{content}</span>;
}

// Rik tekst. [[farge:tekst]] gir farget tekst. {{rolle:verdi}} gir en verdiboks.
// Eksempel: {{cmp:5}} > {{key:4}} → Flytt {{moved:5}} mot høyre
// Matematikk: $...$ i tekst blir LaTeX (MathJax). TeX brukes der formelen står direkte i JSX.
// KaTeX (samme som resten av Teorem). Ugyldig TeX vises som vanlig tekst i stedet for å krasje.
export function katexInto(el, tex, displayMode) {
  // MathJax accepts \textcolor[rgb]{r,g,b} with values 0 to 1. KaTeX needs a hex colour.
  const hex = tex.replace(/\\textcolor\[rgb\]\{([\d.]+),([\d.]+),([\d.]+)\}/g, (_m, r, g, b) =>
    "\\textcolor{#" + [r, g, b].map(v => Math.round(parseFloat(v) * 255).toString(16).padStart(2, "0")).join("") + "}");
  try { katex.render(hex, el, { throwOnError: false, displayMode }); } catch { el.textContent = tex; }
}
export function TeX({ s, block }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    katexInto(el, s, block);
  }, [s, block]);
  return <span ref={ref} className={block ? "tex-block" : "tex"} />;
}
// Vanlig tekst med Θ(…), lg n, n/2, n² gjøres om til LaTeX etter at temaet er vist.
// Simuleringer, pseudokode, eksamen og knapper hoppes over.
export const MATH_SKIP = "pre, code, input, select, textarea, svg, mjx-container, .tex, .tex-block, .pseudo, [data-sim], [aria-live], [role=status]";
export const MATH_RE = /(Θ|Ω|O)\(([^()]*)\)|(lg|log₂) ([a-z])\b|(\d+|n)\/(\d+|n)\b|(n)([²³])/g;
export function innerTex(s) {
  return s.replace(/·/g, "\\cdot ").replace(/−/g, "-").replace(/≤/g, "\\le ").replace(/≥/g, "\\ge ")
    .replace(/⌊/g, "\\lfloor ").replace(/⌋/g, "\\rfloor ").replace(/\blg\s/g, "\\lg ")
    .replace(/([a-zA-Z0-9])²/g, "$1^2").replace(/([a-zA-Z0-9])³/g, "$1^3");
}
export function mathTexOf(m) {
  if (m[1]) return "\\" + ({ "Θ": "Theta", "Ω": "Omega", "O": "mathcal{O}" })[m[1]] + "(" + innerTex(m[2]) + ")";
  if (m[3]) return (m[3] === "log₂" ? "\\log_2 " : "\\lg ") + m[4];
  if (m[5]) return "\\frac{" + m[5] + "}{" + m[6] + "}";
  return m[7] + "^{" + (m[8] === "²" ? "2" : "3") + "}";
}
export function mathifyRoot(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; let n;
  while ((n = walker.nextNode())) {
    if (!/[ΘΩO]\(|lg |log₂|\/|²|³/.test(n.nodeValue)) continue;
    if (n.parentElement && !n.parentElement.closest("[data-title]") && n.parentElement.closest(MATH_SKIP)) continue;
    nodes.push(n);
  }
  const fresh = [];
  nodes.forEach(node => {
    const text = node.nodeValue;
    const re = new RegExp(MATH_RE.source, "g");
    const frag = document.createDocumentFragment();
    let last = 0, m, any = false;
    while ((m = re.exec(text))) {
      any = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const sp = document.createElement("span"); sp.className = "tex";
      katexInto(sp, mathTexOf(m), false);
      frag.appendChild(sp); fresh.push(sp);
      last = re.lastIndex;
    }
    if (!any) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  void fresh;
}
// Formler (mellom $-tegn) blir LaTeX, også inni fargede ord [[farge:...]].
export function mathSplit(s, key) {
  const parts = s.split(/\$([^$]+)\$/); const out = [];
  parts.forEach((p, i) => {
    if (i % 2 === 1) out.push(<TeX key={key + "m" + i} s={p} />);
    else if (p) out.push(<React.Fragment key={key + "t" + i}>{medNotasjon(p)}</React.Fragment>);
  });
  return out;
}
// [[farge:tekst]] der teksten selv kan ha hakeparenteser, som i [[green:D = [0 3; 1 0]]].
const INNI = "((?:[^\\[\\]]|\\[(?:[^\\[\\]]|\\[[^\\[\\]]*\\])*\\])+)";
const FARGEORD = (navn, grupper) => grupper ? "\\[\\[(" + navn + "):" + INNI + "\\]\\]" : "\\[\\[" + navn + ":" + INNI.replace(/^\(/, "(?:") + "\\]\\]";
export function rt(s) {
  if (typeof s !== "string") return s;
  if (s.indexOf("$") < 0 && s.indexOf("[[") < 0) return rtPlain(s);
  const toks = s.split(new RegExp("(" + FARGEORD("\\w+", false) + ")"));
  const out = [];
  toks.forEach((t, i) => {
    if (!t) return;
    const cm = t.match(new RegExp("^" + FARGEORD("\\w+", true) + "$"));
    if (cm) { out.push(<span key={"c" + i} className={"c-" + cm[1]}>{mathSplit(cm[2], "c" + i)}</span>); return; }
    const parts = t.split(/\$([^$]+)\$/);
    parts.forEach((p, j) => {
      if (j % 2 === 1) out.push(<TeX key={"m" + i + "_" + j} s={p} />);
      else if (p) out.push(<React.Fragment key={"t" + i + "_" + j}>{rtPlain(p)}</React.Fragment>);
    });
  });
  return out;
}
export function rtPlain(s) {
  if (typeof s !== "string") return s;
  const out = []; const re = new RegExp(FARGEORD("\\w+", true) + "|\\{\\{(\\w+):([^}]+)\\}\\}", "g"); let last = 0; let m; let k = 0;
  // Tekst uten senket eller hevet skrift legges inn som ren streng, slik som før.
  const leggTil = (tekst) => { const del = medNotasjon(tekst); out.push(typeof del === "string" ? del : <React.Fragment key={"p" + k++}>{del}</React.Fragment>); };
  while ((m = re.exec(s))) {
    if (m.index > last) leggTil(s.slice(last, m.index));
    if (m[1]) out.push(<span key={"r" + k++} className={"c-" + m[1]}>{medNotasjon(m[2])}</span>);
    else out.push(<VB key={"r" + k++} role={m[3]}>{m[4]}</VB>);
    last = re.lastIndex;
  }
  if (last < s.length) leggTil(s.slice(last));
  return out;
}
