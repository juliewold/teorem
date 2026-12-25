import { lcsTables, type LcsStep } from "../../dynamisk-programmering/lcs";
import type { Arrow, Cell, Variable } from "../../dynamisk-programmering/steg";

const subscript = (n: number) => String(n).replace(/\d/g, digit => "₀₁₂₃₄₅₆₇₈₉"[Number(digit)]);

/** Follows the arrows from the last cell. A character is printed when the call returns, so the text comes out in the right order. */
export function printLcsSteps(X: string, Y: string) {
  const { c, b } = lcsTables(X, Y), steps: LcsStep[] = [], arrows: Arrow[] = [];
  let printed = "";
  const add = (line: string, heading: string, text: string, cell: Cell | null) => {
    const vars: Variable[] = cell ? [["i", cell.i], ["j", cell.j]] : [];
    steps.push({ line, heading, text, table: c, cell, arrows: [...arrows], vars, printed });
  };
  const print = (i: number, j: number) => {
    const cell = { i, j }, arrow = b[i][j];
    const go = (line: string, to: Cell, text: string) => {
      arrows.push({ from: cell, to, colour: "b" });
      add(line, `PRINT-LCS(b, X, ${to.i}, ${to.j})`, text, to);
      print(to.i, to.j);
    };
    if (!arrow) {
      add("p1", `i = ${i} eller j = ${j}`, "Vi er ved kanten av tabellen, så vi stopper.", cell);
      add("p2", "return", "Ingen flere tegn å skrive ut her.", cell);
      return;
    }
    add("p1", `i = ${i}, j = ${j}`, `Vi er i celle (${i}, ${j}), og leser pilen b[${i}, ${j}].`, cell);
    if (arrow === "↖") {
      const character = X[i - 1];
      add("p3", `b[${i}, ${j}] = ↖`, `Pilen peker diagonalt, så tegnet ${character} hører til løsningen.`, cell);
      go("p4", { i: i - 1, j: j - 1 }, `Vi går diagonalt til (${i - 1}, ${j - 1}). Tegnet skrives ut først når vi kommer tilbake hit.`);
      printed += character;
      add("p5", `print x${subscript(i)} = ${character}`, `Tegnet ${character} skrives ut nå. Det er X[${i}].`, cell);
    } else if (arrow === "↑") {
      add("p6", `b[${i}, ${j}] = ↑`, `Pilen peker opp, så X[${i}] er ikke med her. Vi går opp.`, cell);
      go("p7", { i: i - 1, j }, `Vi går opp til (${i - 1}, ${j}).`);
    } else {
      add("p8", `b[${i}, ${j}] = ←`, `Pilen peker til venstre, så Y[${j}] er ikke med her. Vi går til venstre.`, cell);
      go("p8", { i, j: j - 1 }, `Vi går til venstre til (${i}, ${j - 1}).`);
    }
  };
  print(X.length, Y.length);
  add("p2", `Ferdig: ${printed}`, `Den lengste felles delsekvensen er ${printed}, med lengde ${printed.length}.`, null);
  return steps;
}
