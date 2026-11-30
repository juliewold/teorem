// @ts-nocheck
// Forelesning 12: algoritmene for maks-flyt, generert fra selve algoritmen (pedagogisk standard, prinsipp 10).
// Ingen tall skrives for hånd: flyt, restnett, flaskehals, snitt og matching beregnes her, og UI-en leser stegene.
// Testes i Node: `node src/data/tdt4120-forelesninger/forelesning-12/lec12-algoritmer.ts`.
//
// Nettverk er { nodes: [navn...], edges: [[u, v, c], ...] }. Flyten er et objekt f["u-v"] = flyt.
// Restnettet er en liste med buer { from, to, cap, back, key }. Bakoverbuer (back = true) har key til kanten de
// hører til, og opphever flyt på den kanten.

// Nettverk A: lite nettverk for tema 1–4. Samme nettverk brukes i Ford-Fulkerson og Edmonds-Karp, slik at forskjellen
// i antall runder kan sammenlignes. Maks-flyt er 4.
export const NET_A = {
  name: "A",
  nodes: ["s", "a", "b", "t"],
  edges: [["s", "a", 2], ["s", "b", 2], ["a", "b", 1], ["a", "t", 2], ["b", "t", 2]]
};

// Nettverk B: CLRS figur 24.1 (seks noder). Maks-flyt er 23, og minimalt snitt er ({s, v1, v2, v4}, {v3, t}).
export const NET_B = {
  name: "B",
  nodes: ["s", "v1", "v2", "v3", "v4", "t"],
  edges: [["s", "v1", 16], ["s", "v2", 13], ["v1", "v3", 12], ["v2", "v1", 4], ["v2", "v4", 14],
    ["v3", "v2", 9], ["v3", "t", 20], ["v4", "v3", 7], ["v4", "t", 4]]
};

// Nettverk C: øvingsnettverket for matching (ikke i simuleringene). Brukes i øving 12, oppgave 6–12 (se oppgavekortene).
export const NET_BIP = {
  name: "bip",
  L: ["L1", "L2", "L3"],
  R: ["R1", "R2", "R3"],
  edges: [["L1", "R1"], ["L1", "R2"], ["L2", "R1"], ["L3", "R2"], ["L3", "R3"]]
};

export const key = (u, v) => u + "-" + v;

export function zeroFlow(net) {
  const f = {};
  net.edges.forEach(([u, v]) => { f[key(u, v)] = 0; });
  return f;
}

// Verdien av flyten: summen av flyt ut fra s, minus flyt inn til s.
export function flowValue(net, f, s = "s") {
  let sum = 0;
  net.edges.forEach(([u, v]) => {
    if (u === s) sum += f[key(u, v)];
    if (v === s) sum -= f[key(u, v)];
  });
  return sum;
}

// Restnettet: framoverbuer med restkapasitet c − f, og bakoverbuer med kapasitet f (for hver kant med flyt).
// Rekkefølgen er kantrekkefølgen i nettverket, framover før bakover. BFS bruker denne rekkefølgen ved likhet.
export function residualArcs(net, f) {
  const arcs = [];
  net.edges.forEach(([u, v, c]) => {
    const k = key(u, v);
    if (c - f[k] > 0) arcs.push({ from: u, to: v, cap: c - f[k], back: false, key: k });
    if (f[k] > 0) arcs.push({ from: v, to: u, cap: f[k], back: true, key: k });
  });
  return arcs;
}

// Restkapasiteten etter definisjonen i pensumet: c_f(u, v) = c(u, v) − f(u, v) hvis (u, v) er en kant,
// f(v, u) hvis (v, u) er en kant, og 0 ellers. Brukes i testene og i oppgavekortene.
export function cf(net, f, u, v) {
  const k1 = net.edges.find(([a, b]) => a === u && b === v);
  if (k1) return k1[2] - f[key(u, v)];
  const k2 = net.edges.find(([a, b]) => a === v && b === u);
  if (k2) return f[key(v, u)];
  return 0;
}

