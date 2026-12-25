import type { FlowStep } from "../../maksimal-flyt/Avspiller";
import { flowValue, zeroFlow, type Flow, type Network, type ResidualEdge } from "../../maksimal-flyt/flyt";
import { nodeText } from "../../maksimal-flyt/tekst";
import { pathName } from "../ford-fulkerson/forklaring";
import type { FlowRun } from "../ford-fulkerson/kjoring";

type MatchingStep = FlowStep & { flow: Flow; path?: ResidualEdge[] };

/** A backward edge from R to L cancels a pair, and the new matching has one more. */
function pathText(path: readonly ResidualEdge[]) {
  const back = path.filter(edge => edge.back);
  if (!back.length) return `En ledig sti fra ${nodeText("s")} til ${nodeText("t")} gir ett nytt par.`;
  const count = back.length === 1 ? "en {back:bakoverkant}" : `{back:${back.length} bakoverkanter}`;
  const edges = back.map(({ from, to }) => `{back:${from} → ${to}}`).join(", ");
  const pairs = back.map(({ from, to }) => `${nodeText(to)}–${nodeText(from)}`).join(", ");
  return `Stien bruker ${count}: ${edges}. De opphever parene ${pairs}, så noen node kan få en ny partner. Netto blir det {f:ett} par mer.`;
}

/** The steps of the simulation: the graph, the reduction, two steps for every augmenting path, and the matching. */
export function explainMatching(network: Network, { rounds, flow }: FlowRun): MatchingStep[] {
  const start = zeroFlow(network), pairs = flowValue(network, flow);
  return [
    {
      flow: start, vars: [["|M|", 0, "f"]], phase: "Problemet",
      heading: "Bipartitt graf: {nd:L}-noder og {nd:R}-noder",
      text: "Kanter går bare fra {nd:L} til {nd:R}. Vi vil finne flest mulige par der hver node er med høyst én gang.",
    },
    {
      flow: start, vars: [["c", 1, "c"]], phase: "Reduksjon",
      heading: "Gjør om til flytnett",
      text: `Legg til ${nodeText("s")} med kant til alle {nd:L}-noder og ${nodeText("t")} med kant fra alle {nd:R}-noder. Alle kanter får {c:kapasitet 1}, så hver node brukes én gang.`,
    },
    ...rounds.flatMap(({ path, before, after }, index): MatchingStep[] => {
      const number = index + 1, phase = `Runde ${number}`, value = flowValue(network, after);
      return [
        {
          flow: before, path, vars: [["runde", number, "cf"], ["|f|", flowValue(network, before), "f"]], phase, startsRound: true,
          heading: `{cf:Runde ${number}}: sti {o:${pathName(path)}}`, text: pathText(path),
        },
        {
          flow: after, vars: [["|M|", value, "f"]], phase,
          heading: `{cf:Etter runde ${number}}: {f:${value} par}`,
          text: `Matchingen er kantene {nd:L} → {nd:R} med {f:flyt 1}. Den har nå {f:${value}} ${value === 1 ? "kant" : "kanter"}, og ingen node er med to ganger.`,
        },
      ];
    }),
    {
      flow, vars: [["|M|", pairs, "f"]], phase: "Ferdig",
      heading: `Ingen forøkende sti: {f:${pairs} par}`,
      text: `Maks-flyten er antall par. Matchingen er de {f:${pairs}} kantene med {f:flyt 1}, og den er maksimal.`,
    },
  ];
}
