// VERIFY-SHORT-PATH on the graph in the slides, with u = 1, v = 7 and k = 4: first a valid certificate, then one that fails.
import { exampleEdges, type StyledEdge } from "../../np-kompletthet/eksempelgraf";
import type { NpStep, Variable } from "../../np-kompletthet/steg";

/** The path p and the edges that are checked: `ok` are accepted, `cur` is being checked, and `fail` is not in the graph. */
function pathEdges(path: number[], ok: number, cur: number, fail = -1) {
  const stil = (j: number) => (j === fail ? "bad" : j === cur ? "cur" : j < ok ? "ok" : "cert");
  const sti = path.slice(0, -1).map((a, j): StyledEdge => [a, path[j + 1], stil(j)]);
  return exampleEdges({ sti });
}

const variables = ({ n, k, p, i = null }: { n: number; k: number; p: string; i?: number | null }): Variable[] => [
  { n: "u", role: "u", v: 1 },
  { n: "v", role: "v", v: 7 },
  { n: "k", role: "k", v: k },
  { n: "n", role: "n", v: n },
  { n: "i", role: "i", v: i === null ? "–" : i, idx: true },
  { n: "p", role: "p", v: p, wide: true }
];

const VALID = "(1, 2, 4, 5, 7)";
const INVALID = "(1, 2, 6, 7)";

/** How many of the steps belong to the valid certificate. */
export const VALID_STEPS = 8;

export const VERIFY_STEPS: (NpStep & { edges: StyledEdge[] })[] = [
  { eq: "Spørsmål: finnes det en sti fra 1 til 7 med høyst 4 kanter?", txt: "Vi får et forslag [[p:p]] = (1, 2, 4, 5, 7). Å sjekke et forslag er raskere enn å lete etter stien selv.", vars: variables({ n: 5, k: 4, p: VALID }), edges: pathEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: "1", q: "n − 1 > k?", cond: "Nei", eq: "[[n:n]] − 1 = 4 > [[k:k]] = 4? Nei", txt: "Stien har 4 kanter, ikke flere enn k. Vi går videre.", vars: variables({ n: 5, k: 4, p: VALID }), edges: pathEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: "3", q: "p[1] = u og p[n] = v?", cond: "Ja", eq: "[[p:p]][1] = {{u:1}} og [[p:p]][n] = {{v:7}}", txt: "Stien starter i 1 og slutter i 7.", vars: variables({ n: 5, k: 4, p: VALID }), edges: pathEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: ["5", "6"], q: "(p[1], p[2]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 1: (1, 2) ∈ G.E? Ja", txt: "1–2 er en kant, så den blir grønn.", vars: variables({ n: 5, k: 4, p: VALID, i: 1 }), edges: pathEdges([1, 2, 4, 5, 7], 0, 0) },
  { line: ["5", "6"], q: "(p[2], p[3]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 2: (2, 4) ∈ G.E? Ja", txt: "2–4 er en kant.", vars: variables({ n: 5, k: 4, p: VALID, i: 2 }), edges: pathEdges([1, 2, 4, 5, 7], 1, 1) },
  { line: ["5", "6"], q: "(p[3], p[4]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 3: (4, 5) ∈ G.E? Ja", txt: "4–5 er en kant.", vars: variables({ n: 5, k: 4, p: VALID, i: 3 }), edges: pathEdges([1, 2, 4, 5, 7], 2, 2) },
  { line: ["5", "6"], q: "(p[4], p[5]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 4: (5, 7) ∈ G.E? Ja", txt: "5–7 er en kant. Alle parene er kanter.", vars: variables({ n: 5, k: 4, p: VALID, i: 4 }), edges: pathEdges([1, 2, 4, 5, 7], 3, 3) },
  { line: "8", eq: "Ferdig! Sertifikatet holder", txt: "Det tok 4 kantsjekker. Ja-svaret kan sjekkes raskt, uten å lete etter stien.", vars: variables({ n: 5, k: 4, p: VALID }), edges: pathEdges([1, 2, 4, 5, 7], 4, -1), final: true },
  // A certificate that fails: the length is allowed, but (2, 6) is not an edge.
  { eq: "Nytt forslag: p = (1, 2, 6, 7)", txt: "Stien har 3 kanter, så lengden er lov. Vi sjekker kantene.", vars: variables({ n: 4, k: 4, p: INVALID }), edges: pathEdges([1, 2, 6, 7], 0, -1) },
  { line: "1", q: "n − 1 > k?", cond: "Nei", eq: "[[n:n]] − 1 = 3 > [[k:k]] = 4? Nei", txt: "Lengden er lov. Vi går videre.", vars: variables({ n: 4, k: 4, p: INVALID }), edges: pathEdges([1, 2, 6, 7], 0, -1) },
  { line: "3", q: "p[1] = u og p[n] = v?", cond: "Ja", eq: "[[p:p]][1] = {{u:1}} og [[p:p]][n] = {{v:7}}", txt: "Start og slutt stemmer.", vars: variables({ n: 4, k: 4, p: INVALID }), edges: pathEdges([1, 2, 6, 7], 0, -1) },
  { line: ["5", "6"], q: "(p[1], p[2]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 1: (1, 2) ∈ G.E? Ja", txt: "1–2 er en kant.", vars: variables({ n: 4, k: 4, p: INVALID, i: 1 }), edges: pathEdges([1, 2, 6, 7], 0, 0) },
  { line: ["5", "6"], q: "(p[2], p[3]) ∈ G.E?", cond: "Nei", eq: "[[i:i]] = 2: (2, 6) ∈ G.E? Nei", txt: "2–6 er ikke en kant i G. Ett manglende par er nok til å forkaste sertifikatet.", vars: variables({ n: 4, k: 4, p: INVALID, i: 2 }), edges: pathEdges([1, 2, 6, 7], 1, 1, 1) },
  { line: "7", eq: "Ferdig! Sertifikatet er ugyldig", txt: "Det betyr ikke at det ikke finnes en sti. Dette forslaget er bare ikke en gyldig sti med høyst 4 kanter.", vars: variables({ n: 4, k: 4, p: INVALID }), edges: pathEdges([1, 2, 6, 7], 1, -1, 1), final: true }
];
