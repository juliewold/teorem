import type { ReactNode } from "react";
import { CellValue, Indexed, IndexChip, Name, NodeChip, type MatrixVariable } from "../../korteste-vei-alle-par/Brikker";
import { EXPLANATION_COLORS, showNumber } from "../../korteste-vei-alle-par/farger";
import type { Matrix } from "../../korteste-vei-alle-par/matriser";
import type { PrintAllPairsStep } from "./kjoring";

export function variablesOf({ action, i, j, output }: PrintAllPairsStep, Pi: Matrix<number | null>): MatrixVariable[] {
  if (action === "done") return [["Utskrift", output.join(" ")], ["Sti", output.join(" → ")]];
  return [
    ["i", String(i), "i"], ["j", String(j), "j"],
    [<Indexed role="pi" base="π" index={[["i", i], ["j", j]]} />, showNumber(Pi[i][j]), "pi"],
    ["Utskrift", output.length ? output.join(" ") : "tom"],
  ];
}

export function explainStep({ action, i, j, output }: PrintAllPairsStep, Pi: Matrix<number | null>): { heading: ReactNode; text: ReactNode } {
  const from = <IndexChip role="i">{i}</IndexChip>, to = <IndexChip role="j">{j}</IndexChip>, before = <IndexChip role="j">{Pi[i][j]}</IndexChip>;
  const pi = <Indexed role="pi" base="π" index={[["i", i], ["j", j]]} colors={EXPLANATION_COLORS} />;
  const value = <CellValue role="pi" value={Pi[i][j]} />;
  switch (action) {
    case "arrive": return { heading: <span>{from} = {to}</span>, text: <span>Start: {from} og {to} er like, så vi kan skrive ut {from} med én gang.</span> };
    case "print-source": return { heading: <span>{from} = {to}: <b>print {from}</b></span>, text: <span>Vi er framme. Noden {from} skrives ut først, og de andre kommer etter.</span> };
    case "missing": return { heading: <span>{pi} = NIL</span>, text: <span>Det finnes ingen sti fra {from} til {to}.</span> };
    case "look-up": return { heading: <span>{from} ≠ {to}, og {pi} = {value} ≠ NIL</span>, text: <span>Vi må finne forgjengeren til {to}.</span> };
    case "call": return {
      heading: <span>{pi} = {value}, så <Name role="pi">Print(Π</Name>, {from}, {before})</span>,
      text: <span>Forgjengeren til {to} er {before}. Stien fra {from} til {before} skrives ut først.</span>,
    };
    case "print": return { heading: <span>print {to}</span>, text: <span>Stien fra {from} til {before} er ferdig. Nå skrives {to} ut etter den.</span> };
    case "done": return {
      heading: <span>Stien er skrevet ut</span>,
      text: <span>
        Utskriften {output.map((node, n) => <span key={n}><NodeChip>{node}</NodeChip>{n < output.length - 1 ? " " : ""}</span>)} er stien fra <NodeChip>{i}</NodeChip> til <NodeChip>{j}</NodeChip>.
        {" "}Den er skrevet ut forfra, selv om <Name role="pi">Π</Name> ble fulgt baklengs.
      </span>,
    };
  }
}
