// Forelesning 12: simuleringene. Alle tall og steg genereres av algoritmene i lec12-algoritmer.ts, slik at figur,
// variabelpanel, kodevindu og gul boks alltid viser samme tilstand (pedagogisk standard, prinsipp 10).
//
// Fargeregler (visuell standard, avsnitt 20, 21 og 38): en kant er alltid én sti med samme strek og pilhode. Den endrer
// bare farge når den blir aktiv. Valgt sti er oransje. Matchede kanter er fiolette (flyt 1). Snittkanter har tekstfarge.
// Tekst i gul boks bruker samme roller som variabelpanelet, via markup {rolle:tekst}. Nodenavn uten rolle er {nd:a}.
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { NET_A, NET_B, NET_BIP, zeroFlow, key, runFlow, pathFrom, residualArcs, reachable, cutOf, netFlowAcross, bipartiteToFlow, matchingFrom, type Arc, type Flow, type Net, type Round, type Run } from "./lec12-algoritmer";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import {
  POS_A, POS_B, POS_ONE, POS_BIP, POS_BIPFLOW, PW, PH, PairSvg12, SingleSvg12, Sim12, colorCode12,
  type NetItem, type NodeLooks, type Step12, type Token,
} from "./lec12-felles";
import { VCOL12, type Rolle12, type Var12 } from "./lec12-farger";

const NET_ONE: Net = { name: "rør", nodes: ["u", "v"], edges: [["u", "v", 5]] };

// Nodenavn i gul boks. s og t har sine roller (turkis og rosa), som i figuren. De andre er nøytrale brikker.
const nodeTxt = (n: string) => (n === "s" ? "{s:s}" : n === "t" ? "{t:t}" : "{nd:" + n + "}");
// Kant i gul boks: nodene, og kapasiteten (framover er grønn, bakover er rød).
const kantNavn = (a: Arc) => nodeTxt(a.from) + " → " + nodeTxt(a.to);
const capTxt = (a: Arc) => (a.back ? "{back:" + a.cap + "}" : "{cf:" + a.cap + "}");

const FLOW_TITLE: Token[] = [{ t: "Flytnett: " }, { t: "flyt", c: "f" }, { t: "/" }, { t: "kapasitet", c: "c" }];

// Flytpanel: hver kant viser f/c. Kanter på valgt sti er oransje (aktive). Ellers er de grå.
function flowItems(net: Net, f: Flow, hl: ReadonlySet<string> = new Set()): NetItem[] {
  return net.edges.map(([u, v, c]) => {
    const k = key(u, v);
    return {
      from: u, to: v,
      tokens: [{ t: String(f[k]), c: "f" }, { t: "/" }, { t: String(c), c: "c" }],
      kind: hl.has(k) ? "active" : "flow"
    };
  });
}
// Restnettpanel: framoverbuer er grønne (restkapasitet), bakoverbuer er røde og stiplede (↩). Buer på valgt sti
// får oransje farge, og strekbredden er den samme. Flaskehalsen, altså buen med minst restkapasitet på stien,
// får fuchsia tall.
function resItems(arcs: readonly Arc[], pathArcs: readonly Arc[] = [], delta?: number): NetItem[] {
  const onPath = new Set(pathArcs.map(a => a.from + ">" + a.to));
  return arcs.map(a => {
    const on = onPath.has(a.from + ">" + a.to);
    const bottleneck = on && a.cap === delta;
    const numCol: Rolle12 = bottleneck ? "D" : (a.back ? "back" : "cf");
    if (a.back) return { from: a.from, to: a.to, tokens: [{ t: "↩" + a.cap, c: numCol }], kind: on ? "active" : "back", dash: "6 4" };
    return { from: a.from, to: a.to, tokens: [{ t: String(a.cap), c: numCol }], kind: on ? "active" : "cf" };
  });
}

