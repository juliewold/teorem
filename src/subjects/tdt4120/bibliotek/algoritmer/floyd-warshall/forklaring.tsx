import type { ReactNode } from "react";
import { CellValue, Indexed, IndexChip, Name, No, NodeChip, Yes, type MatrixVariable } from "../../korteste-vei-alle-par/Brikker";
import { EXPLANATION_COLORS, showNumber } from "../../korteste-vei-alle-par/farger";
import { runPrintAllPairs } from "../print-all-pairs/kjoring";
import { FLOYD_PAIR } from "./eksempler";
import type { FloydComparison, FloydStep } from "./kjoring";

const change = (updated: boolean, old: number | null, now: number | null) => (updated ? `${showNumber(old)} → ${showNumber(now)}` : showNumber(old));
/** A row or a column that is k has the colour of k. */
const cellsOf = ({ i, j, k }: FloydComparison) => {
  const row = [i === k ? "k" : "i", i] as const, column = [j === k ? "k" : "j", j] as const, via = ["k", k] as const;
  return { ij: [row, column], ik: [row, via], kj: [via, column] };
};

export function variablesOf({ compared, D, Pi }: FloydStep): MatrixVariable[] {
  if (!compared) {
    const { i, j } = FLOYD_PAIR, index = [["i", i], ["j", j]] as const;
    return [[<Indexed role="d" index={index} />, showNumber(D[i][j]), "d"], [<Indexed role="pi" base="π" index={index} />, showNumber(Pi[i][j]), "pi"]];
  }
  const { i, j, k, dik, dkj, via, old, now, updated, oldPi, nowPi } = compared;
  const cells = cellsOf(compared);
  const ik = <Indexed role="d" index={cells.ik} />, kj = <Indexed role="d" index={cells.kj} />;
  return [
    ["i", String(i), "i"], ["j", String(j), "j"], ["k", String(k), "k"],
    [<Indexed role="d" index={cells.ij} />, change(updated, old, now), "d"],
    [ik, showNumber(dik), "d"],
    [kj, showNumber(dkj), "d"],
    [<span style={{ fontWeight: 600 }}>{ik} + {kj}</span>, showNumber(via), "d"],
    [<Indexed role="pi" base="π" index={cells.ij} />, change(updated, oldPi, nowPi), "pi"],
  ];
}

const d = (value: number) => <CellValue role="d" value={value} />;

export function explainStep({ compared, D, Pi }: FloydStep): { heading: ReactNode; text: ReactNode } {
  if (!compared) {
    const { i, j } = FLOYD_PAIR;
    const between = runPrintAllPairs(Pi, i, j).at(-1)!.output.slice(1, -1);
    return {
      heading: <span><Name role="d">D</Name> og <Name role="pi">Π</Name> er ferdige</span>,
      text: <span>
        <Indexed role="d" index={[["i", i], ["j", j]]} colors={EXPLANATION_COLORS} /> = {d(D[i][j])} er den korteste avstanden fra <NodeChip>{i}</NodeChip> til <NodeChip>{j}</NodeChip>,
        {" "}via {between.map((node, n) => <span key={node}>{n > 0 && (n === between.length - 1 ? " og " : ", ")}<NodeChip>{node}</NodeChip></span>)}.
        {" "}Diagonalen er {d(0)}, så det finnes ingen negativ sykel.
      </span>,
    };
  }
  const { i, j, k, dik, dkj, via, old, now, updated, nowPi } = compared;
  const cells = cellsOf(compared);
  const dij = <Indexed role="d" index={cells.ij} colors={EXPLANATION_COLORS} />;
  const pij = <Indexed role="pi" base="π" index={cells.ij} colors={EXPLANATION_COLORS} />;
  const from = <IndexChip role="i">{i}</IndexChip>, to = <IndexChip role="j">{j}</IndexChip>, node = <IndexChip role="k">{k}</IndexChip>;
  const sum = <>{d(dik)} + {d(dkj)} = {d(via)}</>;
  if (i === k || j === k) return {
    heading: <span>{dij} = {d(old)}</span>,
    text: <span>{i === k ? "Rad" : "Kolonne"} {node} endres ikke: en omvei via {node} er aldri kortere.</span>,
  };
  if (via === Infinity) return {
    heading: <span>{sum}</span>,
    text: <span>Ingen vei fra {dik === Infinity ? from : node} til {dik === Infinity ? node : to} ennå, så veien via {node} er {d(Infinity)}. {dij} beholdes som {d(old)}.</span>,
  };
  if (updated) return {
    heading: <span>{d(old)} &gt; {sum}: <Yes /></span>,
    text: <span>Veien via {node} er kortere. {dij} blir {d(now)}, og {pij} blir <CellValue role="pi" value={nowPi} />, som er <Indexed role="pi" base="π" index={cells.kj} colors={EXPLANATION_COLORS} />.</span>,
  };
  return {
    heading: <span>{d(old)} &gt; {sum}: <No /></span>,
    text: <span>Veien via {node} er ikke kortere, så {dij} og {pij} beholdes.</span>,
  };
}