// BFS i restnettet. Gir stien med færrest kanter (Edmonds-Karp), og en spor av køen steg for steg.
// trace: [{ u, enq: [v, ...], Q: [...] }] der Q er køen etter at u er tatt ut.
export function bfsPath(net, f, s = "s", t = "t") {
  const arcs = residualArcs(net, f);
  const d = { [s]: 0 }, par = {}, Q = [s], trace = [{ u: null, enq: [s], Q: [s], d: { [s]: 0 } }];
  while (Q.length) {
    const u = Q.shift();
    const enq = [];
    for (const arc of arcs) {
      if (arc.from !== u || d[arc.to] !== undefined) continue;
      d[arc.to] = d[u] + 1; par[arc.to] = arc; Q.push(arc.to); enq.push(arc.to);
    }
    trace.push({ u, enq, Q: [...Q], d: { ...d } });
    if (d[t] !== undefined) break;
  }
  if (d[t] === undefined) return { path: null, trace, d, arcs };
  const path = [];
  let v = t;
  while (v !== s) { const arc = par[v]; path.unshift(arc); v = arc.from; }
  return { path, trace, d, arcs };
}

// Sti gitt som nodenavn. Stien må finnes i restnettet, ellers kastes en feil (så feil sekvenser oppdages i testene).
export function pathFrom(net, f, names) {
  const arcs = residualArcs(net, f);
  const path = [];
  for (let i = 0; i + 1 < names.length; i++) {
    const arc = arcs.find(a => a.from === names[i] && a.to === names[i + 1]);
    if (!arc) throw new Error("Kanten " + names[i] + "→" + names[i + 1] + " finnes ikke i restnettet");
    path.push(arc);
  }
  return path;
}

// Kjør Ford-Fulkerson. mode = "ff" med en fast sekvens av stier (uheldige valg), eller "ek" med BFS.
// Returnerer runder med alt som trengs for simuleringen: sti, flaskehals, endringer på hver kant og flytverdi.
// Til slutt: S (nodene som kan nås fra s i restnettet), snittet og snittkapasiteten.
export function runFlow(net, mode, seq = null, s = "s", t = "t") {
  const f0 = zeroFlow(net);
  const rounds = [];
  let f = { ...f0 };
  let runde = 0;
  while (true) {
    let path = null;
    let trace = null;
    if (mode === "ff") {
      if (seq && runde < seq.length) path = pathFrom(net, f, seq[runde]);
    } else {
      const r = bfsPath(net, f, s, t);
      path = r.path; trace = r.trace;
    }
    if (!path) break;
    runde++;
    const delta = Math.min(...path.map(a => a.cap));
    const fOld = { ...f };
    const valueBefore = flowValue(net, f, s);
    const updates = path.map(a => ({ key: a.key, from: a.from, to: a.to, back: a.back, old: f[a.key], delta, new: f[a.key] + (a.back ? -delta : delta) }));
    updates.forEach(u => { f[u.key] = u.new; });
    rounds.push({
      n: runde, path, names: [s, ...path.map(a => a.to)], delta, updates,
      valueBefore, valueAfter: flowValue(net, f, s), fOld: { ...fOld }, fNew: { ...f },
      arcsBefore: residualArcs(net, fOld), arcsAfter: residualArcs(net, f), trace,
      bfsTrace: trace
    });
    if (runde > 200) throw new Error("For mange runder");
  }
  const reach = reachable(net, f, s);
  const cut = cutOf(net, reach);
  return { rounds, f0, fFinal: f, value: flowValue(net, f, s), reach, cut, residualFinal: residualArcs(net, f) };
}

// Nodene som kan nås fra s i restnettet.
export function reachable(net, f, s = "s") {
  const arcs = residualArcs(net, f);
  const S = new Set([s]);
  const Q = [s];
  while (Q.length) {
    const u = Q.shift();
    for (const a of arcs) if (a.from === u && !S.has(a.to)) { S.add(a.to); Q.push(a.to); }
  }
  return S;
}

// Snitt (S, T): kantene fra S til T, med kapasitet og flyt. Kanter fra T til S teller ikke i kapasiteten.
export function cutOf(net, S) {
  const kanter = net.edges.filter(([u, v]) => S.has(u) && !S.has(v));
  const back = net.edges.filter(([u, v]) => !S.has(u) && S.has(v));
  return {
    S: [...S],
    T: net.nodes.filter(n => !S.has(n)),
    kanter, back,
    kapasitet: kanter.reduce((x, e) => x + e[2], 0)
  };
}