// ---------- Tema 1: flytnett ----------
// Nettverk A med flyt sendt i to trinn: s → a → t, og s → b → t. Hvert steg er én handling.
export function SimFlowBasics() {
  const e = zeroFlow(NET_A);
  const f1 = { ...e, "s-a": 2, "a-t": 2 };
  const f2 = { ...f1, "s-b": 2, "b-t": 2 };
  const steps: (Step12 & { f: Flow; hl: string[] })[] = [
    { vars: [["|f|", 0, "f"]], banner: "Flytnett: kapasitet på hver kant", what: "Tallet etter / er {c:kapasiteten}. Ingen {f:flyt} er sendt ennå, så flyten på hver kant er {f:0}.", f: e, hl: [] },
    { vars: [["|f|", 2, "f"], ["f(s, a)", 2, "f"]], banner: "Send {f:2} enheter langs {o:s → a → t}", what: "Flyten på " + nodeTxt("s") + " → " + nodeTxt("a") + " er {f:2}, og kapasiteten er {c:2}. Kapasiteten holder.", f: f1, hl: ["s-a", "a-t"] },
    { vars: [["inn i a", 2, "f"], ["ut av a", 2, "f"]], banner: "I node " + nodeTxt("a") + ": inn = ut", what: "Det som kommer inn i " + nodeTxt("a") + " fra " + nodeTxt("s") + ", må gå ut av " + nodeTxt("a") + ". {f:Flytbevaring}: {f:2} = {f:2}.", f: f1, hl: ["s-a", "a-t"] },
    { vars: [["|f|", 4, "f"]], banner: "Send {f:2} enheter langs {o:s → b → t}", what: "Nå er både {o:s → a → t} og {o:s → b → t} brukt, og {f:flyten} er {f:4}.", f: f2, hl: ["s-b", "b-t"] },
    { vars: [["ut av s", 4, "f"], ["inn i t", 4, "f"]], banner: "Flyten ut av " + nodeTxt("s") + " er lik flyten inn i " + nodeTxt("t"), what: "Flyt ut av " + nodeTxt("s") + ": {f:2} + {f:2} = {f:4}. Flyt inn i " + nodeTxt("t") + ": {f:2} + {f:2} = {f:4}. Dette er flyten {f:|f|}.", f: f2, hl: ["s-a", "a-t", "s-b", "b-t"] }
  ];
  return (
    <Sim12
      title="Simulering: flyt og kapasitet i nettverk A"
      steps={steps}
      figW={PW + 20} figH={PH + 10} maxScale={1.9} minYellow={92}
      figure={(st) => (
        <SingleSvg12 id="fb" pos={POS_A} title={FLOW_TITLE} items={flowItems(NET_A, st.f, new Set(st.hl))} />
      )}
    />
  );
}

// ---------- Tema 2: restnett ----------
// Del A: ett rør med kapasitet 5. Del B: nettverk A, med én flytenhet sendt s → a → b → t, og så omdirigert.
type ResidualStep = Step12 & { net: Net; f: Flow; pathArcs?: Arc[]; delta?: number };
function residualSteps() {
  const steps: ResidualStep[] = [];
  const add = (net: Net, f: Flow, step: Omit<ResidualStep, "net" | "f">) => steps.push({ net, f, ...step });
  add(NET_ONE, { "u-v": 0 }, { vars: [["c_f(u, v)", 5, "cf"]], banner: "Ett rør med kapasitet {c:5}, ingen flyt", what: "{cf:Restkapasiteten framover} er det som er igjen: {c:5} − {f:0} = {cf:5}. Ingen {back:bakoverkant}, for det går ikke flyt i røret.", phase: "Del A: ett rør" });
  add(NET_ONE, { "u-v": 2 }, { vars: [["c_f(u, v)", 3, "cf"], ["c_f(v, u)", 2, "back"]], banner: "Flyt {f:2}: {cf:framover 5 − 2 = 3}, {back:bakover 2}", what: "Bakoverkanten " + nodeTxt("v") + " → " + nodeTxt("u") + " har kapasitet {back:2}, og det er {f:f(u, v) = 2}. Den betyr at vi kan oppheve {f:2} enheter av flyten.", phase: "Del A: ett rør" });
  add(NET_ONE, { "u-v": 5 }, { vars: [["c_f(u, v)", 0, "cf"], ["c_f(v, u)", 5, "back"]], banner: "Full kant: ingen {cf:framoverkant} igjen", what: "Vi kan ikke sende mer framover. Vi kan bare oppheve flyt, og det gir {back:bakoverkanten}.", phase: "Del A: ett rør" });
  add(NET_A, zeroFlow(NET_A), { vars: [["c_f(s, a)", 2, "cf"]], banner: "Nettverk A uten flyt", what: "Uten flyt er restnettet lik flytnettet: {cf:framover} lik kapasiteten, og ingen {back:bakoverkanter}.", phase: "Del B: nettverk A" });
  const f1 = { ...zeroFlow(NET_A), "s-a": 1, "a-b": 1, "b-t": 1 };
  add(NET_A, f1, { vars: [["|f|", 1, "f"], ["c_f(b, a)", 1, "back"]], banner: "Flyt {f:1} langs {o:s → a → b → t}", what: "Kanten " + nodeTxt("a") + " → " + nodeTxt("b") + " har nå {f:flyt 1} av {c:kapasitet 1}. Den har ingen {cf:framoverkapasitet} igjen, men {back:bakoverkanten} " + nodeTxt("b") + " → " + nodeTxt("a") + " har kapasitet {back:1}.", phase: "Del B: nettverk A" });
  const sti = pathFrom(NET_A, f1, ["s", "b", "a", "t"]);
  add(NET_A, f1, { pathArcs: sti, delta: 1, vars: [["sti", "s → b → a → t", "o"], ["c_f(p)", 1, "D"]], banner: "Omdiriger: {o:s → b → a → t}", what: "Bakoverkanten {back:b → a} opphever {f:1} flyt på {f:a → b}. Enheten som kom fra " + nodeTxt("s") + " til " + nodeTxt("a") + ", går nå fra " + nodeTxt("s") + " til " + nodeTxt("b") + ", og fra " + nodeTxt("b") + " videre til " + nodeTxt("a") + " og " + nodeTxt("t") + ". {D:Flaskehalsen er 1} på {back:b → a}.", phase: "Del B: nettverk A" });
  // Etter omdirigeringen: flyten er 2, og bakoverkanten b → a er borte fordi flyten på a → b er null.
  const f2 = { ...zeroFlow(NET_A), "s-a": 1, "s-b": 1, "a-t": 1, "b-t": 1 };
  add(NET_A, f2, { vars: [["|f|", 2, "f"], ["f(a, b)", 0, "f"]], banner: "Ny flyt: {f:|f| = 2}", what: "Flyten på " + nodeTxt("a") + " → " + nodeTxt("b") + " er nå {f:0}, så {back:b → a} forsvinner fra restnettet. Flyten er sendt som {o:s → a → t} og {o:s → b → t}, og restnettet viser det som er igjen.", phase: "Del B: nettverk A" });
  return steps;
}

