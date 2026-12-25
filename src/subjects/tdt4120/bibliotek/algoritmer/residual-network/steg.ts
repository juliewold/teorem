import type { FlowStep } from "../../maksimal-flyt/Avspiller";
import { residualPath, zeroFlow, type Flow, type ResidualEdge } from "../../maksimal-flyt/flyt";
import { NETWORK_A, type DrawnNetwork } from "../../maksimal-flyt/nettverk";
import { edgeText, nodeText } from "../../maksimal-flyt/tekst";

type ResidualStep = FlowStep & { network: DrawnNetwork; flow: Flow; path?: ResidualEdge[]; bottleneck?: number };

const PIPE: DrawnNetwork = { nodes: ["u", "v"], edges: [["u", "v", 5]], layout: { u: [70, 110], v: [270, 110] } };
const ZERO = zeroFlow(NETWORK_A);
const FIRST: Flow = { ...ZERO, "s-a": 1, "a-b": 1, "b-t": 1 };
// The flow on a → b is cancelled, so the backward edge b → a is gone.
const REDIRECTED: Flow = { ...ZERO, "s-a": 1, "s-b": 1, "a-t": 1, "b-t": 1 };
const s = nodeText("s"), t = nodeText("t"), a = nodeText("a"), b = nodeText("b");
const pipe = { network: PIPE, phase: "Del A: ett rør" }, network = { network: NETWORK_A, phase: "Del B: nettverk A" };

/** First one edge, and then a unit of flow in network A that is sent another way. */
export const RESIDUAL_STEPS: ResidualStep[] = [
  {
    ...pipe, flow: { "u-v": 0 }, vars: [["c_f(u, v)", 5, "cf"]], heading: "Ett rør med kapasitet {c:5}, ingen flyt",
    text: "{cf:Restkapasiteten framover} er det som er igjen: {c:5} − {f:0} = {cf:5}. Ingen {back:bakoverkant}, for det går ikke flyt i røret.",
  },
  {
    ...pipe, flow: { "u-v": 2 }, vars: [["c_f(u, v)", 3, "cf"], ["c_f(v, u)", 2, "back"]], heading: "Flyt {f:2}: {cf:framover 5 − 2 = 3}, {back:bakover 2}",
    text: `Bakoverkanten ${edgeText({ from: "v", to: "u" })} har kapasitet {back:2}, og det er {f:f(u, v) = 2}. Den betyr at vi kan oppheve {f:2} enheter av flyten.`,
  },
  {
    ...pipe, flow: { "u-v": 5 }, vars: [["c_f(u, v)", 0, "cf"], ["c_f(v, u)", 5, "back"]], heading: "Full kant: ingen {cf:framoverkant} igjen",
    text: "Vi kan ikke sende mer framover. Vi kan bare oppheve flyt, og det gir {back:bakoverkanten}.",
  },
  {
    ...network, flow: ZERO, vars: [["c_f(s, a)", 2, "cf"]], heading: "Nettverk A uten flyt",
    text: "Uten flyt er restnettet lik flytnettet: {cf:framover} lik kapasiteten, og ingen {back:bakoverkanter}.",
  },
  {
    ...network, flow: FIRST, vars: [["|f|", 1, "f"], ["c_f(b, a)", 1, "back"]], heading: "Flyt {f:1} langs {o:s → a → b → t}",
    text: `Kanten ${a} → ${b} har nå {f:flyt 1} av {c:kapasitet 1}. Den har ingen {cf:framoverkapasitet} igjen, men {back:bakoverkanten} ${b} → ${a} har kapasitet {back:1}.`,
  },
  {
    ...network, flow: FIRST, path: residualPath(NETWORK_A, FIRST, ["s", "b", "a", "t"]), bottleneck: 1,
    vars: [["sti", "s → b → a → t", "o"], ["c_f(p)", 1, "D"]], heading: "Omdiriger: {o:s → b → a → t}",
    text: `Bakoverkanten {back:b → a} opphever {f:1} flyt på {f:a → b}. Enheten som kom fra ${s} til ${a}, går nå fra ${s} til ${b}, og fra ${b} videre til ${a} og ${t}. {D:Flaskehalsen er 1} på {back:b → a}.`,
  },
  {
    ...network, flow: REDIRECTED, vars: [["|f|", 2, "f"], ["f(a, b)", 0, "f"]], heading: "Ny flyt: {f:|f| = 2}",
    text: `Flyten på ${a} → ${b} er nå {f:0}, så {back:b → a} forsvinner fra restnettet. Flyten er sendt som {o:s → a → t} og {o:s → b → t}, og restnettet viser det som er igjen.`,
  },
];
