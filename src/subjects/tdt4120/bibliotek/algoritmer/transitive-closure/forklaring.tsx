import type { ReactNode } from "react";
import { CellValue, Indexed, IndexChip, Name, No, Yes, type MatrixVariable } from "../../korteste-vei-alle-par/Brikker";
import { EXPLANATION_COLORS } from "../../korteste-vei-alle-par/farger";
import type { ClosureComparison, ClosureStep } from "./kjoring";

/** A row or a column that is k has the colour of k. */
const cellsOf = ({ i, j, k }: ClosureComparison) => {
  const row = [i === k ? "k" : "i", i] as const, column = [j === k ? "k" : "j", j] as const, via = ["k", k] as const;
  return { ij: [row, column], ik: [row, via], kj: [via, column] };
};

export function variablesOf({ compared }: ClosureStep): MatrixVariable[] | null {
  if (!compared) return null;
  const { i, j, k, tik, tkj, old, now, updated } = compared;
  const cells = cellsOf(compared);
  return [
    ["i", String(i), "i"], ["j", String(j), "j"], ["k", String(k), "k"],
    [<Indexed role="t" index={cells.ij} />, updated ? `${old} → ${now}` : String(old), "t"],
    [<Indexed role="t" index={cells.ik} />, String(tik), "t"],
    [<Indexed role="t" index={cells.kj} />, String(tkj), "t"],
  ];
}

const t = (value: number) => <CellValue role="t" value={value} />;

export function explainStep({ compared }: ClosureStep): { heading: ReactNode; text: ReactNode } {
  if (!compared) return {
    heading: <span><Name role="t">T*</Name> er ferdig</span>,
    text: <span>{t(1)} betyr at det finnes en vei fra raden til kolonnen, og {t(0)} betyr at det ikke finnes noen vei.</span>,
  };
  const { i, j, k, tik, tkj, via, old, updated } = compared;
  const cells = cellsOf(compared);
  const tij = <Indexed role="t" index={cells.ij} colors={EXPLANATION_COLORS} />;
  const from = <IndexChip role="i">{i}</IndexChip>, to = <IndexChip role="j">{j}</IndexChip>, node = <IndexChip role="k">{k}</IndexChip>;
  if (i === k || j === k) return {
    heading: <span>{tij} = {t(old)}</span>,
    text: <span>{i === k ? "Rad" : "Kolonne"} {node} endres ikke: en vei via {node} gir ingen ny vei.</span>,
  };
  const heading = <span>
    <Indexed role="t" index={cells.ik} colors={EXPLANATION_COLORS} /> ∧ <Indexed role="t" index={cells.kj} colors={EXPLANATION_COLORS} /> = {t(tik)} ∧ {t(tkj)} = {t(via)}: {via ? <Yes /> : <No />}
  </span>;
  if (updated) return { heading, text: <span>Det finnes en vei fra {from} til {node} og fra {node} til {to}, så {tij} blir {t(1)}.</span> };
  if (i === j) return { heading, text: <span>Diagonalen er {t(1)}: noden har alltid vei til seg selv, så {tij} beholdes.</span> };
  if (old) return { heading, text: <span>Det fantes allerede en vei fra {from} til {to}, så {tij} beholdes som {t(1)}.</span> };
  return { heading, text: <span>Ingen vei via {node} ennå, så {tij} beholdes som {t(0)}.</span> };
}