export function SimResidual() {
  return (
    <Sim12
      title="Simulering: flytnett og restnett side om side"
      steps={residualSteps()}
      figW={2 * PW + 16} figH={PH + 6} maxScale={1.2} minYellow={96}
      figure={({ net, f, pathArcs = [], delta }, cur) => {
        const pos = net === NET_ONE ? POS_ONE : POS_A;
        return (
          <PairSvg12
            id={"rs" + cur}
            left={{ pos, title: FLOW_TITLE, items: flowItems(net, f, new Set(pathArcs.map(a => a.key))) }}
            right={{ pos, title: [{ t: "Restnett: " }, { t: "framover", c: "cf" }, { t: " og " }, { t: "↩ bakover", c: "back" }], items: resItems(residualArcs(net, f), pathArcs, delta) }}
          />
        );
      }}
    />
  );
}

// ---------- Tema 3: Ford-Fulkerson ----------
const FF_SEQ = [["s", "a", "b", "t"], ["s", "b", "a", "t"], ["s", "a", "t"], ["s", "b", "t"]];
const FF_RUN = runFlow(NET_A, "ff", FF_SEQ);

// Kode fra lysarkene (forelesning 12, lysark 164–175). Linjene er de offisielle, og de står uendret.
export const FF_CODE: CodeLine[] = [
  { hdr: true, t: "FORD-FULKERSON(G, s, t)" },
  { n: "1", t: "for each edge (u, v) ∈ G.E" },
  { n: "2", t: "  (u, v).f = 0" },
  { n: "3", t: "while there is a path p from s to t in G_f" },
  { n: "4", t: "  c_f(p) = min{c_f(u, v): (u, v) is in p}" },
  { n: "5", t: "  for each edge (u, v) in p" },
  { n: "6", t: "    if (u, v) ∈ E" },
  { n: "7", t: "      (u, v).f = (u, v).f + c_f(p)" },
  { n: "8", t: "    else (v, u).f = (v, u).f − c_f(p)" },
  { n: "9", t: "return f" }
];
// Metoden (lysark 159–163): samme idé uten detaljene for flyt-oppdateringen.
const FF_METHOD_CODE: CodeLine[] = [
  { hdr: true, t: "FORD-FULKERSON-METHOD(G, s, t)" },
  { n: "1", t: "initialize flow f to 0" },
  { n: "2", t: "while there is an augm. path p in G_f" },
  { n: "3", t: "  augment flow f along p" },
  { n: "4", t: "return f" }
];

