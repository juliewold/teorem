import type { ReactNode } from "react";
import { medNotasjon } from "./notation";

// Verdiboks i teksten, med samme utseende som elementene i animasjonene. Rollen bestemmer fargen (vb r-*).
// Fargene er definert én gang i components/lecture/forelesninger.css.
export function VB(props: { role?: string; children?: ReactNode }) {
  // A[indeks] i en boks: A får turkis farge som i kodepanelet, indeksen beholder rollens farge.
  const ch = props.children;
  const m = typeof ch === "string" ? ch.match(/^A(\[.+\])$/) : null;
  const content = m ? <><span className="c-teal">A</span>{m[1]}</> : typeof ch === "string" ? medNotasjon(ch) : ch;
  return <span className={"vb r-" + (props.role || "plain")}>{content}</span>;
}
