// Forelesning 12: algoritmene for maks-flyt, generert fra selve algoritmen (pedagogisk standard, prinsipp 10).
// Ingen tall skrives for hånd: flyt, restnett, flaskehals, snitt og matching beregnes her, og UI-en leser stegene.
// Testes i tests/tdt4120-forelesning-12.test.mjs.
//
// Nettverk er { nodes: [navn...], edges: [[u, v, c], ...] }. Flyten er et objekt f["u-v"] = flyt.
// Restnettet er en liste med buer { from, to, cap, back, key }. Bakoverbuer (back = true) har key til kanten de
// hører til, og opphever flyt på den kanten.

export type FlowEdge = readonly [from: string, to: string, capacity: number];
export type Net = { name?: string; nodes: string[]; edges: FlowEdge[] };
/** Flyten på hver kant, med nøkkelen fra key(). */
export type Flow = Record<string, number>;
/** En kant i restnettet. key er kanten i flytnettet som den hører til. */
export type Arc = { from: string; to: string; cap: number; back: boolean; key: string };
type Bipartite = { L: string[]; R: string[]; edges: (readonly [string, string])[] };

// Nettverk A: lite nettverk for tema 1–4. Samme nettverk brukes i Ford-Fulkerson og Edmonds-Karp, slik at forskjellen
// i antall runder kan sammenlignes. Maks-flyt er 4.
export const NET_A: Net = {
  name: "A",
  nodes: ["s", "a", "b", "t"],
  edges: [["s", "a", 2], ["s", "b", 2], ["a", "b", 1], ["a", "t", 2], ["b", "t", 2]]
};

// Nettverk B: CLRS figur 24.1 (seks noder). Maks-flyt er 23, og minimalt snitt er ({s, v1, v2, v4}, {v3, t}).
export const NET_B: Net = {
  name: "B",
  nodes: ["s", "v1", "v2", "v3", "v4", "t"],
  edges: [["s", "v1", 16], ["s", "v2", 13], ["v1", "v3", 12], ["v2", "v1", 4], ["v2", "v4", 14],
    ["v3", "v2", 9], ["v3", "t", 20], ["v4", "v3", 7], ["v4", "t", 4]]
};

// Nettverk C: øvingsnettverket for matching (ikke i simuleringene). Brukes i øving 12, oppgave 6–12 (se oppgavekortene).
export const NET_BIP: Bipartite = {
  L: ["L1", "L2", "L3"],
  R: ["R1", "R2", "R3"],
  edges: [["L1", "R1"], ["L1", "R2"], ["L2", "R1"], ["L3", "R2"], ["L3", "R3"]]
};

export const key = (u: string, v: string) => u + "-" + v;

export function zeroFlow(net: Net) {
  const f: Flow = {};
  net.edges.forEach(([u, v]) => { f[key(u, v)] = 0; });
  return f;
}

// Verdien av flyten: summen av flyt ut fra s, minus flyt inn til s.
export function flowValue(net: Net, f: Flow, s = "s") {
  let sum = 0;
  net.edges.forEach(([u, v]) => {
    if (u === s) sum += f[key(u, v)];
    if (v === s) sum -= f[key(u, v)];
  });
  return sum;
}

// Restnettet: framoverbuer med restkapasitet c − f, og bakoverbuer med kapasitet f (for hver kant med flyt).
// Rekkefølgen er kantrekkefølgen i nettverket, framover før bakover. BFS bruker denne rekkefølgen ved likhet.
export function residualArcs(net: Net, f: Flow) {
  const arcs: Arc[] = [];
  net.edges.forEach(([u, v, c]) => {
    const k = key(u, v);
    if (c - f[k] > 0) arcs.push({ from: u, to: v, cap: c - f[k], back: false, key: k });
    if (f[k] > 0) arcs.push({ from: v, to: u, cap: f[k], back: true, key: k });
  });
  return arcs;
}

export type BfsStep = { u: string | null; enq: string[]; Q: string[]; d: Record<string, number> };
// BFS i restnettet. Gir stien med færrest kanter (Edmonds-Karp), og en spor av køen steg for steg.
// trace: [{ u, enq: [v, ...], Q: [...] }] der Q er køen etter at u er tatt ut.
export function bfsPath(net: Net, f: Flow, s = "s", t = "t"): { path: Arc[] | null; trace: BfsStep[] } {
  const arcs = residualArcs(net, f);
  const d: Record<string, number> = { [s]: 0 }, par: Record<string, Arc> = {}, Q = [s];
  const trace: BfsStep[] = [{ u: null, enq: [s], Q: [s], d: { [s]: 0 } }];
  for (let u = Q.shift(); u !== undefined; u = Q.shift()) {
    const enq: string[] = [];
    for (const arc of arcs) {
      if (arc.from !== u || d[arc.to] !== undefined) continue;
      d[arc.to] = d[u] + 1; par[arc.to] = arc; Q.push(arc.to); enq.push(arc.to);
    }
    trace.push({ u, enq, Q: [...Q], d: { ...d } });
    if (d[t] !== undefined) break;
  }
  if (d[t] === undefined) return { path: null, trace };
  const path: Arc[] = [];
  let v = t;
  while (v !== s) { const arc = par[v]; path.unshift(arc); v = arc.from; }
  return { path, trace };
}