// Flaskehalsforklaring: restkapasitetene langs stien, og hvilken kant som er minst.
function flaskehalsTxt(rd: Round) {
  const parts = rd.path.map(a => kantNavn(a) + (a.back ? " (↩)" : "") + " " + capTxt(a));
  const bn = rd.path.find(a => a.cap === rd.delta);
  return "Restkapasitetene langs stien: " + parts.join(", ") + ". Den minste er {D:" + rd.delta + "}" + (bn ? " på " + kantNavn(bn) + (bn.back ? " (↩)" : "") : "") + ", så vi kan øke med {D:" + rd.delta + "}.";
}
// Forklaring av bakoverkanter på stien: de opphever flyt, og flyten sendes om.
function omdirTxt(rd: Round) {
  const back = rd.path.filter(a => a.back);
  if (!back.length) return "";
  const opphev = back.map(a => nodeTxt(a.to) + " → " + nodeTxt(a.from) + " (flyt {f:" + a.cap + "})").join(", ");
  return " Bakoverkanten {back:" + back.map(a => a.from + " → " + a.to).join(", ") + "} opphever flyt på " + opphev + ", slik at flyten omdirigeres.";
}
// Gammel og ny flyt per oppdatert kant, og hvilke buer som forsvinner eller kommer i restnettet.
// Brukes i oppdateringssteget, slik at det er synlig hvorfor en kant forsvinner (restkapasitet 0).
const bufKey = (a: Arc) => a.from + ">" + a.to;
function updInfo(rd: Round) {
  const after = new Set(rd.arcsAfter.map(bufKey));
  const before = new Set(rd.arcsBefore.map(bufKey));
  const gone = rd.arcsBefore.filter(a => !after.has(bufKey(a)));
  const came = rd.arcsAfter.filter(a => !before.has(bufKey(a)));
  const vars = rd.updates.map((u): Var12 => ["f(" + u.key.replace("-", ", ") + ")", u.old + " → " + u.new, "f"]);
  const txt: string[] = [];
  if (gone.length) txt.push("{D:Forsvinner fra restnettet}: " + gone.map(kantNavn).join(", ") + " (restkapasitet {cf:0})");
  if (came.length) txt.push("{back:Nye buer i restnettet}: " + came.map(a => kantNavn(a) + (a.back ? " (↩)" : "")).join(", "));
  const capBefore = Object.fromEntries(rd.arcsBefore.map(a => [bufKey(a), a.cap]));
  const changed = rd.arcsAfter.filter(a => capBefore[bufKey(a)] !== undefined && capBefore[bufKey(a)] !== a.cap);
  if (changed.length) txt.push("Endret restkapasitet (buen blir ikke borte): " + changed.map(a => kantNavn(a) + " {cf:" + capBefore[bufKey(a)] + "} → {cf:" + a.cap + "}").join(", "));
  return { vars, txt: txt.join(". ") };
}

// Regnestykket for oppdateringen: ny flyt (gammel ± flaskehals), og restkapasiteten framover etterpå (c − f).
// Tallene kommer fra runden, ikke fra hånd. Kanten finnes i nettverket med samme nøkkel som flyten.
function regnTxt(rd: Round, net: Net) {
  return rd.updates.map(u => {
    const [a, b] = u.key.split("-");
    const c = net.edges.find(e => e[0] === a && e[1] === b)?.[2] ?? 0;
    const op = u.back ? "−" : "+";
    return "{f:f(" + a + ", " + b + ") = " + u.old + " " + op + " " + u.delta + " = " + u.new + "}, "
      + "{cf:restkapasitet framover} = " + c + " − " + u.new + " = " + (c - u.new);
  }).join(". ");
}

