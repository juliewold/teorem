import { FlowPlayer, type FlowStep } from "./Avspiller";
import { NetworkFigure } from "./Figur";
import { zeroFlow, type Flow } from "./flyt";
import { NETWORK_A } from "./nettverk";
import { FLOW_TITLE, flowItems } from "./tegning";
import { edgeText, nodeText } from "./tekst";

const ZERO = zeroFlow(NETWORK_A);
const HALF: Flow = { ...ZERO, "s-a": 2, "a-t": 2 };
const FULL: Flow = { ...HALF, "s-b": 2, "b-t": 2 };
const s = nodeText("s"), t = nodeText("t"), a = nodeText("a");

/** The flow is sent along two paths. `active` is the edges the step is about. */
const STEPS: (FlowStep & { flow: Flow; active: string[] })[] = [
  {
    flow: ZERO, active: [], vars: [["|f|", 0, "f"]], heading: "Flytnett: kapasitet på hver kant",
    text: "Tallet etter / er {c:kapasiteten}. Ingen {f:flyt} er sendt ennå, så flyten på hver kant er {f:0}.",
  },
  {
    flow: HALF, active: ["s-a", "a-t"], vars: [["|f|", 2, "f"], ["f(s, a)", 2, "f"]], heading: "Send {f:2} enheter langs {o:s → a → t}",
    text: `Flyten på ${edgeText({ from: "s", to: "a" })} er {f:2}, og kapasiteten er {c:2}. Kapasiteten holder.`,
  },
  {
    flow: HALF, active: ["s-a", "a-t"], vars: [["inn i a", 2, "f"], ["ut av a", 2, "f"]], heading: `I node ${a}: inn = ut`,
    text: `Det som kommer inn i ${a} fra ${s}, må gå ut av ${a}. {f:Flytbevaring}: {f:2} = {f:2}.`,
  },
  {
    flow: FULL, active: ["s-b", "b-t"], vars: [["|f|", 4, "f"]], heading: "Send {f:2} enheter langs {o:s → b → t}",
    text: "Nå er både {o:s → a → t} og {o:s → b → t} brukt, og {f:flyten} er {f:4}.",
  },
  {
    flow: FULL, active: ["s-a", "a-t", "s-b", "b-t"], vars: [["ut av s", 4, "f"], ["inn i t", 4, "f"]], heading: `Flyten ut av ${s} er lik flyten inn i ${t}`,
    text: `Flyt ut av ${s}: {f:2} + {f:2} = {f:4}. Flyt inn i ${t}: {f:2} + {f:2} = {f:4}. Dette er flyten {f:|f|}.`,
  },
];

/** Capacity, flow and flow conservation. A concept, so it is not in the register of algorithms. */
export function FlowSimulation() {
  return (
    <FlowPlayer
      title="Simulering: flyt og kapasitet i nettverk A"
      steps={STEPS}
      panels={1}
      figure={({ flow, active }) => <NetworkFigure id="fb" pos={NETWORK_A.layout} title={FLOW_TITLE} items={flowItems(NETWORK_A, flow, active)} />}
    />
  );
}