// Sti gitt som nodenavn. Stien må finnes i restnettet, ellers kastes en feil (så feil sekvenser oppdages i testene).
export function pathFrom(net: Net, f: Flow, names: readonly string[]) {
  const arcs = residualArcs(net, f);
  const path: Arc[] = [];
  for (let i = 0; i + 1 < names.length; i++) {
    const arc = arcs.find(a => a.from === names[i] && a.to === names[i + 1]);
    if (!arc) throw new Error("Kanten " + names[i] + "→" + names[i + 1] + " finnes ikke i restnettet");
    path.push(arc);
  }
  return path;
}

export type Round = {
  n: number; path: Arc[]; names: string[]; delta: number; valueBefore: number; valueAfter: number; fOld: Flow; fNew: Flow;
  arcsBefore: Arc[]; arcsAfter: Arc[]; trace: BfsStep[];
  updates: { key: string; back: boolean; old: number; delta: number; new: number }[];
};
export type Run = ReturnType<typeof runFlow>;
// Kjør Ford-Fulkerson. mode = "ff" med en fast sekvens av stier (uheldige valg), eller "ek" med BFS.
// Returnerer runder med alt som trengs for simuleringen: sti, flaskehals, endringer på hver kant og flytverdi.
// Til slutt: S (nodene som kan nås fra s i restnettet), snittet og snittkapasiteten.
export function runFlow(net: Net, mode: "ff" | "ek", seq: readonly string[][] = [], s = "s", t = "t") {
  const f0 = zeroFlow(net);
  const rounds: Round[] = [];
  const f = { ...f0 };
  let runde = 0;
  while (true) {
    let path: Arc[] | null = null;
    let trace: BfsStep[] = [];
    if (mode === "ff") {
      if (runde < seq.length) path = pathFrom(net, f, seq[runde]);
    } else {
      const r = bfsPath(net, f, s, t);
      path = r.path; trace = r.trace;
    }
    if (!path) break;
    runde++;
    const delta = Math.min(...path.map(a => a.cap));
    const fOld = { ...f };
    const valueBefore = flowValue(net, f, s);
    const updates = path.map(a => ({ key: a.key, back: a.back, old: f[a.key], delta, new: f[a.key] + (a.back ? -delta : delta) }));
    updates.forEach(u => { f[u.key] = u.new; });
    rounds.push({
      n: runde, path, names: [s, ...path.map(a => a.to)], delta, updates,
      valueBefore, valueAfter: flowValue(net, f, s), fOld: { ...fOld }, fNew: { ...f },
      arcsBefore: residualArcs(net, fOld), arcsAfter: residualArcs(net, f), trace
    });
    if (runde > 200) throw new Error("For mange runder");
  }
  const reach = reachable(net, f, s);
  const cut = cutOf(net, reach);
  return { rounds, f0, fFinal: f, value: flowValue(net, f, s), reach, cut };
}

// Nodene som kan nås fra s i restnettet.
export function reachable(net: Net, f: Flow, s = "s") {
  const arcs = residualArcs(net, f);
  const S = new Set([s]);
  const Q = [s];
  for (let u = Q.shift(); u !== undefined; u = Q.shift()) {
    for (const a of arcs) if (a.from === u && !S.has(a.to)) { S.add(a.to); Q.push(a.to); }
  }
  return S;
}

// Snitt (S, T): kantene fra S til T, med kapasitet og flyt. Kanter fra T til S teller ikke i kapasiteten.
export function cutOf(net: Net, S: ReadonlySet<string>) {
  const kanter = net.edges.filter(([u, v]) => S.has(u) && !S.has(v));
  return {
    S: [...S],
    T: net.nodes.filter(n => !S.has(n)),
    kanter,
    kapasitet: kanter.reduce((x, e) => x + e[2], 0)
  };
}

// Netto flyt over et snitt (lemma 24.4): summen av flyt fra S til T minus flyt fra T til S.
export function netFlowAcross(net: Net, f: Flow, S: ReadonlySet<string>) {
  let sum = 0;
  net.edges.forEach(([u, v]) => {
    const k = key(u, v);
    if (S.has(u) && !S.has(v)) sum += f[k];
    if (!S.has(u) && S.has(v)) sum -= f[k];
  });
  return sum;
}

// Reduksjon fra bipartitt matching til maks-flyt (pensum L11 og L13).
// Kilde s til alle L-noder, alle kanter L → R med kapasitet 1, alle R-noder til sluk t med kapasitet 1.
export function bipartiteToFlow(bip: Bipartite): Net {
  const nodes = ["s", ...bip.L, ...bip.R, "t"];
  const edges: FlowEdge[] = [];
  bip.L.forEach(l => edges.push(["s", l, 1]));
  bip.edges.forEach(([l, r]) => edges.push([l, r, 1]));
  bip.R.forEach(r => edges.push([r, "t", 1]));
  return { nodes, edges };
}

// Matchingen er de kantene L → R som har flyt 1.
export function matchingFrom(bip: Bipartite, f: Flow) {
  return bip.edges.filter(([l, r]) => f[key(l, r)] === 1);
}