/** Et steg i Ford-Fulkerson eller Edmonds-Karp. d og cur er avstandene og noden fra BFS. */
type FlowStep = Step12 & { f: Flow; path?: Arc[]; delta?: number; final?: boolean; d?: Record<string, number>; cur?: string };
function ffSteps(run: Run, net: Net) {
  const out: FlowStep[] = [];
  out.push({ lines: ["1", "2"], vars: [["|f|", 0, "f"]], banner: "Start: null flyt på alle kanter", what: "Alle kanter har {f:flyt 0}, så {cf:restnettet} er lik flytnettet. Vi øker flyten én {o:sti} om gangen.", f: run.f0, phase: "Initialisering", roundStart: false });
  run.rounds.forEach((rd) => {
    const bn = rd.names.join(" → ");
    out.push({ lines: ["3"], vars: [["|f|", rd.valueBefore, "f"], ["runde", rd.n, "cf"]], banner: "{cf:Runde " + rd.n + "}: forøkende sti {o:" + bn + "}", what: "Stien finnes i {cf:restnettet}. En {back:bakoverkant (rød, stiplet)} betyr at vi kan oppheve {f:flyt} på en kant." + omdirTxt(rd), f: rd.fOld, path: rd.path, phase: "Runde " + rd.n, roundStart: true });
    out.push({ lines: ["4"], vars: [["c_f(p)", rd.delta, "D"], ["|f|", rd.valueBefore, "f"]], banner: "{D:Flaskehalsen er " + rd.delta + "}", what: flaskehalsTxt(rd), f: rd.fOld, path: rd.path, delta: rd.delta, phase: "Runde " + rd.n });
    const ui = updInfo(rd);
    out.push({ lines: ["5", "6", "7", "8"], vars: [["|f|", rd.valueBefore + " → " + rd.valueAfter, "f"], ...ui.vars], banner: "Oppdater flyten: {f:|f| " + rd.valueBefore + " → " + rd.valueAfter + "}", what: "Regning: " + regnTxt(rd, net) + ". " + ui.txt + ".", f: rd.fNew, path: rd.path, delta: rd.delta, phase: "Runde " + rd.n });
  });
  const nåes = [...run.reach].filter(n => n !== "s");
  const reachTxt = nåes.length === 0 ? "Alle kanter ut av " + nodeTxt("s") + " er fulle, så " + nodeTxt("s") + " kan ikke nå noen andre noder i {cf:restnettet}." : "Fra " + nodeTxt("s") + " kan vi nå " + nåes.map(nodeTxt).join(", ") + " i {cf:restnettet}, men ikke " + nodeTxt("t") + ".";
  // Minimalt snitt: S er nodene som kan nås fra s i restnettet. Kantene fra S til T er snittet, og de er alle fulle.
  const sn = cutOf(NET_A, new Set(run.reach));
  const snTxt = "Snittet mellom {D:S} og {nd:T} har kapasitet {D:" + sn.kapasitet + "}, og det er lik flyten. {D:S} er nodene som kan nås fra " + nodeTxt("s") + ": " + [...run.reach].map(nodeTxt).join(", ") + ". Kantene fra {D:S} til {nd:T} er de svarte kantene, og alle er fulle.";
  out.push({ lines: ["3", "9"], vars: [["|f|", run.value, "f"], ["c(S, T)", sn.kapasitet, "D"]], banner: "Ingen forøkende sti: flyten er maksimal", what: reachTxt + " " + snTxt + " {f:Flyten} er {f:" + run.value + "}, og den er maks-flyt.", f: run.fFinal, phase: "Ferdig", final: true });
  return out;
}

export function SimFF() {
  const steps = ffSteps(FF_RUN, NET_A);
  return (
    <Sim12
      title="Simulering: Ford-Fulkerson med uheldige stier"
      steps={steps}
      code={FF_CODE}
      macTitle="Pseudokode, lysark 164–175"
      figW={2 * PW + 16} figH={PH + 6} maxScale={1.2} minYellow={108}
      figure={(st, cur) => {
        const pathArcs = st.path ?? [];
        const arcsNow = residualArcs(NET_A, st.f);
        const hl = new Set(pathArcs.map(a => a.key));
        const left = { items: flowItems(NET_A, st.f, hl) };
        const right = resItems(arcsNow, pathArcs, st.delta);
        const nodes: NodeLooks = {};
        if (st.final) {
          // Minimalt snitt: S er nodene som kan nås fra s i restnettet. Kantene fra S til T er snittet (svart),
          // og de er fulle. Samme nodeskygge i begge paneler.
          const S = reachable(NET_A, st.f);
          ["s", "a", "b", "t"].forEach(n => { if (S.has(n)) nodes[n] = { fill: "var(--line)" }; });
          left.items = left.items.map(it => (S.has(it.from) && !S.has(it.to) ? { ...it, kind: "cut" } : it));
        }
        return (
          <PairSvg12
            id={"ff" + cur}
            left={{ pos: POS_A, title: FLOW_TITLE, items: left.items, nodes }}
            right={{ pos: POS_A, title: [{ t: "Restnett: " }, { t: "restkapasitet", c: "cf" }], items: right, nodes }}
          />
        );
      }}
    />
  );
}

// Metoden som en egen kodeboks (lysark 159–163), uten simulering.
export function FFMethodCode() {
  return <PseudocodeWindow lines={FF_METHOD_CODE} title="Pseudokode, lysark 159–163" colorLine={colorCode12} />;
}

// ---------- Tema 4: Edmonds-Karp (BFS) ----------
const EK_RUN = runFlow(NET_B, "ek");