// Netto flyt over et snitt (lemma 24.4): summen av flyt fra S til T minus flyt fra T til S.
export function netFlowAcross(net, f, S) {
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
export function bipartiteToFlow(bip) {
  const nodes = ["s", ...bip.L, ...bip.R, "t"];
  const edges = [];
  bip.L.forEach(l => edges.push(["s", l, 1]));
  bip.edges.forEach(([l, r]) => edges.push([l, r, 1]));
  bip.R.forEach(r => edges.push([r, "t", 1]));
  return { nodes, edges };
}

// Matchingen er de kantene L → R som har flyt 1.
export function matchingFrom(bip, f) {
  return bip.edges.filter(([l, r]) => f[key(l, r)] === 1);
}

// Egen kontroll: kjør algoritmene og sjekk verdiene vi har regnet for hånd. Feiler med en melding ved avvik.
export function selfTest() {
  const feil = [];
  const eq = (navn, a, b) => { if (a !== b) feil.push(navn + ": fikk " + JSON.stringify(a) + ", ventet " + JSON.stringify(b)); };
  // Nettverk A: maks-flyt 4. FF med uheldige stier gir 4 runder, EK gir 2 runder.
  const ffA = runFlow(NET_A, "ff", [["s", "a", "b", "t"], ["s", "b", "a", "t"], ["s", "a", "t"], ["s", "b", "t"]]);
  eq("FF A runder", ffA.rounds.length, 4);
  eq("FF A verdi", ffA.value, 4);
  eq("FF A runde 1 flaskehals", ffA.rounds[0].delta, 1);
  eq("FF A runde 2 bruker bakoverkant b→a", ffA.rounds[1].path[1].back && ffA.rounds[1].path[1].to === "a", true);
  const ekA = runFlow(NET_A, "ek");
  eq("EK A runder", ekA.rounds.length, 2);
  eq("EK A verdi", ekA.value, 4);
  eq("EK A runde 1", ekA.rounds[0].names.join(","), "s,a,t");
  eq("EK A runde 2", ekA.rounds[1].names.join(","), "s,b,t");
  eq("EK A snitt", ekA.cut.kapasitet, 4);
  // Nettverk B (CLRS 24.1): maks-flyt 23, minimalt snitt ({s, v1, v2, v4}, {v3, t}) med kapasitet 23.
  const ekB = runFlow(NET_B, "ek");
  eq("EK B verdi", ekB.value, 23);
  eq("EK B snitt S", ekB.cut.S.slice().sort().join(","), "s,v1,v2,v4");
  eq("EK B snittkapasitet", ekB.cut.kapasitet, 23);
  eq("EK B netto flyt over snitt", netFlowAcross(NET_B, ekB.fFinal, new Set(ekB.cut.S)), 23);
  // Bipartitt: tre par.
  const bip = bipartiteToFlow(NET_BIP);
  const fb = runFlow(bip, "ek");
  eq("Matching verdi", fb.value, 3);
  eq("Matching antall kanter", matchingFrom(NET_BIP, fb.fFinal).length, 3);
  // Flytbevaring og kapasitet i alle steg.
  [ekB, ffA, ekA].forEach((r, idx) => {
    r.rounds.forEach((rd) => {
      const net = idx === 0 ? NET_B : (idx === 1 ? NET_A : NET_A);
      net.edges.forEach(([u, v, c]) => {
        const x = rd.fNew[key(u, v)];
        if (x < 0 || x > c) feil.push("kapasitet brutt på " + u + v + " i runde " + rd.n);
      });
    });
  });
  return feil;
}

// Kjør testen når filen kjøres direkte i Node.
if (typeof process !== "undefined" && process.argv && process.argv[1] && process.argv[1].endsWith("lec12-algoritmer.ts")) {
  const feil = selfTest();
  if (feil.length) { console.log("FEIL:\n" + feil.join("\n")); process.exitCode = 1; }
  else console.log("lec12-algoritmer: alle kontroller passerer");
}
