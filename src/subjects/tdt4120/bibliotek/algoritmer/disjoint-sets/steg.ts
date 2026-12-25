import { copyOf, findSet, link, makeSets, type DisjointSets, type Forest } from "../../spenntraer/disjunkteMengder";
import type { SpanningTreeStep } from "../../spenntraer/steg";

/** `active` is the node we work with, and `path` are the nodes Find-Set goes through. */
export type DisjointSetStep = SpanningTreeStep & Forest & { active?: string; path?: readonly string[] };

/** The operations are chosen so that Find-Set(A) has a path to compress. */
export function disjointSetSteps(): DisjointSetStep[] {
  const steps: DisjointSetStep[] = [];
  const sets = makeSets(["A", "B", "C", "D", "E"]);
  const push = (step: Omit<DisjointSetStep, keyof DisjointSets>, rank = sets.rank) => { steps.push({ ...copyOf({ ...sets, rank }), ...step }); };
  push({ line: ["MS1", "MS2"], heading: "Make-Set(x) for A–E", text: "Hver node blir sin egen mengde: x.p = x, og rank = 0.", why: "Hver node er roten i sitt eget tre.", vars: [["x", "A–E"], ["rank", 0]], phase: "Make-Set" });

  // Union(A, B): the ranks are equal. The new parent and the new rank have one step each.
  push({ line: ["U1"], active: "A", heading: "Union(A, B)", text: "Finn representantene først: Find-Set(A) = A og Find-Set(B) = B.", why: "Union kobler rotene sammen, ikke nodene direkte.", vars: [["x", "A"], ["y", "B"], ["rank", 0]], phase: "Union" });
  const before = { ...sets.rank };
  link(sets, "A", "B");
  push({ line: ["L1", "L3"], active: "A", changed: ["A"], heading: "Link(A, B): rang lik, så A.p = B", text: "Rangen er lik (0 = 0), så den første blir barn av den andre: A.p = B.", why: "I denne pseudokoden blir den andre roten forelder når rangene er like.", vars: [["x", "A"], ["y", "B"], ["rank", "0 = 0"]], phase: "Union" }, before);
  push({ line: ["L4", "L5"], active: "B", heading: "Rangen til B øker: 0 → 1", text: "Når rangene var like, øker rangen til roten med 1.", why: "Rang er en øvre grense for høyden. Den er ikke høyden selv.", vars: [["y", "B"], ["rank", 1]], phase: "Union" });

  // Union(C, D): the same again.
  push({ line: ["U1"], active: "C", heading: "Union(C, D)", text: "Find-Set(C) = C og Find-Set(D) = D. Begge har rang 0.", why: "Like rang: den første blir barn av den andre.", vars: [["x", "C"], ["y", "D"], ["rank", 0]], phase: "Union" });
  link(sets, "C", "D");
  push({ line: ["L1", "L3", "L4", "L5"], active: "D", changed: ["C"], heading: "Link(C, D): C.p = D, og D.rank = 1", text: "Rangen er lik, så C.p = D, og rangen til D øker fra 0 til 1.", why: "Treet med C og D har høyde 1.", vars: [["x", "C"], ["y", "D"], ["rank", 1]], phase: "Union" });

  // Union(B, D): both have rank 1, so D gets rank 2.
  push({ line: ["U1"], active: "B", heading: "Union(B, D)", text: "Find-Set(B) = B og Find-Set(D) = D. Begge har rang 1.", why: "Nå må vi sette sammen to trær med samme rang.", vars: [["x", "B"], ["y", "D"], ["rank", 1]], phase: "Union" });
  link(sets, "B", "D");
  push({ line: ["L1", "L3", "L4", "L5"], active: "D", changed: ["B"], heading: "Link(B, D): B.p = D, og D.rank = 2", text: "Rangen er lik (1 = 1), så B.p = D. Rangen til D øker fra 1 til 2.", why: "Nå er A → B → D en sti med to kanter. Det trenger vi til neste steg.", vars: [["x", "B"], ["y", "D"], ["rank", 2]], phase: "Union" });

  // Find-Set(A): the path A → B → D becomes A → D.
  push({ line: ["F1"], active: "A", path: ["A", "B", "D"], heading: "Find-Set(A): stien A → B → D", text: "A er ikke roten, så vi må gå videre oppover: A.p = B, og B.p = D.", why: "To kanter fra A til roten. Find-Set må gå hele veien.", vars: [["x", "A"], ["x.p", "B"], ["rank", 0]], phase: "Find-Set" });
  findSet(sets, "A");
  push({ line: ["F2", "F3"], active: "A", changed: ["A"], path: ["A", "B", "D"], heading: "Stikomprimering: A.p = D", text: "Pekeren til A er nå direkte til roten D. Finn-operasjonen sparer tid neste gang.", why: "Rangene endres ikke. Rangen er bare en øvre grense for høyden.", vars: [["x", "A"], ["x.p", "D"], ["rank", 0]], phase: "Find-Set" });

  // Union(D, E): rank 2 against rank 0.
  push({ line: ["U1"], active: "E", heading: "Union(D, E)", text: "Find-Set(D) = D (rang 2) og Find-Set(E) = E (rang 0).", why: "Den med høyest rang blir rot, og den lave henger under.", vars: [["x", "D"], ["y", "E"], ["rank", "2 > 0"]], phase: "Union" });
  link(sets, "D", "E");
  push({ line: ["L1", "L2"], active: "E", changed: ["E"], heading: "Link(D, E): E.p = D", text: "Rangen til D (2) er større enn rangen til E (0), så E.p = D. Rangen til D endres ikke.", why: "Ved å henge det lavere rangtreet under roten med høyere rang, beholdes den høyere rangen som øvre grense for høyden.", vars: [["x", "D"], ["y", "E"], ["rank", "2 > 0"]], phase: "Union" });

  push({ line: ["S1"], active: "A", heading: "Same-Component(A, E): [[ok:D = D]]", text: "Find-Set(A) = D og Find-Set(E) = D. Samme rot.", why: "Like representanter betyr at A og E er i samme mengde.", vars: [["u", "A"], ["v", "E"], ["Find-Set", "D = D"]], phase: "Same-Component" });
  push({ line: ["S2"], active: "A", heading: "Same-Component(A, E) = [[ok:true]]", text: "A og E er i samme mengde, altså samme komponent.", why: "Kruskal legger til kanten bare når representantene er ulike.", vars: [["u", "A"], ["v", "E"], ["returnerer", "true"]], phase: "Same-Component", final: true });
  return steps;
}