function ekSteps(run: Run, net: Net) {
  const out: FlowStep[] = [];
  const f0 = zeroFlow(net);
  out.push({ lines: ["1"], vars: [["|f|", 0, "f"]], banner: "Start: null flyt", what: "Edmonds-Karp er Ford-Fulkerson der {o:stien} velges med BFS: den første sti som BFS finner, har færrest kanter.", f: f0, phase: "Start", roundStart: false });
  run.rounds.forEach((rd) => {
    const trace = rd.trace;
    trace.forEach((tr, k) => {
      if (k === 0 || tr.u === null) {
        out.push({ lines: ["2"], vars: [["Q", "[s]", "Q"], ["d(s)", 0, "d"], ["runde", rd.n, "cf"]], banner: "{cf:Runde " + rd.n + "}: BFS starter i " + nodeTxt("s"), what: "{Q:Køen Q} starter med " + nodeTxt("s") + ". {d:Avstanden d(s) = 0}. BFS tar ut nodene i rekkefølge, og gir hver ny node avstand {d:+1}.", f: rd.fOld, d: { s: 0 }, phase: "Runde " + rd.n + ": BFS", roundStart: true });
      } else {
        const d = tr.d;
        const dtxt = Object.keys(d).map(n => nodeTxt(n) + " = {d:" + d[n] + "}").join(", ");
        const enqTxt = tr.enq.length ? tr.enq.map(v => nodeTxt(v) + " ({d:d} = {d:" + d[v] + "})").join(", ") : "ingen nye noder";
        out.push({ lines: ["2"], vars: [["Q", "[" + tr.Q.join(", ") + "]", "Q"], ["u", tr.u, "d"]], banner: "BFS tar ut " + nodeTxt(tr.u) + ", legger til " + (tr.enq.length ? tr.enq.map(nodeTxt).join(", ") : "ingen"), what: "Nye noder: " + enqTxt + ". {d:Avstander} så langt: " + dtxt + ".", f: rd.fOld, d, cur: tr.u, phase: "Runde " + rd.n + ": BFS" });
      }
    });
    out.push({ lines: ["2"], vars: [["c_f(p)", rd.delta, "D"], ["sti", rd.names.join(" → "), "o"]], banner: "Korteste sti: {o:" + rd.names.join(" → ") + "}", what: "BFS fant " + nodeTxt("t") + " etter {cf:" + rd.path.length + "} kanter, og den har færrest. " + flaskehalsTxt(rd) + omdirTxt(rd), f: rd.fOld, path: rd.path, delta: rd.delta, phase: "Runde " + rd.n + ": forøkende sti" });
    const ui2 = updInfo(rd);
    out.push({ lines: ["3"], vars: [["|f|", rd.valueBefore + " → " + rd.valueAfter, "f"], ...ui2.vars], banner: "Oppdater flyt: {f:|f| " + rd.valueBefore + " → " + rd.valueAfter + "}", what: "Regning: " + regnTxt(rd, net) + ". " + ui2.txt + ".", f: rd.fNew, path: rd.path, delta: rd.delta, phase: "Runde " + rd.n });
  });
  out.push({ lines: ["2"], vars: [["|f|", run.value, "f"]], banner: "Ingen sti fra " + nodeTxt("s") + " til " + nodeTxt("t") + ": maks-flyt er {f:" + run.value + "}", what: "BFS når ikke " + nodeTxt("t") + ", så det finnes ingen forøkende sti. Noder som kan nås fra " + nodeTxt("s") + " er {D:S}, og det gir det minimale snittet (tema 5).", f: run.fFinal, phase: "Ferdig" });
  return out;
}

export function SimEdmondsKarp() {
  const steps = ekSteps(EK_RUN, NET_B);
  return (
    <Sim12
      title="Simulering: Edmonds-Karp på nettverk B (CLRS 24.1)"
      steps={steps}
      code={FF_METHOD_CODE}
      macTitle="Pseudokode, lysark 159–163"
      figW={2 * PW + 16} figH={PH + 6} maxScale={1.2} minYellow={108}
      figure={(st, cur) => {
        const pathArcs = st.path ?? [];
        const hl = new Set(pathArcs.map(a => a.key));
        const arcsNow = residualArcs(NET_B, st.f);
        const nodes: NodeLooks = {};
        for (const [n, d] of Object.entries(st.d ?? {})) nodes[n] = { label: [{ t: "d=", c: "d" }, { t: String(d), c: "d" }] };
        if (st.cur) nodes[st.cur] = { ...nodes[st.cur], ring: VCOL12.Q };
        return (
          <PairSvg12
            id={"ek" + cur}
            left={{ pos: POS_B, title: FLOW_TITLE, items: flowItems(NET_B, st.f, hl) }}
            right={{ pos: POS_B, title: [{ t: "Restnett og " }, { t: "d", c: "d" }, { t: " (avstand fra s)" }], items: resItems(arcsNow, pathArcs, st.delta), nodes }}
          />
        );
      }}
    />
  );
}

