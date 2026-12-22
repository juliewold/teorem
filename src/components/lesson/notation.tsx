import type { CSSProperties, ReactNode } from "react";

type RenderPart = (text: string, key: string) => ReactNode;
type SymbolStyle = (symbol: string, whole: string) => CSSProperties | undefined;

// Senket og hevet skrift skrevet utenfor $...$, som w_i, G_f, d(k)_ij og G^T. Brukes av tekst og pseudokode.
const NOTASJON = /(?<![A-Za-zÆØÅæøå_])([A-Za-zπΠ])(?:\((k|k−1|\d)\))?_(ij|ik|kj|ii|\d{1,2}|[a-z])(?![A-Za-z0-9_])|(?<![A-Za-zÆØÅæøå])([dDπΠ])\((k|k−1|\d)\)|(?<![A-Za-z])([GA])\^T(?![A-Za-z])/g;
// vis(tekst) tegner vanlige biter. stil(symbol, helt) farger et symbol med indeksen sin, så kodefargene beholdes.
export function medNotasjon(s: string, vis: RenderPart = tekst => tekst, stil: SymbolStyle | null = null): ReactNode {
  const re = new RegExp(NOTASJON.source, "g");
  const out: ReactNode[] = []; let last = 0, k = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(vis(s.slice(last, m.index), "n" + k++));
    const senket = m[3], hevet = m[2] || m[5];
    const symbol = m[1] || m[4] || m[6];
    out.push(<span key={"n" + k++} style={stil ? stil(symbol, m[0]) : undefined}>{stil ? symbol : vis(symbol, "b")}{hevet ? <sup>({hevet})</sup> : m[6] ? <sup>T</sup> : null}{senket ? <sub>{senket}</sub> : null}</span>);
    last = re.lastIndex;
  }
  if (!out.length) return vis(s, "n");
  if (last < s.length) out.push(vis(s.slice(last), "n" + k));
  return out;
}