// ---------- Tema 5: snitt og minimalt snitt ----------
// Snittene som vises: først S = {s}, deretter S = {s, v1, v2, v3, v4}, og til slutt det minimale snittet.
export function SimMinCut() {
  const f = EK_RUN.fFinal;
  const cuts = [{ S: ["s"] }, { S: ["s", "v1", "v2", "v3", "v4"] }, { S: ["s", "v1", "v2", "v4"] }];
  const steps: (Step12 & { S?: string[]; cut?: ReturnType<typeof cutOf> })[] = [{ vars: [["|f|", EK_RUN.value, "f"]], banner: "Maks-flyten er {f:" + EK_RUN.value + "}", what: "Det er maks-flyt, fra simuleringen i tema 4. Nå ser vi på snitt ({D:S}, {nd:T}), der " + nodeTxt("s") + " er i {D:S} og " + nodeTxt("t") + " er i {nd:T}." }];
  cuts.forEach((c) => {
    const cut = cutOf(NET_B, new Set(c.S));
    const k = cut.kanter.map(e => e[2]);
    const kTxt = cut.kanter.map(e => nodeTxt(e[0]) + " → " + nodeTxt(e[1]) + " ({c:" + e[2] + "})").join(", ");
    const sum = k.map(x => "{c:" + x + "}").join(" + ");
    steps.push({ S: c.S, cut, vars: [["c(S, T)", cut.kapasitet, "D"]], banner: "Snitt med {D:S} = " + c.S.map(nodeTxt).join(", ") + ": {D:kapasitet " + cut.kapasitet + "}", what: "Kanter fra {D:S} til {nd:T}: " + kTxt + ". Kapasiteten er " + sum + " = {D:" + cut.kapasitet + "}. " + (cut.kapasitet > EK_RUN.value ? "Det er større enn {f:|f| = " + EK_RUN.value + "}, så det gir ingen bedre øvre grense." : cut.kapasitet === EK_RUN.value ? "Det er lik {f:|f| = " + EK_RUN.value + "}, så snittet er minimalt." : "Det er mindre enn {f:|f|}, og det kan ikke være riktig.") });
  });
  const Sbest = EK_RUN.cut;
  const bestSet = new Set(Sbest.S);
  const netF = netFlowAcross(NET_B, f, bestSet);
  const Sres = [...reachable(NET_B, f, "s")];
  steps.push({ S: Sres, cut: cutOf(NET_B, new Set(Sres)), vars: [["S", "{" + Sres.join(", ") + "}", "D"]], banner: "Restnettet bestemmer {D:S}", what: "Ingen forøkende sti finnes, så nodene som kan nås fra " + nodeTxt("s") + " i {cf:restnettet}, er {D:S}. Alle kanter fra {D:S} til {nd:T} er fulle." });
  steps.push({ S: Sbest.S, cut: Sbest, vars: [["f(S, T)", netF, "f"], ["c(S, T)", Sbest.kapasitet, "D"]], banner: "Netto flyt over snittet: {f:|f| = " + netF + "}", what: "{f:Flyten over snittet} er flyt fra {D:S} til {nd:T} minus flyt fra {nd:T} til {D:S}. Den er lik {f:|f|}, og det er lik {D:kapasiteten} til snittet. Da er snittet minimalt, og flyten maksimal." });
  return (
    <Sim12
      title="Simulering: snitt, kapasitet og minimalt snitt på nettverk B"
      steps={steps}
      figW={PW + 20} figH={PH + 10} maxScale={1.9} minYellow={108}
      figure={(st) => {
        const S = new Set(st.S);
        const cut = st.cut;
        const items = flowItems(NET_B, f).map((it): NetItem => {
          if (!cut) return it;
          const crosses = cut.kanter.some(e => e[0] === it.from && e[1] === it.to);
          return crosses ? { ...it, kind: "cut" } : it;
        });
        const nodes: NodeLooks = {};
        NET_B.nodes.forEach(n => { if (S.has(n)) nodes[n] = { fill: "var(--line)" }; });
        return (
          <SingleSvg12 id="mc" pos={POS_B} title={[{ t: st.S ? "Snitt (S, T): S-siden er grå" : "Flytnett med maks-flyt" }]} items={items} nodes={nodes} />
        );
      }}
    />
  );
}

// ---------- Tema 6: bipartitt matching ----------
// Den bipartitte grafen (venstre) og flytnettet etter reduksjonen (høyre), side om side.
const BIP_FLOW = bipartiteToFlow(NET_BIP);
const BIP_RUN = runFlow(BIP_FLOW, "ek");

// Forklaring av en runde i matching. Hver bakoverkant R → L opphever paret L–R, og den nye matchingen har ett par mer.
function bipTxt(rd: Round) {
  const backs = rd.path.filter(a => a.back);
  if (!backs.length) return "En ledig sti fra " + nodeTxt("s") + " til " + nodeTxt("t") + " gir ett nytt par.";
  const kanter = backs.map(a => "{back:" + a.from + " → " + a.to + "}").join(", ");
  const par = backs.map(a => nodeTxt(a.to) + "–" + nodeTxt(a.from)).join(", ");
  return "Stien bruker " + (backs.length === 1 ? "en {back:bakoverkant}" : "{back:" + backs.length + " bakoverkanter}") + ": " + kanter + ". De opphever parene " + par + ", så noen node kan få en ny partner. Netto blir det {f:ett} par mer.";
}

export function SimBipMatch() {
  const steps: (Step12 & { f: Flow; match: ReturnType<typeof matchingFrom>; pathArcs: Arc[] })[] = [];
  steps.push({ f: zeroFlow(BIP_FLOW), match: [], pathArcs: [], vars: [["|M|", 0, "f"]], banner: "Bipartitt graf: {nd:L}-noder og {nd:R}-noder", what: "Kanter går bare fra {nd:L} til {nd:R}. Vi vil finne flest mulige par der hver node er med høyst én gang.", phase: "Problemet", roundStart: false });
  steps.push({ f: zeroFlow(BIP_FLOW), match: [], pathArcs: [], vars: [["c", 1, "c"]], banner: "Gjør om til flytnett", what: "Legg til " + nodeTxt("s") + " med kant til alle {nd:L}-noder og " + nodeTxt("t") + " med kant fra alle {nd:R}-noder. Alle kanter får {c:kapasitet 1}, så hver node brukes én gang.", phase: "Reduksjon", roundStart: false });
  BIP_RUN.rounds.forEach((rd) => {
    const names = rd.names.join(" → ");
    const matchNow = matchingFrom(NET_BIP, rd.fOld);
    steps.push({ f: rd.fOld, match: matchNow, pathArcs: rd.path, vars: [["runde", rd.n, "cf"], ["|f|", rd.valueBefore, "f"]], banner: "{cf:Runde " + rd.n + "}: sti {o:" + names + "}", what: bipTxt(rd), phase: "Runde " + rd.n, roundStart: true });
    steps.push({ f: rd.fNew, match: matchingFrom(NET_BIP, rd.fNew), pathArcs: [], vars: [["|M|", rd.valueAfter, "f"]], banner: "{cf:Etter runde " + rd.n + "}: {f:" + rd.valueAfter + " par}", what: "Matchingen er kantene {nd:L} → {nd:R} med {f:flyt 1}. Den har nå {f:" + rd.valueAfter + "} " + (rd.valueAfter === 1 ? "kant" : "kanter") + ", og ingen node er med to ganger.", phase: "Runde " + rd.n });
  });
  const fin = BIP_RUN.fFinal;
  steps.push({ f: fin, match: matchingFrom(NET_BIP, fin), pathArcs: [], vars: [["|M|", BIP_RUN.value, "f"]], banner: "Ingen forøkende sti: {f:" + BIP_RUN.value + " par}", what: "Maks-flyten er antall par. Matchingen er de {f:" + BIP_RUN.value + "} kantene med {f:flyt 1}, og den er maksimal.", phase: "Ferdig" });
  return (
    <Sim12
      title="Simulering: bipartitt matching som maks-flyt"
      steps={steps}
      figW={2 * PW + 16} figH={PH + 6} maxScale={1.2} minYellow={108}
      figure={(st, cur) => {
        // Venstre: bipartitt graf. Matchede kanter er fiolette, fordi matching er flyt 1 (f). Oransje er bare forøkende sti.
        const mset = new Set(st.match.map(([l, r]) => l + ">" + r));
        const matching = NET_BIP.edges.map(([l, r]): NetItem => ({ from: l, to: r, kind: mset.has(l + ">" + r) ? "match" : "flow" }));
        // Høyre: flytnett etter reduksjonen.
        const onPath = new Set(st.pathArcs.map(a => a.key));
        return (
          <PairSvg12 id={"bm" + cur}
            left={{ pos: POS_BIP, title: [{ t: "Bipartitt graf: matching" }], items: matching }}
            right={{ pos: POS_BIPFLOW, title: FLOW_TITLE, items: flowItems(BIP_FLOW, st.f, onPath) }} />
        );
      }}
    />
  );
}
